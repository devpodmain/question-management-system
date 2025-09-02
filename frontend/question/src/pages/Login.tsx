import  { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/LoginForm';
import { Box } from '@mui/material';
import { API_URL } from '../services/api';

export default function Login() {
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (empCode: string, dob: string) => {
    try {
      const res = await fetch(`${API_URL}/api/teacher-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: empCode, password: dob })
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('token', data.token); // Save the JWT token
        localStorage.setItem('user', JSON.stringify(data.staff));
        navigate('/select-class');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  return (
    <Box sx={{ width: '100vw', minHeight: '100vh', bgcolor: '#f7f9fc', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 0, m: 0 }}>
      <LoginForm onLogin={handleLogin} error={error} isStaff={true} />
    </Box>
  );
} 