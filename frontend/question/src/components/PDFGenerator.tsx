import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Paper, CircularProgress } from '@mui/material';

interface PDFGeneratorProps {
  onGenerate: (email: string) => void;
  loading: boolean;
}

export default function PDFGenerator({ onGenerate, loading }: PDFGeneratorProps) {
  const [email, setEmail] = useState<string>('');
  const [error, setError] = useState<string>('');
  // PDF preview state
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const handleGenerate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onGenerate(email);
  };

  // Handle PDF file selection and preview
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPdfUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPdfUrl(null);
      if (file) setError('Please select a valid PDF file.');
    }
  };

  return (
    <Paper sx={{ p: 4, maxWidth: 400, mx: 'auto', mt: 4, borderRadius: 3 }}>
      {/* PDF Upload and Preview */}
      <Box mb={2}>
        <Button
          variant="outlined"
          component="label"
          fullWidth
          sx={{ borderRadius: 5 }}
        >
          Select PDF to Preview
          <input
            type="file"
            accept="application/pdf"
            hidden
            onChange={handleFileChange}
          />
        </Button>
        {pdfUrl && (
          <Box mt={2}>
            <Typography variant="subtitle2" mb={1}>PDF Preview:</Typography>
            <iframe
              src={pdfUrl}
              width="100%"
              height="300px"
              title="PDF Preview"
              style={{ border: '1px solid #ccc', borderRadius: 4 }}
            />
          </Box>
        )}
      </Box>
      {/* <Typography variant="h6" mb={2}>Generate Student List PDF</Typography> */}
      <form onSubmit={handleGenerate}>
        <TextField
          label="Email (optional)"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          fullWidth
          margin="normal"
        />
        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ mt: 3, borderRadius: 5 }}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : 'Generate PDF'}
        </Button>
      </form>
      {error && <Typography color="error" mt={2}>{error}</Typography>}
    </Paper>
  );
} 