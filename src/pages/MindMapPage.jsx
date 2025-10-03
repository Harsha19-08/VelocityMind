import React, { useState, useCallback, useEffect, useRef } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  ReactFlowProvider,
  Handle,
  Position,
} from 'reactflow';
import { PlusIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Button as MuiButton,
  Chip,
  LinearProgress,
  IconButton,
  Avatar,
  Stack,
  CircularProgress,
  Alert,
  Snackbar,
  TextField,
} from '@mui/material';
import {
  ArrowBack,
  ContentCopy,
  Highlight,
  Summarize,
  CloudUpload as CloudUploadIcon,
  Delete as DeleteIcon,
  Psychology as MindMapIcon,
} from '@mui/icons-material';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import 'reactflow/dist/style.css';

// Custom Node Component - Simplified for mind map
const CustomNode = ({ data, selected }) => {
  return (
    <div className="relative group">
      <Handle 
        type="target" 
        position={Position.Top} 
        className="!w-3 !h-3 !bg-gradient-to-r !from-blue-500 !to-purple-500 !border-2 !border-white !shadow-lg !opacity-0 group-hover:!opacity-100 !transition-all !duration-300" 
      />
      
      <Card 
        className={cn(
          "!min-w-[140px] !max-w-[180px] !transition-all !duration-300 !ease-out",
          "!backdrop-blur-lg !border-2 !shadow-lg !rounded-lg",
          "!relative !overflow-hidden",
          selected 
            ? "!border-blue-400 !shadow-blue-400/50 !scale-105 !z-20" 
            : "!border-slate-500/60 hover:!border-blue-400/80 hover:!shadow-lg hover:!scale-102",
          "hover:!shadow-blue-500/30 !cursor-pointer"
        )}
        style={{
          background: selected 
            ? 'linear-gradient(145deg, rgba(30, 58, 138, 0.95) 0%, rgba(15, 23, 42, 0.98) 50%, rgba(0, 0, 0, 0.99) 100%)'
            : 'linear-gradient(145deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.98) 50%, rgba(0, 0, 0, 0.99) 100%)',
          backdropFilter: 'blur(20px)',
          border: selected 
            ? '2px solid rgba(59, 130, 246, 0.8)'
            : '2px solid rgba(100, 116, 139, 0.6)',
          boxShadow: selected 
            ? '0 0 20px rgba(59, 130, 246, 0.5), 0 8px 20px rgba(0, 0, 0, 0.6)'
            : '0 4px 15px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.2)',
          minWidth: '140px',
          maxWidth: '180px',
          height: 'auto'
        }}
      >
        <CardHeader className="!p-3 !relative !z-10 !text-center">
          <div className="flex flex-col items-center gap-2">
            {/* Title Section - Only title, no content */}
            <CardTitle 
              className="!text-white !font-bold !text-sm !leading-tight !text-center"
              style={{
                color: '#ffffff',
                fontSize: '13px',
                fontWeight: '600',
                lineHeight: '1.3',
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.8)',
                textAlign: 'center'
              }}
            >
              {data.title}
            </CardTitle>
            
            {/* Type Badge - Smaller */}
            {data.type && (
              <Badge 
                className="!inline-flex !items-center !px-2 !py-1 !rounded-md !text-xs !font-semibold"
                style={{
                  background: data.type === 'Core Topic' ? 'rgba(59, 130, 246, 0.3)' :
                             data.type === 'Subtopic' ? 'rgba(16, 185, 129, 0.3)' :
                             'rgba(245, 158, 11, 0.3)',
                  color: data.type === 'Core Topic' ? '#60a5fa' :
                         data.type === 'Subtopic' ? '#34d399' :
                         '#fbbf24',
                  border: `1px solid ${data.type === 'Core Topic' ? 'rgba(59, 130, 246, 0.5)' :
                         data.type === 'Subtopic' ? 'rgba(16, 185, 129, 0.5)' :
                         'rgba(245, 158, 11, 0.5)'}`,
                  fontSize: '9px',
                  fontWeight: '600'
                }}
              >
                {data.type}
              </Badge>
            )}
          </div>
        </CardHeader>
        
        {/* Connection Points */}
        <div 
          className="absolute -right-1.5 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
          style={{
            width: '10px',
            height: '10px',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            borderRadius: '50%',
            border: '2px solid rgba(15, 23, 42, 0.9)',
            boxShadow: '0 0 6px rgba(59, 130, 246, 0.6)'
          }}
        />
        <div 
          className="absolute -left-1.5 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
          style={{
            width: '10px',
            height: '10px',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            borderRadius: '50%',
            border: '2px solid rgba(15, 23, 42, 0.9)',
            boxShadow: '0 0 6px rgba(59, 130, 246, 0.6)'
          }}
        />
      </Card>
      
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="!w-3 !h-3 !bg-gradient-to-r !from-blue-500 !to-purple-500 !border-2 !border-white !shadow-lg !opacity-0 group-hover:!opacity-100 !transition-all !duration-300" 
      />
    </div>
  );
};

