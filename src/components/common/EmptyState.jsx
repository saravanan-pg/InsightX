import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';
import FolderOffOutlinedIcon from '@mui/icons-material/FolderOffOutlined';

const EmptyState = ({ title = 'No Data Found', description = 'We could not find anything here.', buttonText, onAction, icon }) => {
  return (
    <Box 
      component={motion.div}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 6, px: 2, textAlign: 'center', height: '100%' }}
    >
      <Paper 
        elevation={0}
        sx={{
          p: { xs: 3, md: 5 },
          borderRadius: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          bgcolor: (theme) => alpha(theme.palette.divider, 0.04),
          border: '1px dashed',
          borderColor: 'divider',
          maxWidth: 400,
          width: '100%'
        }}
      >
        <Box sx={{ 
          color: 'text.secondary', 
          mb: 3,
          p: 2,
          borderRadius: '50%',
          bgcolor: (theme) => alpha(theme.palette.text.secondary, 0.08),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {icon ? icon : <FolderOffOutlinedIcon sx={{ fontSize: 40 }} />}
        </Box>
        <Typography variant="h6" fontWeight="bold" color="text.primary" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: buttonText ? 3 : 0, maxWidth: '80%' }}>
          {description}
        </Typography>
        {buttonText && onAction && (
          <Button variant="contained" color="primary" onClick={onAction} disableElevation>
            {buttonText}
          </Button>
        )}
      </Paper>
    </Box>
  );
};

export default EmptyState;
