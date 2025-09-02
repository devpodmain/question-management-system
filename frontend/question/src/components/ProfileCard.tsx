import { Card, CardContent, Avatar, Typography } from '@mui/material';

type ProfileCardProps = {
  user: {
    name?: string;
    className?: string;
    registerNumber?: string;
    [key: string]: any;
  };
};

export default function ProfileCard({ user }: ProfileCardProps) {
  return (
    <Card sx={{ borderRadius: 4, p: 4,mt:2, mb: 3, maxWidth: 400, mx: 'auto', boxShadow: 2 }}>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Avatar sx={{ width: 80, height: 80, bgcolor: '#1976d2', mb: 2 }} />
        <Typography variant="h6" fontWeight={700}>{user?.staff_name?.toUpperCase()}</Typography>
        <Typography fontSize={16} color="text.secondary">Class {user?.className}</Typography>
        <Typography fontSize={14} color="text.secondary">Reg. No: {user?.registerNumber}</Typography>
      </CardContent>
    </Card>
  );
} 