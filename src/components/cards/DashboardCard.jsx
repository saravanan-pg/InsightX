import React from 'react';
import { Paper, Box, Typography, Divider, Stack } from '@mui/material';
import LoadingState from '../common/LoadingState';

const DashboardCard = ({ title, action, children, height = '100%', loading = false }) => {
  return (
    <Paper elevation={1} sx={{ height, display: 'flex', flexDirection: 'column', borderRadius: 4, overflow: 'hidden' }}>
      {(title || action) && (
        <Box sx={{ px: 3, py: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" fontWeight="600">
              {title}
            </Typography>
            {action && <Box>{action}</Box>}
          </Stack>
        </Box>
      )}
      {(title || action) && <Divider />}
      <Box sx={{ flexGrow: 1, p: 3, overflow: 'auto' }}>
        {loading ? <LoadingState variant="card" /> : children}
      </Box>
    </Paper>
  );
};

export default DashboardCard;
