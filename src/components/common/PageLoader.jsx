import React from 'react';
import { Box, Skeleton, Stack } from '@mui/material';

const PageLoader = () => {
  return (
    <Box sx={{ width: '100%', p: 2 }}>
      <Stack spacing={3}>
        <Skeleton variant="rounded" width="40%" height={40} />
        <Skeleton variant="rounded" width="100%" height={150} />
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
          <Skeleton variant="rounded" width="100%" height={250} />
          <Skeleton variant="rounded" width="100%" height={250} />
        </Stack>
      </Stack>
    </Box>
  );
};

export default PageLoader;
