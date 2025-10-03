import React from 'react';
import { Box } from '@mui/material';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection_new_fixed';
import AccentricUI from '../components/AccentricUI';
import AboutSection from '../components/AboutSection';
import AccentricScrollEffect from '../components/AccentricScrollEffect';
import AnimatedFooter from '../components/AnimatedFooter';

const Home = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: '#000000',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Aurora Gradient Floating Elements */}
      <Box
        sx={{
          position: 'fixed',
          top: '10%',
          left: '10%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(120, 119, 198, 0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
          animation: 'float 20s ease-in-out infinite',
          zIndex: 1,
          '@keyframes float': {
            '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
            '33%': { transform: 'translate(30px, -30px) scale(1.1)' },
            '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          },
        }}
      />
      
      <Box
        sx={{
          position: 'fixed',
          top: '60%',
          right: '15%',
          width: '250px',
          height: '250px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 118, 117, 0.12) 0%, transparent 70%)',
          filter: 'blur(50px)',
          animation: 'float2 25s ease-in-out infinite',
          zIndex: 1,
          '@keyframes float2': {
            '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
            '50%': { transform: 'translate(-40px, -25px) scale(1.2)' },
          },
        }}
      />

      <Box
        sx={{
          position: 'fixed',
          bottom: '20%',
          left: '20%',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 177, 153, 0.1) 0%, transparent 70%)',
          filter: 'blur(40px)',
          animation: 'float3 30s ease-in-out infinite',
          zIndex: 1,
          '@keyframes float3': {
            '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
            '25%': { transform: 'translate(20px, 30px) scale(0.8)' },
            '75%': { transform: 'translate(-30px, -20px) scale(1.1)' },
          },
        }}
      />

      {/* Liquid Glass Orbs */}
      <Box
        sx={{
          position: 'fixed',
          top: '30%',
          right: '25%',
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: `
            0 8px 32px rgba(0, 0, 0, 0.3),
            inset 0 2px 4px rgba(255, 255, 255, 0.1)
          `,
          animation: 'glassfloat 18s ease-in-out infinite',
          zIndex: 2,
          '@keyframes glassfloat': {
            '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
            '33%': { transform: 'translate(-20px, 15px) rotate(120deg)' },
            '66%': { transform: 'translate(25px, -10px) rotate(240deg)' },
          },
        }}
      />

      <Box
        sx={{
          position: 'fixed',
          bottom: '40%',
          right: '10%',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'rgba(0, 122, 255, 0.05)',
          backdropFilter: 'blur(15px)',
          border: '1px solid rgba(0, 122, 255, 0.2)',
          boxShadow: `
            0 6px 24px rgba(0, 122, 255, 0.2),
            inset 0 1px 2px rgba(255, 255, 255, 0.1)
          `,
          animation: 'glassfloat2 22s ease-in-out infinite reverse',
          zIndex: 2,
          '@keyframes glassfloat2': {
            '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
            '50%': { transform: 'translate(-15px, 20px) scale(1.2)' },
          },
        }}
      />

      <Box id="home">
        <HeroSection />
      </Box>
      <Box id="features">
        <FeaturesSection />
      </Box>
      <Box id="accentric">
        <AccentricUI 
          title="AI Research Assistant"
          subtitle="Intelligent Solutions"
          description="Get the best advice from our experts, including expert researchers, data scientists, academic professionals and AI specialists, totally free."
          svgOptions={{ duration: 14 }}
        />
      </Box>
      <Box id="about">
        <AboutSection />
      </Box>
      <Box id="scroll-experience">
        <AccentricScrollEffect 
          title="AI Research Revolution"
          description="Experience the future of AI as you scroll through our innovative pathways. Watch as machine learning models transform into beautiful visualizations."
        />
      </Box>
      <Box id="footer">
        <AnimatedFooter />
      </Box>
    </Box>
  );
};

export default Home;