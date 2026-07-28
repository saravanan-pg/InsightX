import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';
import CustomButton from './CustomButton';

const ConfirmDialog = ({ open, title, message, confirmText = 'Confirm', cancelText = 'Cancel', onConfirm, onCancel, confirmColor = 'primary', loading = false }) => {
  return (
    <Dialog 
      open={open} 
      onClose={!loading ? onCancel : undefined}
      PaperProps={{
        sx: { borderRadius: 3, p: 1 }
      }}
    >
      <DialogTitle fontWeight="bold">{title}</DialogTitle>
      <DialogContent>
        <DialogContentText color="text.secondary">
          {message}
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onCancel} disabled={loading} color="inherit" sx={{ fontWeight: 600 }}>
          {cancelText}
        </Button>
        <CustomButton onClick={onConfirm} loading={loading} color={confirmColor} customVariant={confirmColor === 'error' ? 'danger' : undefined}>
          {confirmText}
        </CustomButton>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
