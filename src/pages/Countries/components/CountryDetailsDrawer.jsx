import React from 'react';
import { 
  Drawer, 
  Box, 
  Typography, 
  IconButton, 
  Divider, 
  Grid,
  useTheme
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Plot from 'react-plotly.js';
import { useCountryTrend } from '../../../hooks/useDashboardData';
import { INDICATORS } from '../../../api/worldBankApi';
import { formatCurrency, formatNumber } from '../../../utils/formatters';
import LoadingState from '../../../components/common/LoadingState';
import ErrorState from '../../../components/common/ErrorState';

const InfoRow = ({ label, value }) => (
  <Box sx={{ mb: 2 }}>
    <Typography variant="caption" color="text.secondary" fontWeight="600" sx={{ textTransform: 'uppercase' }}>
      {label}
    </Typography>
    <Typography variant="body1" fontWeight="500">
      {value || 'N/A'}
    </Typography>
  </Box>
);

const CountryDetailsDrawer = ({ open, onClose, country }) => {
  const theme = useTheme();
  const { data: trendData, isLoading, isError } = useCountryTrend(country?.iso2Code, INDICATORS.GDP);

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: { width: { xs: '100%', sm: 400 }, p: 0, bgcolor: 'background.default' }
      }}
    >
      {country && (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: 'background.paper' }}>
            <Box>
              <Typography variant="h6" fontWeight="bold">
                {country.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {country.iso2Code} • {country.region}
              </Typography>
            </Box>
            <IconButton onClick={onClose}>
              <CloseRoundedIcon />
            </IconButton>
          </Box>
          <Divider />
          
          <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={6}><InfoRow label="Capital" value={country.capital} /></Grid>
              <Grid item xs={6}><InfoRow label="Income Level" value={country.incomeLevel} /></Grid>
              <Grid item xs={6}><InfoRow label="Population (2022)" value={formatNumber(country.population)} /></Grid>
              <Grid item xs={6}><InfoRow label="GDP (2022)" value={formatCurrency(country.gdp)} /></Grid>
              <Grid item xs={6}><InfoRow label="Life Expectancy" value={country.lifeExpectancy ? `${country.lifeExpectancy.toFixed(1)} yrs` : null} /></Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />
            
            <Typography variant="subtitle1" fontWeight="bold" mb={2}>
              GDP Trend (2010 - 2022)
            </Typography>
            
            <Box sx={{ height: 250, bgcolor: 'background.paper', borderRadius: 4, p: 1, border: '1px solid', borderColor: 'divider' }}>
              {isLoading ? (
                <LoadingState variant="chart" />
              ) : isError ? (
                <ErrorState title="Trend data unavailable" description="" />
              ) : trendData?.length > 0 ? (
                <Plot
                  data={[
                    {
                      x: trendData.map(d => d.date),
                      y: trendData.map(d => d.value),
                      type: 'scatter',
                      mode: 'lines',
                      line: { color: theme.palette.primary.main, width: 2 },
                      fill: 'tozeroy',
                      fillcolor: theme.palette.mode === 'dark' ? 'rgba(37, 99, 235, 0.2)' : 'rgba(37, 99, 235, 0.1)',
                    }
                  ]}
                  layout={{
                    autosize: true,
                    margin: { t: 10, r: 10, l: 40, b: 30 },
                    paper_bgcolor: 'transparent',
                    plot_bgcolor: 'transparent',
                    xaxis: { showgrid: false },
                    yaxis: { showgrid: true, gridcolor: theme.palette.divider }
                  }}
                  useResizeHandler={true}
                  style={{ width: '100%', height: '100%' }}
                  config={{ displayModeBar: false }}
                />
              ) : (
                <Typography color="text.secondary" align="center" mt={10}>No trend data available.</Typography>
              )}
            </Box>
          </Box>
        </Box>
      )}
    </Drawer>
  );
};

export default CountryDetailsDrawer;
