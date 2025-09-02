import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Paper, Avatar } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';

interface LoginFormProps {
  onLogin: (empCode: string, dob: string) => void;
  error?: string;
  isStaff?: boolean;
}

export default function LoginForm({ onLogin, error }: LoginFormProps) {
  const [empCode, setEmpCode] = useState<string>('');
  const [dob, setDob] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onLogin(empCode, dob);
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="#f7f9fc">
      <Paper elevation={3} sx={{ p: 4, width: 350, textAlign: 'center', borderRadius: 3 }}>
        <Avatar sx={{ bgcolor: '#1976d2', width: 56, height: 56, mx: 'auto', mb: 2 }}>
          <SchoolIcon fontSize="large" />
        </Avatar>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Staff Code"
            variant="standard"
            fullWidth
            margin="normal"
            value={empCode}
            onChange={e => setEmpCode(e.target.value)}
            required
          />
          <TextField
            label="Date of Birth (YYYYMMDD)"
            variant="standard"
            fullWidth
            margin="normal"
            value={dob}
            onChange={e => setDob(e.target.value)}
            required
          />
          {error && <Typography color="error" sx={{ mt: 1 }}>{error}</Typography>}
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 3, mb: 1, borderRadius: 5, background: 'linear-gradient(90deg, #00c6ff 0%, #0072ff 100%)' }}>
            LOGIN
          </Button>
        </form>
      </Paper>
    </Box>
  );
} 