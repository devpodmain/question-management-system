import  { useState } from 'react';
import PDFGenerator from '../components/PDFGenerator';
import { Box, Alert, Paper, Typography } from '@mui/material';

export default function GeneratePDF() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | { success: boolean; message: string }>(null);

  const handleGenerate = async (email: string) => {
    setLoading(true);
    setResult(null);
    try {
      if (email) {
        const formData = new FormData();
        formData.append('email', email);
        await fetch('/students/pdf', { method: 'POST', body: formData });
        setResult({ success: true, message: 'PDF emailed successfully!' });
      } else {
        window.open('/students/pdf', '_blank');
        setResult({ success: true, message: 'PDF downloaded!' });
      }
    } catch (e) {
      setResult({ success: false, message: 'PDF generation failed' });
    }
    setLoading(false);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f7f9fc', width: '100vw', py: { xs: 2, sm: 4 }, px: { xs: 1, sm: 2, md: 4 }, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Paper sx={{ maxWidth: 400, width: '100%', p: { xs: 2, sm: 4 }, mt: 4, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h6" mb={2} textAlign="center">Generate Student List PDF</Typography>
        <PDFGenerator onGenerate={handleGenerate} loading={loading} />
        {result && (
          <Alert severity={result.success ? 'success' : 'error'} sx={{ mt: 2 }}>
            {result.message}
          </Alert>
        )}
      </Paper>
    </Box>
  );
} 