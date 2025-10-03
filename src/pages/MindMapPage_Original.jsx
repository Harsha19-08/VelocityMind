import React, { useState, useCallback, useEffect } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  useReactFlow,
  ReactFlowProvider,
  Handle,
  Position,
} from 'reactflow';
import { PlusIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Button as MuiButton,
  Chip,
  LinearProgress,
  Card as MuiCard,
  Divider,
  IconButton,
  Avatar,
  Stack,
  alpha
} from '@mui/material';
import {
  ExpandLess,
  ExpandMore,
  ArrowBack,
  MenuBook,
  Topic,
  ContentCopy,
  Highlight,
  Summarize,
  Description
} from '@mui/icons-material';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import 'reactflow/dist/style.css';

// Custom Node Component with Enhanced Shadcn UI
const CustomNode = ({ data, selected }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <div className="relative group">
      <Handle 
        type="target" 
        position={Position.Top} 
        className="!w-3 !h-3 !bg-gradient-to-r !from-blue-500 !to-purple-500 !border-2 !border-white !shadow-lg !opacity-0 group-hover:!opacity-100 !transition-all !duration-300" 
      />
      
      <Card 
        className={cn(
          "!min-w-[180px] !max-w-[220px] !transition-all !duration-500 !ease-out",
          "!backdrop-blur-lg !border-2 !shadow-xl !rounded-lg",
          "!relative !overflow-hidden",
          selected 
            ? "!border-blue-400 !shadow-blue-400/50 !scale-110 !z-20" 
            : "!border-slate-500/60 hover:!border-blue-400/80 hover:!shadow-xl hover:!scale-105",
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
            ? '0 0 30px rgba(59, 130, 246, 0.5), 0 15px 30px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
            : '0 8px 25px rgba(0, 0, 0, 0.5), 0 4px 12px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
          minWidth: '180px',
          maxWidth: '220px',
          height: 'auto'
        }}
      >
        {/* Animated background overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            background: selected 
              ? 'linear-gradient(45deg, rgba(59, 130, 246, 0.3), rgba(139, 92, 246, 0.2), rgba(6, 182, 212, 0.3))'
              : 'transparent'
          }}
        />
        
        <CardHeader className="!pb-2 !pt-3 !px-3 !relative !z-10 !text-center">
          <div className="flex flex-col items-center gap-2">
            {/* Title Section - Centered */}
            <div className="w-full text-center">
              <CardTitle 
                className="!text-white !font-bold !text-sm !leading-tight !tracking-wide !text-center"
                style={{
                  color: '#ffffff',
                  fontSize: '14px',
                  fontWeight: '700',
                  lineHeight: '1.2',
                  textShadow: '0 1px 3px rgba(0, 0, 0, 0.8)',
                  textAlign: 'center',
                  marginBottom: '4px'
                }}
              >
                {data.title}
              </CardTitle>
            </div>
            
            {/* Subtitle Section - Centered with border */}
            {data.subtitle && (
              <>
                <div 
                  className="w-3/4"
                  style={{
                    height: '1px',
                    background: 'linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5), transparent)',
                    margin: '2px 0'
                  }}
                />
                <div className="w-full text-center">
                  <CardDescription 
                    className="!text-blue-300 !font-semibold !text-xs !tracking-wide !text-center"
                    style={{
                      color: '#93c5fd',
                      fontSize: '11px',
                      fontWeight: '600',
                      textShadow: '0 1px 2px rgba(0, 0, 0, 0.6)',
                      textAlign: 'center'
                    }}
                  >
                    {data.subtitle}
                  </CardDescription>
                </div>
              </>
            )}
            
            {/* Type Badge Section - Centered with border */}
            {data.type && (
              <>
                <div 
                  className="w-3/4"
                  style={{
                    height: '1px',
                    background: 'linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.5), transparent)',
                    margin: '4px 0 2px 0'
                  }}
                />
                <div className="w-full flex justify-center">
                  <Badge 
                    className="!inline-flex !items-center !px-2 !py-1 !rounded-md !text-xs !font-bold !border"
                    style={{
                      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(139, 92, 246, 0.2))',
                      color: '#60a5fa',
                      border: '1px solid rgba(59, 130, 246, 0.5)',
                      boxShadow: '0 1px 4px rgba(59, 130, 246, 0.3)',
                      textShadow: '0 1px 2px rgba(0, 0, 0, 0.8)',
                      fontSize: '10px',
                      fontWeight: '700'
                    }}
                  >
                    {data.type}
                  </Badge>
                </div>
              </>
            )}
            
            {/* Expand Button - Positioned at top right */}
            {data.canExpand && (
              <div className="absolute top-2 right-2">
                <Button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="!h-6 !w-6 !p-0 !rounded-lg !transition-all !duration-300 !border"
                  style={{
                    background: 'rgba(51, 65, 85, 0.6)',
                    border: '1px solid rgba(59, 130, 246, 0.4)',
                    backdropFilter: 'blur(10px)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(59, 130, 246, 0.3)';
                    e.target.style.transform = 'scale(1.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(51, 65, 85, 0.6)';
                    e.target.style.transform = 'scale(1)';
                  }}
                >
                  <PlusIcon className="w-3 h-3" style={{ color: '#60a5fa' }} />
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="!pt-0 !pb-3 !px-3 !relative !z-10">
          {/* Border separator between header and content */}
          <div 
            className="w-3/4 mx-auto mb-2"
            style={{
              height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(100, 116, 139, 0.6), transparent)',
              margin: '0 auto 8px auto'
            }}
          />
          
          {/* Progress Section - Centered */}
          {data.progress && (
            <div className="space-y-2">
              <div className="text-center">
                <span 
                  className="!text-xs !font-bold !block !mb-1"
                  style={{
                    color: '#cbd5e1',
                    fontSize: '11px',
                    fontWeight: '600',
                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.6)',
                    textAlign: 'center'
                  }}
                >
                  Progress: 
                  <span 
                    style={{
                      color: '#60a5fa',
                      fontSize: '12px',
                      fontWeight: '700',
                      textShadow: '0 1px 2px rgba(0, 0, 0, 0.8)',
                      marginLeft: '4px'
                    }}
                  >
                    {data.progress}%
                  </span>
                </span>
              </div>
              
              {/* Centered Progress Bar Container */}
              <div className="flex justify-center">
                <div className="w-4/5 relative">
                  <div 
                    className="w-full rounded-full overflow-hidden"
                    style={{
                      height: '6px',
                      background: 'rgba(51, 65, 85, 0.8)',
                      border: '1px solid rgba(100, 116, 139, 0.4)',
                      boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.6)'
                    }}
                  >
                    <div 
                      className="h-full rounded-full transition-all duration-1000 ease-out relative"
                      style={{
                        width: `${data.progress}%`,
                        background: 'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)',
                        boxShadow: '0 0 8px rgba(59, 130, 246, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
                      }}
                    >
                      <div 
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.4) 50%, transparent 100%)',
                          animation: 'shimmer 2s infinite'
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Border separator before expanded content */}
          {isExpanded && data.content && (
            <>
              <div 
                className="w-3/4 mx-auto my-2"
                style={{
                  height: '1px',
                  background: 'linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.5), transparent)',
                  margin: '8px auto'
                }}
              />
              
              {/* Expanded Content - Centered */}
              <div className="text-center">
                <p 
                  className="!text-xs !leading-relaxed !text-center"
                  style={{
                    color: '#cbd5e1',
                    fontSize: '10px',
                    lineHeight: '1.4',
                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.6)',
                    textAlign: 'center',
                    padding: '0 8px'
                  }}
                >
                  {data.content.substring(0, 80)}...
                </p>
              </div>
            </>
          )}
        </CardContent>
        
        {/* Enhanced Connection Points */}
        <div 
          className="absolute -right-1.5 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
          style={{
            width: '12px',
            height: '12px',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            borderRadius: '50%',
            border: '2px solid rgba(15, 23, 42, 0.9)',
            boxShadow: '0 0 8px rgba(59, 130, 246, 0.6)'
          }}
        />
        <div 
          className="absolute -left-1.5 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
          style={{
            width: '12px',
            height: '12px',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            borderRadius: '50%',
            border: '2px solid rgba(15, 23, 42, 0.9)',
            boxShadow: '0 0 8px rgba(59, 130, 246, 0.6)'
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

// Node types
const nodeTypes = {
  custom: CustomNode,
};

// Enhanced data with better styling
const initialNodes = [
  {
    id: 'intro',
    type: 'custom',
    position: { x: 500, y: 100 },
    data: { 
      title: 'Introduction to Data Communication & Computer Networks',
      subtitle: 'Foundation Concepts',
      type: 'Core Topic',
      content: 'Data communication is the process of exchanging data between two or more devices through a transmission medium. It involves the transmission of digital or analog signals over various types of media such as copper wires, fiber optic cables, or wireless channels.',
      progress: 100,
      canExpand: true
    },
  },
  {
    id: 'physical',
    type: 'custom',
    position: { x: 200, y: 280 },
    data: { 
      title: 'Physical Layer',
      subtitle: 'OSI Model Layer 1',
      type: 'Layer',
      content: 'The Physical Layer is the first layer of the OSI model and is responsible for transmitting raw bits over a physical medium. It defines the electrical, mechanical, and procedural interface to the transmission medium.',
      progress: 85,
      canExpand: true
    },
  },
  {
    id: 'datalink',
    type: 'custom',
    position: { x: 800, y: 280 },
    data: { 
      title: 'Data Link Layer and Medium Access Sub Layer',
      subtitle: 'OSI Model Layer 2',
      type: 'Layer',
      content: 'The Data Link Layer provides node-to-node data transfer and handles error correction from the physical layer. It is divided into two sublayers: Logical Link Control (LLC) and Media Access Control (MAC).',
      progress: 75,
      canExpand: true
    },
  },
  {
    id: 'network',
    type: 'custom',
    position: { x: 350, y: 460 },
    data: { 
      title: 'Network Layer',
      subtitle: 'OSI Model Layer 3',
      type: 'Layer',
      content: 'The Network Layer is responsible for packet forwarding including routing through intermediate routers. It provides logical addressing and path determination capabilities.',
      progress: 90,
      canExpand: true
    },
  },
  {
    id: 'transport',
    type: 'custom',
    position: { x: 650, y: 460 },
    data: { 
      title: 'Transport Layer',
      subtitle: 'OSI Model Layer 4',
      type: 'Layer',
      content: 'The Transport Layer provides reliable data transfer services to the upper layers. It controls the reliability of a given link through flow control, segmentation and desegmentation, and error control.',
      progress: 60,
      canExpand: true
    },
  },
  {
    id: 'parallel',
    type: 'custom',
    position: { x: 150, y: 640 },
    data: { 
      title: 'Parallel and Distributed Algorithms',
      subtitle: 'Advanced Computing',
      type: 'Algorithm',
      content: 'Parallel algorithms are designed to run on parallel computing systems where multiple processing elements work simultaneously to solve a problem.',
      progress: 45,
      canExpand: true
    },
  },
  {
    id: 'message-passing',
    type: 'custom',
    position: { x: 500, y: 640 },
    data: { 
      title: 'Message Passing Technique',
      subtitle: 'Communication Method',
      type: 'Technique',
      content: 'Message passing is a fundamental technique used in parallel and distributed computing where processes communicate by sending and receiving messages.',
      progress: 70,
      canExpand: true
    },
  },
  {
    id: 'evaluation',
    type: 'custom',
    position: { x: 850, y: 640 },
    data: { 
      title: 'Evaluating Parallel Programs',
      subtitle: 'Performance Metrics',
      type: 'Analysis',
      content: 'Evaluating parallel programs requires considering multiple performance factors including speedup, efficiency, scalability, and overhead.',
      progress: 55,
      canExpand: true
    },
  },
];

// Enhanced edges with premium styling
const initialEdges = [
  {
    id: 'intro-physical',
    source: 'intro',
    target: 'physical',
    animated: true,
    style: { 
      stroke: '#60a5fa', 
      strokeWidth: 4,
      strokeDasharray: '10,6',
      filter: 'drop-shadow(0 4px 8px rgba(59, 130, 246, 0.5))'
    },
    markerEnd: {
      type: 'arrowclosed',
      color: '#60a5fa',
      width: 24,
      height: 24
    },
  },
  {
    id: 'intro-datalink',
    source: 'intro',
    target: 'datalink',
    animated: true,
    style: { 
      stroke: '#60a5fa', 
      strokeWidth: 4,
      strokeDasharray: '10,6',
      filter: 'drop-shadow(0 4px 8px rgba(59, 130, 246, 0.5))'
    },
    markerEnd: {
      type: 'arrowclosed',
      color: '#60a5fa',
      width: 24,
      height: 24
    },
  },
  {
    id: 'physical-network',
    source: 'physical',
    target: 'network',
    animated: true,
    style: { 
      stroke: '#8b5cf6', 
      strokeWidth: 3.5,
      filter: 'drop-shadow(0 4px 8px rgba(139, 92, 246, 0.5))'
    },
    markerEnd: {
      type: 'arrowclosed',
      color: '#8b5cf6',
      width: 22,
      height: 22
    },
  },
  {
    id: 'datalink-network',
    source: 'datalink',
    target: 'network',
    animated: true,
    style: { 
      stroke: '#8b5cf6', 
      strokeWidth: 3.5,
      filter: 'drop-shadow(0 4px 8px rgba(139, 92, 246, 0.5))'
    },
    markerEnd: {
      type: 'arrowclosed',
      color: '#8b5cf6',
      width: 22,
      height: 22
    },
  },
  {
    id: 'network-transport',
    source: 'network',
    target: 'transport',
    animated: true,
    style: { 
      stroke: '#06b6d4', 
      strokeWidth: 3.5,
      filter: 'drop-shadow(0 4px 8px rgba(6, 182, 212, 0.5))'
    },
    markerEnd: {
      type: 'arrowclosed',
      color: '#06b6d4',
      width: 22,
      height: 22
    },
  },
  {
    id: 'parallel-message',
    source: 'parallel',
    target: 'message-passing',
    animated: true,
    style: { 
      stroke: '#f59e0b', 
      strokeWidth: 3.5,
      filter: 'drop-shadow(0 4px 8px rgba(245, 158, 11, 0.5))'
    },
    markerEnd: {
      type: 'arrowclosed',
      color: '#f59e0b',
      width: 22,
      height: 22
    },
  },
  {
    id: 'message-evaluation',
    source: 'message-passing',
    target: 'evaluation',
    animated: true,
    style: { 
      stroke: '#ef4444', 
      strokeWidth: 3.5,
      filter: 'drop-shadow(0 4px 8px rgba(239, 68, 68, 0.5))'
    },
    markerEnd: {
      type: 'arrowclosed',
      color: '#ef4444',
      width: 22,
      height: 22
    },
  },
];

// Enhanced PDF structure
const pdfStructure = [
  {
    title: 'Data Communication & Computer Networks',
    sections: [
      { id: 'intro', title: 'Introduction to Data Communication & Computer Networks' },
      { id: 'physical', title: 'Physical Layer' },
      { id: 'datalink', title: 'Data Link Layer and Medium Access Sub Layer' },
      { id: 'network', title: 'Network Layer' },
      { id: 'transport', title: 'Transport Layer' },
    ]
  },
  {
    title: 'Parallel and Distributed Algorithms',
    sections: [
      { id: 'parallel', title: 'Parallel and Distributed Algorithms' },
      { id: 'message-passing', title: 'Message Passing Technique' },
      { id: 'evaluation', title: 'Evaluating Parallel Programs' },
    ]
  }
];

// Main Mind Map Flow Component
const MindMapFlow = () => {
  const navigate = useNavigate();
  const [nodes, _setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);
  const [expandedPdfs, setExpandedPdfs] = useState({ 
    'Data Communication & Computer Networks': true,
    'Parallel and Distributed Algorithms': true 
  });
  const [selectedSection, setSelectedSection] = useState(null);
  const reactFlowInstance = useReactFlow();

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({
      ...params,
      animated: true,
      style: { stroke: '#3b82f6', strokeWidth: 2 },
      markerEnd: { type: 'arrowclosed', color: '#3b82f6' }
    }, eds)),
    [setEdges],
  );

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node.data);
    setSelectedSection(node.id);
  }, []);

  const handlePdfToggle = (pdfTitle) => {
    setExpandedPdfs(prev => ({
      ...prev,
      [pdfTitle]: !prev[pdfTitle]
    }));
  };

  const handleSectionClick = (sectionId, pdfTitle) => {
    const targetNodes = nodes.filter(node => 
      node.data.pdfTitle === pdfTitle || node.id === sectionId
    );
    
    if (targetNodes.length > 0) {
      reactFlowInstance.fitView({ 
        nodes: targetNodes,
        padding: 0.2,
        duration: 800
      });
    }
    
    const clickedNode = nodes.find(node => node.id === sectionId);
    if (clickedNode) {
      setSelectedNode(clickedNode.data);
      setSelectedSection(sectionId);
    }
  };

  // Auto-select first node on mount
  useEffect(() => {
    if (nodes.length > 0 && !selectedNode) {
      setSelectedNode(nodes[0].data);
      setSelectedSection(nodes[0].id);
    }
  }, [nodes, selectedNode]);

  return (
    <>
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .float-animation {
          animation: float 3s ease-in-out infinite;
        }
        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
      `}</style>
      <div className="absolute inset-0 bg-black" style={{ top: '64px', zIndex: 1 }}>
      <div className="flex h-full w-full">
        {/* Left Panel - Material-UI Course Navigation */}
        <Paper 
          elevation={8}
          sx={{
            width: 320,
            height: '100%',
            overflow: 'auto',
            background: `linear-gradient(145deg, ${alpha('#000000', 0.95)}, ${alpha('#111111', 0.98)})`,
            backdropFilter: 'blur(20px)',
            borderRadius: 0,
            borderRight: theme => `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
            boxShadow: theme => `4px 0 24px ${alpha(theme.palette.primary.main, 0.15)}`
          }}
        >
          <Box sx={{ p: 2 }}>
            {/* Navigation Header */}
            <Box sx={{ mb: 2 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                <Avatar 
                  sx={{ 
                    width: 32, 
                    height: 32,
                    background: theme => `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                    boxShadow: theme => `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`
                  }}
                >
                  <MenuBook fontSize="small" />
                </Avatar>
                <Box>
                  <Typography variant="h6" component="h1" fontWeight="bold">
                    Course Navigation
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Explore topics and concepts
                  </Typography>
                </Box>
              </Stack>
            </Box>

            {/* Back Button */}
            <Box sx={{ mb: 2 }}>
              <MuiButton
                onClick={() => navigate('/chat')}
                fullWidth
                startIcon={<ArrowBack />}
                variant="outlined"
                sx={{
                  py: 1,
                  borderRadius: 2,
                  textTransform: 'none',
                  background: theme => alpha(theme.palette.primary.main, 0.1),
                  borderColor: theme => alpha(theme.palette.primary.main, 0.3),
                  '&:hover': {
                    background: theme => alpha(theme.palette.primary.main, 0.2),
                    transform: 'scale(1.02)'
                  }
                }}
              >
                <Typography variant="body2" fontWeight="medium">
                  Back to Chat
                </Typography>
              </MuiButton>
            </Box>

            {/* Course Content Header */}
            <Box sx={{ mb: 2 }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Box 
                    sx={{ 
                      width: 3, 
                      height: 20, 
                      background: theme => `linear-gradient(to bottom, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      borderRadius: 1.5 
                    }} 
                  />
                  <Typography variant="subtitle1" fontWeight="bold">
                    Course Content
                  </Typography>
                </Stack>
                <IconButton size="small" color="primary">
                  <Description fontSize="small" />
                </IconButton>
              </Stack>
              <Divider sx={{ opacity: 0.5 }} />
            </Box>

            {/* Course Modules */}
            <List sx={{ p: 0 }}>
              {pdfStructure.map((pdf, index) => (
                <Box key={pdf.title} sx={{ mb: 1 }}>
                  <MuiCard 
                    elevation={2}
                    sx={{
                      background: theme => expandedPdfs[pdf.title] 
                        ? `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.2)}, ${alpha(theme.palette.secondary.main, 0.1)})`
                        : alpha('#000000', 0.8),
                      backdropFilter: 'blur(10px)',
                      border: theme => `1px solid ${alpha(theme.palette.primary.main, expandedPdfs[pdf.title] ? 0.3 : 0.1)}`,
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <ListItemButton 
                      onClick={() => handlePdfToggle(pdf.title)}
                      sx={{
                        py: 1.5,
                        px: 2,
                        '&:hover': {
                          background: theme => alpha(theme.palette.primary.main, 0.1)
                        }
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <Avatar 
                          sx={{ 
                            width: 28, 
                            height: 28,
                            background: theme => expandedPdfs[pdf.title]
                              ? `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
                              : alpha(theme.palette.primary.main, 0.2)
                          }}
                        >
                          {expandedPdfs[pdf.title] ? <ExpandLess /> : <ExpandMore />}
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText 
                        primary={
                          <Typography variant="body2" fontWeight="medium" noWrap>
                            {pdf.title}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" color="text.secondary">
                            {pdf.sections.length} topics • Module {index + 1}
                          </Typography>
                        }
                      />
                      <Chip 
                        size="small" 
                        variant={expandedPdfs[pdf.title] ? "filled" : "outlined"}
                        color="primary"
                        sx={{ width: 8, height: 8, minWidth: 8, borderRadius: '50%' }}
                      />
                    </ListItemButton>
                  </MuiCard>

                  {/* Expanded Sections */}
                  <Collapse in={expandedPdfs[pdf.title]} timeout="auto" unmountOnExit>
                    <List sx={{ pl: 2, pt: 1 }}>
                      {pdf.sections.map((section, sectionIndex) => (
                        <ListItem key={section.id} disablePadding sx={{ mb: 0.5 }}>
                          <MuiCard 
                            elevation={1}
                            sx={{
                              width: '100%',
                              background: theme => selectedSection === section.id
                                ? `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.2)}, ${alpha(theme.palette.secondary.main, 0.1)})`
                                : alpha('#000000', 0.6),
                              border: theme => `1px solid ${alpha(theme.palette.primary.main, selectedSection === section.id ? 0.4 : 0.1)}`,
                              transition: 'all 0.3s ease'
                            }}
                          >
                            <ListItemButton 
                              onClick={() => handleSectionClick(section.id, pdf.title)}
                              sx={{
                                py: 1,
                                px: 1.5,
                                '&:hover': {
                                  background: theme => alpha(theme.palette.primary.main, 0.1)
                                }
                              }}
                            >
                              <ListItemIcon sx={{ minWidth: 32 }}>
                                <Avatar 
                                  sx={{ 
                                    width: 20, 
                                    height: 20,
                                    background: theme => selectedSection === section.id
                                      ? `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
                                      : alpha(theme.palette.action.disabled, 0.3)
                                  }}
                                >
                                  <Topic sx={{ fontSize: 12 }} />
                                </Avatar>
                              </ListItemIcon>
                              <ListItemText 
                                primary={
                                  <Typography variant="caption" fontWeight="medium" sx={{ 
                                    display: 'block',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap'
                                  }}>
                                    {section.title}
                                  </Typography>
                                }
                                secondary={
                                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                                    Topic {sectionIndex + 1} of {pdf.sections.length}
                                  </Typography>
                                }
                              />
                              {selectedSection === section.id && (
                                <Box 
                                  sx={{ 
                                    width: 6, 
                                    height: 6, 
                                    borderRadius: '50%', 
                                    background: theme => theme.palette.primary.main,
                                    animation: 'pulse 2s infinite'
                                  }} 
                                />
                              )}
                            </ListItemButton>
                          </MuiCard>
                        </ListItem>
                      ))}
                    </List>
                  </Collapse>
                </Box>
              ))}
            </List>

            {/* Bottom Spacer */}
            <Box sx={{ mt: 3, pt: 2, borderTop: theme => `1px solid ${alpha(theme.palette.divider, 0.3)}` }}>
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Box 
                  sx={{ 
                    width: 48, 
                    height: 1, 
                    background: theme => `linear-gradient(to right, transparent, ${alpha(theme.palette.primary.main, 0.5)}, transparent)` 
                  }} 
                />
              </Box>
            </Box>
          </Box>
        </Paper>

        {/* Center Panel - ReactFlow Mind Map with Dark Theme */}
        <div className="flex-1 relative h-full" style={{
          background: '#000000'
        }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            nodeTypes={nodeTypes}
            fitView
            attributionPosition="top-right"
            className="w-full h-full"
            style={{ backgroundColor: '#000000', width: '100%', height: '100%' }}
          >
            <MiniMap 
              nodeStrokeColor="#3b82f6"
              nodeColor="#1e293b"
              nodeBorderRadius={12}
              className="rounded-lg shadow-lg"
              style={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                backdropFilter: 'blur(20px)'
              }}
            />
            <Controls 
              className="rounded-lg shadow-lg"
              style={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                backdropFilter: 'blur(20px)'
              }}
            />
            <Background 
              variant="dots" 
              gap={30} 
              size={2} 
              color="#ffffff"
              className="opacity-30"
            />
          </ReactFlow>
        </div>

        {/* Right Panel - Material-UI Content Viewer */}
        <Paper 
          elevation={8}
          sx={{
            width: 384,
            height: '100%',
            overflow: 'auto',
            background: `linear-gradient(145deg, ${alpha('#000000', 0.95)}, ${alpha('#111111', 0.98)})`,
            backdropFilter: 'blur(20px)',
            borderRadius: 0,
            borderLeft: theme => `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
            boxShadow: theme => `-4px 0 24px ${alpha(theme.palette.primary.main, 0.15)}`
          }}
        >
          <Box sx={{ p: 3 }}>
            {selectedNode ? (
              <Box>
                {/* Content Header */}
                <Box sx={{ mb: 3 }}>
                  <Chip 
                    label="Content Details" 
                    sx={{
                      mb: 2,
                      fontWeight: 'bold',
                      background: theme => `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      color: 'white',
                      '& .MuiChip-label': {
                        px: 2,
                        py: 0.5
                      }
                    }}
                  />
                  
                  <Typography variant="h5" component="h2" fontWeight="bold" gutterBottom>
                    {selectedNode.title}
                  </Typography>
                  
                  {selectedNode.subtitle && (
                    <Typography variant="h6" color="primary" fontWeight="medium" sx={{ mb: 2 }}>
                      {selectedNode.subtitle}
                    </Typography>
                  )}
                  
                  {selectedNode.type && (
                    <Chip 
                      label={selectedNode.type}
                      variant="outlined"
                      color="primary"
                      size="small"
                      sx={{ mb: 2 }}
                    />
                  )}
                  
                  {selectedNode.progress && (
                    <Box sx={{ mb: 3 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                        <Typography variant="body2" fontWeight="medium">
                          Progress
                        </Typography>
                        <Typography variant="body2" fontWeight="bold" color="primary">
                          {selectedNode.progress}%
                        </Typography>
                      </Stack>
                      <LinearProgress 
                        variant="determinate" 
                        value={selectedNode.progress} 
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          '& .MuiLinearProgress-bar': {
                            background: theme => `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                            borderRadius: 4
                          }
                        }}
                      />
                    </Box>
                  )}
                </Box>
                
                {/* Content Body */}
                <Box sx={{ mb: 3 }}>
                  <Paper 
                    elevation={1}
                    sx={{
                      p: 2,
                      background: alpha('#000000', 0.7),
                      backdropFilter: 'blur(10px)',
                      border: theme => `1px solid ${alpha(theme.palette.divider, 0.3)}`
                    }}
                  >
                    <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                      {selectedNode.content}
                    </Typography>
                  </Paper>
                </Box>

                {/* Action Buttons */}
                <Stack spacing={2} sx={{ mb: 3 }}>
                  <MuiButton 
                    onClick={() => navigator.clipboard.writeText(selectedNode.content)}
                    variant="outlined"
                    startIcon={<ContentCopy />}
                    fullWidth
                    sx={{
                      py: 1.5,
                      borderRadius: 2,
                      textTransform: 'none',
                      background: theme => alpha(theme.palette.primary.main, 0.05),
                      '&:hover': {
                        background: theme => alpha(theme.palette.primary.main, 0.1),
                        transform: 'scale(1.02)'
                      }
                    }}
                  >
                    Copy Content
                  </MuiButton>
                  
                  <MuiButton 
                    variant="outlined"
                    startIcon={<Highlight />}
                    fullWidth
                    sx={{
                      py: 1.5,
                      borderRadius: 2,
                      textTransform: 'none',
                      background: theme => alpha(theme.palette.secondary.main, 0.05),
                      borderColor: theme => theme.palette.secondary.main,
                      color: theme => theme.palette.secondary.main,
                      '&:hover': {
                        background: theme => alpha(theme.palette.secondary.main, 0.1),
                        borderColor: theme => theme.palette.secondary.main,
                        transform: 'scale(1.02)'
                      }
                    }}
                  >
                    Highlight Section
                  </MuiButton>
                  
                  <MuiButton 
                    variant="outlined"
                    startIcon={<Summarize />}
                    fullWidth
                    sx={{
                      py: 1.5,
                      borderRadius: 2,
                      textTransform: 'none',
                      background: theme => alpha(theme.palette.success.main, 0.05),
                      borderColor: theme => theme.palette.success.main,
                      color: theme => theme.palette.success.main,
                      '&:hover': {
                        background: theme => alpha(theme.palette.success.main, 0.1),
                        borderColor: theme => theme.palette.success.main,
                        transform: 'scale(1.02)'
                      }
                    }}
                  >
                    Generate Summary
                  </MuiButton>
                </Stack>

                {/* Bottom section */}
                <Box sx={{ mt: 4, pt: 3, borderTop: theme => `1px solid ${alpha(theme.palette.divider, 0.3)}` }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Avatar 
                      sx={{ 
                        width: 64, 
                        height: 64, 
                        mx: 'auto', 
                        mb: 2,
                        background: theme => alpha(theme.palette.primary.main, 0.1),
                        border: theme => `1px solid ${alpha(theme.palette.primary.main, 0.2)}`
                      }}
                    >
                      <Description sx={{ fontSize: 32, color: 'primary.main' }} />
                    </Avatar>
                  </Box>
                </Box>
              </Box>
            ) : (
              <Box>
                {/* Default Content Header */}
                <Box sx={{ mb: 3 }}>
                  <Chip 
                    label="Content Details" 
                    sx={{
                      mb: 2,
                      fontWeight: 'bold',
                      background: theme => `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      color: 'white',
                      '& .MuiChip-label': {
                        px: 2,
                        py: 0.5
                      }
                    }}
                  />
                </Box>
                
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Paper 
                    elevation={2}
                    sx={{
                      width: 80,
                      height: 80,
                      mx: 'auto',
                      mb: 3,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 3,
                      background: alpha('#000000', 0.8),
                      border: theme => `1px solid ${alpha(theme.palette.divider, 0.2)}`,
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    <Description sx={{ fontSize: 40, color: 'text.secondary' }} />
                  </Paper>
                  
                  <Typography variant="h6" fontWeight="semibold" gutterBottom>
                    Select a Node
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6, maxWidth: 280, mx: 'auto' }}>
                    Click on any node in the mind map to view its detailed content and explore the connections between different concepts.
                  </Typography>
                </Box>
              </Box>
            )}
          </Box>
        </Paper>
      </div>
    </div>
    </>
  );
};

// Wrapper component with ReactFlowProvider
const MindMapPage = () => {
  return (
    <ReactFlowProvider>
      <MindMapFlow />
    </ReactFlowProvider>
  );
};

export default MindMapPage;