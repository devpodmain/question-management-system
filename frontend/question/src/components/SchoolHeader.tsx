import { Box, Typography, IconButton } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';
import schoolLogo from '../assets/school-logo.png';
import praisethelord from '../assets/praise-the-lord.webp';

export default function SchoolHeader() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <Box
      sx={{
        backgroundColor: '#cceaff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        px: { xs: 1, sm: 2 },
        py: { xs: 1, sm: 1 },
        textAlign: 'center',
      }}
    >
      {/* Left: School Logo */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          minWidth: 60,
          mr: { xs: 0, sm: 2 },
        }}
      >
        <Box
          component="img"
          src={schoolLogo}
          alt="Logo"
          sx={{ height: { xs: 36, sm: 60, md: 80 }, width: 'auto' }}
        />
      </Box>

      {/* Center: School Name and Subtitle */}
      <Box
        sx={{
          flex: 1,
          minWidth: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 'bold',
            color: '#004899',
            letterSpacing: 2,
            fontSize: { xs: 16, sm: 24, md: 28 },
            lineHeight: 1.1,
          }}
        >
          AMALORPAVAM
        </Typography>
        <Typography variant="subtitle2" sx={{ color: '#004899', fontSize: { xs: 9, sm: 14, md: 16 }, lineHeight: 1.1 }}>
          HIGHER SECONDARY SCHOOL
        </Typography>
      </Box>

      {/* Right: Hamburger menu on mobile, logout/right logo on desktop */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          minWidth: 60,
          ml: { xs: 0, sm: 2 },
        }}
      >
        {/* Hamburger menu icon on mobile only */}
        <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
          <IconButton color="primary" sx={{ p: 0.5 }}>
            <MenuOutlinedIcon sx={{ fontSize: 28 }} />
          </IconButton>
        </Box>
        {/* Desktop: right logo and logout icon */}
        <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 1 }}>
          <Box
            component="img"
            src={praisethelord}
            alt="Logo"
            sx={{ height: { sm: 60, md: 80 }, width: 'auto', mr: { sm: 1, md: 2 } }}
          />
          <IconButton
            color="primary"
            onClick={handleLogout}
            sx={{
              backgroundColor: 'transparent',
              '&:hover': { backgroundColor: '#e3f0ff' },
              fontSize: { sm: 24, md: 32 },
            }}
          >
            <LogoutOutlinedIcon sx={{ fontSize: { sm: 24, md: 32 } }} />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}
