import React from 'react';
import { Box, Grid, Typography, Stack, Switch, Divider, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import useSettingsStore from '../../../store/useSettingsStore';

const DashboardTab = () => {
  const { dashboard, setDashboardSetting } = useSettingsStore();

  const ToggleRow = ({ label, description, checked, onChange }) => (
    <Box display="flex" justifyContent="space-between" alignItems="center" py={1.5}>
      <Box>
        <Typography variant="body1" fontWeight="500">{label}</Typography>
        <Typography variant="body2" color="text.secondary">{description}</Typography>
      </Box>
      <Switch checked={checked} onChange={(e) => onChange(e.target.checked)} color="primary" />
    </Box>
  );

  return (
    <Box sx={{ py: 2 }}>
      <Grid container spacing={6}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" fontWeight="600" mb={2} color="text.secondary">Visible Components</Typography>
          <ToggleRow label="Show KPI Cards" description="Display summary metrics at the top." checked={dashboard.showKpis} onChange={(v) => setDashboardSetting('showKpis', v)} />
          <Divider />
          <ToggleRow label="Show Charts" description="Display main visualizations." checked={dashboard.showCharts} onChange={(v) => setDashboardSetting('showCharts', v)} />
          <Divider />
          <ToggleRow label="Show Data Table" description="Display raw tabular data." checked={dashboard.showTable} onChange={(v) => setDashboardSetting('showTable', v)} />
          <Divider />
          <ToggleRow label="Show Insights Panel" description="Display AI-generated insights." checked={dashboard.showInsights} onChange={(v) => setDashboardSetting('showInsights', v)} />
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" fontWeight="600" mb={2} color="text.secondary">Chart Preferences</Typography>
          <ToggleRow label="Enable Animations" description="Framer Motion transitions on load." checked={dashboard.enableAnimations} onChange={(v) => setDashboardSetting('enableAnimations', v)} />
          <Divider />
          <ToggleRow label="Enable Tooltips" description="Show data point values on hover." checked={dashboard.enableTooltips} onChange={(v) => setDashboardSetting('enableTooltips', v)} />
          <Divider />
          <ToggleRow label="Enable Chart Legends" description="Show legends below visualizations." checked={dashboard.enableLegends} onChange={(v) => setDashboardSetting('enableLegends', v)} />
          <Divider />
          <ToggleRow label="Enable Grid Lines" description="Show background axis lines." checked={dashboard.enableGridLines} onChange={(v) => setDashboardSetting('enableGridLines', v)} />
        </Grid>

        <Grid item xs={12}>
          <Divider sx={{ my: 2 }} />
          <Typography variant="subtitle2" fontWeight="600" mb={3} color="text.secondary">Application Defaults</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}>
            <FormControl size="small" sx={{ minWidth: 250 }}>
              <InputLabel>Default Landing Page</InputLabel>
              <Select value={dashboard.landingPage} label="Default Landing Page" onChange={(e) => setDashboardSetting('landingPage', e.target.value)}>
                <MenuItem value="dashboard">Dashboard Overview</MenuItem>
                <MenuItem value="countries">Countries Analytics</MenuItem>
                <MenuItem value="charts">Global Analytics</MenuItem>
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 250 }}>
              <InputLabel>Data Refresh Interval</InputLabel>
              <Select value={dashboard.refreshInterval} label="Data Refresh Interval" onChange={(e) => setDashboardSetting('refreshInterval', e.target.value)}>
                <MenuItem value="0">Manual Only</MenuItem>
                <MenuItem value="5">Every 5 Minutes</MenuItem>
                <MenuItem value="15">Every 15 Minutes</MenuItem>
                <MenuItem value="60">Every Hour</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardTab;
