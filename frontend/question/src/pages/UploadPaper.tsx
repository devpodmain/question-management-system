import  { useState } from 'react';
import UploadForm from '../components/UploadForm';
import { Box, Alert, Paper, Typography, IconButton, Stack } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../services/api';

export default function UploadPaper() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | { success: boolean; message: string }>(null);
  const navigate = useNavigate();

  const handleUpload = async ({ type, file }: { type: string; file: File }) => {
    setLoading(true);
    setResult(null);
    const formData = new FormData();
    formData.append('type', type);
    formData.append('paper', file);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${API_URL}/upload-paper`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      const data = await res.json();
      setResult({ success: res.ok, message: data.message || (res.ok ? 'Upload successful' : 'Upload failed') });
    } catch (e) {
      setResult({ success: false, message: 'Upload failed' });
    }
    setLoading(false);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f7f9fc', width: '100%', py: { xs: 2, sm: 4 }, px: { xs: 1, sm: 2, md: 4 }, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Stack direction="row" alignItems="left" sx={{ width: '100%', mt: 1, mb: -2 }}>
        <IconButton onClick={() => navigate('/dashboard')} size="large">
          <ArrowBackIcon />
        </IconButton>
      </Stack>
      <Paper sx={{  width: '100%', p: { xs: 2, sm: 4 }, mt: 2, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h6" color={'#1976D2'} mb={2} textAlign="center">Upload Question Paper</Typography>
        <UploadForm onUpload={handleUpload} loading={loading} />
        {result && (
          <Alert severity={result.success ? 'success' : 'error'} sx={{ mt: 2 }}>
            {result.message}
          </Alert>
        )}
      </Paper>
    </Box>
  );
} 