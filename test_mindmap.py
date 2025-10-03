#!/usr/bin/env python3
"""
Test script to demonstrate the mind map functionality
"""
import json
import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI

load_dotenv()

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

def generate_sample_mind_map():
    """Generate a sample mind map for testing"""
    
    sample_text = """
    Artificial Intelligence and Machine Learning Research
    
    Machine learning is a subset of artificial intelligence that enables computers to learn and improve from experience without being explicitly programmed. The field encompasses various algorithms and techniques including supervised learning, unsupervised learning, and reinforcement learning.
    
    Deep learning, a specialized area of machine learning, uses neural networks with multiple layers to model and understand complex patterns in data. Convolutional Neural Networks (CNNs) are particularly effective for image recognition tasks, while Recurrent Neural Networks (RNNs) excel at processing sequential data like text and speech.
    
    Natural Language Processing (NLP) is another crucial area that focuses on enabling computers to understand, interpret, and generate human language. Modern NLP techniques leverage transformer architectures like BERT and GPT models to achieve state-of-the-art performance in tasks such as text classification, sentiment analysis, and language translation.
    
    Computer vision involves teaching computers to interpret and understand visual information from the world around them. Key applications include object detection, facial recognition, autonomous vehicles, and medical image analysis.
    
    The ethical implications of AI development include concerns about bias in algorithms, job displacement, privacy issues, and the need for transparency in AI decision-making processes.
    """
    
    try:
        llm = ChatGoogleGenerativeAI(
            model="gemini-2.0-flash-exp",
            google_api_key=os.getenv("GOOGLE_API_KEY"),
            temperature=0.4,
            convert_system_message_to_human=True,
        )

        prompt = (
            "You are an academic content structuring assistant. Build a hierarchical mind map from the provided source text.\n"
            + MIND_MAP_SCHEMA_DOC + "\nSUBJECT: AI Research Overview\nSOURCE TEXT:\n" + sample_text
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
        print("Sample Mind Map Generated Successfully:")
        print(json.dumps(data, indent=2))
        return data
        
    except Exception as e:
        print(f"Error generating sample mind map: {e}")
        return None

if __name__ == "__main__":
    print("Testing Mind Map Generation...")
    generate_sample_mind_map()