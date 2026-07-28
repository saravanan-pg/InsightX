import React from 'react';
import { Box, Grid, TextField, Button, MenuItem, Stack } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import useSettingsStore from '../../../store/useSettingsStore';
import toast from 'react-hot-toast';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';
import useAuthStore from '../../../store/useAuthStore';

const GeneralTab = () => {
  const { profile, setProfile } = useSettingsStore();
  const updateUserAccount = useAuthStore(state => state.updateUserAccount);

  const { control, handleSubmit, reset, formState: { errors, isDirty, isSubmitting } } = useForm({
    defaultValues: profile,
  });

  const onSubmit = async (data) => {
    try {
      if (data.fullName !== profile.fullName || data.email !== profile.email) {
        updateUserAccount(data.fullName, data.email);
      }
      setProfile(data);
      reset(data);
      toast.success('Profile settings updated successfully!');
    } catch (error) {
      toast.error(error.message || 'Failed to update profile');
    }
  };

  const handleReset = () => {
    if (isDirty) {
      if (window.confirm('You have unsaved changes. Are you sure you want to discard them?')) {
        reset(profile);
      }
    } else {
      reset(profile);
    }
  };

  // Warn on unmount if dirty
  React.useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ py: 2 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <Controller
            name="fullName"
            control={control}
            rules={{ required: 'Full Name is required' }}
            render={({ field }) => (
              <TextField {...field} label="Full Name" fullWidth error={!!errors.fullName} helperText={errors.fullName?.message} />
            )}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Controller
            name="email"
            control={control}
            rules={{ 
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email format' }
            }}
            render={({ field }) => (
              <TextField {...field} label="Email Address" type="email" fullWidth error={!!errors.email} helperText={errors.email?.message} />
            )}
          />
        </Grid>


        <Grid item xs={12} sm={6}>
          <Controller
            name="organization"
            control={control}
            render={({ field }) => <TextField {...field} label="Organization" fullWidth />}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <Controller
            name="preferredCountry"
            control={control}
            render={({ field }) => <TextField {...field} label="Preferred Country" fullWidth />}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Controller
            name="preferredRegion"
            control={control}
            render={({ field }) => (
              <TextField {...field} select label="Preferred Region" fullWidth>
                {['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East', 'Africa'].map(r => (
                  <MenuItem key={r} value={r}>{r}</MenuItem>
                ))}
              </TextField>
            )}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <Controller
            name="preferredLanguage"
            control={control}
            render={({ field }) => (
              <TextField {...field} select label="Preferred Language" fullWidth>
                <MenuItem value="English">English</MenuItem>
                <MenuItem value="Spanish">Spanish</MenuItem>
                <MenuItem value="French">French</MenuItem>
                <MenuItem value="German">German</MenuItem>
              </TextField>
            )}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Controller
            name="timeZone"
            control={control}
            render={({ field }) => (
              <TextField {...field} select label="Time Zone" fullWidth>
                <MenuItem value="UTC">UTC (Coordinated Universal Time)</MenuItem>
                <MenuItem value="EST">EST (Eastern Standard Time)</MenuItem>
                <MenuItem value="PST">PST (Pacific Standard Time)</MenuItem>
                <MenuItem value="IST">IST (Indian Standard Time)</MenuItem>
              </TextField>
            )}
          />
        </Grid>
      </Grid>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}>
        <Button 
          type="submit" 
          variant="contained" 
          disableElevation 
          startIcon={<SaveRoundedIcon />}
          disabled={!isDirty || isSubmitting}
        >
          {isSubmitting ? 'Saving...' : 'Save Changes'}
        </Button>
        <Button 
          variant="outlined" 
          color="inherit" 
          onClick={handleReset} 
          startIcon={<RestartAltRoundedIcon />}
          disabled={!isDirty}
        >
          Reset
        </Button>
      </Stack>
    </Box>
  );
};

export default GeneralTab;
