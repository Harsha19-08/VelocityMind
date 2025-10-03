from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
from dotenv import load_dotenv
import uvicorn
import json
from collections import defaultdict

# LangChain imports
from PyPDF2 import PdfReader
from langchain.text_splitter import CharacterTextSplitter
from langchain_google_genai import GoogleGenerativeAIEmbeddings, ChatGoogleGenerativeAI
from langchain_community.vectorstores import FAISS
from langchain.memory import ConversationBufferMemory
from langchain.chains import ConversationalRetrievalChain
from langchain.prompts import PromptTemplate
import tempfile
import shutil
import google.generativeai as genai

# Load environment variables
load_dotenv()

app = FastAPI(title="PDF Chat API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],  # React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables to store the conversation chain and vector store
conversation_chain = None
vector_store = None
memory = None
raw_text = ""
question_count = defaultdict(int)
previous_questions = []

class ChatMessage(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str
    source_documents: Optional[List[Dict[str, Any]]] = None
    is_repeated_question: bool = False
    repeat_count: int = 0

class MindMapRequest(BaseModel):
    subject: Optional[str] = "Document Mind Map"

class MindMapResponse(BaseModel):
    mind_map: Dict[str, Any]

# Mind Map Generation Schema
MIND_MAP_SCHEMA_DOC = """
STRICT JSON SCHEMA (no extra keys, no commentary):
{
  "title": string,                // Overall subject title
  "description": string,          // One paragraph high-level overview
  "nodes": [                      // Hierarchical topic tree (depth <= 4)
    {
      "id": string,              // unique, short stable id (e.g. t1, t1_1)
      "title": string,           // short topic name
      "summary": string,         // 1-3 sentence concise summary
      "children": [ ... nested nodes ... ]
    }
  ],
  "articles": {                   // Long-form explanatory content per node id
    "<id>": {
       "title": string,
       "sections": [              // Ordered rich sections
         { "heading": string, "content": string } // content can include lists with bullet syntax '- '
       ]
    }
  }
}
RULES:
1. Output ONLY JSON. 2. Max total leaf nodes 60. 3. Depth max 4. 4. Merge duplicates. 5. Use present tense. 6. If insufficient info just include available topics.
"""

def is_similar_question(new_question: str, previous_questions: List[str], threshold: float = 0.7) -> bool:
    """Check if the new question is similar to previous questions."""
    new_question_lower = new_question.lower().strip()
    
    for prev_q in previous_questions:
        prev_q_lower = prev_q.lower().strip()
        
        # Simple similarity check
        words_new = set(new_question_lower.split())
        words_prev = set(prev_q_lower.split())
        
        if len(words_new) == 0 or len(words_prev) == 0:
            continue
            
        intersection = words_new.intersection(words_prev)
        union = words_new.union(words_prev)
        
        similarity = len(intersection) / len(union)
        
        if similarity >= threshold:
            return True
    return False

def truncate_source_text(text: str, max_chars: int = 18000) -> str:
    """Truncate text to prevent token limit issues."""
    if len(text) <= max_chars:
        return text
    return text[:max_chars] + "\n...TRUNCATED"

def generate_mind_map(subject: str, text: str) -> Dict[str, Any]:
    """Generate a structured mind map from text using Gemini."""
    try:
        llm = ChatGoogleGenerativeAI(
            model="gemini-2.0-flash-exp",
            google_api_key=os.getenv("GOOGLE_API_KEY"),
            temperature=0.4,
            convert_system_message_to_human=True,
        )

        prompt = (
            "You are an academic content structuring assistant. Build a hierarchical mind map from the provided source text.\n"
            + MIND_MAP_SCHEMA_DOC + "\nSUBJECT: " + subject + "\nSOURCE TEXT:\n" + truncate_source_text(text)
        )

        response = llm.invoke(prompt)
        content = response.content if hasattr(response, "content") else str(response)

        # Extract JSON
        json_str = content.strip()
        if not json_str.startswith('{'):
            # Try to locate first '{'
            start = json_str.find('{')
            end = json_str.rfind('}')
            if start != -1 and end != -1:
                json_str = json_str[start:end+1]
        
        data = json.loads(json_str)
        return data
        
    except json.JSONDecodeError as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse mind map JSON: {e}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate mind map: {str(e)}")

def get_pdf_text(pdf_files: List[UploadFile]) -> str:
    """Extract text from uploaded PDFs with enhanced error handling."""
    text = ""
    for pdf_file in pdf_files:
        try:
            # Save uploaded file temporarily
            with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp_file:
                shutil.copyfileobj(pdf_file.file, tmp_file)
                tmp_path = tmp_file.name
            
            # Read PDF
            pdf_reader = PdfReader(tmp_path)
            for page in pdf_reader.pages:
                try:
                    page_text = page.extract_text()
                    if page_text:
                        text += page_text + "\n"
                except Exception:
                    # Skip pages that can't be processed
                    continue
            
            # Clean up temporary file
            os.unlink(tmp_path)
            
        except Exception as e:
            print(f"Error processing PDF {pdf_file.filename}: {e}")
            continue
    
    return text

def get_text_chunks(text: str) -> List[str]:
    """Split text into chunks."""
    text_splitter = CharacterTextSplitter(
        separator="\n",
        chunk_size=1000,
        chunk_overlap=200,
        length_function=len
    )
    chunks = text_splitter.split_text(text)
    return chunks

def get_vectorstore(text_chunks: List[str]):
    """Create vector store from text chunks."""
    try:
        embeddings = GoogleGenerativeAIEmbeddings(
            model="models/embedding-001",
            google_api_key=os.getenv("GOOGLE_API_KEY")
        )
        vectorstore = FAISS.from_texts(texts=text_chunks, embedding=embeddings)
        return vectorstore
    except Exception as e:
        print(f"Error creating vector store: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to create vector store: {str(e)}")

def get_conversation_chain(vectorstore):
    """Create conversation chain with enhanced prompts."""
    try:
        llm = ChatGoogleGenerativeAI(
            model="gemini-2.0-flash-exp",
            google_api_key=os.getenv("GOOGLE_API_KEY"),
            temperature=0.3,
            convert_system_message_to_human=True
        )
        
        memory = ConversationBufferMemory(
            memory_key='chat_history',
            return_messages=True,
            output_key='answer'
        )
        
        # Enhanced prompt template
        system_template = (
            "You answer ONLY from the provided document context. "
            "If the answer is missing respond exactly with 'Answer is not available in the context'. "
            "If similar question repeated >=2 times give a richer explanation.\n\n"
            "Context:\n{context}\n\nChat History:\n{chat_history}\n\nQuestion: {question}\nAnswer:"
        )

        prompt = PromptTemplate(
            template=system_template,
            input_variables=["context", "chat_history", "question"]
        )
        
        conversation_chain = ConversationalRetrievalChain.from_llm(
            llm=llm,
            retriever=vectorstore.as_retriever(search_kwargs={"k": 3}),
            memory=memory,
            return_source_documents=True,
            combine_docs_chain_kwargs={"prompt": prompt},
            verbose=True
        )
        
        return conversation_chain, memory
        
    except Exception as e:
        print(f"Error creating conversation chain: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to create conversation chain: {str(e)}")

@app.get("/")
async def root():
    return {"message": "PDF Chat API is running"}

@app.post("/api/process-pdfs")
async def process_pdfs(files: List[UploadFile] = File(...)):
    """Process uploaded PDF files and create vector store."""
    global conversation_chain, vector_store, memory, raw_text
    
    try:
        # Validate files
        for file in files:
            if file.content_type != "application/pdf":
                raise HTTPException(status_code=400, detail=f"File {file.filename} is not a PDF")
        
        # Extract text from PDFs
        raw_text = get_pdf_text(files)
        
        if not raw_text.strip():
            raise HTTPException(status_code=400, detail="No text could be extracted from the PDFs")
        
        # Get text chunks
        text_chunks = get_text_chunks(raw_text)
        
        # Create vector store
        vector_store = get_vectorstore(text_chunks)
        
        # Create conversation chain
        conversation_chain, memory = get_conversation_chain(vector_store)
        
        return {
            "message": f"Successfully processed {len(files)} PDF files",
            "chunks_created": len(text_chunks),
            "status": "ready"
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error processing PDFs: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to process PDFs: {str(e)}")

@app.post("/api/generate-mindmap", response_model=MindMapResponse)
async def generate_mindmap(request: MindMapRequest):
    """Generate mind map from processed PDFs."""
    global raw_text
    
    if not raw_text:
        raise HTTPException(status_code=400, detail="Please upload and process PDFs first")
    
    try:
        mind_map = generate_mind_map(request.subject, raw_text)
        return MindMapResponse(mind_map=mind_map)
        
    except Exception as e:
        print(f"Error generating mind map: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to generate mind map: {str(e)}")

@app.post("/api/chat", response_model=ChatResponse)
async def chat(message: ChatMessage):
    """Handle chat messages with advanced question tracking."""
    global conversation_chain, question_count, previous_questions
    
    if not conversation_chain:
        raise HTTPException(status_code=400, detail="Please upload and process PDFs first")
    
    try:
        user_question = message.message.strip()
        
        # Check if this is a repeated question
        is_repeated = is_similar_question(user_question, previous_questions)
        repeat_count = question_count[user_question.lower()]
        
        if is_repeated:
            question_count[user_question.lower()] += 1
            repeat_count = question_count[user_question.lower()]
            
            if repeat_count >= 2:
                enhanced_question = f"This question has been asked {repeat_count + 1} times. Please provide a more comprehensive and detailed explanation: {user_question}"
                result = conversation_chain.invoke({'question': enhanced_question})
            else:
                result = conversation_chain.invoke({'question': user_question})
        else:
            question_count[user_question.lower()] = 1
            result = conversation_chain.invoke({'question': user_question})
        
        # Add to previous questions (keep last 20)
        previous_questions.append(user_question)
        if len(previous_questions) > 20:
            previous_questions = previous_questions[-20:]
        
        # Format source documents
        source_docs = []
        if 'source_documents' in result:
            for i, doc in enumerate(result['source_documents']):
                source_docs.append({
                    "id": i + 1,
                    "content": doc.page_content[:500] + "..." if len(doc.page_content) > 500 else doc.page_content,
                    "metadata": getattr(doc, 'metadata', {})
                })
        
        return ChatResponse(
            response=result["answer"],
            source_documents=source_docs,
            is_repeated_question=is_repeated,
            repeat_count=repeat_count
        )
        
    except Exception as e:
        print(f"Error in chat: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to process message: {str(e)}")

@app.post("/api/reset-conversation")
async def reset_conversation():
    """Reset conversation memory and question tracking."""
    global memory, question_count, previous_questions
    
    try:
        if memory:
            memory.clear()
        question_count.clear()
        previous_questions.clear()
        
        return {"message": "Conversation reset successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to reset conversation: {str(e)}")

@app.get("/api/health")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "vector_store_ready": vector_store is not None,
        "conversation_ready": conversation_chain is not None
    }

if __name__ == "__main__":
    uvicorn.run(
        "api_server:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )