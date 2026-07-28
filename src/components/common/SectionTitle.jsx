import React from 'react';
import { Box, Typography, Stack } from '@mui/material';

const SectionTitle = ({ title, description, action }) => {
  return (
    <Box sx={{ mb: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-end" spacing={2}>
        <Box>
          <Typography variant="h6" fontWeight="bold" color="text.primary">
            {title}
          </Typography>
          {description && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {description}
            </Typography>
          )}
        </Box>
        {action && (
          <Box>
            {action}
          </Box>
        )}
      </Stack>
    </Box>
  );
};

export default SectionTitle;
