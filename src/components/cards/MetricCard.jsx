import React from 'react';
import { Box, Typography } from '@mui/material';
import DashboardCard from './DashboardCard';

const MetricCard = ({ title, primaryMetric, secondaryMetric, loading }) => {
  return (
    <DashboardCard loading={loading}>
      <Typography variant="subtitle2" color="text.secondary" fontWeight="600" gutterBottom>
        {title}
      </Typography>
      <Box sx={{ mt: 1 }}>
        <Typography variant="h3" fontWeight="bold" color="text.primary">
          {primaryMetric}
        </Typography>
        {secondaryMetric && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {secondaryMetric}
          </Typography>
        )}
      </Box>
    </DashboardCard>
  );
};

export default MetricCard;
