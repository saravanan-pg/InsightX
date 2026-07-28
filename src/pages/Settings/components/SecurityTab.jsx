import React, { useState } from 'react';
import { Box, Typography, Stack, Button, Divider, Paper, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from '@mui/material';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import DeleteForeverRoundedIcon from '@mui/icons-material/DeleteForeverRounded';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../../store/useAuthStore';

const SecurityTab = () => {
  const navigate = useNavigate();
  const logout = useAuthStore(state => state.logout);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleLogoutAll = () => {
    toast.success('Successfully logged out of all other devices.');
  };

  const handleDeleteSession = () => {
    logout();
    toast.success('Session destroyed. Logging out...');
    navigate('/login');
  };

  return (
    <Box sx={{ py: 2, maxWidth: 800 }}>
      <Typography variant="subtitle2" fontWeight="600" mb={3} color="text.secondary">Authentication</Typography>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box display="flex" alignItems="center">
          <LockRoundedIcon color="action" sx={{ mr: 2, fontSize: 32 }} />
          <Box>
            <Typography variant="body1" fontWeight="500">Password</Typography>
            <Typography variant="body2" color="text.secondary">Last changed 3 months ago</Typography>
          </Box>
        </Box>
        <Button variant="outlined" color="primary">Change Password</Button>
      </Box>
      <Divider sx={{ mb: 4 }} />

      <Typography variant="subtitle2" fontWeight="600" mb={3} color="text.secondary">Active Sessions</Typography>
      <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box display="flex">
            <DevicesRoundedIcon color="primary" sx={{ mr: 2, fontSize: 32 }} />
            <Box>
              <Typography variant="body1" fontWeight="bold">Windows PC • Chrome (Current)</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>India • IP: 192.168.1.1</Typography>
              <Typography variant="caption" color="success.main" fontWeight="bold" sx={{ mt: 1, display: 'block' }}>Active Now</Typography>
            </Box>
          </Box>
          <Button variant="text" color="error" size="small" onClick={() => setDialogOpen(true)}>
            End Session
          </Button>
        </Box>
      </Paper>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}>
        <Button variant="outlined" color="inherit" startIcon={<LogoutRoundedIcon />} onClick={handleLogoutAll}>
          Log out all devices
        </Button>
        <Button variant="outlined" color="error" startIcon={<DeleteForeverRoundedIcon />} onClick={() => setDialogOpen(true)}>
          Delete Account Data
        </Button>
      </Stack>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} PaperProps={{ sx: { borderRadius: 3, p: 1 } }}>
        <DialogTitle fontWeight="bold">Destroy Current Session?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will forcefully end your active session and redirect you to the login screen. You will need to log back in to access the dashboard.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)} color="inherit">Cancel</Button>
          <Button onClick={handleDeleteSession} color="error" variant="contained" disableElevation>
            Destroy Session
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SecurityTab;
