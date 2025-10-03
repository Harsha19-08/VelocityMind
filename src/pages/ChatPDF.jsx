import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  TextField,
  Paper,
  Avatar,
  CircularProgress,
  Alert,
  IconButton,
  Chip,
  Divider,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  CloudUpload as CloudUploadIcon,
  Send as SendIcon,
  Delete as DeleteIcon,
  AttachFile as AttachFileIcon,
  SmartToy as BotIcon,
  Person as PersonIcon,
  Psychology as MindMapIcon,
  ExpandMore as ExpandMoreIcon,
  AccountTree as TreeIcon,
  Close as CloseIcon,
  Visibility as ViewIcon,
} from '@mui/icons-material';

const ChatPDF = () => {
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [processingFiles, setProcessingFiles] = useState(false);
  const [vectorStoreReady, setVectorStoreReady] = useState(false);
  const [error, setError] = useState('');
  const [tabValue, setTabValue] = useState(0);
  const [mindMap, setMindMap] = useState(null);
  const [generatingMindMap, setGeneratingMindMap] = useState(false);
  const [mindMapSubject, setMindMapSubject] = useState('');
  const [selectedNode, setSelectedNode] = useState(null);
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleFileUpload = async (event) => {
    const selectedFiles = Array.from(event.target.files);
    const pdfFiles = selectedFiles.filter(file => file.type === 'application/pdf');
    
    if (pdfFiles.length !== selectedFiles.length) {
      setError('Please select only PDF files');
      return;
    }

    setFiles(prevFiles => [...prevFiles, ...pdfFiles]);
    setError('');
  };

  const handleFileRemove = (index) => {
    setFiles(files.filter((_, i) => i !== index));
    if (files.length === 1) {
      setVectorStoreReady(false);
    }
  };

  const processFiles = async () => {
    if (files.length === 0) {
      setError('Please upload at least one PDF file');
      return;
    }

    setProcessingFiles(true);
    setError('');

    try {
      const formData = new FormData();
      files.forEach(file => {
        formData.append('files', file);
      });

      const response = await fetch('http://localhost:8000/api/process-pdfs', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        setVectorStoreReady(true);
        setMessages([{
          type: 'bot',
          content: `Successfully processed ${files.length} PDF file(s). You can now ask questions about the content!`,
          timestamp: new Date(),
        }]);
      } else {
        setError(result.error || 'Failed to process PDFs');
      }
    } catch (err) {
      console.error('Error processing PDFs:', err);
      setError('Error connecting to server. Please make sure the backend is running.');
    } finally {
      setProcessingFiles(false);
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim() || !vectorStoreReady) return;

    const userMessage = {
      type: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage.content,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        const botMessage = {
          type: 'bot',
          content: result.response,
          timestamp: new Date(),
          isRepeated: result.is_repeated_question,
          repeatCount: result.repeat_count,
          sourceDocuments: result.source_documents || [],
        };
        setMessages(prev => [...prev, botMessage]);
      } else {
        setError(result.detail || 'Failed to get response');
      }
    } catch (err) {
      console.error('Error in chat:', err);
      setError('Error connecting to server. Please make sure the backend is running on port 8000.');
    } finally {
      setLoading(false);
    }
  };

  const resetConversation = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/reset-conversation', {
        method: 'POST',
      });
      
      if (response.ok) {
        setMessages([]);
        setError('');
      }
    } catch (err) {
      console.error('Error resetting conversation:', err);
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSendMessage();
    }
  };

  const generateMindMap = async () => {
    if (!vectorStoreReady) {
      setError('Please process PDFs first before generating mind map');
      return;
    }

    setGeneratingMindMap(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8000/api/generate-mindmap', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          subject: mindMapSubject || 'Document Mind Map',
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setMindMap(result.mind_map);
        setTabValue(1); // Switch to mind map tab
      } else {
        setError(result.detail || 'Failed to generate mind map');
      }
    } catch (err) {
      console.error('Error generating mind map:', err);
      setError('Error connecting to server');
    } finally {
      setGeneratingMindMap(false);
    }
  };

  const renderMindMapNode = (node, depth = 0) => {
    const colors = [
      'linear-gradient(135deg, #007AFF 0%, #0056CC 100%)',
      'linear-gradient(135deg, #34C759 0%, #248A3D 100%)',
      'linear-gradient(135deg, #FF9500 0%, #CC7700 100%)',
      'linear-gradient(135deg, #FF3B30 0%, #CC2E26 100%)',
    ];

    return (
      <Box key={node.id} sx={{ mb: 2, ml: depth * 2 }}>
        <Card
          sx={{
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 2,
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              background: 'rgba(255, 255, 255, 0.12)',
              transform: 'translateY(-2px)',
            },
          }}
          onClick={() => setSelectedNode(node)}
        >
          <CardContent sx={{ p: 2 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                mb: 1,
              }}
            >
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: colors[depth % colors.length],
                  mr: 1,
                }}
              />
              <Typography
                variant="h6"
                sx={{
                  color: 'white',
                  fontSize: `${1.2 - depth * 0.1}rem`,
                  fontWeight: 600,
                }}
              >
                {node.title}
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '0.9rem',
              }}
            >
              {node.summary}
            </Typography>
          </CardContent>
        </Card>
        {node.children && node.children.map(child => renderMindMapNode(child, depth + 1))}
      </Box>
    );
  };

  const NodeDetailDialog = () => (
    <Dialog
      open={!!selectedNode}
      onClose={() => setSelectedNode(null)}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          background: 'rgba(26, 26, 26, 0.95)',
          backdropFilter: 'blur(30px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 3,
        },
      }}
    >
      <DialogTitle
        sx={{
          color: 'white',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" component="div">
            {selectedNode?.title}
          </Typography>
          <IconButton
            onClick={() => setSelectedNode(null)}
            sx={{ color: 'rgba(255, 255, 255, 0.7)' }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ color: 'white', pt: 3 }}>
        {selectedNode && (
          <Box>
            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.6 }}>
              {selectedNode.summary}
            </Typography>
            {mindMap?.articles?.[selectedNode.id] && (
              <Box>
                <Typography variant="h6" sx={{ mb: 2, color: '#34C759' }}>
                  Detailed Information
                </Typography>
                {mindMap.articles[selectedNode.id].sections?.map((section, index) => (
                  <Box key={index} sx={{ mb: 3 }}>
                    <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600, color: '#007AFF' }}>
                      {section.heading}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.6 }}>
                      {section.content}
                    </Typography>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        )}
      </DialogContent>
      <DialogActions sx={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', p: 3 }}>
        <Button
          onClick={() => setSelectedNode(null)}
          sx={{ color: '#007AFF' }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100vw',
        background: 'linear-gradient(180deg, #000000 0%, #0a0a0a 50%, #111111 100%)',
        color: 'white',
        pt: 10, // Account for header
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 50%, rgba(0, 122, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(52, 199, 89, 0.1) 0%, transparent 50%)',
          pointerEvents: 'none',
        },
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: 6,
          background: 'rgba(255, 255, 255, 0.02)',
          backdropFilter: 'blur(30px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          position: 'relative',
          zIndex: 1,
          width: '100%',
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '2rem', md: '3rem' },
            fontWeight: 700,
            background: 'linear-gradient(135deg, #007AFF 0%, #34C759 50%, #FF9500 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 2,
            letterSpacing: '-0.02em',
          }}
        >
          AI Research Assistant
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: 'rgba(255, 255, 255, 0.7)',
            maxWidth: '600px',
            mx: 'auto',
            fontWeight: 300,
            lineHeight: 1.6,
          }}
        >
          Upload your PDF documents and ask questions to get intelligent insights with mind mapping
        </Typography>
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          width: '100vw',
          height: '100%',
          px: 0,
          py: 3,
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Navigation Tabs */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            mb: 3,
            width: '100%',
          }}
        >
          <Paper
            sx={{
              width: 'fit-content',
              background: 'rgba(255, 255, 255, 0.03)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: 3,
              overflow: 'hidden',
            }}
          >
            <Tabs
              value={tabValue}
              onChange={(e, newValue) => setTabValue(newValue)}
              sx={{
                '& .MuiTabs-indicator': {
                  background: 'linear-gradient(135deg, #007AFF 0%, #0056CC 100%)',
                  height: 3,
                  borderRadius: '3px 3px 0 0',
                },
                '& .MuiTab-root': {
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontWeight: 500,
                  textTransform: 'none',
                  fontSize: '1rem',
                  minWidth: 180,
                  '&.Mui-selected': {
                    color: '#007AFF',
                  },
                },
              }}
            >
              <Tab
                icon={<BotIcon />}
                iconPosition="start"
                label="Chat Interface"
                sx={{ px: 3 }}
              />
              <Tab
                icon={<MindMapIcon />}
                iconPosition="start"
                label="Mind Map"
                sx={{ px: 3 }}
              />
            </Tabs>
          </Paper>
        </Box>

        {/* Tab Content */}
        {tabValue === 0 && (
          <Box
            sx={{
              width: '100%',
              px: { xs: 2, md: 3 },
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', lg: 'row' },
                gap: 3,
                width: '100%',
                maxWidth: '1400px',
                minHeight: 'calc(100vh - 300px)',
              }}
            >
            {/* File Upload Section */}
            <Paper
              sx={{
                width: { xs: '100%', lg: '350px' },
                p: 3,
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(30px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 3,
                height: 'fit-content',
                position: 'sticky',
                top: 20,
              }}
            >
              <Typography variant="h6" sx={{ mb: 3, color: 'white', fontWeight: 600 }}>
                Upload Documents
              </Typography>

              <input
                type="file"
                multiple
                accept=".pdf"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
                ref={fileInputRef}
              />

              <Button
                variant="outlined"
                fullWidth
                startIcon={<CloudUploadIcon />}
                onClick={() => fileInputRef.current?.click()}
                sx={{
                  mb: 2,
                  py: 1.5,
                  borderColor: 'rgba(0, 122, 255, 0.3)',
                  color: '#007AFF',
                  background: 'rgba(0, 122, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: 2,
                  '&:hover': {
                    borderColor: '#007AFF',
                    background: 'rgba(0, 122, 255, 0.1)',
                  },
                }}
              >
                Select PDF Files
              </Button>

              {files.length > 0 && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle2" sx={{ mb: 2, color: 'rgba(255, 255, 255, 0.7)' }}>
                    Selected Files ({files.length}):
                  </Typography>
                  <Box sx={{ maxHeight: '150px', overflowY: 'auto' }}>
                    {files.map((file, index) => (
                      <Chip
                        key={index}
                        label={file.name}
                        onDelete={() => handleFileRemove(index)}
                        deleteIcon={<DeleteIcon />}
                        sx={{
                          m: 0.5,
                          background: 'rgba(0, 122, 255, 0.15)',
                          color: 'white',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(0, 122, 255, 0.3)',
                          '& .MuiChip-deleteIcon': {
                            color: 'rgba(255, 255, 255, 0.7)',
                          },
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              )}

              <Button
                variant="contained"
                fullWidth
                onClick={processFiles}
                disabled={files.length === 0 || processingFiles}
                startIcon={processingFiles ? <CircularProgress size={20} /> : <AttachFileIcon />}
                sx={{
                  py: 1.5,
                  mb: 2,
                  background: 'linear-gradient(135deg, #007AFF 0%, #0056CC 100%)',
                  borderRadius: 2,
                  fontWeight: 600,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #0056CC 0%, #003d99 100%)',
                  },
                  '&:disabled': {
                    background: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                {processingFiles ? 'Processing...' : 'Process PDFs'}
              </Button>

              {vectorStoreReady && (
                <>
                  <Alert
                    severity="success"
                    sx={{
                      mb: 2,
                      background: 'rgba(52, 199, 89, 0.1)',
                      color: '#34C759',
                      border: '1px solid rgba(52, 199, 89, 0.3)',
                      borderRadius: 2,
                    }}
                  >
                    PDFs processed successfully!
                  </Alert>

                  <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.1)' }} />

                  <Typography variant="subtitle2" sx={{ mb: 2, color: 'rgba(255, 255, 255, 0.7)' }}>
                    Mind Map Subject (optional):
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={mindMapSubject}
                    onChange={(e) => setMindMapSubject(e.target.value)}
                    placeholder="e.g., Research Topics, Document Summary"
                    sx={{
                      mb: 2,
                      '& .MuiOutlinedInput-root': {
                        color: 'white',
                        background: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: 2,
                        '& fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.2)',
                        },
                        '&:hover fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.3)',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#007AFF',
                        },
                      },
                      '& .MuiInputBase-input::placeholder': {
                        color: 'rgba(255, 255, 255, 0.5)',
                      },
                    }}
                  />
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={generatingMindMap ? <CircularProgress size={20} /> : <MindMapIcon />}
                    onClick={generateMindMap}
                    disabled={generatingMindMap}
                    sx={{
                      py: 1.5,
                      borderColor: 'rgba(52, 199, 89, 0.3)',
                      color: '#34C759',
                      background: 'rgba(52, 199, 89, 0.05)',
                      borderRadius: 2,
                      '&:hover': {
                        borderColor: '#34C759',
                        background: 'rgba(52, 199, 89, 0.1)',
                      },
                    }}
                  >
                    {generatingMindMap ? 'Generating...' : 'Generate Mind Map'}
                  </Button>
                </>
              )}
            </Paper>

            {/* Chat Section */}
            <Paper
              sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(30px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 3,
                overflow: 'hidden',
              }}
            >
              {/* Chat Header */}
              <Box
                sx={{
                  p: 3,
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  background: 'rgba(0, 122, 255, 0.05)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Box>
                  <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>
                    Chat with your Documents
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)', mt: 0.5 }}>
                    Ask questions about your uploaded PDFs and get intelligent answers
                  </Typography>
                </Box>
                {messages.length > 0 && (
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={resetConversation}
                    startIcon={<DeleteIcon />}
                    sx={{
                      borderColor: 'rgba(255, 59, 48, 0.3)',
                      color: '#FF3B30',
                      '&:hover': {
                        borderColor: '#FF3B30',
                        background: 'rgba(255, 59, 48, 0.1)',
                      },
                    }}
                  >
                    Reset Chat
                  </Button>
                )}
              </Box>

              {/* Messages Area */}
              <Box
                sx={{
                  flex: 1,
                  p: 3,
                  overflowY: 'auto',
                  minHeight: '500px',
                  background: 'rgba(0, 0, 0, 0.2)',
                }}
              >
                {messages.length === 0 ? (
                  <Box
                    sx={{
                      textAlign: 'center',
                      py: 8,
                      color: 'rgba(255, 255, 255, 0.5)',
                    }}
                  >
                    <BotIcon sx={{ fontSize: 80, mb: 3, opacity: 0.3 }} />
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      Ready to chat with your documents
                    </Typography>
                    <Typography variant="body2" sx={{ maxWidth: 400, mx: 'auto' }}>
                      Upload and process your PDFs, then start asking questions to get intelligent insights
                    </Typography>
                  </Box>
                ) : (
                  messages.map((message, index) => (
                    <Box key={index}>
                      <Box
                        sx={{
                          display: 'flex',
                          mb: 1,
                          alignItems: 'flex-start',
                          justifyContent: message.type === 'user' ? 'flex-end' : 'flex-start',
                          animation: 'fadeIn 0.5s ease-in',
                          '@keyframes fadeIn': {
                            from: { opacity: 0, transform: 'translateY(10px)' },
                            to: { opacity: 1, transform: 'translateY(0)' },
                          },
                        }}
                      >
                        {message.type === 'bot' && (
                          <Avatar
                            sx={{
                              mr: 2,
                              background: 'linear-gradient(135deg, #007AFF 0%, #0056CC 100%)',
                              border: '2px solid rgba(0, 122, 255, 0.3)',
                            }}
                          >
                            <BotIcon />
                          </Avatar>
                        )}
                        <Paper
                          sx={{
                            p: 3,
                            maxWidth: '80%',
                            background: message.type === 'user' 
                              ? 'linear-gradient(135deg, #007AFF 0%, #0056CC 100%)'
                              : 'rgba(255, 255, 255, 0.08)',
                            color: 'white',
                            borderRadius: 3,
                            backdropFilter: 'blur(20px)',
                            border: message.type === 'user' ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                            boxShadow: message.type === 'user' 
                              ? '0 8px 32px rgba(0, 122, 255, 0.3)'
                              : '0 8px 32px rgba(0, 0, 0, 0.3)',
                          }}
                        >
                          {/* Repeat indicator for bot messages */}
                          {message.type === 'bot' && message.isRepeated && message.repeatCount > 1 && (
                            <Box sx={{ mb: 2 }}>
                              <Chip
                                size="small"
                                label={`Enhanced answer (asked ${message.repeatCount} times)`}
                                sx={{
                                  background: 'rgba(255, 149, 0, 0.2)',
                                  color: '#FF9500',
                                  fontSize: '0.75rem',
                                }}
                              />
                            </Box>
                          )}
                          
                          <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
                            {message.content}
                          </Typography>
                          
                          {/* Source documents for bot messages */}
                          {message.type === 'bot' && message.sourceDocuments && message.sourceDocuments.length > 0 && (
                            <Box sx={{ mt: 2 }}>
                              <Accordion
                                sx={{
                                  background: 'rgba(255, 255, 255, 0.05)',
                                  '&:before': { display: 'none' },
                                }}
                              >
                                <AccordionSummary
                                  expandIcon={<ExpandMoreIcon sx={{ color: 'white' }} />}
                                  sx={{ minHeight: 40 }}
                                >
                                  <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                                    📄 Source Documents ({message.sourceDocuments.length})
                                  </Typography>
                                </AccordionSummary>
                                <AccordionDetails sx={{ pt: 0 }}>
                                  {message.sourceDocuments.map((doc, docIndex) => (
                                    <Paper
                                      key={docIndex}
                                      sx={{
                                        p: 2,
                                        mb: 1,
                                        background: 'rgba(255, 255, 255, 0.03)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: 1,
                                      }}
                                    >
                                      <Typography 
                                        variant="caption" 
                                        sx={{ 
                                          color: '#34C759',
                                          fontWeight: 600,
                                          display: 'block',
                                          mb: 1,
                                        }}
                                      >
                                        Source {doc.id}
                                      </Typography>
                                      <Typography 
                                        variant="body2" 
                                        sx={{ 
                                          color: 'rgba(255, 255, 255, 0.8)',
                                          fontSize: '0.85rem',
                                          lineHeight: 1.4,
                                        }}
                                      >
                                        {doc.content}
                                      </Typography>
                                    </Paper>
                                  ))}
                                </AccordionDetails>
                              </Accordion>
                            </Box>
                          )}
                        </Paper>
                        {message.type === 'user' && (
                          <Avatar
                            sx={{
                              ml: 2,
                              background: 'rgba(255, 255, 255, 0.1)',
                              border: '2px solid rgba(255, 255, 255, 0.2)',
                            }}
                          >
                            <PersonIcon />
                          </Avatar>
                        )}
                      </Box>
                      
                      {/* Timestamp */}
                      <Box sx={{ 
                        display: 'flex', 
                        justifyContent: message.type === 'user' ? 'flex-end' : 'flex-start',
                        mb: 3,
                        pl: message.type === 'bot' ? 7 : 0,
                        pr: message.type === 'user' ? 7 : 0,
                      }}>
                        <Typography 
                          variant="caption" 
                          sx={{ 
                            color: 'rgba(255, 255, 255, 0.4)',
                            fontSize: '0.7rem',
                          }}
                        >
                          {message.timestamp.toLocaleTimeString()}
                        </Typography>
                      </Box>
                    </Box>
                  ))
                )}
                {loading && (
                  <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: 3 }}>
                    <Avatar
                      sx={{
                        mr: 2,
                        background: 'linear-gradient(135deg, #007AFF 0%, #0056CC 100%)',
                        border: '2px solid rgba(0, 122, 255, 0.3)',
                      }}
                    >
                      <BotIcon />
                    </Avatar>
                    <Paper
                      sx={{
                        p: 3,
                        background: 'rgba(255, 255, 255, 0.08)',
                        borderRadius: 3,
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                      }}
                    >
                      <CircularProgress size={20} sx={{ color: '#007AFF' }} />
                      <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                        Thinking...
                      </Typography>
                    </Paper>
                  </Box>
                )}
                <div ref={messagesEndRef} />
              </Box>

              {/* Input Area */}
              <Box
                sx={{
                  p: 3,
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  background: 'rgba(0, 0, 0, 0.2)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
                  <TextField
                    fullWidth
                    multiline
                    maxRows={4}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={vectorStoreReady ? "Ask a question about your PDFs..." : "Please process PDFs first"}
                    disabled={!vectorStoreReady || loading}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: 'white',
                        background: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: 3,
                        backdropFilter: 'blur(10px)',
                        '& fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.2)',
                        },
                        '&:hover fieldset': {
                          borderColor: 'rgba(0, 122, 255, 0.5)',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#007AFF',
                        },
                      },
                      '& .MuiInputBase-input::placeholder': {
                        color: 'rgba(255, 255, 255, 0.5)',
                      },
                    }}
                  />
                  <IconButton
                    onClick={handleSendMessage}
                    disabled={!input.trim() || !vectorStoreReady || loading}
                    sx={{
                      background: 'linear-gradient(135deg, #007AFF 0%, #0056CC 100%)',
                      color: 'white',
                      borderRadius: 2,
                      width: 56,
                      height: 56,
                      '&:hover': {
                        background: 'linear-gradient(135deg, #0056CC 0%, #003d99 100%)',
                      },
                      '&:disabled': {
                        background: 'rgba(255, 255, 255, 0.1)',
                      },
                    }}
                  >
                    <SendIcon />
                  </IconButton>
                </Box>
              </Box>
            </Paper>
            </Box>
          </Box>
        )}

        {/* Mind Map Tab */}
        {tabValue === 1 && (
          <Box
            sx={{
              width: '100%',
              px: { xs: 2, md: 3 },
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Box
              sx={{
                width: '100%',
                maxWidth: '1400px',
                minHeight: 'calc(100vh - 300px)',
              }}
            >
            {!mindMap ? (
              <Paper
                sx={{
                  p: 6,
                  textAlign: 'center',
                  background: 'rgba(255, 255, 255, 0.03)',
                  backdropFilter: 'blur(30px)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 3,
                }}
              >
                <TreeIcon sx={{ fontSize: 80, mb: 3, color: 'rgba(255, 255, 255, 0.3)' }} />
                <Typography variant="h5" sx={{ mb: 2, color: 'white' }}>
                  No Mind Map Generated
                </Typography>
                <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.6)', mb: 4 }}>
                  Upload and process your PDFs, then generate a mind map to visualize the content structure
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Button
                    variant="outlined"
                    startIcon={<MindMapIcon />}
                    onClick={() => setTabValue(0)}
                    sx={{
                      borderColor: 'rgba(0, 122, 255, 0.3)',
                      color: '#007AFF',
                      '&:hover': {
                        borderColor: '#007AFF',
                        background: 'rgba(0, 122, 255, 0.1)',
                      },
                    }}
                  >
                    Go to Chat Tab
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<ViewIcon />}
                    onClick={() => navigate('/mindmap')}
                    sx={{
                      background: 'linear-gradient(135deg, #34C759 0%, #248A3D 100%)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #248A3D 0%, #1a5a2e 100%)',
                      },
                    }}
                  >
                    View Advanced Mind Map
                  </Button>
                </Box>
              </Paper>
            ) : (
              <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                  <Paper
                    sx={{
                      p: 3,
                      background: 'rgba(255, 255, 255, 0.03)',
                      backdropFilter: 'blur(30px)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: 3,
                      maxHeight: '80vh',
                      overflowY: 'auto',
                    }}
                  >
                    <Typography variant="h5" sx={{ mb: 3, color: 'white', fontWeight: 600 }}>
                      {mindMap.title}
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 4, color: 'rgba(255, 255, 255, 0.7)' }}>
                      {mindMap.description}
                    </Typography>
                    {mindMap.nodes?.map(node => renderMindMapNode(node))}
                  </Paper>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Paper
                    sx={{
                      p: 3,
                      background: 'rgba(255, 255, 255, 0.03)',
                      backdropFilter: 'blur(30px)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: 3,
                      position: 'sticky',
                      top: 20,
                    }}
                  >
                    <Typography variant="h6" sx={{ mb: 2, color: 'white' }}>
                      Mind Map Details
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)', mb: 3 }}>
                      Click on any node to view detailed information. The mind map shows the hierarchical structure of your document content.
                    </Typography>
                    <Button
                      variant="contained"
                      fullWidth
                      startIcon={<ViewIcon />}
                      onClick={() => navigate('/mindmap')}
                      sx={{
                        background: 'linear-gradient(135deg, #34C759 0%, #248A3D 100%)',
                        py: 1.5,
                        '&:hover': {
                          background: 'linear-gradient(135deg, #248A3D 0%, #1a5a2e 100%)',
                        },
                      }}
                    >
                      Open Advanced Mind Map
                    </Button>
                  </Paper>
                </Grid>
              </Grid>
            )}
            </Box>
          </Box>
        )}
      </Box>

      {/* Node Detail Dialog */}
      <NodeDetailDialog />

      {/* Error Alert */}
      {error && (
        <Alert
          severity="error"
          onClose={() => setError('')}
          sx={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            background: 'rgba(244, 67, 54, 0.1)',
            color: '#f44336',
            border: '1px solid rgba(244, 67, 54, 0.3)',
            backdropFilter: 'blur(20px)',
            borderRadius: 2,
            zIndex: 9999,
          }}
        >
          {error}
        </Alert>
      )}
    </Box>
  );
};

export default ChatPDF;