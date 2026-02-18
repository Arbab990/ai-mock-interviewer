import React, { useState } from 'react';
import { 
  Container, Typography, Box, Button, MenuItem, Select, 
  FormControl, InputLabel, Paper, AppBar, Toolbar, Chip, 
  Grid 
} from '@mui/material'; // Removed CircularProgress
import { motion, AnimatePresence } from 'framer-motion';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import QuestionCard from './QuestionCard'; 
import LoadingTerminal from './LoadingTerminal'; // Import the new component
import { fetchQuestions, submitInterview } from './services/api';
import confetti from 'canvas-confetti';

function App() {
  const [step, setStep] = useState('selection'); 
  const [role, setRole] = useState('');
  const [interviewType, setInterviewType] = useState('elaborative'); 
  const [questionCount, setQuestionCount] = useState(5); 
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({}); 
  const [result, setResult] = useState(null);

  const roles = [
    "Frontend Developer", "Backend Developer", "MERN Stack Developer", 
    "Django Developer", "Full Stack Developer", "ML Engineer", "DevOps Engineer"
  ];

  const handleStart = async () => {
    if (!role) return;
    setLoading(true);
    try {
      const data = await fetchQuestions(role, interviewType, questionCount);
      setQuestions(data);
      setStep('interview');
    } catch (error) {
      alert("Error starting interview.");
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerUpdate = (id, text) => {
    setAnswers(prev => ({ ...prev, [id]: text }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    const payload = questions.map(q => ({
      question: q.question,
      ideal_answer: q.ideal_answer || q.correct_answer, 
      user_answer: answers[q.id] || "Skipped"
    }));

    try {
      const evaluation = await submitInterview(payload, interviewType);
      setResult(evaluation);
      setStep('result');
      if (evaluation.score > (questions.length / 2)) confetti();
    } catch (error) {
      alert("Submission failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', width: '100vw', bgcolor: '#0f172a', color: 'white', overflowX: 'hidden', position: 'relative'
    }}>
      <video autoPlay loop muted playsInline style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', zIndex: 0, opacity: 0.6 }}>
        <source src="/background.mp4" type="video/mp4" />
      </video>
      <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', bgcolor: 'rgba(15, 23, 42, 0.7)', zIndex: 1 }} />

      <Box sx={{ position: 'relative', zIndex: 2 }}>
        
        {step === 'interview' && (
          <AppBar position="sticky" sx={{ background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(10px)', boxShadow: 'none', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <Toolbar sx={{ justifyContent: 'space-between' }}>
              <Box display="flex" alignItems="center" gap={1}>
                <AutoAwesomeIcon sx={{ color: '#3b82f6' }} />
                <Typography variant="h6" fontWeight="bold">AI Interviewer</Typography>
              </Box>
              <Chip 
                icon={<CheckCircleIcon />} 
                label={`Attempted: ${Object.keys(answers).length} / ${questions.length}`} 
                sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.05)' }} 
                variant="outlined" 
              />
            </Toolbar>
          </AppBar>
        )}

        <Container maxWidth="md" sx={{ py: 8 }}>
          <AnimatePresence mode='wait'>
            
            {/* SHOW LOADING TERMINAL */}
            {loading ? (
               <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                 <LoadingTerminal />
               </motion.div>
            ) : step === 'selection' ? (
              <motion.div 
                key="selection"
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                exit={{ opacity: 0, y: -50 }}
              >
                <Container maxWidth="sm">
                  <Paper elevation={24} sx={{ p: 5, borderRadius: 5, textAlign: 'center', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)' }}>
                    <Typography variant="h4" fontWeight="800" gutterBottom sx={{ background: 'linear-gradient(45deg, #2563eb, #06b6d4)', backgroundClip: 'text', color: 'transparent' }}>
                      Mock Interview AI
                    </Typography>
                    <Typography color="textSecondary" mb={4} fontSize="1rem">
                      Customize your interview settings below.
                    </Typography>
                    
                    <FormControl fullWidth sx={{ mb: 3 }}>
                      <InputLabel>Target Role</InputLabel>
                      <Select value={role} label="Target Role" onChange={(e) => setRole(e.target.value)}>
                        {roles.map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}
                      </Select>
                    </FormControl>

                    <Grid container spacing={2} sx={{ mb: 4 }}>
                      <Grid item xs={6}>
                        <FormControl fullWidth>
                          <InputLabel>Question Type</InputLabel>
                          <Select value={interviewType} label="Question Type" onChange={(e) => setInterviewType(e.target.value)}>
                            <MenuItem value="elaborative">Elaborative (Text)</MenuItem>
                            <MenuItem value="mcq">Multiple Choice (MCQ)</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={6}>
                        <FormControl fullWidth>
                          <InputLabel>No. of Questions</InputLabel>
                          <Select value={questionCount} label="No. of Questions" onChange={(e) => setQuestionCount(e.target.value)}>
                            <MenuItem value={5}>5 Questions</MenuItem>
                            <MenuItem value={10}>10 Questions</MenuItem>
                            
                          </Select>
                        </FormControl>
                      </Grid>
                    </Grid>

                    <Button 
                      variant="contained" 
                      size="large" 
                      fullWidth 
                      onClick={handleStart}
                      disabled={!role || loading}
                      sx={{ py: 1.5, fontSize: '1.1rem', borderRadius: 3, background: 'linear-gradient(45deg, #2563eb, #06b6d4)' }}
                    >
                      Start Interview
                    </Button>
                  </Paper>
                </Container>
              </motion.div>
            ) : step === 'result' ? (
               <motion.div key="result" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                 <Paper sx={{ p: 6, borderRadius: 5, textAlign: 'center', background: '#fff' }}>
                   <Typography variant="h2" fontWeight="900" color={result.score > (questions.length / 2) ? "green" : "orange"}>
                     {result.score} / {result.total}
                   </Typography>
                   <Typography variant="h5" color="textSecondary" gutterBottom>Score</Typography>
                   <Box my={4} p={3} bgcolor="#f8fafc" borderRadius={3} border="1px dashed #cbd5e1">
                     <Typography fontSize="1.1rem" fontStyle="italic" color="#334155">"{result.feedback}"</Typography>
                   </Box>
                   <Button variant="outlined" size="large" onClick={() => window.location.reload()}>Start New Interview</Button>
                 </Paper>
               </motion.div>
            ) : (
              <motion.div key="interview">
                {questions.map((q, index) => (
                  <QuestionCard 
                    key={q.id} data={q} index={index} onAnswer={handleAnswerUpdate} type={interviewType}
                  />
                ))}
                <Box textAlign="center" mt={6}>
                  <Button 
                    variant="contained" size="large" onClick={handleSubmit} disabled={loading}
                    sx={{ py: 2, px: 8, fontSize: '1.2rem', borderRadius: 50, background: 'linear-gradient(to right, #10b981, #059669)', boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)' }}
                  >
                    Submit Interview
                  </Button>
                </Box>
              </motion.div>
            )}

          </AnimatePresence>
        </Container>
      </Box>
    </Box>
  );
}

export default App;