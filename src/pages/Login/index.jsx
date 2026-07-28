import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Box, Typography, Paper, useTheme, Tabs, Tab } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import TimelineRoundedIcon from '@mui/icons-material/TimelineRounded';
import { ROUTES } from '../../routes/routeConfig';
import useAuthStore from '../../store/useAuthStore';
import SignInForm from './components/SignInForm';
import SignUpForm from './components/SignUpForm';

const formVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? 50 : -50,
    opacity: 0
  })
};

const Login = () => {
  const theme = useTheme();
  const currentUser = useAuthStore(state => state.currentUser);
  
  const [activeTab, setActiveTab] = useState(0); // 0: SignIn, 1: SignUp
  const [direction, setDirection] = useState(0);
  const [prefilledEmail, setPrefilledEmail] = useState('');

  // Navigation Guard
  if (currentUser) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  const handleTabChange = (event, newValue) => {
    setDirection(newValue > activeTab ? 1 : -1);
    setActiveTab(newValue);
  };

  const handleSwitchToSignUp = () => {
    setDirection(1);
    setActiveTab(1);
  };

  const handleSwitchToSignIn = () => {
    setDirection(-1);
    setActiveTab(0);
  };

  const handleSignUpSuccess = (email) => {
    setPrefilledEmail(email);
    setDirection(-1);
    setActiveTab(0);
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      bgcolor: 'background.default',
      backgroundImage: theme.palette.mode === 'dark' 
        ? 'radial-gradient(circle at 50% 0%, rgba(37, 99, 235, 0.15), transparent 60%)'
        : 'radial-gradient(circle at 50% 0%, rgba(37, 99, 235, 0.08), transparent 60%)',
      p: 2
    }}>
      <Paper elevation={1} sx={{ 
        p: { xs: 3, md: 5 }, 
        width: '100%', 
        maxWidth: 420, 
        borderRadius: 4, 
        overflow: 'hidden',
        boxShadow: theme.palette.mode === 'dark' 
          ? '0 25px 50px -12px rgba(0, 0, 0, 0.5)' 
          : '0 25px 50px -12px rgba(0, 0, 0, 0.1)'
      }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
          <Box sx={{ 
            width: 56, height: 56, borderRadius: 3, 
            bgcolor: 'primary.main', display: 'flex', 
            justifyContent: 'center', alignItems: 'center',
            color: 'primary.contrastText', mb: 2,
            boxShadow: `0 8px 16px ${theme.palette.primary.main}40`
          }}>
            <TimelineRoundedIcon fontSize="large" />
          </Box>
          <Typography variant="h5" fontWeight="bold">
            InsightX
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {activeTab === 0 ? 'Welcome back! Please sign in to continue.' : 'Create a new account to get started.'}
          </Typography>
        </Box>

        <Tabs 
          value={activeTab} 
          onChange={handleTabChange} 
          variant="fullWidth" 
          sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Sign In" sx={{ fontWeight: 'bold' }} />
          <Tab label="Sign Up" sx={{ fontWeight: 'bold' }} />
        </Tabs>

        <Box sx={{ position: 'relative', minHeight: 380 }}>
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeTab}
              custom={direction}
              variants={formVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              style={{ width: '100%' }}
            >
              {activeTab === 0 ? (
                <SignInForm 
                  onSwitchToSignUp={handleSwitchToSignUp} 
                  prefilledEmail={prefilledEmail} 
                />
              ) : (
                <SignUpForm 
                  onSwitchToSignIn={handleSwitchToSignIn} 
                  onSignUpSuccess={handleSignUpSuccess} 
                />
              )}
            </motion.div>
          </AnimatePresence>
        </Box>
      </Paper>
    </Box>
  );
};

export default Login;
