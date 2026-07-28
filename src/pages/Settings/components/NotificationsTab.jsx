import React from 'react';
import { Box, Typography, Switch, Divider, Paper } from '@mui/material';
import useSettingsStore from '../../../store/useSettingsStore';
import NotificationsActiveRoundedIcon from '@mui/icons-material/NotificationsActiveRounded';

const NotificationsTab = () => {
  const { notifications, toggleNotification } = useSettingsStore();

  const ToggleRow = ({ label, description, id }) => (
    <Box display="flex" justifyContent="space-between" alignItems="center" py={1.5}>
      <Box>
        <Typography variant="body1" fontWeight="500">{label}</Typography>
        <Typography variant="body2" color="text.secondary">{description}</Typography>
      </Box>
      <Switch checked={notifications[id]} onChange={() => toggleNotification(id)} color="primary" />
    </Box>
  );

  return (
    <Box sx={{ py: 2, maxWidth: 800 }}>
      <Paper elevation={0} sx={{ p: 2, mb: 4, bgcolor: 'primary.50', color: 'primary.dark', display: 'flex', alignItems: 'center', borderRadius: 2 }}>

        <NotificationsActiveRoundedIcon sx={{ mr: 2 }} />
        <Typography variant="body2">Control which communications you receive from InsightX.</Typography>
      </Paper>

      <Typography variant="subtitle2" fontWeight="600" mb={2} color="text.secondary">Channels</Typography>
      <ToggleRow label="Email Notifications" description="Receive updates directly in your inbox." id="email" />
      <Divider />
      <ToggleRow label="Browser Notifications" description="Receive native push notifications." id="browser" />
      
      <Typography variant="subtitle2" fontWeight="600" mt={4} mb={2} color="text.secondary">Digest & Summaries</Typography>
      <ToggleRow label="Weekly Summary" description="A weekly roundup of global economic shifts." id="weekly" />
      <Divider />
      <ToggleRow label="Monthly Summary" description="A deep dive into monthly macroeconomic changes." id="monthly" />

      <Typography variant="subtitle2" fontWeight="600" mt={4} mb={2} color="text.secondary">System Alerts</Typography>
      <ToggleRow label="Economic Alerts" description="Immediate alerts for major GDP or demographic drops." id="alerts" />
      <Divider />
      <ToggleRow label="API Status Alerts" description="Notifications when World Bank API goes offline." id="apiStatus" />
      <Divider />
      <ToggleRow label="News Updates" description="Product updates and new features." id="news" />
    </Box>
  );
};

export default NotificationsTab;
