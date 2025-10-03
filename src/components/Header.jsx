import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  IconButton,
} from '@mui/material';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        const offsetTop = element.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    }
  };

  const handleNavigation = (item) => {
    if (item.section === 'documentation') {
      navigate('/documentation');
    } else if (item.section === 'contact') {
      navigate('/contact');
    } else if (item.section === 'chat') {
      navigate('/chat');
    } else {
      scrollToSection(item.section);
    }
  };

  const navItems = [
    { label: 'Home', section: 'home' },
    { label: 'Features', section: 'features' },
    { label: 'Research AI', section: 'accentric' },
    { label: 'About', section: 'about' },
    { label: 'Chat Assistant', section: 'chat' },
    { label: 'Documentation', section: 'documentation' },
    { label: 'Contact', section: 'contact' },
  ];

  return (
    <AppBar 
      position="fixed" 
      elevation={0}
      sx={{
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: `
          0 8px 32px rgba(0, 0, 0, 0.3),
          inset 0 1px 0 rgba(255, 255, 255, 0.05)
        `,
        // Additional glass effect
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, transparent 50%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
          <Box 
            display="flex" 
            alignItems="center" 
            gap={1}
            onClick={() => navigate('/')}
            sx={{ 
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)',
              },
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #007AFF 0%, #34C759 50%, #FF9500 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '1.2rem',
              }}
            >
              AI
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                background: 'linear-gradient(135deg, #007AFF 0%, #34C759 50%, #FF9500 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Research Assistant
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" gap={2}>
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
              {navItems.map((item) => (
                <Button
                  key={item.section}
                  color="inherit"
                  onClick={() => handleNavigation(item)}
                  sx={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    px: 2,
                    py: 1,
                    borderRadius: '12px',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      color: '#007AFF',
                      backgroundColor: 'rgba(0, 122, 255, 0.1)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
            
            <Button
              variant="contained"
              onClick={() => scrollToSection('features')}
              sx={{
                background: 'linear-gradient(135deg, #007AFF 0%, #5AC8FA 100%)',
                borderRadius: '20px',
                px: 3,
                py: 1.2,
                fontWeight: 600,
                fontSize: '0.95rem',
                ml: 1,
                '&:hover': {
                  background: 'linear-gradient(135deg, #0056D3 0%, #4A9EE7 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 32px rgba(0, 122, 255, 0.4)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Get Started
            </Button>

            <IconButton
              sx={{
                display: { xs: 'flex', md: 'none' },
                color: 'rgba(255, 255, 255, 0.8)',
              }}
            >
              <span style={{ fontSize: '24px' }}>☰</span>
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;