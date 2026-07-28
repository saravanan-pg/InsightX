import React from 'react';
import { Box, Typography, Grid, IconButton, Tooltip } from '@mui/material';
import Plot from 'react-plotly.js';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import DashboardCard from '../../../components/cards/DashboardCard';
import useCountriesStore from '../../../store/useCountriesStore';

const ComparisonSection = () => {
  const { compareCountries, clearCompare } = useCountriesStore();

  if (compareCountries.length === 0) return null;

  const chartLayout = {
    autosize: true,
    barmode: 'group',
    margin: { t: 30, r: 10, l: 40, b: 30 },
    paper_bgcolor: 'transparent',
    plot_bgcolor: 'transparent',
    xaxis: { showgrid: false },
    yaxis: { showgrid: true, gridcolor: '#e2e8f0' },
    showlegend: true,
    legend: { orientation: 'h', y: -0.2 }
  };
  
  return (
    <Box sx={{ mb: 4 }}>
      <DashboardCard 
        title="Country Comparison" 
        action={
          <Tooltip title="Clear Comparison">
            <IconButton onClick={clearCompare} size="small" color="error">
              <CloseRoundedIcon />
            </IconButton>
          </Tooltip>
        }
      >
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" align="center" mb={1} fontWeight="bold">Population</Typography>
            <Box sx={{ height: 300 }}>
              <Plot
                data={compareCountries.map((c, i) => ({
                  x: ['Population'],
                  y: [c.population],
                  type: 'bar',
                  name: c.name,
                  marker: { color: i === 0 ? '#2563EB' : '#14B8A6' }
                }))}
                layout={chartLayout}
                useResizeHandler={true}
                style={{ width: '100%', height: '100%' }}
                config={{ displayModeBar: false }}
              />
            </Box>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" align="center" mb={1} fontWeight="bold">GDP (USD)</Typography>
            <Box sx={{ height: 300 }}>
              <Plot
                data={compareCountries.map((c, i) => ({
                  x: ['GDP'],
                  y: [c.gdp],
                  type: 'bar',
                  name: c.name,
                  marker: { color: i === 0 ? '#2563EB' : '#14B8A6' }
                }))}
                layout={chartLayout}
                useResizeHandler={true}
                style={{ width: '100%', height: '100%' }}
                config={{ displayModeBar: false }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" align="center" mb={1} fontWeight="bold">Life Expectancy (Years)</Typography>
            <Box sx={{ height: 300 }}>
              <Plot
                data={compareCountries.map((c, i) => ({
                  x: ['Life Expectancy'],
                  y: [c.lifeExpectancy],
                  type: 'bar',
                  name: c.name,
                  marker: { color: i === 0 ? '#2563EB' : '#14B8A6' }
                }))}
                layout={chartLayout}
                useResizeHandler={true}
                style={{ width: '100%', height: '100%' }}
                config={{ displayModeBar: false }}
              />
            </Box>
          </Grid>
        </Grid>
      </DashboardCard>
    </Box>
  );
};

export default ComparisonSection;
