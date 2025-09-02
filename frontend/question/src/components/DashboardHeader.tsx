import { Box, Typography, Avatar } from '@mui/material';

interface DashboardHeaderProps {
  user: {
    name?: string;
    className?: string;
    registerNumber?: string;
  };
  schoolLogo: string;
  rightLogo: string;
}

export default function DashboardHeader({ user, schoolLogo, rightLogo }: DashboardHeaderProps) {
  return (
    <Box sx={{ bgcolor: '#e3f0ff', p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Box display="flex" alignItems="center">
        <img src={schoolLogo} alt="School Logo" style={{ height: 60, marginRight: 16 }} />
        <Box>
          <Typography variant="h4" fontWeight={700} color="#174ea6">AMALORPAVAM</Typography>
          <Typography variant="h6" fontWeight={500} color="#174ea6">HIGHER SECONDARY SCHOOL</Typography>
        </Box>
      </Box>
      <Box display="flex" alignItems="center">
        <Avatar sx={{ width: 64, height: 64, bgcolor: '#1976d2', mr: 2 }} />
        <Box textAlign="right">
          <Typography fontWeight={700}>{user?.name?.toUpperCase()}</Typography>
          <Typography fontSize={14}>Class {user?.className} | Reg. No: {user?.registerNumber}</Typography>
        </Box>
        <img src={rightLogo} alt="Right Logo" style={{ height: 60, marginLeft: 16 }} />
      </Box>
    </Box>
  );
} 