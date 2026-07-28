import React from 'react';
import { Box, Typography, Grid, Paper, Divider, Stack, Button } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';

const AboutTab = () => {
  return (
    <Box sx={{ py: 2, maxWidth: 800 }}>
      <Paper elevation={0} sx={{ p: 4, mb: 4, textAlign: 'center', bgcolor: 'background.default', border: '1px solid', borderColor: 'divider', borderRadius: 4 }}>
        <Typography variant="h4" fontWeight="900" color="primary.main" gutterBottom>InsightX</Typography>
        <Typography variant="subtitle1" color="text.secondary" mb={3}>
          Global Economic Intelligence Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 500, mx: 'auto' }}>
          InsightX is a professional data visualization platform designed to query, aggregate, and render global demographic and economic indicators seamlessly from the World Bank API.
        </Typography>
      </Paper>

      <Grid container spacing={4} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" fontWeight="600" mb={2} color="text.secondary">Software Details</Typography>
          <Stack spacing={1.5}>
            <Box display="flex" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">Version</Typography>
              <Typography variant="body2" fontWeight="500">v1.2.0 (Production)</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">Developer</Typography>
              <Typography variant="body2" fontWeight="500">Saravanan</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">License</Typography>
              <Typography variant="body2" fontWeight="500">MIT Open Source</Typography>
            </Box>
          </Stack>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" fontWeight="600" mb={2} color="text.secondary">Tech Stack</Typography>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            {['React 19', 'Vite', 'Material UI v5', 'React Router v7', 'Zustand', 'React Query', 'Axios', 'Plotly.js', 'Framer Motion', 'Day.js'].map(tech => (
              <Box key={tech} sx={{ px: 1.5, py: 0.5, bgcolor: 'primary.50', color: 'primary.dark', borderRadius: 1, typography: 'caption', fontWeight: 'bold' }}>
                {tech}
              </Box>
            ))}
          </Stack>
        </Grid>
      </Grid>

      <Divider sx={{ mb: 4 }} />

      <Stack direction="row" spacing={2} justifyContent="center">
        <Button variant="outlined" color="inherit" startIcon={<GitHubIcon />}>
          View Repository
        </Button>
        <Button variant="contained" disableElevation startIcon={<PublicRoundedIcon />}>
          Developer Portfolio
        </Button>
      </Stack>
    </Box>
  );
};

export default AboutTab;
