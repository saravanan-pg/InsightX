import React from 'react';
import { Box, Typography, Paper, Stack, Skeleton } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded';

const StatCard = ({ title, value, icon, color = 'primary.main', trend, percentage, loading = false }) => {
  if (loading) {
    return (
      <Paper elevation={1} sx={{ p: 3, borderRadius: 4 }}>
        <Stack spacing={2}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="circular" width={40} height={40} />
          </Box>
          <Skeleton variant="rectangular" width="80%" height={40} />
          <Skeleton variant="text" width="40%" />
        </Stack>
      </Paper>
    );
  }

  const isPositive = trend === 'up';

  return (
    <Box
      component={motion.div}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <Paper elevation={1} sx={{ p: 3, borderRadius: 4, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Typography variant="subtitle2" color="text.secondary" fontWeight="600">
            {title}
          </Typography>
          <Box
            sx={{
              p: 1,
              borderRadius: 2,
              bgcolor: (theme) => alpha(theme.palette.success.main, 0.1), // will be dynamically set below if needed
              color: color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            style={{ backgroundColor: color ? `color-mix(in srgb, ${color} 10%, transparent)` : undefined }}
          >
            {icon}
          </Box>
        </Stack>

        <Typography variant="h4" fontWeight="bold" color="text.primary" mb={1}>
          {value}
        </Typography>

        {percentage && (
          <Stack direction="row" alignItems="center" spacing={1} mt="auto">
            <Box 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                color: isPositive ? 'success.main' : 'error.main',
                bgcolor: isPositive ? 'success.50' : 'error.50',
                px: 1,
                py: 0.25,
                borderRadius: 1,
                typography: 'caption',
                fontWeight: 'bold'
              }}
            >
              {isPositive ? <TrendingUpRoundedIcon fontSize="small" sx={{ mr: 0.5 }} /> : <TrendingDownRoundedIcon fontSize="small" sx={{ mr: 0.5 }} />}
              {percentage}%
            </Box>
            <Typography variant="caption" color="text.secondary">
              vs last month
            </Typography>
          </Stack>
        )}
      </Paper>
    </Box>
  );
};

export default StatCard;
