import React from 'react';
import { Box, Typography, Stack, IconButton, Tooltip } from '@mui/material';
import FilterListRoundedIcon from '@mui/icons-material/FilterListRounded';
import RefreshButton from '../common/RefreshButton';
import DownloadPNGButton from '../common/DownloadPNGButton';

const ChartHeader = ({ title, subtitle, onRefresh, onFilter, chartId, fileName }) => {
  return (
    <Box sx={{ px: 3, py: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h6" fontWeight="600">
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="text.secondary">
              {subtitle}
            </Typography>
          )}
        </Box>
        <Stack direction="row" spacing={1}>
          {onFilter && (
            <Tooltip title="Filter">
              <IconButton size="small" onClick={onFilter}>
                <FilterListRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
          {onRefresh && (
            <RefreshButton
              iconOnly
              size="small"
              onRefresh={onRefresh}
            />
          )}
          {chartId && (
            <DownloadPNGButton 
              iconOnly 
              size="small" 
              chartId={chartId} 
              filename={fileName || title.toLowerCase().replace(/\s+/g, '-')} 
            />
          )}
        </Stack>
      </Stack>
    </Box>
  );
};

export default ChartHeader;
