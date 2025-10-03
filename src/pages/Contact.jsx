import React from 'react';
import { Box } from '@mui/material';
import ContactSection from '../components/ContactSection';

const Contact = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: '#000000',
        position: 'relative',
        overflow: 'hidden',
        pt: 10, // Add padding top for fixed header
      }}
    >
      {/* Background decorative elements removed for clean black background */}

      <ContactSection />
    </Box>
  );
};

export default Contact;