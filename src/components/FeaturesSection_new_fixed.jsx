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

const FeaturesSection = () => {
  const features = [
    {
      icon: '●',
      title: 'Integrate multimodal knowledge',
      description:
        'Unlock AI capabilities for your research with a simple integration to our advanced knowledge processing engine.',
      color: '#007AFF',
      glassColor: 'rgba(0, 122, 255, 0.1)',
      borderColor: 'rgba(0, 122, 255, 0.25)',
      gradient:
        'linear-gradient(135deg, rgba(0, 122, 255, 0.9) 0%, rgba(0, 122, 255, 0.7) 100%)',
      shadowColor: 'rgba(0, 122, 255, 0.3)',
    },
    {
      icon: '▲',
      title: 'Explore temporal insights',
      description:
        'Quickly evaluate research evolution, develop knowledge paths, and transform ideas into interactive timelines.',
      color: '#34C759',
      glassColor: 'rgba(52, 199, 89, 0.1)',
      borderColor: 'rgba(52, 199, 89, 0.25)',
      gradient:
        'linear-gradient(135deg, rgba(52, 199, 89, 0.9) 0%, rgba(52, 199, 89, 0.7) 100%)',
      shadowColor: 'rgba(52, 199, 89, 0.3)',
    },
    {
      icon: '◉',
      title: 'Cross-modal verification',
      description:
        'Detect contradictions between research papers, videos, and data sources to ensure credibility and support critical thinking.',
      color: '#FF9500',
      glassColor: 'rgba(255, 149, 0, 0.1)',
      borderColor: 'rgba(255, 149, 0, 0.25)',
      gradient:
        'linear-gradient(135deg, rgba(255, 149, 0, 0.9) 0%, rgba(255, 149, 0, 0.7) 100%)',
      shadowColor: 'rgba(255, 149, 0, 0.3)',
    },
    {
      icon: '◆',
      title: 'Interactive exploration',
      description:
        'Navigate complex research networks through intuitive visual interfaces that reveal hidden connections and insights.',
      color: '#FF3B30',
      glassColor: 'rgba(255, 59, 48, 0.1)',
      borderColor: 'rgba(255, 59, 48, 0.25)',
      gradient:
        'linear-gradient(135deg, rgba(255, 59, 48, 0.9) 0%, rgba(255, 59, 48, 0.7) 100%)',
      shadowColor: 'rgba(255, 59, 48, 0.3)',
    },
    {
      icon: '✦',
      title: 'AI-powered synthesis',
      description:
        'Generate comprehensive research summaries and discover emerging patterns across vast academic datasets.',
      color: '#AF52DE',
      glassColor: 'rgba(175, 82, 222, 0.1)',
      borderColor: 'rgba(175, 82, 222, 0.25)',
      gradient:
        'linear-gradient(135deg, rgba(175, 82, 222, 0.9) 0%, rgba(175, 82, 222, 0.7) 100%)',
      shadowColor: 'rgba(175, 82, 222, 0.3)',
    },
    {
      icon: '⬟',
      title: 'Real-time collaboration',
      description:
        'Share findings, collaborate on research projects, and build collective knowledge with AI-assisted recommendations.',
      color: '#5AC8FA',
      glassColor: 'rgba(90, 200, 250, 0.1)',
      borderColor: 'rgba(90, 200, 250, 0.25)',
      gradient:
        'linear-gradient(135deg, rgba(90, 200, 250, 0.9) 0%, rgba(90, 200, 250, 0.7) 100%)',
      shadowColor: 'rgba(90, 200, 250, 0.3)',
    },
  ];

  return (
    <Box
      id="features"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        position: 'relative',
        background: '#000000',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Background */}
      <Box
        sx={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '800px',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(0, 122, 255, 0.05) 0%, transparent 70%)',
          filter: 'blur(100px)',
          zIndex: 0,
        }}
      />

      <Container 
        maxWidth="xl" 
        sx={{ 
          position: 'relative', 
          zIndex: 2,
          px: { xs: 2, md: 4 },
        }}
      >
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 10 } }}>
          <Typography
            variant="overline"
            sx={{
              color: '#007AFF',
              fontWeight: 600,
              letterSpacing: '2px',
              mb: 2,
              fontSize: { xs: '0.75rem', md: '0.875rem' },
            }}
          >
            POWERED BY AI
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '3rem', lg: '3.5rem' },
              fontWeight: 700,
              lineHeight: 1.2,
              mb: 3,
              background: 'linear-gradient(135deg, #ffffff 0%, rgba(255, 255, 255, 0.8) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Research like never before
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              maxWidth: '800px',
              mx: 'auto',
              lineHeight: 1.6,
              fontWeight: 400,
              fontSize: { xs: '1rem', md: '1.25rem' },
            }}
          >
            Accelerate discovery with our AI-powered research platform. Integrate multimodal knowledge, 
            explore temporal insights, and unlock new possibilities in academic research.
          </Typography>
        </Box>

        {/* Features Grid */}
        <Grid 
          container 
          spacing={{ xs: 3, md: 4 }}
          sx={{
            justifyContent: 'center',
            alignItems: 'stretch',
            width: '100%',
            maxWidth: '2000px',
            margin: '0 auto',
          }}
        >
          {features.map((feature, index) => (
            <Grid 
              size={{ xs: 12, sm: 6, md: 4, lg: 2, xl: 2 }} 
              key={index}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100%',
              }}
            >
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  background: feature.glassColor,
                  backdropFilter: 'blur(20px)',
                  border: `1px solid ${feature.borderColor}`,
                  borderRadius: 3,
                  overflow: 'hidden',
                  position: 'relative',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-8px) scale(1.02)',
                    boxShadow: `0 25px 50px ${feature.shadowColor}`,
                    border: `1px solid ${feature.color}`,
                    '& .feature-icon': {
                      transform: 'scale(1.2) rotate(5deg)',
                      color: feature.color,
                    },
                    '& .feature-glow': {
                      opacity: 0.8,
                      transform: 'scale(1.5)',
                    },
                  },
                }}
              >
                {/* Hover Glow Effect */}
                <Box
                  className="feature-glow"
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%) scale(0.8)',
                    width: '200px',
                    height: '200px',
                    background: feature.gradient,
                    borderRadius: '50%',
                    filter: 'blur(60px)',
                    opacity: 0,
                    transition: 'all 0.6s ease',
                    zIndex: 0,
                  }}
                />

                <CardContent 
                  sx={{ 
                    p: { xs: 3, md: 4 }, 
                    textAlign: 'center',
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  {/* Icon */}
                  <Box sx={{ mb: 3 }}>
                    <Typography
                      className="feature-icon"
                      variant="h3"
                      sx={{
                        fontSize: { xs: '2.5rem', md: '3rem' },
                        color: 'rgba(255, 255, 255, 0.9)',
                        transition: 'all 0.4s ease',
                        display: 'block',
                        lineHeight: 1,
                      }}
                    >
                      {feature.icon}
                    </Typography>
                  </Box>

                  {/* Content */}
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        color: '#ffffff',
                        fontWeight: 600,
                        mb: 2,
                        fontSize: { xs: '1.1rem', md: '1.25rem' },
                        lineHeight: 1.3,
                      }}
                    >
                      {feature.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        lineHeight: 1.6,
                        fontSize: { xs: '0.875rem', md: '0.95rem' },
                        mb: 3,
                      }}
                    >
                      {feature.description}
                    </Typography>
                  </Box>

                  {/* Subtle Action Indicator */}
                  <Box
                    sx={{
                      width: '40px',
                      height: '2px',
                      background: feature.gradient,
                      borderRadius: '1px',
                      mx: 'auto',
                      opacity: 0.6,
                      transition: 'all 0.3s ease',
                    }}
                  />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Call to Action */}
        <Box sx={{ textAlign: 'center', mt: { xs: 8, md: 12 } }}>
          <Typography
            variant="h5"
            sx={{
              color: '#ffffff',
              fontWeight: 600,
              mb: 3,
              fontSize: { xs: '1.25rem', md: '1.5rem' },
            }}
          >
            Ready to transform your research?
          </Typography>

          <Button
            variant="contained"
            size="large"
            sx={{
              px: { xs: 4, md: 6 },
              py: { xs: 1.5, md: 2 },
              fontSize: { xs: '1rem', md: '1.1rem' },
              fontWeight: 600,
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #007AFF 0%, #0056CC 100%)',
              border: 'none',
              boxShadow: `
                0 8px 32px rgba(0, 122, 255, 0.4),
                inset 0 1px 0 rgba(255, 255, 255, 0.2)
              `,
              '&:hover': {
                background: 'linear-gradient(135deg, #0056CC 0%, #007AFF 100%)',
                transform: 'translateY(-2px)',
                boxShadow: `
                  0 12px 40px rgba(0, 122, 255, 0.5),
                  inset 0 1px 0 rgba(255, 255, 255, 0.2)
                `,
              },
              transition: 'all 0.3s ease',
            }}
          >
            Get Started Today
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default FeaturesSection;