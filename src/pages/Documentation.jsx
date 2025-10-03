import React from 'react';
import { Box } from '@mui/material';
import DocumentationSection from '../components/DocumentationSection';

const Documentation = () => {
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

      <DocumentationSection />
    </Box>
  );
};

export default Documentation;