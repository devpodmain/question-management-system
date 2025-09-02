import React, { useState, useEffect, useRef } from 'react';
import StudentTable from '../components/StudentTable';
import { Box, Button, Dialog, DialogTitle, DialogContent, TextField, MenuItem, DialogActions, Typography, Paper, IconButton, Stack } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../services/api';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

interface Student {
  id: number | string;
  registration_number: string;
  name: string;
  category: string;
}

const getSelectedClass = () => {
  try {
    return JSON.parse(localStorage.getItem('selectedClass') || '{}');
  } catch {
    return {};
  }
};

export default function Students() {
  const [students, setStudents] = useState<Student[]>([]);
  const [open, setOpen] = useState(false);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [form, setForm] = useState({ registration_number: '', name: '', category: 'A' });
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const selected = getSelectedClass();
  const [className, setClassName] = useState(selected.className || '');
  const [section, setSection] = useState(selected.section || '');
  const [subject, setSubject] = useState(selected.subject || '');
  const navigate = useNavigate();
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const classOptions = ['LKG','UKG','1','2','3','4','5','6', '7', '8', '9', '10', '11COMM','11COMP','11BIO', '12COMM','12COMP'];
  const sectionOptions = ['A', 'B', 'C','D','E','F','G','H','I','J','K','L','M','N'];
  const subjectOptions = ['Maths', 'Science', 'English', 'Social', 'Tamil'];

  const fetchStudents = async () => {
    if (!className || !section || !subject) { setStudents([]); return; }
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/students?class=${className}&section=${section}&subject=${subject}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.status === 401) {
        window.location.href = '/login';
        return;
      }
      if (!res.ok) throw new Error('Failed to fetch students');
      const data = await res.json();
      setStudents(data.students || []);
    } catch (err) {
      setError('Error fetching students');
      setStudents([]);
    }
  };
  console.log(selected.className, selected.section);
  useEffect(() => {
    localStorage.setItem('selectedClass', JSON.stringify({ className, section, subject }));
    fetchStudents();
    // eslint-disable-next-line
  }, [className, section, subject]);

  const handleOpen = (student: Student | null = null) => {
    setEditStudent(student);
    if (student && typeof student === 'object') {
      setForm({
        registration_number: String(student.registration_number || ''),
        name: student.name || '',
        category: student.category || 'A'
      });
    } else {
      setForm({ registration_number: '', name: '', category: 'A' });
    }
    setOpen(true);
    setError('');
  };
  const handleClose = () => setOpen(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [e.target.name]: String(e.target.value) });

  const handleSave = async () => {
    if (!form.registration_number || !form.name) { setError('All fields required'); return; }
    try {
      if (editStudent) {
        const token = localStorage.getItem('token');
        const res = await fetch(`${API_URL}/students/${editStudent.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ ...form, class: className, section: section, subject: subject })
        });
        if (res.status === 401) {
          window.location.href = '/login';
          return;
        }
        if (!res.ok) throw new Error('Failed to update student');
      } else {
        const token = localStorage.getItem('token');
        const res = await fetch(`${API_URL}/students`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ ...form, class: className, section: section, subject: subject })
        });
        if (res.status === 401) {
          window.location.href = '/login';
          return;
        }
        if (!res.ok) throw new Error('Failed to add student');
      }
      fetchStudents();
      handleClose();
    } catch (e) { setError('Error saving student'); }
  };

  const handleDelete = async (student: Student) => {
    if (window.confirm('Delete this student?')) {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${API_URL}/students/${student.id}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
        if (res.status === 401) {
          window.location.href = '/login';
          return;
        }
        if (!res.ok) throw new Error('Failed to delete student');
        fetchStudents();
      } catch (e) {
        setError('Error deleting student');
      }
    }
  };

  const handleCSV = async () => {
    if (!csvFile) return;
    const formData = new FormData();
    formData.append('csv', csvFile);
    formData.append('class', className);
    formData.append('section', section);
    formData.append('subject', subject);
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}/students/upload-csv`, {
      method: 'POST',
      body: formData,
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    if (res.status === 401) {
      window.location.href = '/';
      return;
    }
    if (!res.ok) {
      setError('Failed to upload CSV');
      return;
    }
    setCsvFile(null);
    fetchStudents();
  };

  const downloadAllPapers = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}/students/download-all-papers?class=${className}&section=${section}&subject=${subject}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    if (res.status === 401) {
      window.location.href = '/login';
      return;
    }
    if (!res.ok) {
      setError('Failed to download papers');
      return;
    }
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'personalized_papers.zip';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  };

  // Sample CSV download handler
  const handleDownloadSampleCSV = () => {
    // Only registration_number, name, category; no subject
    const sample = 'registration_number,name,category\n520000000,Sample Student A,A\n1320000000,Sample Student B,B\n';
    const blob = new Blob([sample], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample_students.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  };

  // Fetch student name by register number
  const fetchStudentName = async (registration_number: string) => {
    if (!registration_number) return;
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${API_URL}/students/by-registration-number?registration_number=${registration_number}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success && data.student && data.student.name) {
        setForm(f => ({ ...f, name: data.student.name }));
        // Optionally focus the name field
        if (nameInputRef.current) nameInputRef.current.focus();
      }
    } catch {}
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f7f9fc', width: '100vw', py: { xs: 1, sm: 2 }, px: { xs: 0, sm: 2, md: 4 }, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Stack direction="row" alignItems="center" sx={{ width: '100%'}}>
        <IconButton onClick={() => navigate('/dashboard')} size="large">
          <ArrowBackIcon />
        </IconButton>
      </Stack>
      <Paper sx={{ width: '100%', p: { xs: 1, sm: 3 }, mb: 3, borderRadius: 0, boxShadow: 3, px: 0, mt: 2 }}>
        {/* Dynamic Class/Section/Subject Selection */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 2, px: { xs: 1, sm: 4 } }}>
          <TextField select label="Class" value={className} onChange={e => setClassName(e.target.value)} sx={{ minWidth: 120 }} required>
            {classOptions.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
          </TextField>
          <TextField select label="Section" value={section} onChange={e => setSection(e.target.value)} sx={{ minWidth: 120 }} required>
            {sectionOptions.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
          </TextField>
          <TextField select label="Subject" value={subject} onChange={e => setSubject(e.target.value)} sx={{ minWidth: 120 }} required>
            {subjectOptions.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
          </TextField>
        </Stack>
        {/* Single search field for name or register number */}
  
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'stretch', sm: 'center' }} spacing={2} sx={{ mb: 3, px: { xs: 1, sm: 4 } }}>
       
        
          {/* <Typography variant="h6">Student Management</Typography> */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mt: { xs: 2, sm: 0 } }}>
          <TextField
            label="Search by Name or Register Number"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            size="small"
            sx={{ width: 300 }}
          />
         
            <Button
              variant="outlined"
              startIcon={<FileDownloadIcon />}
              onClick={handleDownloadSampleCSV}
            >
              Download Sample CSV
            </Button>
            <Button variant="contained" onClick={() => handleOpen()}>Add Student</Button>
            <Button variant="outlined" component="label">
              Upload CSV
              <input type="file" accept=".csv,text/csv" hidden onChange={e => {
                if (e.target.files && e.target.files[0]) setCsvFile(e.target.files[0]);
              }} />
            </Button>
            <Button variant="contained" onClick={handleCSV} disabled={!csvFile}>Submit CSV</Button>
            <Button variant="contained" color="secondary" onClick={downloadAllPapers}>Download All Papers</Button>
          </Stack>
        </Stack>
        <Box sx={{ width: '100%', overflowX: 'auto' }}>
          {/* Filter students by search field (matches name or registration number) */}
          <StudentTable students={students.filter(student => {
            const q = searchQuery.toLowerCase();
            return (
              student.name.toLowerCase().includes(q) ||
              student.registration_number.toLowerCase().includes(q)
            );
          })} onEdit={handleOpen} onDelete={handleDelete} />
        </Box>
      </Paper>
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
        <DialogTitle>{editStudent ? 'Edit Student' : 'Add Student'}</DialogTitle>
        <DialogContent>
          {/* <Button onClick={() => setRegisterEditable(e => !e)} sx={{ mb: 1 }}>
            {registerEditable ? 'Disable Typing' : 'Enable Typing'}
          </Button> */}
          <TextField label="Register Number" name="registration_number" value={form.registration_number} onChange={e => {
            handleChange(e);
            if (e.target.value.length >= 5) fetchStudentName(e.target.value);
          }} fullWidth margin="normal" />
          <TextField label="Name" name="name" value={form.name} onChange={handleChange} fullWidth margin="normal" inputRef={nameInputRef} />
          <TextField select label="Category" name="category" value={form.category} onChange={handleChange} fullWidth margin="normal">
            <MenuItem value="A">A</MenuItem>
            <MenuItem value="B">B</MenuItem>
          </TextField>
          {error && <Typography color="error" mt={1}>{error}</Typography>}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
} 