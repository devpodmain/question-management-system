import React from 'react';
import { Box, Typography, Avatar, Grid, Paper } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import GroupIcon from '@mui/icons-material/Group';
import { useNavigate } from 'react-router-dom';


const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = React.useState(() => JSON.parse(localStorage.getItem('user') || '{}'));

  React.useEffect(() => {
    setUser(JSON.parse(localStorage.getItem('user') || '{}'));
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f7f9fc', width: '100vw', overflowX: 'hidden', p: 0, m: 0 }}>
      {/* Header */}
      {/* <Box sx={{ bgcolor: '#cce6ff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100vw', px: 0, py: 2 }}>
        <img src={schoolLogo} alt="School Logo" style={{ height: 60 }} />
        <Box textAlign="center">
          <Typography variant="h4" fontWeight={700} color="#174ea6">AMALORPAVAM</Typography>
          <Typography variant="h6" fontWeight={500} color="#174ea6">HIGHER SECONDARY SCHOOL</Typography>
        </Box>
        <img src={rightLogo} alt="Right Logo" style={{ height: 60 }} />
      </Box> */}
{/* <ProfileCard user={user} /> */}
      {/* Profile Section */}
      <Box sx={{
        bgcolor: '#1976d2', color: '#fff', py: 5, borderBottomLeftRadius: 40, borderBottomRightRadius: 40,
        display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', width: '100vw', px: 0
      }}>
        <Avatar sx={{ width: 90, height: 90, mb: 2, bgcolor: '#fff', color: '#1976d2', fontSize: 48 }} />
        <Typography variant="h6" fontWeight={700}>{user.staff_name}</Typography>
        <Typography> {user.designation} | {user.society_emp_code}</Typography>
      </Box>

      {/* Action Cards */}
      <Grid container spacing={3} justifyContent="center" alignItems="stretch" sx={{ mt: 4, maxWidth: 1200, mx: 'auto' }}>
        {/* @ts-ignore */}
        <Grid item xs={12} sm={4} sx={{ display: 'flex', flexGrow: 1 }}>
          <Paper elevation={3} onClick={() => navigate('/upload-paper')} sx={{ p: 4, borderRadius: 4, textAlign: 'center', minHeight: 180, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', cursor: 'pointer' }}>
            <UploadFileIcon sx={{ fontSize: 48, color: '#1976d2' }} />
            <Typography sx={{ mt: 2, color: '#1976d2', fontWeight: 600, fontSize: 18 }}>Upload Question Paper</Typography>
          </Paper>
        </Grid>
        {/* @ts-ignore */}
        {/* <Grid item xs={12} sm={4} sx={{ display: 'flex', flexGrow: 1 }}>
          <Paper elevation={3} onClick={() => navigate('/generate-pdf')} sx={{ p: 4, borderRadius: 4, textAlign: 'center', minHeight: 180, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', cursor: 'pointer' }}>
            <PictureAsPdfIcon sx={{ fontSize: 48, color: '#e53935' }} />
            <Typography sx={{ mt: 2, color: '#e53935', fontWeight: 600, fontSize: 18 }}>Generate PDF</Typography>
          </Paper>
        </Grid> */}
        {/* @ts-ignore */}
        <Grid item xs={12} sm={4} sx={{ display: 'flex', flexGrow: 1 }}>
          <Paper elevation={3} onClick={() => navigate('/students')} sx={{ p: 4, borderRadius: 4, textAlign: 'center', minHeight: 180, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', cursor: 'pointer' }}>
            <GroupIcon sx={{ fontSize: 48, color: '#43a047' }} />
            <Typography sx={{ mt: 2, color: '#43a047', fontWeight: 600, fontSize: 18 }}>Student Management</Typography>
          </Paper>
        </Grid>
      </Grid>
      {/*
      Add this to your index.css or App.css for global reset:
      body, #root {
        margin: 0;
        padding: 0;
        width: 100vw;
        overflow-x: hidden;
      }
      */}
    </Box>
  );
};

export default Dashboard; 