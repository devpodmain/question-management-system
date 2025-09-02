import React from 'react';
import { Card, CardActionArea, Box, Typography, Badge } from '@mui/material';

interface CardTileProps {
  icon: React.ReactNode;
  title: string;
  badge?: number;
  onClick?: () => void;
  color?: string;
}

export default function CardTile({ icon, title, badge, onClick, color = '#1976d2' }: CardTileProps) {
  return (
    <Card sx={{ borderRadius: 4, minWidth: 180, minHeight: 160, m: 'auto', boxShadow: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <CardActionArea onClick={onClick} sx={{ p: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <Badge badgeContent={badge} color="error" invisible={!badge} sx={{ mb: 1 }}>
          <Box sx={{ fontSize: 56, color, mb: 1 }}>{icon}</Box>
        </Badge>
        <Typography variant="subtitle1" color={color} sx={{ fontWeight: 500, fontSize: 16, mt: 0.5, textAlign: 'center' }}>{title}</Typography>
      </CardActionArea>
    </Card>
  );
} 