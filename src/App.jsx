import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Box, GlobalStyles } from '@mui/material';
import theme from './theme/theme';
import Header from './components/Header';
import Home from './pages/Home';
import Documentation from './pages/Documentation';
import Contact from './pages/Contact';
import ChatPDF from './pages/ChatPDF';
import MindMapPage from './pages/MindMapPage';

// Global styles to hide scrollbars and add Aurora effects
const globalStyles = (
  <GlobalStyles
    styles={{
      // Hide scrollbars
      '*': {
        scrollbarWidth: 'none', // Firefox
        msOverflowStyle: 'none', // IE and Edge
      },
      '*::-webkit-scrollbar': {
        display: 'none', // Chrome, Safari, Opera
      },
      // Smooth scrolling
      html: {
        scrollBehavior: 'smooth',
      },
      // Aurora background effects
      body: {
        background: '#000000',
        margin: 0,
        padding: 0,
        width: '100%',
        overflowX: 'hidden',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 10% 20%, rgba(120, 119, 198, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 90% 80%, rgba(255, 118, 117, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 30% 70%, rgba(255, 177, 153, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 70% 30%, rgba(108, 92, 231, 0.04) 0%, transparent 50%)
          `,
          pointerEvents: 'none',
          zIndex: -1,
        },
      },
    }}
  />
);

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {globalStyles}
      <Router>
        <Box
          sx={{
            minHeight: '100vh',
            width: '100vw',
            background: '#000000',
            position: 'relative',
            margin: 0,
            padding: 0,
            overflowX: 'hidden',
            // Liquid glass effect overlay
            '&::after': {
              content: '""',
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: `
                radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.02) 0%, transparent 25%),
                radial-gradient(circle at 75% 75%, rgba(135, 206, 250, 0.03) 0%, transparent 25%)
              `,
              backdropFilter: 'blur(0.5px)',
              pointerEvents: 'none',
              zIndex: 1,
            },
          }}
        >
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/documentation" element={<Documentation />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/chat" element={<ChatPDF />} />
            <Route path="/mindmap" element={<MindMapPage />} />
          </Routes>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
