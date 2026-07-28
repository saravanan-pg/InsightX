import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';

const NoDataCard = ({ message = 'No Data Available' }) => {
  return (
    <Paper elevation={0} sx={{ p: 4, height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', border: '1px dashed', borderColor: 'divider', borderRadius: 4, bgcolor: 'background.default' }}>
      <Box textAlign="center" color="text.disabled">
        <AssessmentOutlinedIcon sx={{ fontSize: 48, mb: 1, opacity: 0.5 }} />
        <Typography variant="body1" fontWeight="500">
          {message}
        </Typography>
      </Box>
    </Paper>
  );
};

export default NoDataCard;
