import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded';
import { motion } from 'framer-motion';

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <Container component="main" maxWidth="sm" sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', textAlign: 'center' }}>
      <Box component={motion.div} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
        <SearchOffRoundedIcon color="primary" sx={{ fontSize: 120, mb: 2 }} aria-hidden="true" />
        <Typography variant="h1" fontWeight="bold" color="text.primary" gutterBottom>
          404
        </Typography>
        <Typography variant="h5" color="text.secondary" gutterBottom>
          Page Not Found
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          We're sorry, the page you requested could not be found. Please go back to the dashboard or contact support if the problem persists.
        </Typography>
        <Button variant="contained" size="large" onClick={() => navigate('/')}>
          Return to Dashboard
        </Button>
      </Box>
    </Container>
  );
};

export default NotFound;
