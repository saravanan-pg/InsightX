import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, TextField, Button, 
  InputAdornment, IconButton, CircularProgress
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import toast from 'react-hot-toast';
import useAuthStore from '../../../store/useAuthStore';

const SignUpForm = ({ onSwitchToSignIn, onSignUpSuccess }) => {
  const register = useAuthStore(state => state.register);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);

  // Validation logic
  useEffect(() => {
    const newErrors = {};
    const { name, email, password, confirmPassword } = formData;

    if (!name) newErrors.name = 'Full Name is required';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) newErrors.email = 'Email is required';
    else if (!emailRegex.test(email)) newErrors.email = 'Enter a valid email address';

    if (!password) {
      newErrors.password = 'Password is required';
    } else {
      if (password.length < 8) newErrors.password = 'Minimum 8 characters';
      else if (!/[A-Z]/.test(password)) newErrors.password = 'Requires uppercase letter';
      else if (!/[a-z]/.test(password)) newErrors.password = 'Requires lowercase letter';
      else if (!/[0-9]/.test(password)) newErrors.password = 'Requires a number';
      else if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) newErrors.password = 'Requires a special character';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    setIsValid(Object.keys(newErrors).length === 0);
  }, [formData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate delay

    try {
      register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      toast.success('Account created successfully.');
      onSignUpSuccess(formData.email);
    } catch (error) {
      toast.error(error.message || 'Error creating account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextField
        fullWidth
        label="Full Name"
        name="name"
        variant="outlined"
        margin="normal"
        value={formData.name}
        onChange={handleChange}
        error={!!(formData.name && errors.name)}
        helperText={formData.name && errors.name ? errors.name : ''}
        disabled={loading}
      />
      
      <TextField
        fullWidth
        label="Email Address"
        name="email"
        type="email"
        variant="outlined"
        margin="normal"
        value={formData.email}
        onChange={handleChange}
        error={!!(formData.email && errors.email)}
        helperText={formData.email && errors.email ? errors.email : ''}
        disabled={loading}
      />

      <TextField
        fullWidth
        label="New Password"
        name="password"
        type={showPassword ? 'text' : 'password'}
        variant="outlined"
        margin="normal"
        value={formData.password}
        onChange={handleChange}
        error={!!(formData.password && errors.password)}
        helperText={formData.password && errors.password ? errors.password : ''}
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

      <TextField
        fullWidth
        label="Confirm Password"
        name="confirmPassword"
        type={showConfirmPassword ? 'text' : 'password'}
        variant="outlined"
        margin="normal"
        value={formData.confirmPassword}
        onChange={handleChange}
        error={!!(formData.confirmPassword && errors.confirmPassword)}
        helperText={formData.confirmPassword && errors.confirmPassword ? errors.confirmPassword : ''}
        disabled={loading}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end" disabled={loading}>
                {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          )
        }}
      />

      <Button
        fullWidth
        type="submit"
        variant="contained"
        size="large"
        disableElevation
        disabled={!isValid || loading}
        sx={{ py: 1.5, borderRadius: 2, mt: 3 }}
      >
        {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign Up'}
      </Button>

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Already have an account?{' '}
          <Typography 
            component="span" 
            color="primary.main" 
            fontWeight="bold" 
            sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
            onClick={onSwitchToSignIn}
          >
            Sign In
          </Typography>
        </Typography>
      </Box>
    </form>
  );
};

export default SignUpForm;
