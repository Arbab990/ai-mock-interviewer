import React, { useState, useEffect } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { motion } from 'framer-motion';

const messages = [
  "Initializing Neural Link...",
  "Analyzing Job Description...",
  "Scanning Tech Stack...",
  "Curating Technical Questions...",
  "Optimizing Difficulty Matrices...",
  "Finalizing Interview Context..."
];

const LoadingTerminal = () => {
  const [currentLine, setCurrentLine] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLine((prev) => (prev < messages.length - 1 ? prev + 1 : prev));
    }, 800); 

    return () => clearInterval(interval);
  }, []);

  return (
    <Paper
      elevation={24}
      sx={{
        width: '100%',
        maxWidth: '600px',
        margin: '0 auto',
        p: 5,
        borderRadius: 5,
        // MATCHING YOUR THEME: White Glass Effect
        background: 'rgba(255, 255, 255, 0.95)', 
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 0 40px rgba(37, 99, 235, 0.2)', // Soft Blue Glow
        fontFamily: "'Courier New', monospace",
        textAlign: 'left',
        minHeight: '350px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}
    >
      {messages.map((msg, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ 
            opacity: index <= currentLine ? 1 : 0, 
            x: index <= currentLine ? 0 : -20 
          }}
          transition={{ duration: 4.0 }}
        >
          <Typography 
            variant="h6" 
            sx={{ 
              // LOGIC: Current line is Primary Blue, Past lines are Slate Grey
              color: index === currentLine ? '#2563eb' : '#94a3b8', 
              fontFamily: "'Courier New', monospace",
              mb: 1.5,
              fontWeight: index === currentLine ? 'bold' : 'normal',
              // Subtle glow for the active line only
              textShadow: index === currentLine ? '0 0 10px rgba(37, 99, 235, 0.3)' : 'none',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <span style={{ marginRight: '10px', opacity: 0.5 }}>{`>`}</span>
            {msg} 
            {index === currentLine && <span className="cursor">_</span>}
          </Typography>
        </motion.div>
      ))}
      
      {/* Blinking Cursor - Blue */}
      <style>{`
        .cursor {
          display: inline-block;
          width: 10px;
          height: 20px;
          background-color: #2563eb;
          margin-left: 8px;
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
      `}</style>
    </Paper>
  );
};

export default LoadingTerminal;