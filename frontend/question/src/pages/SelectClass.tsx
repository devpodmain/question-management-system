import React, { useState } from 'react';
import { Box, Paper, Typography, MenuItem, TextField, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const classOptions = ['LKG','UKG','1','2','3','4','5','6', '7', '8', '9', '10', '11COMM','11COMP','11BIO', '12COMM','12COMP'];
const sectionOptions = ['A', 'B', 'C','D','E','F','G','H','I','J','K','L','M','N'];
const subjectOptions = ['Maths', 'Science', 'English', 'Social', 'Tamil'];

export default function SelectClass() {
  const [className, setClassName] = useState('');
  const [section, setSection] = useState('');
  const [subject, setSubject] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (className && section && subject) {
      localStorage.setItem('selectedClass', JSON.stringify({ className, section, subject }));
      navigate('/dashboard');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f7f9fc', display: 'flex', alignItems: 'center', justifyContent: 'center', px: { xs: 0, sm: 4 } }}>
      <Paper sx={{ p: { xs: 2, sm: 4 }, borderRadius: 4, width: '100%', maxWidth: 700, mx: 'auto' }}>
        <Typography variant="h6" mb={2} textAlign="center">Select Class, Section & Subject</Typography>
        <form onSubmit={handleSubmit}>
          <TextField select label="Class" value={className} onChange={e => setClassName(e.target.value)} fullWidth margin="normal" required>
            {classOptions.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
          </TextField>
          <TextField select label="Section" value={section} onChange={e => setSection(e.target.value)} fullWidth margin="normal" required>
            {sectionOptions.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
          </TextField>
          <TextField select label="Subject" value={subject} onChange={e => setSubject(e.target.value)} fullWidth margin="normal" required>
            {subjectOptions.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
          </TextField>
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Continue</Button>
        </form>
      </Paper>
    </Box>
  );
} 