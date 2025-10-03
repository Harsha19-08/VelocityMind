import React from 'react';
import { Box, Typography } from '@mui/material';

const TestComponent = () => {
  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#000000',
        color: 'white',
      }}
    >
      <Typography variant="h1">
        React App is Working! 🎉
      </Typography>
    </Box>
  );
};

export default TestComponent;