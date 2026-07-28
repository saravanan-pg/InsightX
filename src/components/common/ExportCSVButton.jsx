import React, { useState, useCallback } from 'react';
import { Button, CircularProgress, Tooltip, IconButton } from '@mui/material';
import FileDownloadRoundedIcon from '@mui/icons-material/FileDownloadRounded';
import toast from 'react-hot-toast';
import { exportCsv } from '../../utils/exportCsv';

const ExportCSVButton = ({ 
  data, 
  columns, 
  filename = 'export', 
  disabled = false,
  variant = 'outlined',
  size = 'medium',
  iconOnly = false,
  sx = {}
}) => {
  const [loading, setLoading] = useState(false);

  const hasData = data && data.length > 0;
  const isDisabled = disabled || !hasData || loading;

  const handleExport = useCallback(async () => {
    if (!hasData) return;
    
    setLoading(true);
    // Slight delay to allow UI to update to loading state
    await new Promise(resolve => setTimeout(resolve, 100));

    try {
      exportCsv(filename, data, columns);
      toast.success('CSV exported successfully.');
    } catch (error) {
      console.error('Export CSV Error:', error);
      toast.error(error.message || 'Failed to export CSV');
    } finally {
      setLoading(false);
    }
  }, [data, columns, filename, hasData]);

  const tooltipText = !hasData ? 'No data available.' : 'Export CSV';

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
            aria-label="Export CSV"
          >
            {loading ? <CircularProgress size={20} color="inherit" /> : <FileDownloadRoundedIcon />}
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
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <FileDownloadRoundedIcon />}
          sx={sx}
          aria-label="Export CSV"
        >
          {loading ? 'Exporting...' : 'Export CSV'}
        </Button>
      </span>
    </Tooltip>
  );
};

export default React.memo(ExportCSVButton);
