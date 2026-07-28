import React from 'react';
import { Box, Skeleton, Stack, Paper } from '@mui/material';

const LoadingState = ({ variant = 'page' }) => {
  if (variant === 'card') {
    return (
      <Paper elevation={1} sx={{ p: 3, borderRadius: 4 }}>
        <Skeleton variant="text" width="60%" sx={{ mb: 1 }} />
        <Skeleton variant="rectangular" width="100%" height={100} sx={{ borderRadius: 2 }} />
      </Paper>
    );
  }

  if (variant === 'chart') {
    return (
      <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Skeleton variant="text" width="40%" sx={{ mb: 2 }} />
        <Skeleton variant="rectangular" width="100%" height={300} sx={{ borderRadius: 2, flexGrow: 1 }} />
      </Box>
    );
  }

  if (variant === 'table') {
    return (
      <Box sx={{ width: '100%' }}>
        <Stack spacing={1}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} variant="rectangular" width="100%" height={50} sx={{ borderRadius: 1 }} />
          ))}
        </Stack>
      </Box>
    );
  }

  if (variant === 'list') {
    return (
      <Stack spacing={2} sx={{ width: '100%' }}>
        {[1, 2, 3].map((i) => (
          <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Skeleton variant="circular" width={40} height={40} />
            <Box sx={{ flexGrow: 1 }}>
              <Skeleton variant="text" width="80%" />
              <Skeleton variant="text" width="40%" />
            </Box>
          </Box>
        ))}
      </Stack>
    );
  }

  // default 'page'
  return (
    <Box sx={{ width: '100%', p: 3 }}>
      <Stack spacing={3}>
        <Skeleton variant="rounded" width="30%" height={40} />
        <Skeleton variant="rounded" width="100%" height={200} />
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
          <Skeleton variant="rounded" width="100%" height={250} />
          <Skeleton variant="rounded" width="100%" height={250} />
        </Stack>
      </Stack>
    </Box>
  );
};

export default LoadingState;
