import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  handleReload = () => {
    window.location.reload();
  };

  handleReturn = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: '#F8FAFC' }}>
          <Paper elevation={1} sx={{ p: 5, textAlign: 'center', borderRadius: 4, maxWidth: 450 }}>
            <ErrorOutlineRoundedIcon color="error" sx={{ fontSize: 70, mb: 2 }} />
            <Typography variant="h5" gutterBottom fontWeight="bold">
              Oops! Something went wrong.
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
              An unexpected error occurred in the application. Please try refreshing the page or returning to the dashboard.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button variant="outlined" onClick={this.handleRetry}>
                Retry
              </Button>
              <Button variant="outlined" onClick={this.handleReload}>
                Reload Page
              </Button>
              <Button variant="contained" onClick={this.handleReturn} disableElevation>
                Go to Dashboard
              </Button>
            </Box>
          </Paper>
        </Box>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
