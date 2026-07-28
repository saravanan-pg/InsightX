import React from 'react';
import LoadingState from '../common/LoadingState';
import { Box } from '@mui/material';

const ChartLoader = () => {
  return (
    <Box sx={{ p: 2, height: '100%' }}>
      <LoadingState variant="chart" />
    </Box>
  );
};

export default ChartLoader;
