import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import UploadPaper from './pages/UploadPaper';
import GeneratePDF from './pages/GeneratePDF';
import SelectClass from './pages/SelectClass';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import SchoolHeader from './components/SchoolHeader';

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#00c6ff' },
  },
});

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuth = !!localStorage.getItem('user');
  return isAuth ? <>{children}</> : <Navigate to="/login" />;
}

function ClassSelectedRoute({ children }: { children: React.ReactNode }) {
  const selected = !!localStorage.getItem('selectedClass');
  return selected ? <>{children}</> : <Navigate to="/select-class" />;
}

function AppRoutes() {

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/select-class" element={<ProtectedRoute><SelectClass /></ProtectedRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute><ClassSelectedRoute><Dashboard /></ClassSelectedRoute></ProtectedRoute>} />
      <Route path="/students" element={<ProtectedRoute><ClassSelectedRoute><Students /></ClassSelectedRoute></ProtectedRoute>} />
      <Route path="/upload-paper" element={<ProtectedRoute><ClassSelectedRoute><UploadPaper /></ClassSelectedRoute></ProtectedRoute>} />
      <Route path="/generate-pdf" element={<ProtectedRoute><ClassSelectedRoute><GeneratePDF /></ClassSelectedRoute></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}

function AppWithHeader() {
  const location = useLocation();
  const hideHeader = location.pathname === '/' || location.pathname === '/login';
  return (
    <>
      {!hideHeader && <SchoolHeader />}
      <AppRoutes />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        <AppWithHeader />
      </Router>
    </ThemeProvider>
  );
} 