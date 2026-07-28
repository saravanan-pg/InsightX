import React from 'react';
import { Paper } from '@mui/material';
import ChartContainer from './ChartContainer';

const ChartCard = (props) => {
  return (
    <Paper elevation={1} sx={{ height: '100%', borderRadius: 4, overflow: 'hidden' }}>
      <ChartContainer {...props} />
    </Paper>
  );
};

export default ChartCard;
