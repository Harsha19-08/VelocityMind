import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
} from '@mui/material';

const DocumentationSection = () => {
  const docs = [
    {
      title: 'Quick Start Guide',
      description: 'Get started with AI Research Assistant in minutes. Learn the basics and upload your first documents.',
      color: '#007AFF',
      symbol: '⚡',
    },
    {
      title: 'API Reference',
      description: 'Complete API documentation for developers wanting to integrate our AI capabilities.',
      color: '#34C759',
      symbol: '⚙',
    },
    {
      title: 'Best Practices',
      description: 'Tips and strategies for optimizing your research workflow with AI assistance.',
      color: '#FF9500',
      symbol: '★',
    },
    {
      title: 'Advanced Features',
      description: 'Explore advanced AI features like multi-document synthesis and custom analysis.',
      color: '#AF52DE',
      symbol: '◆',
    },
    {
      title: 'Troubleshooting',
      description: 'Common issues and solutions to help you get the most out of the platform.',
      color: '#FF3B30',
      symbol: '⚠',
    },
    {
      title: 'Video Tutorials',
      description: 'Step-by-step video guides covering all major features and use cases.',
      color: '#5AC8FA',
      symbol: '▶',
    },
  ];

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        position: 'relative',
        width: '100vw',
        marginLeft: 'calc(-50vw + 50%)',
      }}
    >
      <Container maxWidth={false} sx={{ width: '100%', px: { xs: 2, md: 4 } }}>
        <Box textAlign="center" mb={8}>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 700,
              background: 'linear-gradient(135deg, #007AFF 0%, #AF52DE 50%, #FF3B30 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              mb: 3,
            }}
          >
            Documentation
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.8)',
              maxWidth: '800px',
              mx: 'auto',
              lineHeight: 1.6,
              fontSize: { xs: '1.1rem', md: '1.25rem' },
            }}
          >
            Everything you need to know to master AI-powered research. From quick starts to advanced techniques.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {docs.map((doc, index) => (
            <Grid item xs={12} sm={6} lg={4} key={index}>
              <Card
                sx={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '24px',
                  p: 3,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: `1px solid ${doc.color}40`,
                    boxShadow: `0 20px 60px ${doc.color}30`,
                  },
                }}
              >
                <CardContent sx={{ p: 0, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: '16px',
                      background: `linear-gradient(135deg, ${doc.color}20, ${doc.color}10)`,
                      border: `2px solid ${doc.color}40`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 3,
                      fontSize: '24px',
                    }}
                  >
                    {doc.symbol}
                  </Box>
                  
                  <Typography
                    variant="h6"
                    sx={{
                      color: 'white',
                      fontWeight: 700,
                      mb: 2,
                      fontSize: { xs: '1.2rem', md: '1.3rem' },
                    }}
                  >
                    {doc.title}
                  </Typography>
                  
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      lineHeight: 1.6,
                      mb: 3,
                      flexGrow: 1,
                    }}
                  >
                    {doc.description}
                  </Typography>
                  
                  <Button
                    variant="outlined"
                    sx={{
                      borderColor: doc.color,
                      color: doc.color,
                      borderRadius: '12px',
                      py: 1,
                      px: 3,
                      fontWeight: 600,
                      alignSelf: 'flex-start',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        backgroundColor: doc.color,
                        color: 'white',
                        transform: 'scale(1.05)',
                        boxShadow: `0 8px 32px ${doc.color}40`,
                      },
                    }}
                  >
                    Read More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box mt={10} textAlign="center">
          <Box
            sx={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '32px',
              p: { xs: 4, md: 6 },
              maxWidth: '800px',
              mx: 'auto',
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontSize: { xs: '1.8rem', md: '2.2rem' },
                fontWeight: 700,
                color: 'white',
                mb: 3,
              }}
            >
              Need More Help?
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
                lineHeight: 1.6,
                mb: 4,
                fontSize: { xs: '1rem', md: '1.1rem' },
              }}
            >
              Our support team is here to help you make the most of AI Research Assistant. 
              Get personalized assistance and answers to your specific questions.
            </Typography>
            <Button
              variant="contained"
              sx={{
                background: 'linear-gradient(135deg, #007AFF 0%, #5AC8FA 100%)',
                borderRadius: '16px',
                px: 4,
                py: 1.5,
                fontWeight: 600,
                fontSize: '1.1rem',
                '&:hover': {
                  background: 'linear-gradient(135deg, #0056D3 0%, #4A9EE7 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 48px rgba(0, 122, 255, 0.4)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Contact Support
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default DocumentationSection;