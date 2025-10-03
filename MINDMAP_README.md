# AI-Powered Dynamic Mind Map Generator

## Overview
This application transforms your PDF documents into interactive, intelligent mind maps using advanced AI processing. Upload multiple PDFs and automatically generate hierarchical topic structures with detailed content organization.

## 🚀 Key Features

### 1. **Dynamic PDF Processing**
- Upload multiple PDF files simultaneously
- Automatic text extraction and processing
- Intelligent content analysis using Google Gemini AI
- Support for complex document structures

### 2. **AI-Generated Mind Maps**
- Automatic topic and subtopic extraction
- Hierarchical content organization (up to 4 levels deep)
- Smart content categorization and clustering
- Progress tracking and completion metrics

### 3. **Interactive Visualization**
- Modern ReactFlow-based mind map interface
- Compact, rectangular node design
- Smooth animations and transitions
- Zoom, pan, and navigation controls

### 4. **Enhanced UI Components**
- Shadcn UI integrated custom nodes
- Material-UI based control panels
- Glass morphism design effects
- Responsive layout with dark theme

### 5. **Real-time Content Management**
- Dynamic content loading from PDFs
- Expandable node details
- Centered content layout with gradient borders
- Interactive progress indicators

## 🏗️ Architecture

### Frontend (React + Vite)
- **ReactFlow**: Mind map visualization
- **Material-UI**: Control panels and UI components
- **Shadcn UI**: Enhanced node components
- **Framer Motion**: Smooth animations
- **Tailwind CSS**: Styling framework

### Backend (FastAPI + Python)
- **FastAPI**: RESTful API server
- **LangChain**: Document processing pipeline
- **Google Gemini AI**: Content analysis and structuring
- **FAISS**: Vector storage for similarity search
- **PyPDF2**: PDF text extraction

## 📋 Prerequisites

1. **Node.js** (v18 or higher)
2. **Python** (v3.8 or higher)
3. **Google Gemini API Key**
4. **Git** (for cloning)

## 🛠️ Installation & Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd my-react-app
```

### 2. Backend Setup
```bash
# Install Python dependencies
pip install -r requirements_api.txt

# Create .env file with your API key
echo "GOOGLE_API_KEY=your_gemini_api_key_here" > .env
echo "GEMINI_MODEL=models/gemini-2.5-flash" >> .env
```

### 3. Frontend Setup
```bash
# Install Node.js dependencies
npm install

# Install Shadcn UI components (if not already installed)
npx shadcn@latest add card badge progress button
```

### 4. Environment Configuration
Create a `.env` file in the root directory:
```env
GOOGLE_API_KEY=your_actual_gemini_api_key
GEMINI_MODEL=models/gemini-2.5-flash
```

## 🚀 Running the Application

### Option 1: Using the Startup Script (Windows)
```bash
# Double-click or run:
start_mindmap_app.bat
```

### Option 2: Manual Startup
```bash
# Terminal 1 - Backend
python api_server.py

# Terminal 2 - Frontend
npm run dev
```

### Option 3: Individual Components
```bash
# Backend only (port 8000)
uvicorn api_server:app --reload --host 0.0.0.0 --port 8000

