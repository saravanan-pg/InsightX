import React from 'react';
import { Paper, Box, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';

const SummaryCard = ({ title, value, subtitle, icon, color = 'primary.main' }) => {
  return (
    <Paper elevation={1} sx={{ p: 3, borderRadius: 4, display: 'flex', alignItems: 'center', gap: 3 }}>
      <Box 
        sx={{ 
          width: 56, 
          height: 56, 
          borderRadius: 3, 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
          color: color,
        }}
        style={{ backgroundColor: `color-mix(in srgb, ${color} 10%, transparent)` }}
      >
        {icon}
      </Box>
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="body2" color="text.secondary" fontWeight="500" gutterBottom>
          {title}
        </Typography>
        <Typography variant="h5" fontWeight="bold" color="text.primary">
          {value}
        </Typography>
        {subtitle && (
          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </Box>
    </Paper>
  );
};

export default SummaryCard;
