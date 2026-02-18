import React, { useState } from 'react';
import { 
  Paper, Typography, Box, TextField, Button, Collapse, Chip,
  Radio, RadioGroup, FormControlLabel, FormControl 
} from '@mui/material';
import { motion } from 'framer-motion';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CodeIcon from '@mui/icons-material/Code';

export default function QuestionCard({ data, index, onAnswer, type }) {
  const [expanded, setExpanded] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");

  // Handle Text Input (Elaborative)
  const handleTextChange = (e) => {
    setUserAnswer(e.target.value);
  };

  const handleTextBlur = () => {
    onAnswer(data.id, userAnswer);
  };

  // Handle Radio Selection (MCQ)
  const handleMCQChange = (e) => {
    const val = e.target.value;
    setUserAnswer(val);
    onAnswer(data.id, val); // For MCQ, save immediately on click
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 4,
          background: 'rgba(255, 255, 255, 0.9)', // Glass effect
          backdropFilter: 'blur(10px)',
          transition: 'all 0.3s ease-in-out',
          border: '1px solid rgba(255,255,255,0.5)',
          '&:hover': {
            transform: 'translateY(-8px) scale(1.01)', // 3D Lift effect
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
          }
        }}
      >
        {/* Header: Question Number & Badge */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" fontWeight="800" color="#333">
            Question {index + 1}
          </Typography>
          <Chip 
            label={type === 'mcq' ? "Multiple Choice" : "Technical Theory"} 
            size="small" 
            color={type === 'mcq' ? "secondary" : "primary"} 
            variant="outlined" 
          />
        </Box>

        {/* The Question Text */}
        <Typography variant="body1" fontSize="1.1rem" fontWeight="500" mb={3} color="#444">
          {data.question}
        </Typography>

        {/* --- CONDITIONAL RENDERING BASED ON TYPE --- */}
        {type === 'elaborative' ? (
           // 1. ELABORATIVE MODE (Text Area)
           <TextField
             fullWidth
             multiline
             minRows={3}
             placeholder="Type your answer here..."
             variant="outlined"
             value={userAnswer}
             onChange={handleTextChange}
             onBlur={handleTextBlur}
             sx={{
               mb: 2,
               backgroundColor: '#f8fafc',
               '& .MuiOutlinedInput-root': {
                 borderRadius: 3,
                 '& fieldset': { borderColor: '#e2e8f0' },
                 '&:hover fieldset': { borderColor: '#94a3b8' },
                 '&.Mui-focused fieldset': { borderColor: '#3b82f6' },
               }
             }}
           />
        ) : (
           // 2. MCQ MODE (Radio Buttons)
           <FormControl component="fieldset" sx={{ width: '100%', mb: 2 }}>
             <RadioGroup value={userAnswer} onChange={handleMCQChange}>
               {data.options?.map((option, idx) => (
                 <FormControlLabel 
                   key={idx} 
                   value={option} 
                   control={<Radio />} 
                   label={option} 
                   sx={{ 
                     mb: 1, 
                     p: 1.5, 
                     borderRadius: 2, 
                     border: userAnswer === option ? '2px solid #2196F3' : '1px solid #e2e8f0',
                     bgcolor: userAnswer === option ? 'rgba(33, 150, 243, 0.08)' : 'white',
                     transition: 'all 0.2s',
                     '&:hover': { bgcolor: '#f1f5f9' }
                   }} 
                 />
               ))}
             </RadioGroup>
           </FormControl>
        )}

        {/* Interaction Bar */}
        <Box display="flex" justifyContent="flex-end">
          <Button
            onClick={() => setExpanded(!expanded)}
            endIcon={<ExpandMoreIcon sx={{ transform: expanded ? 'rotate(180deg)' : '0deg', transition: '0.3s' }} />}
            sx={{ textTransform: 'none', color: '#64748b' }}
          >
            {expanded ? "Hide Solution" : "Reveal Solution"}
          </Button>
        </Box>

        {/* The Reveal Animation */}
        <Collapse in={expanded}>
          <Box 
            mt={2} 
            p={3} 
            borderRadius={3} 
            bgcolor="#f1f5f9" 
            borderLeft="5px solid #3b82f6"
          >
            <Box display="flex" gap={1} mb={1} color="#3b82f6">
                <CodeIcon fontSize="small" />
                <Typography variant="subtitle2" fontWeight="bold">
                    {type === 'mcq' ? "Correct Answer" : "Ideal Answer"}
                </Typography>
            </Box>
            <Typography variant="body2" color="#334155" lineHeight={1.6}>
              {type === 'mcq' ? data.correct_answer : data.ideal_answer}
            </Typography>
          </Box>
        </Collapse>
      </Paper>
    </motion.div>
  );
}