# Frontend only (port 5173)
npm run dev
```

## 📖 Usage Guide

### 1. **Upload PDFs**
- Click "Upload PDFs" button
- Select one or multiple PDF files
- Optionally enter a subject/topic name
- Click "Process PDFs" to extract content

### 2. **Generate Mind Map**
- After processing, click "Generate Mind Map"
- AI will analyze content and create hierarchical structure
- Wait for generation to complete (may take 30-60 seconds)

### 3. **Explore Mind Map**
- Navigate using mouse/trackpad (zoom, pan, drag)
- Click nodes to select and view details
- Use the left panel to browse all topics
- Expand/collapse topic details as needed

### 4. **Interactive Features**
- **Zoom Controls**: Use mouse wheel or control buttons
- **Node Selection**: Click nodes to highlight and explore
- **Progress Tracking**: View completion percentages
- **Content Details**: Expand nodes for full content
- **Topic Navigation**: Use left panel for structured browsing

## 🎯 Mind Map Generation Process

### 1. **Content Analysis**
- Extract text from all uploaded PDFs
- Clean and normalize text content
- Split into manageable chunks for processing

### 2. **AI Processing**
- Send content to Google Gemini AI
- Generate hierarchical topic structure
- Create detailed article content for each topic
- Assign progress metrics and categorization

### 3. **Visualization**
- Convert AI output to ReactFlow nodes
- Position nodes in hierarchical layout
- Create connections between related topics
- Apply visual styling and animations

### 4. **Interactive Features**
- Enable node selection and highlighting
- Provide detailed content in expandable format
- Support zoom, pan, and navigation controls

## 🔧 Technical Details

### API Endpoints

#### POST `/api/process-pdfs`
- Upload and process PDF files
- Extract text content for AI analysis
- Create vector embeddings for search

#### POST `/api/generate-mindmap`
- Generate AI-powered mind map structure
- Convert content into hierarchical topics
- Return structured JSON for visualization

#### POST `/api/chat`
- Chat with processed PDF content
- Ask questions about uploaded documents
- Get contextual responses from AI

### Mind Map Schema
```json
{
  "title": "Document Title",
  "description": "Overview of content",
  "nodes": [
    {
      "id": "unique_id",
      "title": "Topic Title",
      "summary": "Brief description",
      "children": [...]
    }
  ],
  "articles": {
    "node_id": {
      "title": "Detailed Title",
      "sections": [
        {"heading": "Section", "content": "Content"}
      ]
    }
  }
}
```

## 🎨 Customization Options

### Node Styling
- Modify `CustomNode` component for different appearances
- Adjust colors, sizes, and animations in component styles
- Change progress bar styles and indicators

### Layout Configuration
- Adjust node positioning in `createNodesFromCourseData`
- Modify spacing, hierarchy levels, and connections
- Customize edge styles and animations

### AI Behavior
- Modify prompts in `MIND_MAP_SCHEMA_DOC`
- Adjust content analysis parameters
- Change topic extraction rules

## 🐛 Troubleshooting

### Common Issues

1. **Backend Not Starting**
   - Check Python dependencies: `pip install -r requirements_api.txt`
   - Verify Google API key in `.env` file
   - Ensure port 8000 is available

2. **Frontend Build Errors**
   - Run `npm install` to update dependencies
   - Check Node.js version (requires v18+)
   - Clear cache: `npm run dev --force`

3. **Mind Map Not Generating**
   - Verify PDFs contain extractable text
   - Check network connection to Google AI
   - Ensure backend is running on port 8000

4. **Upload Issues**
   - Only PDF files are supported
   - Check file size limits (default: 16MB per file)
   - Ensure files are not corrupted

### Error Messages

- **"Please upload and process PDFs first"**: Upload files before generating mind map
- **"Error connecting to server"**: Check if backend is running
- **"Failed to extract text"**: PDFs may be image-based or corrupted
- **"API key not configured"**: Add GOOGLE_API_KEY to .env file

## 📊 Performance Optimization

### Large Documents
- Split large PDFs into smaller files for better processing
- Use specific subjects to focus content analysis
- Clear cache between sessions for memory management

### Network Optimization
- Local development: Both frontend/backend on same machine
- Production: Consider API rate limiting and caching
- Large files: Implement chunked upload for better UX

## 🔒 Security Considerations

- **API Key Protection**: Never commit .env files to version control
- **File Validation**: Only PDF files are accepted
- **Content Filtering**: Sensitive documents processed locally
- **Network Security**: Use HTTPS in production environments

## 🚀 Future Enhancements

### Planned Features
- Export mind maps to various formats (PNG, SVG, PDF)
- Save/load mind map configurations
- Collaborative editing and sharing
- Integration with cloud storage services
- Advanced topic clustering algorithms

### Technical Roadmap
- WebSocket support for real-time updates
- Progressive Web App (PWA) capabilities
- Mobile-responsive design improvements
- Offline processing capabilities
- Multi-language support

## 📄 License & Credits

This project uses several open-source libraries:
- ReactFlow for mind map visualization
- Material-UI for component library
- Shadcn UI for enhanced components
- LangChain for document processing
- Google Gemini AI for content analysis

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit Pull Request

---

**Happy Mind Mapping! 🧠✨**