import React, { useState, useCallback } from 'react';
import { 
  Button, 
  IconButton, 
  Tooltip, 
  CircularProgress,
  Snackbar,
  Alert
} from '@mui/material';
import { Refresh as RefreshIcon } from '@mui/icons-material';
import { useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';

const RefreshButton = ({ 
  queryKeys = [], 
  onRefresh, 
  loadingText = 'Refreshing...', 
  successMessage = 'Data refreshed successfully.', 
  iconOnly = false, 
  size = 'medium', 
  variant = 'contained',
  sx = {}
}) => {
  const queryClient = useQueryClient();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, type: 'success', message: '' });

  const handleRefresh = useCallback(async () => {
    if (isRefreshing) return;
    
    setIsRefreshing(true);
    try {
      if (onRefresh) {
        await onRefresh();
      } else if (queryKeys.length > 0) {
        await Promise.all(
          queryKeys.map(key => 
            queryClient.invalidateQueries({ queryKey: Array.isArray(key) ? key : [key] })
          )
        );
        await Promise.all(
          queryKeys.map(key => 
            queryClient.refetchQueries({ queryKey: Array.isArray(key) ? key : [key] })
          )
        );
      } else {
        // Fallback: invalidate everything if no specific keys or onRefresh provided
        await queryClient.invalidateQueries();
        await queryClient.refetchQueries();
      }
      
      setSuccess(true);
      setSnackbar({ open: true, type: 'success', message: successMessage });
      
      // Reset success state for animation
      setTimeout(() => setSuccess(false), 1000);
    } catch (error) {
      console.error('Refresh failed:', error);
      setSnackbar({ open: true, type: 'error', message: 'Refresh failed. Please try again.' });
    } finally {
      setIsRefreshing(false);
    }
  }, [isRefreshing, onRefresh, queryKeys, queryClient, successMessage]);

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') return;
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  const IconComponent = (
    <motion.div
      animate={success ? { rotate: 360 } : { rotate: 0 }}
      transition={{ duration: 0.5 }}
      style={{ display: 'flex' }}
    >
      <RefreshIcon fontSize="inherit" />
    </motion.div>
  );

  return (
    <>
      <Tooltip title={isRefreshing ? loadingText : 'Refresh'}>
        <span>
          {iconOnly ? (
            <IconButton 
              onClick={handleRefresh} 
              disabled={isRefreshing} 
              size={size}
              color="primary"
              sx={sx}
              aria-label="Refresh data"
            >
              {isRefreshing ? <CircularProgress size={size === 'small' ? 16 : 24} color="inherit" /> : IconComponent}
            </IconButton>
          ) : (
            <Button 
              onClick={handleRefresh} 
              disabled={isRefreshing}
              variant={variant}
              size={size}
              sx={sx}
              aria-label="Refresh data"
              startIcon={isRefreshing ? <CircularProgress size={size === 'small' ? 16 : 24} color="inherit" /> : IconComponent}
            >
              {isRefreshing ? loadingText : 'Refresh'}
            </Button>
          )}
        </span>
      </Tooltip>

      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={6000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.type} 
          sx={{ width: '100%' }}
          action={
            snackbar.type === 'error' ? (
              <Button color="inherit" size="small" onClick={handleRefresh}>
                RETRY
              </Button>
            ) : null
          }
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default React.memo(RefreshButton);
