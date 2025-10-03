import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import BackgroundLines from './BackgroundLines';

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <BackgroundLines
      sx={{
        minHeight: '100vh',
        width: '100vw',
        pt: { xs: 8, md: 10 },
        pb: 0,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
      svgOptions={{ duration: 10 }}
    >
      {/* Clean black background with animated lines only */}

      <Container 
        maxWidth={false} 
        sx={{ 
          width: '100%',
          maxWidth: '100vw',
          px: { xs: 2, md: 4, lg: 6 },
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ width: '100%', maxWidth: '1400px' }}>
          <Grid 
            container 
            spacing={{ xs: 4, md: 6, lg: 8 }} 
            alignItems="center" 
            sx={{ 
              justifyContent: 'center',
              width: '100%',
            }}
          >
            <Grid 
              size={{ xs: 12, lg: 6 }} 
              sx={{ 
                textAlign: { xs: 'center', lg: 'left' },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                height: '100%',
              }}
            >
            {/* New Badge with Apple Glass Design */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 3,
                py: 1,
                mb: 3,
                borderRadius: '20px',
                background: 'rgba(0, 122, 255, 0.1)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(0, 122, 255, 0.2)',
                boxShadow: `
                  0 8px 32px rgba(0, 122, 255, 0.2),
                  inset 0 1px 0 rgba(255, 255, 255, 0.1)
                `,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #007AFF 0%, #0056CC 100%)',
                  boxShadow: '0 0 8px rgba(0, 122, 255, 0.6)',
                }}
              />
              <Typography
                variant="body2"
                sx={{
                  color: '#007AFF',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                }}
              >
                NEW • Advanced AI Research Platform
              </Typography>
            </Box>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', md: '3.5rem', lg: '4.5rem' },
                fontWeight: 700,
                lineHeight: 1.05,
                mb: 1,
                background: 'linear-gradient(135deg, #ffffff 0%, rgba(255, 255, 255, 0.8) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: '0 0 40px rgba(255, 255, 255, 0.1)',
              }}
            >
              AI for every
            </Typography>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', md: '3.5rem', lg: '4.5rem' },
                fontWeight: 700,
                lineHeight: 1.05,
                mb: 4,
                background: 'linear-gradient(135deg, #007AFF 0%, #34C759 50%, #FF9500 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: '0 0 40px rgba(0, 122, 255, 0.3)',
              }}
            >
              researcher
            </Typography>

            <Typography
              variant="h5"
              sx={{
                color: 'rgba(255, 255, 255, 0.85)',
                mb: 6,
                maxWidth: '600px',
                lineHeight: 1.6,
                fontWeight: 400,
                fontSize: { xs: '1.1rem', md: '1.3rem' },
              }}
            >
              Unlock AI capabilities to integrate multimodal knowledge from research papers and videos, 
              with temporal visualization, contradiction detection, and interactive exploration.
            </Typography>

            <Box display="flex" gap={3} flexWrap="wrap" sx={{ justifyContent: { xs: 'center', lg: 'flex-start' } }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/chat')}
                sx={{
                  px: 6,
                  py: 2,
                  fontSize: '1.1rem',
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
                Explore Research Assistant
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  px: 6,
                  py: 2,
                  fontSize: '1.1rem',
                  fontWeight: 500,
                  borderRadius: '16px',
                  borderColor: 'rgba(255, 255, 255, 0.2)',
                  color: '#ffffff',
                  background: 'rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(20px)',
                  boxShadow: `
                    0 8px 32px rgba(0, 0, 0, 0.1),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1)
                  `,
                  '&:hover': {
                    borderColor: 'rgba(0, 122, 255, 0.4)',
                    background: 'rgba(0, 122, 255, 0.1)',
                    transform: 'translateY(-2px)',
                    boxShadow: `
                      0 12px 40px rgba(0, 122, 255, 0.2),
                      inset 0 1px 0 rgba(255, 255, 255, 0.1)
                    `,
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                View Documentation
              </Button>
            </Box>
          </Grid>

            <Grid 
              size={{ xs: 12, lg: 6 }} 
              sx={{ 
                display: 'flex', 
                justifyContent: 'center',
                alignItems: 'center',
                height: '100%',
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: { xs: 400, md: 500, lg: 550 },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
              {/* Main visualization card with enhanced Apple Glass */}
                <Card
                  sx={{
                    width: '100%',
                    height: '85%',
                    maxWidth: { xs: '340px', md: '420px', lg: '480px' },
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '32px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(40px)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: `
                    0 25px 50px -12px rgba(0, 0, 0, 0.25),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1),
                    0 0 0 1px rgba(0, 122, 255, 0.1)
                  `,
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '1px',
                    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
                  },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    borderRadius: '32px',
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
                    pointerEvents: 'none',
                  },
                }}
              >
                <CardContent sx={{ textAlign: 'center', p: 5, position: 'relative', zIndex: 1 }}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 1,
                      px: 3,
                      py: 1,
                      mb: 3,
                      borderRadius: '12px',
                      background: 'rgba(0, 122, 255, 0.15)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(0, 122, 255, 0.2)',
                    }}
                  >
                    <Typography
                      variant="overline"
                      sx={{
                        color: '#007AFF',
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        letterSpacing: '1.5px',
                      }}
                    >
                      AI RESEARCH MODELS
                    </Typography>
                  </Box>
                  
                  <Typography
                    variant="h5"
                    sx={{
                      color: '#ffffff',
                      mb: 4,
                      fontWeight: 600,
                      lineHeight: 1.4,
                    }}
                  >
                    Integrate multimodal knowledge with temporal insights
                  </Typography>

                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 3,
                      alignItems: 'center',
                    }}
                  >
                    {[
                      { icon: '●', title: 'Temporal Knowledge Graph', status: 'Running...', color: '#007AFF' },
                      { icon: '✓', title: 'Cross-modal Verification', status: 'Active', color: '#34C759' }
                    ].map((item, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 2,
                          p: 3,
                          borderRadius: '16px',
                          background: `rgba(${item.color === '#007AFF' ? '0, 122, 255' : '52, 199, 89'}, 0.1)`,
                          backdropFilter: 'blur(20px)',
                          border: `1px solid rgba(${item.color === '#007AFF' ? '0, 122, 255' : '52, 199, 89'}, 0.2)`,
                          minWidth: '320px',
                          boxShadow: `
                            0 8px 32px rgba(${item.color === '#007AFF' ? '0, 122, 255' : '52, 199, 89'}, 0.15),
                            inset 0 1px 0 rgba(255, 255, 255, 0.1)
                          `,
                        }}
                      >
                        <span style={{ fontSize: '20px', fontWeight: 'bold' }}>{item.icon}</span>
                        <Box sx={{ textAlign: 'left' }}>
                          <Typography variant="body1" sx={{ color: '#ffffff', fontWeight: 600 }}>
                            {item.title}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                            {item.status}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </CardContent>

                {/* Enhanced floating elements */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 24,
                    right: 24,
                    width: 64,
                    height: 64,
                    borderRadius: '18px',
                    background: 'linear-gradient(135deg, rgba(255, 149, 0, 0.8) 0%, rgba(255, 149, 0, 0.6) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 149, 0, 0.3)',
                    boxShadow: `
                      0 8px 32px rgba(255, 149, 0, 0.3),
                      inset 0 1px 0 rgba(255, 255, 255, 0.2)
                    `,
                    animation: 'float 6s ease-in-out infinite',
                  }}
                >
                  <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#ffffff' }}>AI</span>
                </Box>

                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 24,
                    left: 24,
                    width: 48,
                    height: 48,
                    borderRadius: '14px',
                    background: 'linear-gradient(135deg, rgba(52, 199, 89, 0.8) 0%, rgba(52, 199, 89, 0.6) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(52, 199, 89, 0.3)',
                    boxShadow: `
                      0 8px 32px rgba(52, 199, 89, 0.3),
                      inset 0 1px 0 rgba(255, 255, 255, 0.2)
                    `,
                    animation: 'float 8s ease-in-out infinite reverse',
                  }}
                >
                  <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#ffffff' }}>DATA</span>
                </Box>
              </Card>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </BackgroundLines>
  );
};

export default HeroSection;