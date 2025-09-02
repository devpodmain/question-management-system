import  { useState, useEffect } from 'react';
import { Box, Button, MenuItem, TextField, Typography, CircularProgress } from '@mui/material';
import { API_URL } from '../services/api';

interface UploadFormProps {
  onUpload: (data: { type: string; file: File }) => void;
  loading: boolean;
}

export default function UploadForm({ onUpload, loading }: UploadFormProps) {
  const [type, setType] = useState<string>('A');
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string>('');
  // PDF preview state
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [existingFileUrl, setExistingFileUrl] = useState<string | null>(null);
  const [existingFileName, setExistingFileName] = useState<string | null>(null);

  useEffect(() => {
    // Reset preview if type changes
    setPdfUrl(null);
    setFile(null);
    setError('');
    // Fetch existing file info for selected type
    const fetchFileInfo = async () => {
      const typeParam = type === 'A' ? 'type_a' : 'type_b';
      const token = localStorage.getItem('token');
      try {
        const res = await fetch(`${API_URL}/question-paper/file-info?type=${typeParam}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (data.exists) {
          setExistingFileUrl(`${API_URL}${data.url}`);
          setExistingFileName(data.filename);
        } else {
          setExistingFileUrl(null);
          setExistingFileName(null);
        }
      } catch {
        setExistingFileUrl(null);
        setExistingFileName(null);
      }
    };
    fetchFileInfo();
  }, [type]);

  const handleFileChange = (e:any) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setError('');
    if (selectedFile && selectedFile.type === 'application/pdf') {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPdfUrl(event.target?.result as string);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setPdfUrl(null);
      if (selectedFile) setError('Please select a valid PDF file.');
    }
  };

  const handleSubmit = (e:any) => {
    e.preventDefault();
    if (!file || file.type !== 'application/pdf') {
      setError('Please select a valid PDF file.');
      return;
    }
    onUpload({ type, file });
  };

  return (
   <form onSubmit={handleSubmit}>
        <TextField
          select
          label="Type"
          value={type}
          onChange={e => setType(e.target.value)}
          fullWidth
          margin="normal"
        >
          <MenuItem value="A">Type A</MenuItem>
          <MenuItem value="B">Type B</MenuItem>
        </TextField>
        <Button
          variant="outlined"
          component="label"
          fullWidth
          sx={{ mt: 2 }}
        >
          Select PDF
          <input type="file" accept="application/pdf" hidden onChange={handleFileChange} />
        </Button>
        {file && <Typography fontSize={14} mt={1}>{file.name}</Typography>}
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
        {(!file && existingFileUrl) && (
          <Box mt={2}>
            <Typography variant="subtitle2" mb={1}>Previously Uploaded PDF:</Typography>
            <iframe
              src={existingFileUrl}
              width="100%"
              height="300px"
              title="Existing PDF Preview"
              style={{ border: '1px solid #ccc', borderRadius: 4 }}
            />
            <Typography fontSize={14} mt={1}>{existingFileName}</Typography>
            <Button href={existingFileUrl} target="_blank" rel="noopener" sx={{ mt: 1 }}>
              Download/View
            </Button>
          </Box>
        )}
        {error && <Typography color="error" mt={1}>{error}</Typography>}
        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ mt: 3, borderRadius: 5 }}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : 'Upload'}
        </Button>
      </form>
  
    // </Paper>
  );
}