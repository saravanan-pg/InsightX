import React from 'react';
import { Button, CircularProgress } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledButton = styled(Button)(({ theme, customVariant }) => ({
  borderRadius: 8,
  textTransform: 'none',
  fontWeight: 600,
  padding: '8px 16px',
  boxShadow: 'none',
  '&:hover': {
    boxShadow: `0 4px 12px ${theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.1)'}`,
  },
  ...(customVariant === 'danger' && {
    backgroundColor: theme.palette.error.main,
    color: theme.palette.error.contrastText,
    '&:hover': {
      backgroundColor: theme.palette.error.dark,
    }
  })
}));

const CustomButton = ({ 
  children, 
  variant = 'contained', 
  color = 'primary', 
  customVariant, 
  loading = false, 
  startIcon, 
  endIcon, 
  disabled,
  ...props 
}) => {
  return (
    <StyledButton
      variant={customVariant === 'danger' ? 'contained' : variant}
      color={customVariant === 'danger' ? 'error' : color}
      customVariant={customVariant}
      disabled={disabled || loading}
      startIcon={loading ? <CircularProgress size={20} color="inherit" /> : startIcon}
      endIcon={!loading && endIcon}
      {...props}
    >
      {children}
    </StyledButton>
  );
};

export default CustomButton;
