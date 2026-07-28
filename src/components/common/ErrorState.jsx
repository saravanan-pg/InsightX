import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';

const ErrorState = ({ title = 'Something went wrong', description = 'An error occurred while loading this data.', onRetry }) => {
  return (
    <Box 
      component={motion.div}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: { xs: 2, md: 4 }, height: '100%' }}
    >
      <Paper 
        elevation={0} 
        sx={{ 
          p: { xs: 3, md: 4 }, 
          textAlign: 'center', 
          bgcolor: (theme) => alpha(theme.palette.error.main, 0.05),
          border: '1px solid',
          borderColor: (theme) => alpha(theme.palette.error.main, 0.2),
          borderRadius: 4,
          maxWidth: 400,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        <Box sx={{ 
          color: 'error.main', 
          mb: 2,
          p: 1.5,
          borderRadius: '50%',
          bgcolor: (theme) => alpha(theme.palette.error.main, 0.1),
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <ErrorOutlineRoundedIcon sx={{ fontSize: 32 }} />
        </Box>
        <Typography variant="h6" fontWeight="bold" color="error.main" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" color="error.main" sx={{ mb: onRetry ? 3 : 0, opacity: 0.8 }}>
          {description}
        </Typography>
        {onRetry && (
          <Button variant="contained" color="error" onClick={onRetry} disableElevation>
            Try Again
          </Button>
        )}
      </Paper>
    </Box>
  );
};

export default ErrorState;
