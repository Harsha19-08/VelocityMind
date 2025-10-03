import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
} from '@mui/material';

const AboutSection = () => {
  const stats = [
    {
      number: '10M+',
      label: 'Documents Processed',
      color: '#007AFF',
    },
    {
      number: '99.9%',
      label: 'Accuracy Rate',
      color: '#34C759',
    },
    {
      number: '150+',
      label: 'Research Fields',
      color: '#FF9500',
    },
    {
      number: '24/7',
      label: 'AI Availability',
      color: '#AF52DE',
    },
  ];

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        pb: { xs: 4, md: 6 }, // Reduced bottom padding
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
              background: 'linear-gradient(135deg, #007AFF 0%, #34C759 50%, #FF9500 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              mb: 3,
            }}
          >
            About Our AI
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
            Powered by advanced machine learning algorithms, our AI research assistant revolutionizes 
            how you discover, analyze, and synthesize information from multiple documents and sources.
          </Typography>
        </Box>

        <Grid container spacing={4} justifyContent="center">
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '24px',
                  textAlign: 'center',
                  p: 3,
                  height: '100%',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    background: 'rgba(255, 255, 255, 0.08)',
                    boxShadow: `0 20px 60px rgba(${stat.color === '#007AFF' ? '0, 122, 255' : 
                               stat.color === '#34C759' ? '52, 199, 89' : 
                               stat.color === '#FF9500' ? '255, 149, 0' : '175, 82, 222'}, 0.3)`,
                  },
                }}
              >
                <CardContent sx={{ p: 0 }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontSize: { xs: '2.5rem', md: '3rem' },
                      fontWeight: 800,
                      color: stat.color,
                      mb: 1,
                    }}
                  >
                    {stat.number}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.9)',
                      fontWeight: 600,
                      fontSize: { xs: '1rem', md: '1.1rem' },
                    }}
                  >
                    {stat.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default AboutSection;