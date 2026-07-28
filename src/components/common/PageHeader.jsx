import React from 'react';
import { Box, Typography, Stack, Breadcrumbs, Link } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const PageHeader = ({ title, subtitle, breadcrumbs, action }) => {
  return (
    <Box sx={{ mb: 4 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2}>
        <Box>
          {breadcrumbs && (
            <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb" sx={{ mb: 1 }}>
              {breadcrumbs.map((crumb, index) => (
                <Link
                  key={index}
                  underline={crumb.href ? "hover" : "none"}
                  color={index === breadcrumbs.length - 1 ? 'text.primary' : 'inherit'}
                  href={crumb.href}
                  sx={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem' }}
                >
                  {crumb.label}
                </Link>
              ))}
            </Breadcrumbs>
          )}
          <Typography variant="h4" fontWeight="bold" color="text.primary">
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
              {subtitle}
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

export default PageHeader;
