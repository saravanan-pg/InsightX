import React from 'react';
import { Chip } from '@mui/material';

const StatusChip = ({ status, label }) => {
  let color = 'default';
  
  switch (status?.toLowerCase()) {
    case 'success':
    case 'active':
    case 'completed':
      color = 'success';
      break;
    case 'warning':
    case 'pending':
      color = 'warning';
      break;
    case 'error':
    case 'failed':
    case 'inactive':
      color = 'error';
      break;
    case 'info':
      color = 'info';
      break;
    default:
      color = 'default';
  }

  return (
    <Chip 
      label={label || status} 
      color={color} 
      size="small" 
      sx={{ 
        fontWeight: 600, 
        borderRadius: '6px',
        '&.MuiChip-colorSuccess': { bgcolor: 'success.50', color: 'success.dark' },
        '&.MuiChip-colorWarning': { bgcolor: 'warning.50', color: 'warning.dark' },
        '&.MuiChip-colorError': { bgcolor: 'error.50', color: 'error.dark' },
        '&.MuiChip-colorInfo': { bgcolor: 'info.50', color: 'info.dark' },
      }} 
    />
  );
};

export default StatusChip;
