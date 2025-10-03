import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

// Simple sparkle particle component
const SparkleParticle = ({ delay = 0, x, y, size = 2 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: [0, 1, 0],
        scale: [0, 1, 0],
        y: [0, -20, -40]
      }}
      transition={{
        duration: 2,
        delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 3
      }}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: size,
        height: size,
        background: 'white',
        borderRadius: '50%',
        pointerEvents: 'none',
      }}
    />
  );
};

// Sparkles container component
const SparklesCore = ({ 
  particleDensity = 50, 
  minSize = 1, 
  maxSize = 3,
  className = '' 
}) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = [];
    for (let i = 0; i < particleDensity; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100 + '%',
        y: Math.random() * 100 + '%',
        size: Math.random() * (maxSize - minSize) + minSize,
        delay: Math.random() * 5
      });
    }
    setParticles(newParticles);
  }, [particleDensity, minSize, maxSize]);

  return (
    <Box
      sx={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      className={className}
    >
      {particles.map((particle) => (
        <SparkleParticle
          key={particle.id}
          delay={particle.delay}
          x={particle.x}
          y={particle.y}
          size={particle.size}
        />
      ))}
    </Box>
  );
};

const AnimatedFooter = () => {
  return (
    <Box
      sx={{
        height: '40vh', // Reduced from 60vh to 40vh
        width: '100vw',
        marginLeft: 'calc(-50vw + 50%)',
        background: '#000000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        position: 'relative',
        borderRadius: '8px 8px 0 0',
        mt: 0, // Remove any top margin
        pt: 0, // Remove any top padding
      }}
    >
      {/* Main Title */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <Typography
          sx={{
            fontSize: { xs: '2rem', sm: '3rem', md: '5rem', lg: '7rem', xl: '9rem' },
            fontWeight: 700,
            textAlign: 'center',
            color: 'white',
            position: 'relative',
            zIndex: 20,
            background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 50%, #e0e0e0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 0 40px rgba(255, 255, 255, 0.3)',
            letterSpacing: '0.02em',
            lineHeight: 1.1,
          }}
        >
          RESEARCH
        </Typography>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <Typography
          sx={{
            fontSize: { xs: '1.5rem', sm: '2.5rem', md: '4rem', lg: '6rem', xl: '8rem' },
            fontWeight: 700,
            textAlign: 'center',
            color: 'white',
            position: 'relative',
            zIndex: 20,
            background: 'linear-gradient(135deg, #007AFF 0%, #34C759 50%, #FF9500 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 0 40px rgba(0, 122, 255, 0.4)',
            letterSpacing: '0.02em',
            mt: { xs: -1, md: -2 },
          }}
        >
          ASSISTANT
        </Typography>
      </motion.div>

      {/* Gradient Lines */}
      <Box
        sx={{
          width: { xs: '20rem', md: '40rem' },
          height: '6rem', // Reduced from 10rem to 6rem
          position: 'relative',
          mt: 1, // Reduced margin top
        }}
      >
        {/* Top gradient lines */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          viewport={{ once: true }}
          style={{
            position: 'absolute',
            top: 0,
            left: '12.5%',
            right: '12.5%',
            height: '2px',
            background: 'linear-gradient(to right, transparent, #6366f1, transparent)',
            filter: 'blur(1px)',
            transformOrigin: 'center',
          }}
        />
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          viewport={{ once: true }}
          style={{
            position: 'absolute',
            top: 0,
            left: '12.5%',
            right: '12.5%',
            height: '1px',
            background: 'linear-gradient(to right, transparent, #6366f1, transparent)',
            transformOrigin: 'center',
          }}
        />
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          viewport={{ once: true }}
          style={{
            position: 'absolute',
            top: 0,
            left: '37.5%',
            right: '37.5%',
            height: '5px',
            background: 'linear-gradient(to right, transparent, #0ea5e9, transparent)',
            filter: 'blur(1px)',
            transformOrigin: 'center',
          }}
        />
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          viewport={{ once: true }}
          style={{
            position: 'absolute',
            top: 0,
            left: '37.5%',
            right: '37.5%',
            height: '1px',
            background: 'linear-gradient(to right, transparent, #0ea5e9, transparent)',
            transformOrigin: 'center',
          }}
        />

        {/* Sparkles Core Component */}
        <SparklesCore
          particleDensity={80}
          minSize={0.4}
          maxSize={1.5}
          className="w-full h-full"
        />

        {/* Radial Gradient Mask */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(350px 200px at center top, transparent 20%, black)',
            pointerEvents: 'none',
          }}
        />
      </Box>

      {/* Additional Aurora Effect */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 30% 40%, rgba(99, 102, 241, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 70% 60%, rgba(14, 165, 233, 0.08) 0%, transparent 50%)
          `,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
    </Box>
  );
};

export default AnimatedFooter;