import React from 'react';
import { Box, Divider, Typography } from '@mui/material';
import { visuallyHidden } from '@mui/utils';
import ChartHeader from './ChartHeader';
import ChartLoader from './ChartLoader';
import EmptyState from '../common/EmptyState';
import ErrorState from '../common/ErrorState';

const ChartContainer = ({ 
  title, 
  subtitle, 
  summary,
  loading = false, 
  error = false, 
  empty = false, 
  onRefresh, 
  onFilter, 
  chartId,
  children, 
  height = 350 
}) => {
  return (
    <Box component="section" aria-label={`Chart: ${title}`} sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <ChartHeader 
        title={title} 
        subtitle={subtitle} 
        chartId={chartId} 
        onRefresh={onRefresh} 
        onFilter={onFilter} 
      />
      <Divider />
      <Box sx={{ flexGrow: 1, minHeight: height, position: 'relative', p: 1 }}>
        {loading && <ChartLoader />}
        {error && !loading && <ErrorState onRetry={onRefresh} />}
        {empty && !loading && !error && (
          <EmptyState 
            title="No Chart Data" 
            description="There is no data available to render this visualization." 
          />
        )}
        {!loading && !error && !empty && (
          <Box sx={{ width: '100%', height: '100%' }} role="region" aria-label={`${title} visualization`}>
            <Box sx={visuallyHidden}>
              <Typography variant="h3">{title}</Typography>
              <Typography>{summary || `Visualization showing data for ${title}.`}</Typography>
              <Typography>Data summary: Interactive chart. Use table below or export options for raw data.</Typography>
            </Box>
            {children}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ChartContainer;
