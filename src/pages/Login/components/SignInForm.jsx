import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Box, Typography, TextField, Button, 
  FormControlLabel, Checkbox, InputAdornment, IconButton, CircularProgress
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import toast from 'react-hot-toast';
import useAuthStore from '../../../store/useAuthStore';
import { ROUTES } from '../../../routes/routeConfig';
import ForgotPasswordDialog from './ForgotPasswordDialog';

const SignInForm = ({ onSwitchToSignUp, prefilledEmail }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore(state => state.login);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);

  useEffect(() => {
    if (prefilledEmail) {
      setEmail(prefilledEmail);
    }
  }, [prefilledEmail]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Email and password are required');
      return;
    }

    setLoading(true);
    // Simulate slight network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
      const user = login(email, password, rememberMe);
      toast.success('Successfully logged in');
      
      const landingPage = user.settings?.dashboard?.landingPage || 'dashboard';
      let defaultRoute = ROUTES.DASHBOARD;
      if (landingPage === 'countries') defaultRoute = ROUTES.COUNTRIES;
      else if (landingPage === 'charts') defaultRoute = ROUTES.CHARTS;
      else if (landingPage === 'settings') defaultRoute = ROUTES.SETTINGS;

      const from = location.state?.from?.pathname || defaultRoute;
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Email Address"
          type="email"
          variant="outlined"
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          disabled={loading}
        />
        <TextField
          fullWidth
          label="Password"
          type={showPassword ? 'text' : 'password'}
          variant="outlined"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          disabled={loading}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" disabled={loading}>
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            )
          }}
        />
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1, mb: 3 }}>
          <FormControlLabel 
            control={<Checkbox color="primary" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} disabled={loading} />} 
            label={<Typography variant="body2">Remember me</Typography>}
          />
          <Typography 
            variant="body2" 
            color="primary.main" 
            sx={{ cursor: 'pointer', fontWeight: 500, '&:hover': { textDecoration: 'underline' } }}
            onClick={() => setForgotPasswordOpen(true)}
          >
            Forgot password?
          </Typography>
        </Box>

        <Button
          fullWidth
          type="submit"
          variant="contained"
          size="large"
          disableElevation
          disabled={loading}
          sx={{ py: 1.5, borderRadius: 2 }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
        </Button>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            New to InsightX?{' '}
            <Typography 
              component="span" 
              color="primary.main" 
              fontWeight="bold" 
              sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
              onClick={onSwitchToSignUp}
            >
              Sign Up
            </Typography>
          </Typography>
        </Box>
      </form>

      <ForgotPasswordDialog 
        open={forgotPasswordOpen} 
        onClose={() => setForgotPasswordOpen(false)} 
      />
    </>
  );
};

export default SignInForm;
