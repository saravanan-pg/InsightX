import React from 'react';
import { 
  Dialog, DialogTitle, DialogContent, DialogContentText, 
  DialogActions, Button, Box, Typography 
} from '@mui/material';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import toast from 'react-hot-toast';
import useAuthStore from '../../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../routes/routeConfig';

const LogoutDialog = ({ open, onClose }) => {
  const logout = useAuthStore(state => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('You have been logged out successfully.');
    onClose();
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="xs" 
      fullWidth
      PaperProps={{
        sx: { 
          width: { xs: '95%', sm: '100%' }, 
          m: { xs: 1, sm: 2 },
          borderRadius: 4,
          p: 1
        }
      }}
      slotProps={{
        backdrop: {
          sx: {
            backdropFilter: 'blur(4px)',
            backgroundColor: 'rgba(0,0,0,0.4)',
          }
        }
      }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1.5, pb: 1 }}>
        <Box sx={{ 
          p: 1, 
          borderRadius: 2, 
          bgcolor: (theme) => `${theme.palette.error.main}15`, 
          color: 'error.main',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <LogoutRoundedIcon fontSize="small" />
        </Box>
        <Typography variant="h6" fontWeight="bold">
          Sign out
        </Typography>
      </DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ color: 'text.secondary' }}>
          Are you sure you want to sign out of InsightX? You will need to log in again to access your dashboard.
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3, pt: 1, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5 }}>
        <Button onClick={onClose} variant="outlined" color="inherit" fullWidth sx={{ borderRadius: 2 }}>
          Cancel
        </Button>
        <Button onClick={handleLogout} variant="contained" color="error" disableElevation fullWidth sx={{ ml: { sm: 0 }, mt: { xs: 1, sm: 0 }, borderRadius: 2 }}>
          Sign out
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LogoutDialog;