// Content Detail Panel for right side (exact from reference image)
const ContentDetailPanel = ({ selectedNode }) => {
  if (!selectedNode) {
    return (
      <Box sx={{ 
        height: '100%',
        background: 'rgba(15, 23, 42, 0.9)',
        border: '1px solid rgba(100, 116, 139, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        p: 3
      }}>
        {/* Header like selected state */}
        <Box sx={{ 
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          p: 2, 
          borderBottom: '1px solid rgba(100, 116, 139, 0.2)',
          background: 'rgba(30, 41, 59, 0.4)'
        }}>
          <Typography variant="h6" sx={{ 
            color: '#60a5fa', 
            fontWeight: 600,
            fontSize: '1.1rem'
          }}>
            Content Details
          </Typography>
        </Box>
        
        <MindMapIcon sx={{ fontSize: 48, color: 'rgba(255, 255, 255, 0.3)', mb: 2 }} />
        <Typography variant="body2" sx={{ 
          color: 'rgba(255, 255, 255, 0.5)',
          textAlign: 'center'
        }}>
          Click on a mind map node to view detailed content
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      background: 'rgba(15, 23, 42, 0.9)',
      border: '1px solid rgba(100, 116, 139, 0.2)'
    }}>
      {/* Header - Exact from image */}
      <Box sx={{ 
        p: 2, 
        borderBottom: '1px solid rgba(100, 116, 139, 0.2)',
        background: 'rgba(30, 41, 59, 0.4)'
      }}>
        <Typography variant="h6" sx={{ 
          color: '#60a5fa', 
          fontWeight: 600,
          fontSize: '1.1rem'
        }}>
          Content Details
        </Typography>
      </Box>

      {/* Content Header Section - Exact from image */}
      <Box sx={{ 
        p: 3, 
        borderBottom: '1px solid rgba(100, 116, 139, 0.2)',
        background: 'rgba(20, 30, 48, 0.6)'
      }}>
        <Typography variant="h4" sx={{ 
          color: 'white', 
          fontWeight: 600,
          mb: 2,
          fontSize: '1.5rem',
          lineHeight: 1.2
        }}>
          {selectedNode.title}
        </Typography>
        
        <Typography variant="h6" sx={{ 
          color: '#60a5fa', 
          fontWeight: 500,
          mb: 2,
          fontSize: '1.1rem'
        }}>
          {selectedNode.subtitle || 'Foundation Concepts'}
        </Typography>
        
        <Chip 
          label={selectedNode.type}
          sx={{
            background: selectedNode.type === 'Core Topic' ? 'rgba(59, 130, 246, 0.2)' :
                       selectedNode.type === 'Subtopic' ? 'rgba(16, 185, 129, 0.2)' :
                       'rgba(245, 158, 11, 0.2)',
            color: selectedNode.type === 'Core Topic' ? '#60a5fa' :
                   selectedNode.type === 'Subtopic' ? '#34d399' :
                   '#fbbf24',
            border: `1px solid ${selectedNode.type === 'Core Topic' ? 'rgba(59, 130, 246, 0.5)' :
                   selectedNode.type === 'Subtopic' ? 'rgba(16, 185, 129, 0.5)' :
                   'rgba(245, 158, 11, 0.5)'}`,
            fontSize: '0.8rem',
            fontWeight: 600,
            px: 2,
            py: 0.5
          }}
        />
      </Box>

      {/* Progress Section - Exact from image */}
      <Box sx={{ 
        p: 3, 
        borderBottom: '1px solid rgba(100, 116, 139, 0.2)',
        background: 'rgba(15, 23, 42, 0.8)'
      }}>
        <Typography variant="subtitle1" sx={{ 
          color: 'white', 
          fontWeight: 600,
          mb: 2,
          fontSize: '1rem'
        }}>
          Progress
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
          <LinearProgress
            variant="determinate"
            value={selectedNode.progress || 0}
            sx={{
              flex: 1,
              height: 8,
              borderRadius: 4,
              backgroundColor: 'rgba(100, 116, 139, 0.3)',
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
                background: '#60a5fa'
              }
            }}
          />
          <Typography variant="h6" sx={{ 
            color: '#60a5fa', 
            fontWeight: 600,
            fontSize: '1.2rem',
            minWidth: '50px'
          }}>
            {selectedNode.progress || 0}%
          </Typography>
        </Box>
      </Box>

      {/* Main Content Section - Scrollable */}
      <Box sx={{ 
        flex: 1, 
        overflow: 'auto',
        background: 'rgba(15, 23, 42, 0.6)'
      }}>
        <Box sx={{ p: 3 }}>
          <Typography variant="body1" sx={{ 
            color: 'rgba(255, 255, 255, 0.9)',
            lineHeight: 1.6,
            fontSize: '0.95rem',
            mb: 4
          }}>
            {selectedNode.content || `Data communication is the process of exchanging data between two or more devices through a transmission medium. It involves the transmission of digital or analog signals over various types of media such as copper wires, fiber optic cables, or wireless channels.`}
          </Typography>
        </Box>
        
        {/* Action Buttons Section - Exact from image */}
        <Box sx={{ p: 3, pt: 0 }}>
          <Stack spacing={2}>
            <MuiButton
              variant="outlined"
              startIcon={<ContentCopy sx={{ fontSize: '1rem' }} />}
              fullWidth
              sx={{
                borderColor: 'rgba(255, 255, 255, 0.3)',
                color: 'white',
                py: 1.2,
                fontSize: '0.9rem',
                fontWeight: 500,
                textTransform: 'none',
                '&:hover': {
                  borderColor: '#60a5fa',
                  backgroundColor: 'rgba(96, 165, 250, 0.1)',
                  color: '#60a5fa'
                }
              }}
            >
              Copy Content
            </MuiButton>
            
            <MuiButton
              variant="outlined"
              startIcon={<Highlight sx={{ fontSize: '1rem' }} />}
              fullWidth
              sx={{
                borderColor: 'rgba(34, 197, 94, 0.5)',
                color: '#22c55e',
                py: 1.2,
                fontSize: '0.9rem',
                fontWeight: 500,
                textTransform: 'none',
                '&:hover': {
                  borderColor: '#22c55e',
                  backgroundColor: 'rgba(34, 197, 94, 0.1)'
                }
              }}
            >
              Highlight Section
            </MuiButton>
            
            <MuiButton
              variant="outlined"
              startIcon={<Summarize sx={{ fontSize: '1rem' }} />}
              fullWidth
              sx={{
                borderColor: 'rgba(168, 85, 247, 0.5)',
                color: '#a855f7',
                py: 1.2,
                fontSize: '0.9rem',
                fontWeight: 500,
                textTransform: 'none',
                '&:hover': {
                  borderColor: '#a855f7',
                  backgroundColor: 'rgba(168, 85, 247, 0.1)'
                }
              }}
            >
              Generate Summary
            </MuiButton>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

