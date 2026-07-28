import React, { useState, useCallback } from 'react';
import { Button, CircularProgress, Tooltip, IconButton } from '@mui/material';
import ImageRoundedIcon from '@mui/icons-material/ImageRounded';
import toast from 'react-hot-toast';
import { exportChartToPNG } from '../../utils/exportChart';

const DownloadPNGButton = ({ 
  chartId, 
  filename = 'chart', 
  disabled = false,
  variant = 'outlined',
  size = 'medium',
  iconOnly = false,
  sx = {}
}) => {
  const [loading, setLoading] = useState(false);

  const isDisabled = disabled || !chartId || loading;

  const handleExport = useCallback(async () => {
    if (!chartId) return;
    
    setLoading(true);

    try {
      await exportChartToPNG(chartId, filename);
      toast.success('PNG downloaded successfully.');
    } catch (error) {
      console.error('Download PNG Error:', error);
      toast.error(error.message || 'Failed to download PNG');
    } finally {
      setLoading(false);
    }
  }, [chartId, filename]);

  const tooltipText = !chartId ? 'No chart available.' : 'Download PNG';

  if (iconOnly) {
    return (
      <Tooltip title={tooltipText}>
        <span>
          <IconButton 
            onClick={handleExport} 
            disabled={isDisabled}
            size={size}
            color="primary"
            sx={sx}
            aria-label="Download PNG"
          >
            {loading ? <CircularProgress size={20} color="inherit" /> : <ImageRoundedIcon />}
          </IconButton>
        </span>
      </Tooltip>
    );
  }

  return (
    <Tooltip title={tooltipText}>
      <span>
        <Button
          variant={variant}
          size={size}
          disabled={isDisabled}
          onClick={handleExport}
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <ImageRoundedIcon />}
          sx={sx}
          aria-label="Download PNG"
        >
          {loading ? 'Downloading...' : 'Download PNG'}
        </Button>
      </span>
    </Tooltip>
  );
};

export default React.memo(DownloadPNGButton);
