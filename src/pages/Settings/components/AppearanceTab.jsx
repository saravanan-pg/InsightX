import React from 'react';
import { Box, Grid, Typography, Stack, MenuItem, Select, FormControl, InputLabel, Switch, Paper } from '@mui/material';
import useSettingsStore from '../../../store/useSettingsStore';

const AppearanceTab = () => {
  const { appearance, setAppearance } = useSettingsStore();

  return (
    <Box sx={{ py: 2 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" fontWeight="600" mb={2}>Theme Preferences</Typography>
          
          <Stack spacing={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Theme Mode</InputLabel>
              <Select value={appearance.themeMode} label="Theme Mode" onChange={(e) => setAppearance('themeMode', e.target.value)}>
                <MenuItem value="light">Light Mode</MenuItem>
                <MenuItem value="dark">Dark Mode</MenuItem>
                <MenuItem value="system">System Default</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth size="small">
              <InputLabel>Primary Color</InputLabel>
              <Select value={appearance.primaryColor} label="Primary Color" onChange={(e) => setAppearance('primaryColor', e.target.value)}>
                <MenuItem value="blue">Blue (Default)</MenuItem>
                <MenuItem value="green">Green</MenuItem>
                <MenuItem value="purple">Purple</MenuItem>
                <MenuItem value="orange">Orange</MenuItem>
                <MenuItem value="teal">Teal</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" fontWeight="600" mb={2}>Interface Scaling</Typography>
          
          <Stack spacing={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Font Size</InputLabel>
              <Select value={appearance.fontSize} label="Font Size" onChange={(e) => setAppearance('fontSize', e.target.value)}>
                <MenuItem value="small">Small</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="large">Large</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth size="small">
              <InputLabel>Border Radius</InputLabel>
              <Select value={appearance.borderRadius} label="Border Radius" onChange={(e) => setAppearance('borderRadius', e.target.value)}>
                <MenuItem value="small">Small (4px)</MenuItem>
                <MenuItem value="medium">Medium (12px)</MenuItem>
                <MenuItem value="large">Large (24px)</MenuItem>
              </Select>
            </FormControl>

            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="body2" fontWeight="500">Compact Mode</Typography>
                <Typography variant="caption" color="text.secondary">Reduce padding to fit more data on screen.</Typography>
              </Box>
              <Switch checked={appearance.compactMode} onChange={(e) => setAppearance('compactMode', e.target.checked)} color="primary" />
            </Box>
          </Stack>
        </Grid>
      </Grid>
      
      <Box mt={4}>
        <Paper elevation={0} sx={{ p: 3, border: '1px solid', borderColor: 'primary.main', bgcolor: 'primary.50', borderRadius: 2 }}>
          <Typography variant="body2" color="primary.dark">
            Changes to appearance are instantly persisted. Reloading the application restores these preferences globally.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default AppearanceTab;
