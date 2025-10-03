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
      ico          {features.map((feature, index) => (
            <Grid 
              size={{ xs: 12, sm: 6, md: 4, lg: 2, xl: 2 }} 
              key={index}      title: 'Integrate multimodal knowledge',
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
      title: 'Hypothesis testing sandbox',
      description:
        'Experiment with assumptions and simulate "what-if" scenarios based on extracted knowledge for deeper understanding.',
      color: '#FF3B30',
      glassColor: 'rgba(255, 59, 48, 0.1)',
      borderColor: 'rgba(255, 59, 48, 0.25)',
      gradient:
        'linear-gradient(135deg, rgba(255, 59, 48, 0.9) 0%, rgba(255, 59, 48, 0.7) 100%)',
      shadowColor: 'rgba(255, 59, 48, 0.3)',
    },
    {
      icon: '◇',
      title: 'Dynamic knowledge discovery',
      description:
        'Explore evolving ideas interactively through timeline-enabled knowledge graphs and visual research pathways.',
      color: '#AF52DE',
      glassColor: 'rgba(175, 82, 222, 0.1)',
      borderColor: 'rgba(175, 82, 222, 0.25)',
      gradient:
        'linear-gradient(135deg, rgba(175, 82, 222, 0.9) 0%, rgba(175, 82, 222, 0.7) 100%)',
      shadowColor: 'rgba(175, 82, 222, 0.3)',
    },
    {
      icon: '◎',
      title: 'Personalized research paths',
      description:
        'Get structured research recommendations, guiding you through relevant papers, videos, and datasets efficiently.',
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
      sx={{
        py: { xs: 8, md: 12 },
        position: 'relative',
        background: 'transparent',
        overflow: 'hidden',
        width: '100%',
      }}
    >
      {/* Enhanced Apple-style background elements */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 30%, rgba(0, 122, 255, 0.12) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(52, 199, 89, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(255, 149, 0, 0.08) 0%, transparent 60%),
            radial-gradient(circle at 30% 80%, rgba(175, 82, 222, 0.1) 0%, transparent 50%)
          `,
          zIndex: -2,
        }}
      />

      {/* Floating glass orbs */}
      <Box
        sx={{
          position: 'absolute',
          top: '15%',
          left: '5%',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background: 'rgba(0, 122, 255, 0.08)',
          backdropFilter: 'blur(40px)',
          border: '1px solid rgba(0, 122, 255, 0.15)',
          zIndex: -1,
          animation: 'float 10s ease-in-out infinite',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '20%',
          right: '8%',
          width: '70px',
          height: '70px',
          borderRadius: '50%',
          background: 'rgba(52, 199, 89, 0.08)',
          backdropFilter: 'blur(40px)',
          border: '1px solid rgba(52, 199, 89, 0.15)',
          zIndex: -1,
          animation: 'float 8s ease-in-out infinite reverse',
        }}
      />

      <Container 
        maxWidth={false} 
        sx={{ 
          width: '100%',
          px: { xs: 2, md: 4, lg: 6 },
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center' 
        }}
      >
        {/* Enhanced Section Header */}
        <Box textAlign="center" mb={10}>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.8rem', md: '2.5rem' },
              fontWeight: 600,
              mb: 1,
              background:
                'linear-gradient(135deg, #ffffff 0%, rgba(255, 255, 255, 0.8) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 40px rgba(255, 255, 255, 0.1)',
            }}
          >
            Explore research built with
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.2rem', md: '3.5rem' },
              fontWeight: 700,
              mb: 4,
              background:
                'linear-gradient(135deg, #007AFF 0%, #34C759 50%, #FF9500 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 40px rgba(0, 122, 255, 0.3)',
            }}
          >
            the Research AI
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.8)',
              maxWidth: '700px',
              mx: 'auto',
              lineHeight: 1.6,
              fontSize: { xs: '1rem', md: '1.2rem' },
            }}
          >
            Transform information retrieval into trustworthy, exploratory, and
            user-centric knowledge discovery
          </Typography>
        </Box>

        {/* Enhanced Features Grid - Horizontal Layout */}
        <Grid 
          container 
          spacing={{ xs: 3, md: 4, lg: 6 }} 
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
              item 
              xs={12} 
              sm={6} 
              md={4} 
              lg={2} 
              xl={2}
              key={index}
              sx={{
                display: 'flex',
                minWidth: '220px',
                '& > *': {
                  width: '100%',
                }
              }}
            >
              <Card
                sx={{
                  width: '100%',
                  height: '0',
                  paddingBottom: '130%', // Makes it taller rectangle (1:1.3 aspect ratio)
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  background: feature.glassColor,
                  backdropFilter: 'blur(30px)',
                  border: `1px solid ${feature.borderColor}`,
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: `
                    0 20px 40px -12px ${feature.shadowColor},
                    inset 0 1px 0 rgba(255, 255, 255, 0.1),
                    0 0 0 1px ${feature.borderColor}
                  `,
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)`,
                    opacity: 0.6,
                  },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    borderRadius: '28px',
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
                    pointerEvents: 'none',
                  },
                  '&:hover': {
                    transform: 'translateY(-4px) scale(1.02)',
                    background: `rgba(${feature.color === '#007AFF' ? '0, 122, 255' : 
                      feature.color === '#34C759' ? '52, 199, 89' :
                      feature.color === '#FF9500' ? '255, 149, 0' :
                      feature.color === '#FF3B30' ? '255, 59, 48' :
                      feature.color === '#AF52DE' ? '175, 82, 222' : '90, 200, 250'}, 0.15)`,
                    border: `1px solid ${feature.color}60`,
                    boxShadow: `
                      0 20px 40px -8px ${feature.shadowColor},
                      0 0 0 1px ${feature.color}40,
                      inset 0 1px 0 rgba(255, 255, 255, 0.15),
                      0 0 30px ${feature.shadowColor}
                    `,
                  },
                }}
              >
                <CardContent
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    p: { xs: 4, md: 5 },
                    display: 'flex',
                    flexDirection: 'column',
                    zIndex: 1,
                  }}
                >
                  {/* Top Section - Icon and Title */}
                  <Box>
                    {/* Enhanced Icon */}
                    <Box
                      sx={{
                        width: { xs: 60, md: 70 },
                        height: { xs: 60, md: 70 },
                        borderRadius: '16px',
                        background: feature.gradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: { xs: 2, md: 3 },
                        fontSize: { xs: '28px', md: '32px' },
                      boxShadow: `
                        0 12px 40px ${feature.shadowColor},
                        inset 0 1px 0 rgba(255, 255, 255, 0.2),
                        0 0 0 1px ${feature.borderColor}
                      `,
                      position: 'relative',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        borderRadius: '16px',
                        background:
                          'linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.05) 100%)',
                      },
                    }}
                  >
                    <span style={{ position: 'relative', zIndex: 1, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))', fontSize: '24px', fontWeight: 'bold' }}>
                      {feature.icon}
                    </span>
                  </Box>

                    {/* Enhanced Title */}
                    <Typography
                      variant="h6"
                      sx={{
                        color: '#ffffff',
                        fontWeight: 700,
                        lineHeight: 1.2,
                        fontSize: { xs: '1.1rem', md: '1.2rem' },
                        textShadow: '0 2px 8px rgba(0,0,0,0.3)',
                      }}
                    >
                      {feature.title}
                    </Typography>
                  </Box>

                  {/* Middle Section - Description */}
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.85)',
                      lineHeight: 1.5,
                      fontSize: { xs: '0.9rem', md: '0.95rem' },
                      display: '-webkit-box',
                      WebkitLineClamp: 4,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      mb: 2,
                      flexGrow: 1,
                    }}
                  >
                    {feature.description}
                  </Typography>

                  {/* Bottom Section - Enhanced Glass View Button */}
                  <Box sx={{ mt: 'auto', pt: 2 }}>
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        background: `linear-gradient(135deg, ${feature.color}E6 0%, ${feature.color}CC 100%)`,
                        backdropFilter: 'blur(20px)',
                        border: `1px solid ${feature.color}40`,
                        color: '#ffffff',
                        fontWeight: 600,
                        px: 3,
                        py: 0.8,
                        borderRadius: '8px',
                        fontSize: { xs: '0.8rem', md: '0.85rem' },
                        textTransform: 'none',
                        minWidth: 'auto',
                        width: 'fit-content',
                        boxShadow: `
                          0 4px 16px ${feature.shadowColor},
                          inset 0 1px 0 rgba(255, 255, 255, 0.2),
                          0 0 0 1px ${feature.borderColor}
                        `,
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          height: '1px',
                          background: 'rgba(255, 255, 255, 0.3)',
                          borderRadius: '8px 8px 0 0',
                        },
                        '&:hover': {
                          background: `linear-gradient(135deg, ${feature.color} 0%, ${feature.color}E6 100%)`,
                          transform: 'translateY(-1px)',
                          boxShadow: `
                            0 6px 20px ${feature.shadowColor},
                            inset 0 1px 0 rgba(255, 255, 255, 0.3),
                            0 0 0 1px ${feature.color}60
                          `,
                        },
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      View
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* CTA Section */}
        <Box
          textAlign="center"
          mt={10}
          p={6}
          sx={{
            borderRadius: '32px',
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(40px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '1px',
              background:
                'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
            },
            boxShadow: `
              0 25px 50px -12px rgba(0, 0, 0, 0.25),
              inset 0 1px 0 rgba(255, 255, 255, 0.1)
            `,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: '#ffffff',
              fontWeight: 600,
              mb: 2,
              background:
                'linear-gradient(135deg, #ffffff 0%, rgba(255, 255, 255, 0.8) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Ready to transform your research?
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              mb: 4,
              maxWidth: '500px',
              mx: 'auto',
            }}
          >
            Join researchers worldwide who are already using AI to discover,
            verify, and explore knowledge like never before.
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              px: 6,
              py: 2,
              fontSize: '1.1rem',
              borderRadius: '16px',
              background:
                'linear-gradient(135deg, #007AFF 0%, #0056CC 100%)',
              boxShadow: `
                0 8px 32px rgba(0, 122, 255, 0.4),
                inset 0 1px 0 rgba(255, 255, 255, 0.2)
              `,
              border: 'none',
              '&:hover': {
                background:
                  'linear-gradient(135deg, #0056CC 0%, #007AFF 100%)',
                transform: 'translateY(-2px)',
                boxShadow: `
                  0 12px 40px rgba(0, 122, 255, 0.5),
                  inset 0 1px 0 rgba(255, 255, 255, 0.2)
                `,
              },
              transition: 'all 0.3s ease',
            }}
          >
            Start Research Journey
          </Button>
        </Box>
      </Container>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </Box>
  );
};

export default FeaturesSection;
