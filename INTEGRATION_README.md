# AI Research Assistant - PDF Chat with Mind Mapping

A sophisticated full-stack application that allows users to upload PDF documents, chat with their content using Google Gemini AI, and generate interactive mind maps for better understanding.

## 🚀 Features

### 📚 **Multi-PDF Chat Interface**
- Upload and process multiple PDF documents simultaneously
- Intelligent Q&A system powered by Google Gemini AI
- Context-aware responses based only on your document content
- Smart question repetition detection with enhanced answers
- Source document references for transparency
- Conversation memory and history

### 🧠 **Interactive Mind Mapping**
- AI-generated hierarchical mind maps from PDF content
- Interactive visual representation with React Flow
- Detailed topic exploration with expandable nodes
- Structured content organization with articles and sections

### 🎨 **Modern UI/UX**
- Beautiful glass morphism design with Aurora effects
- Responsive Material-UI components
- Smooth animations and transitions
- Dark theme optimized for extended use
- Tabbed interface for easy navigation

### 🔄 **Advanced Features**
- Question similarity detection
- Enhanced responses for repeated questions
- Source document highlighting
- Conversation reset functionality
- Real-time processing indicators
- Error handling and user feedback

## 🛠️ Tech Stack

### Frontend
- **React 19** with functional components and hooks
- **Material-UI (MUI)** for component library
- **React Router** for navigation
- **React Flow** for mind map visualization
- **Framer Motion** for animations
- **Axios** for API communication

### Backend
- **FastAPI** for high-performance REST API
- **Google Gemini AI** for language processing
- **LangChain** for document processing and embeddings
- **FAISS** for vector similarity search
- **PyPDF2** for PDF text extraction
- **Uvicorn** as ASGI server

### AI & ML
- **Google Generative AI Embeddings** for semantic search
- **Conversational Retrieval Chain** for context-aware chat
- **Vector Store** for efficient document similarity matching
- **Custom prompt engineering** for accurate responses

## 📋 Prerequisites

1. **Python 3.8+** installed on your system
2. **Node.js 16+** and npm/yarn
3. **Google API Key** for Gemini AI
4. **Git** for version control

## 🚀 Quick Start

### 1. Clone and Setup
```bash
# Clone the repository
git clone <your-repo-url>
cd my-react-app

# Install Python dependencies
pip install -r requirements_api.txt

# Install Node.js dependencies
npm install
```

### 2. Environment Configuration
Create a `.env` file in the root directory:
```env
GOOGLE_API_KEY=your_google_gemini_api_key_here
GEMINI_MODEL=gemini-2.0-flash-exp
```

### 3. Start the Application
**Option A: Automatic Start (Windows)**
```bash
# Run the batch file to start both frontend and backend
start_app.bat
```

**Option B: Manual Start**
```bash
# Terminal 1: Start the FastAPI backend
python api_server.py

# Terminal 2: Start the React frontend
npm run dev
```

### 4. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 📖 How to Use

### Step 1: Upload PDFs
1. Navigate to the Chat Interface tab
2. Click "Choose Files" to select PDF documents
3. Click "Process PDFs" to extract and index content

### Step 2: Chat with Documents
1. Ask questions about your uploaded PDFs
2. Get intelligent answers based on document content
3. View source document references
4. Repeated questions get enhanced explanations

### Step 3: Generate Mind Maps
1. Enter an optional subject title
2. Click "Generate Mind Map"
3. Switch to the Mind Map tab to explore
4. Click nodes to view detailed content

### Step 4: Advanced Features
- **Reset Chat**: Clear conversation history
- **Source Documents**: Expand to see reference text
- **Enhanced Answers**: Ask similar questions for more detail

## 🔧 API Endpoints

### Core Endpoints
- `POST /api/process-pdfs` - Upload and process PDF files
- `POST /api/chat` - Send chat messages
- `POST /api/generate-mindmap` - Generate mind maps
- `POST /api/reset-conversation` - Reset chat history
- `GET /api/health` - Health check

### Request/Response Examples

**Chat Request:**
```json
{
  "message": "What are the main topics discussed in the document?"
}
```

**Chat Response:**
```json
{
  "response": "Based on the documents, the main topics include...",
  "source_documents": [
    {
      "id": 1,
      "content": "Relevant text excerpt...",
      "metadata": {}
    }
  ],
  "is_repeated_question": false,
  "repeat_count": 1
}
```

## 🎯 Project Structure

```
my-react-app/
├── src/
│   ├── components/         # Reusable UI components
│   ├── pages/
│   │   ├── ChatPDF.jsx    # Main chat interface
│   │   ├── MindMapPage.jsx # Mind map visualization
│   │   └── Home.jsx       # Landing page
│   ├── theme/             # Material-UI theme config
│   └── App.jsx           # Main app component
├── api_server.py         # FastAPI backend server
├── requirements_api.txt  # Python dependencies
├── package.json         # Node.js dependencies
├── start_app.bat       # Windows startup script
└── README.md          # This file
```

## 🤝 Integration with Original Streamlit App

This React application integrates all the core functionality from the original `chat_multiple_pdf` Streamlit app:

### Migrated Features:
- ✅ Multi-PDF text extraction
- ✅ Vector store creation with FAISS
- ✅ Google Gemini AI integration
- ✅ Conversational retrieval chain
- ✅ Question repetition detection
- ✅ Mind map generation
- ✅ Source document tracking
- ✅ Enhanced conversation memory

### Improvements:
- 🎨 Modern React UI with better UX
- 🚀 RESTful API architecture
- 📱 Responsive design
- 🔄 Better state management
- 📊 Interactive mind map visualization
- 🎯 Improved error handling

## 🐛 Troubleshooting

### Common Issues:

**Backend won't start:**
```bash
# Check Python dependencies
pip install -r requirements_api.txt

# Verify Google API key
echo $GOOGLE_API_KEY
```

**Frontend build errors:**
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**API connection issues:**
- Ensure backend is running on port 8000
- Check CORS settings in api_server.py
- Verify network firewalls

## 📝 Development Notes

### Key Design Decisions:
1. **FastAPI over Streamlit** for better API architecture
2. **React Flow** for interactive mind map visualization
3. **Material-UI** for consistent design system
4. **FAISS** for efficient vector similarity search
5. **Session state management** for conversation context

### Performance Considerations:
- PDF text extraction is optimized for large files
- Vector embeddings are cached for faster responses
- Mind map generation is rate-limited to prevent overload
- Frontend state is efficiently managed to prevent re-renders

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Google Gemini AI for powerful language processing
- LangChain for document processing framework
- Material-UI for beautiful React components
- React Flow for mind map visualization
- FastAPI for high-performance backend framework

---

**Made with ❤️ for intelligent document analysis and research**