// Course content management component - Exact layout from reference image
const CourseContentPanel = ({ 
  courseData, 
  selectedCourse, 
  setSelectedCourse, 
  onNodeClick 
}) => {
  const navigate = useNavigate();
  const [expandedTopics, setExpandedTopics] = useState({});

  // Group modules by main topics and subtopics
  const groupedData = React.useMemo(() => {
    const mainTopics = courseData.modules.filter(m => m.type === 'Core Topic');
    const subtopics = courseData.modules.filter(m => m.type === 'Subtopic');
    
    return mainTopics.map(topic => ({
      ...topic,
      subtopics: subtopics.filter(sub => 
        sub.title.toLowerCase().includes(topic.title.toLowerCase().split(' ')[0]) ||
        sub.parentId === topic.id
      )
    }));
  }, [courseData.modules]);

  const toggleTopic = (topicId) => {
    setExpandedTopics(prev => ({
      ...prev,
      [topicId]: !prev[topicId]
    }));
  };

  if (courseData.modules.length === 0) {
    return (
      <Box sx={{ 
        height: '100%',
        background: 'rgba(15, 23, 42, 0.9)',
        border: '1px solid rgba(100, 116, 139, 0.2)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <Box sx={{ 
          p: 2, 
          borderBottom: '1px solid rgba(100, 116, 139, 0.2)',
          background: 'rgba(30, 41, 59, 0.4)'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <IconButton 
              onClick={() => navigate('/')}
              sx={{ 
                color: 'rgba(255, 255, 255, 0.8)',
                mr: 1,
                p: 0.5,
                '&:hover': { color: '#60a5fa' }
              }}
            >
              <ArrowBack fontSize="small" />
            </IconButton>
            <Typography variant="h6" sx={{ 
              color: 'white', 
              fontWeight: 600,
              fontSize: '1.1rem'
            }}>
              Course Navigation
            </Typography>
          </Box>
          
          <Typography variant="body2" sx={{ 
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: '0.8rem'
          }}>
            Explore topics and concepts
          </Typography>
        </Box>

        <Box sx={{ 
          flex: 1, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          flexDirection: 'column',
          p: 3
        }}>
          <MindMapIcon sx={{ fontSize: 40, color: 'rgba(255, 255, 255, 0.3)', mb: 2 }} />
          <Typography variant="body2" sx={{ 
            color: 'rgba(255, 255, 255, 0.5)',
            textAlign: 'center'
          }}>
            Upload PDFs to see navigation
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      background: 'rgba(15, 23, 42, 0.9)',
      border: '1px solid rgba(100, 116, 139, 0.2)'
    }}>
      {/* Header - Exact from image */}
      <Box sx={{ 
        p: 2, 
        borderBottom: '1px solid rgba(100, 116, 139, 0.2)',
        background: 'rgba(30, 41, 59, 0.4)'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <IconButton 
            onClick={() => navigate('/')}
            sx={{ 
              color: 'rgba(255, 255, 255, 0.8)',
              mr: 1,
              p: 0.5,
              '&:hover': { color: '#60a5fa' }
            }}
          >
            <ArrowBack fontSize="small" />
          </IconButton>
          <Typography variant="h6" sx={{ 
            color: 'white', 
            fontWeight: 600,
            fontSize: '1.1rem'
          }}>
            Course Navigation
          </Typography>
        </Box>
        
        <Typography variant="body2" sx={{ 
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: '0.8rem'
        }}>
          Explore topics and concepts
        </Typography>
      </Box>

      {/* Course Content Section - Exact from image */}
      <Box sx={{ 
        p: 2,
        borderBottom: '1px solid rgba(100, 116, 139, 0.2)',
        background: 'rgba(20, 30, 48, 0.6)'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#60a5fa'
          }} />
          <Typography variant="subtitle2" sx={{ 
            color: 'white',
            fontWeight: 600,
            fontSize: '0.9rem'
          }}>
            Course Content
          </Typography>
        </Box>
      </Box>

      {/* Navigation List - Dropdown style from image */}
      <Box sx={{ flex: 1, overflow: 'auto' }}>
        <List sx={{ py: 0, px: 1 }}>
          {groupedData.map((topic) => (
            <React.Fragment key={topic.id}>
              {/* Main Topic - Clickable with dropdown arrow */}
              <ListItem disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => {
                    toggleTopic(topic.id);
                    setSelectedCourse(topic.id);
                    onNodeClick(topic);
                  }}
                  sx={{
                    borderRadius: 1,
                    background: selectedCourse === topic.id 
                      ? 'rgba(59, 130, 246, 0.15)'
                      : 'transparent',
                    border: selectedCourse === topic.id 
                      ? '1px solid rgba(59, 130, 246, 0.3)'
                      : '1px solid transparent',
                    py: 1,
                    px: 1.5,
                    '&:hover': {
                      background: 'rgba(59, 130, 246, 0.08)',
                    }
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <Box sx={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: 'rgba(59, 130, 246, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid rgba(59, 130, 246, 0.4)'
                    }}>
                      <Typography sx={{ 
                        color: '#60a5fa', 
                        fontSize: '0.75rem',
                        fontWeight: 600
                      }}>
                        {topic.title.charAt(0)}
                      </Typography>
                    </Box>
                  </ListItemIcon>
                  
                  <ListItemText
                    primary={
                      <Typography variant="body2" sx={{ 
                        color: 'white', 
                        fontWeight: 500,
                        fontSize: '0.85rem'
                      }}>
                        {topic.title}
                      </Typography>
                    }
                    secondary={
                      <Typography variant="caption" sx={{ 
                        color: 'rgba(255, 255, 255, 0.6)',
                        fontSize: '0.7rem'
                      }}>
                        {topic.subtopics.length} topics • Module {topic.id}
                      </Typography>
                    }
                  />
                  
                  {/* Dropdown Arrow */}
                  <IconButton 
                    size="small"
                    sx={{ 
                      color: 'rgba(255, 255, 255, 0.6)',
                      transform: expandedTopics[topic.id] ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s'
                    }}
                  >
                    <PlusIcon className="w-4 h-4" style={{ 
                      transform: expandedTopics[topic.id] ? 'rotate(45deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s'
                    }} />
                  </IconButton>
                </ListItemButton>
              </ListItem>

              {/* Subtopics - Expandable */}
              {expandedTopics[topic.id] && topic.subtopics.map((subtopic) => (
                <ListItem key={subtopic.id} disablePadding sx={{ mb: 0.3, ml: 3 }}>
                  <ListItemButton
                    onClick={() => {
                      setSelectedCourse(subtopic.id);
                      onNodeClick(subtopic);
                    }}
                    sx={{
                      borderRadius: 1,
                      background: selectedCourse === subtopic.id 
                        ? 'rgba(16, 185, 129, 0.15)'
                        : 'transparent',
                      border: selectedCourse === subtopic.id 
                        ? '1px solid rgba(16, 185, 129, 0.3)'
                        : '1px solid transparent',
                      py: 0.5,
                      px: 1,
                      '&:hover': {
                        background: 'rgba(16, 185, 129, 0.08)',
                      }
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 28 }}>
                      <Box sx={{
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        background: 'rgba(16, 185, 129, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(16, 185, 129, 0.4)'
                      }}>
                        <Typography sx={{ 
                          color: '#34d399', 
                          fontSize: '0.65rem',
                          fontWeight: 600
                        }}>
                          {subtopic.title.charAt(0)}
                        </Typography>
                      </Box>
                    </ListItemIcon>
                    
                    <ListItemText
                      primary={
                        <Typography variant="body2" sx={{ 
                          color: 'rgba(255, 255, 255, 0.9)', 
                          fontWeight: 400,
                          fontSize: '0.8rem'
                        }}>
                          {subtopic.title}
                        </Typography>
                      }
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </React.Fragment>
          ))}
        </List>
      </Box>
    </Box>
  );
};

// Initial empty state for dynamic content
const initialCourseData = {
  title: "Upload PDFs to Generate Mind Map",
  description: "Upload PDF documents to automatically generate an interactive mind map",
  modules: []
};

const MindMapPage = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [courseData, setCourseData] = useState(initialCourseData);
  const [files, setFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isGeneratingMindMap, setIsGeneratingMindMap] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [mindMapSubject, setMindMapSubject] = useState('');
  const fileInputRef = useRef(null);

  const nodeTypes = {
    custom: CustomNode,
  };

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  // Update nodes when course data changes
  useEffect(() => {
    if (courseData.modules.length > 0) {
      const newNodes = createNodesFromCourseData(courseData.modules);
      const newEdges = createEdgesFromNodes(newNodes);
      setNodes(newNodes);
      setEdges(newEdges);
    } else {
      setNodes([]);
      setEdges([]);
    }
  }, [courseData, setNodes, setEdges]);

  // Convert mind map data to course format
  const convertMindMapToCourseData = (mindMapData) => {
    const flattenNodes = (nodes, parentId = null, depth = 0) => {
      let modules = [];
      
      nodes.forEach((node) => {
        const module = {
          id: node.id,
          title: node.title,
          subtitle: node.summary || '',
          type: depth === 0 ? 'Core Topic' : depth === 1 ? 'Subtopic' : 'Detail',
          progress: Math.floor(Math.random() * 40) + 60, // Random progress between 60-100%
          content: mindMapData.articles?.[node.id]?.sections?.map(s => s.content).join(' ') || node.summary || '',
          children: [],
          canExpand: !!(mindMapData.articles?.[node.id]?.sections?.length > 0),
          parentId: parentId,
          depth: depth
        };
        
        modules.push(module);
        
        if (node.children && node.children.length > 0) {
          const childModules = flattenNodes(node.children, node.id, depth + 1);
          modules = modules.concat(childModules);
        }
      });
      
      return modules;
    };
    
    const modules = flattenNodes(mindMapData.nodes || []);
    
    return {
      title: mindMapData.title || 'Generated Mind Map',
      description: mindMapData.description || 'Dynamically generated from uploaded PDFs',
      modules: modules
    };
  };

  // Create nodes from course data
  const createNodesFromCourseData = (modules) => {
    const nodeElements = [];
    
    // Organize modules by depth for better positioning
    const modulesByDepth = {};
    modules.forEach(module => {
      const depth = module.depth || 0;
      if (!modulesByDepth[depth]) modulesByDepth[depth] = [];
      modulesByDepth[depth].push(module);
    });
    
    // Position calculation
    const baseY = 100;
    const levelHeight = 200;
    const nodeWidth = 250;
    
    Object.keys(modulesByDepth).forEach(depth => {
      const depthModules = modulesByDepth[depth];
      const y = baseY + (parseInt(depth) * levelHeight);
      
      depthModules.forEach((module, index) => {
        const totalWidth = depthModules.length * nodeWidth;
        const startX = -(totalWidth / 2) + (nodeWidth / 2);
        const x = startX + (index * nodeWidth);
        
        nodeElements.push({
          id: module.id,
          type: 'custom',
          position: { x, y },
          data: {
            title: module.title,
            type: module.type
          },
        });
      });
    });
    
    return nodeElements;
  };
  
  // Create edges connecting related nodes
  const createEdgesFromNodes = (nodes) => {
    const edgeElements = [];
    
    // Connect nodes based on hierarchy (simplified for now)
    for (let i = 0; i < nodes.length - 1; i++) {
      if (Math.random() > 0.3) { // 70% chance to connect
        edgeElements.push({
          id: `edge-${nodes[i].id}-${nodes[i + 1].id}`,
          source: nodes[i].id,
          target: nodes[i + 1].id,
          type: 'smoothstep',
          style: {
            stroke: 'rgba(59, 130, 246, 0.6)',
            strokeWidth: 2,
            strokeDasharray: '5,5'
          },
          animated: true
        });
      }
    }
    
    return edgeElements;
  };

  // File upload handling
  const handleFileUpload = async (event) => {
    const selectedFiles = Array.from(event.target.files);
    const pdfFiles = selectedFiles.filter(file => file.type === 'application/pdf');
    
    if (pdfFiles.length !== selectedFiles.length) {
      setError('Please select only PDF files');
      return;
    }

    setFiles(prevFiles => [...prevFiles, ...pdfFiles]);
    setError('');
    setSuccess(`Added ${pdfFiles.length} PDF file(s)`);
  };

  const handleFileRemove = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const processFiles = async () => {
    if (files.length === 0) {
      setError('Please upload at least one PDF file');
      return;
    }

    setIsProcessing(true);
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
        setSuccess('PDFs processed successfully! Ready to generate mind map.');
      } else {
        setError(result.error || 'Failed to process PDFs');
      }
    } catch (err) {
      console.error('Error processing PDFs:', err);
      setError('Error connecting to server. Please make sure the backend is running.');
    } finally {
      setIsProcessing(false);
    }
  };

  const generateMindMap = async () => {
    if (files.length === 0) {
      setError('Please upload and process PDFs first');
      return;
    }

    setIsGeneratingMindMap(true);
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
        const newCourseData = convertMindMapToCourseData(result.mind_map);
        setCourseData(newCourseData);
        setSuccess('Mind map generated successfully!');
      } else {
        setError(result.detail || 'Failed to generate mind map');
      }
    } catch (err) {
      console.error('Error generating mind map:', err);
      setError('Error connecting to server');
    } finally {
      setIsGeneratingMindMap(false);
    }
  };

  const clearAll = () => {
    setFiles([]);
    setCourseData(initialCourseData);
    setNodes([]);
    setEdges([]);
    setError('');
    setSuccess('');
    setMindMapSubject('');
  };

  const handleNodeClick = (module) => {
    console.log('Node clicked:', module); // Debug log
    setSelectedNode({
      ...module,
      subtitle: module.subtitle || 'Foundation Concepts',
      progress: module.progress || Math.floor(Math.random() * 100), // Random progress for demo
      content: module.content || `This section covers ${module.title}. ${module.type === 'Core Topic' ? 'This is a fundamental concept that serves as the foundation for understanding advanced topics in this domain.' : 'This subtopic provides detailed insights and practical applications related to the main concept.'} The content includes comprehensive explanations, examples, and practical applications that will enhance your understanding of the subject matter.`
    });
    setSelectedCourse(module.id);
  };

  // Handle node click from ReactFlow
  const onNodeClick = useCallback((event, node) => {
    const module = courseData.modules.find(m => m.id === node.id);
    if (module) {
      console.log('ReactFlow node clicked:', module); // Debug log
      setSelectedNode({
        ...module,
        subtitle: module.subtitle || 'Foundation Concepts',
        progress: module.progress || Math.floor(Math.random() * 100), // Random progress for demo
        content: module.content || `This section covers ${module.title}. ${module.type === 'Core Topic' ? 'This is a fundamental concept that serves as the foundation for understanding advanced topics in this domain.' : 'This subtopic provides detailed insights and practical applications related to the main concept.'} The content includes comprehensive explanations, examples, and practical applications that will enhance your understanding of the subject matter.`
      });
      setSelectedCourse(module.id);
    }
  }, [courseData.modules]);

  return (
    <ReactFlowProvider>
      <Box sx={{ 
        height: '100vh', 
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)',
        overflow: 'hidden',
        position: 'relative'
      }}>
        <Box sx={{ 
          display: 'flex', 
          height: '100%',
          position: 'relative',
          zIndex: 1
        }}>
          {/* Left Panel - Course Navigation */}
          <Box sx={{ 
            width: 280,
            background: 'rgba(15, 23, 42, 0.8)',
            backdropFilter: 'blur(20px)',
            borderRight: '1px solid rgba(100, 116, 139, 0.2)',
            overflow: 'hidden'
          }}>
            <CourseContentPanel
              courseData={courseData}
              selectedCourse={selectedCourse}
              setSelectedCourse={setSelectedCourse}
              onNodeClick={handleNodeClick}
            />
          </Box>

          {/* Middle Panel - Mind Map */}
          <Box sx={{ flex: 1, position: 'relative' }}>
            {/* Upload Interface */}
            <Box sx={{ 
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              zIndex: 10,
              p: 2,
              background: 'rgba(15, 23, 42, 0.9)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(100, 116, 139, 0.2)'
            }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  color: 'white',
                  fontWeight: 600,
                  mb: 1,
                  textAlign: 'center'
                }}
              >
                AI-Powered Mind Map Generator
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap', mb: 1 }}>
                <MuiButton
                  variant="contained"
                  startIcon={<CloudUploadIcon />}
                  onClick={() => fileInputRef.current?.click()}
                  size="small"
                  sx={{
                    background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)',
                    '&:hover': { background: 'linear-gradient(45deg, #2563eb, #7c3aed)' }
                  }}
                >
                  Upload PDFs
                </MuiButton>
                
                <TextField
                  size="small"
                  placeholder="Subject (optional)"
                  value={mindMapSubject}
                  onChange={(e) => setMindMapSubject(e.target.value)}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: 'white',
                      height: 32,
                      '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.3)' },
                      '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.5)' },
                      '&.Mui-focused fieldset': { borderColor: '#3b82f6' },
                    },
                    '& .MuiInputBase-input::placeholder': { color: 'rgba(255, 255, 255, 0.5)' }
                  }}
                />
                
                <MuiButton
                  variant="contained"
                  onClick={processFiles}
                  disabled={files.length === 0 || isProcessing}
                  size="small"
                  sx={{ bgcolor: '#10b981', '&:hover': { bgcolor: '#059669' } }}
                >
                  {isProcessing ? <CircularProgress size={16} /> : 'Process'}
                </MuiButton>
                
                <MuiButton
                  variant="contained"
                  startIcon={<MindMapIcon />}
                  onClick={generateMindMap}
                  disabled={files.length === 0 || isGeneratingMindMap}
                  size="small"
                  sx={{ bgcolor: '#f59e0b', '&:hover': { bgcolor: '#d97706' } }}
                >
                  {isGeneratingMindMap ? <CircularProgress size={16} /> : 'Generate'}
                </MuiButton>
                
                <MuiButton
                  variant="outlined"
                  startIcon={<DeleteIcon />}
                  onClick={clearAll}
                  size="small"
                  sx={{ 
                    borderColor: 'rgba(239, 68, 68, 0.5)', 
                    color: '#ef4444',
                    '&:hover': { borderColor: '#ef4444', bgcolor: 'rgba(239, 68, 68, 0.1)' }
                  }}
                >
                  Clear
                </MuiButton>
              </Box>

              {/* File List */}
              {files.length > 0 && (
                <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center', flexWrap: 'wrap' }}>
                  {files.map((file, index) => (
                    <Chip
                      key={index}
                      label={file.name}
                      onDelete={() => handleFileRemove(index)}
                      size="small"
                      sx={{
                        bgcolor: 'rgba(59, 130, 246, 0.2)',
                        color: 'white',
                        height: 24,
                        fontSize: '0.7rem',
                        '& .MuiChip-deleteIcon': { color: 'rgba(255, 255, 255, 0.7)' }
                      }}
                    />
                  ))}
                </Box>
              )}

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept=".pdf"
                multiple
                style={{ display: 'none' }}
              />
            </Box>

            {/* ReactFlow Mind Map */}
            <Box sx={{ height: '100%', pt: '120px' }}>
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodeClick={onNodeClick}
                nodeTypes={nodeTypes}
                fitView
                fitViewOptions={{
                  padding: 0.2,
                  includeHiddenNodes: false,
                }}
                style={{
                  background: 'transparent',
                }}
                panOnScroll
                selectionOnDrag
                panOnDrag={[1, 2]}
                selectionMode="partial"
              >
                <Background 
                  variant="dots" 
                  gap={20} 
                  size={1}
                  style={{
                    backgroundColor: 'transparent',
                    opacity: 0.2
                  }}
                />
                <Controls 
                  style={{
                    background: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid rgba(100, 116, 139, 0.3)',
                    borderRadius: '8px',
                  }}
                />
                <MiniMap 
                  style={{
                    background: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid rgba(100, 116, 139, 0.3)',
                    borderRadius: '8px',
                  }}
                />
              </ReactFlow>
            </Box>
          </Box>

          {/* Right Panel - Content Details */}
          <Box sx={{ 
            width: 320,
            background: 'rgba(15, 23, 42, 0.8)',
            backdropFilter: 'blur(20px)',
            borderLeft: '1px solid rgba(100, 116, 139, 0.2)',
            overflow: 'hidden'
          }}>
            <ContentDetailPanel
              selectedNode={selectedNode}
              courseData={courseData}
            />
          </Box>
        </Box>

        {/* Notifications */}
        <Snackbar
          open={!!error}
          autoHideDuration={6000}
          onClose={() => setError('')}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert severity="error" onClose={() => setError('')} sx={{
            bgcolor: 'rgba(239, 68, 68, 0.9)',
            color: 'white'
          }}>
            {error}
          </Alert>
        </Snackbar>

        <Snackbar
          open={!!success}
          autoHideDuration={4000}
          onClose={() => setSuccess('')}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert severity="success" onClose={() => setSuccess('')} sx={{
            bgcolor: 'rgba(16, 185, 129, 0.9)',
            color: 'white'
          }}>
            {success}
          </Alert>
        </Snackbar>
      </Box>
    </ReactFlowProvider>
  );
};

export default MindMapPage;