import React, { useMemo } from 'react';
import { 
  Box, Grid, Stack, Button, FormControl, InputLabel, Select, MenuItem, OutlinedInput, 
  Checkbox, ListItemText, Typography, Paper, useTheme
} from '@mui/material';
import { motion } from 'framer-motion';

// Components
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/charts/ChartCard';
import ErrorState from '../../components/common/ErrorState';
import EmptyState from '../../components/common/EmptyState';
import DashboardCard from '../../components/cards/DashboardCard';

// Charts
import LineChart from './components/LineChart';
import BarChart from './components/BarChart';
import PieChart from './components/PieChart';
import ScatterChart from './components/ScatterChart';
import AreaChart from './components/AreaChart';
import HeatmapChart from './components/HeatmapChart';

// Hooks & Store
import { 
  useGlobalGDP, 
  useGlobalLifeExpectancy,
  useCountriesAnalytics,
  useMultipleCountriesTrend
} from '../../hooks/useDashboardData';
import { INDICATORS } from '../../api/worldBankApi';
import useChartsStore from '../../store/useChartsStore';
import { useShallow } from 'zustand/react/shallow';
import { formatCurrency, formatNumber } from '../../utils/formatters';

import FullscreenRoundedIcon from '@mui/icons-material/FullscreenRounded';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import RefreshButton from '../../components/common/RefreshButton';
import ExportCSVButton from '../../components/common/ExportCSVButton';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import EmojiObjectsRoundedIcon from '@mui/icons-material/EmojiObjectsRounded';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.4 } }
};

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: { style: { maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP, width: 250 } },
};

const ChartsAnalytics = () => {
  const theme = useTheme();
  // Store
  const { 
    selectedCountries, setSelectedCountries, 
    selectedRegion, setSelectedRegion,
    selectedIncome, setSelectedIncome,
    selectedIndicator,
    selectedYear, setSelectedYear,
    chartType,
    isFullScreen, toggleFullScreen 
  } = useChartsStore(useShallow(state => ({
    selectedCountries: state.selectedCountries,
    setSelectedCountries: state.setSelectedCountries,
    selectedRegion: state.selectedRegion,
    setSelectedRegion: state.setSelectedRegion,
    selectedIncome: state.selectedIncome,
    setSelectedIncome: state.setSelectedIncome,
    selectedIndicator: state.selectedIndicator,
    selectedYear: state.selectedYear,
    setSelectedYear: state.setSelectedYear,
    chartType: state.chartType,
    isFullScreen: state.isFullScreen,
    toggleFullScreen: state.toggleFullScreen
  })));

  // API Data
  const { data: globalGdp, isLoading: gdpLoading } = useGlobalGDP();
  const { data: globalLife, isLoading: lifeLoading } = useGlobalLifeExpectancy();
  const { data: countriesData, isLoading: countriesLoading, isError: countriesError, refetch } = useCountriesAnalytics();
  
  // Selected Country Codes for Multi-Line
  const selectedCountryCodes = useMemo(() => {
    if (!countriesData || selectedCountries.length === 0) return ['USA', 'CHN', 'JPN']; // defaults
    return selectedCountries.map(name => countriesData.find(c => c.name === name)?.iso2Code).filter(Boolean);
  }, [selectedCountries, countriesData]);

  const { data: multiTrendData, isLoading: multiTrendLoading } = useMultipleCountriesTrend(selectedCountryCodes, INDICATORS.GDP);

  // Derived Filters Data
  const regions = useMemo(() => [...new Set((countriesData || []).map(c => c.region).filter(Boolean))], [countriesData]);
  const incomeLevels = useMemo(() => [...new Set((countriesData || []).map(c => c.incomeLevel).filter(Boolean))], [countriesData]);
  const countryNames = useMemo(() => (countriesData || []).map(c => c.name).sort(), [countriesData]);

  // Apply Client-Side Filters to main dataset
  const filteredCountries = useMemo(() => {
    if (!countriesData) return [];
    return countriesData.filter(c => {
      if (selectedRegion && c.region !== selectedRegion) return false;
      if (selectedIncome && c.incomeLevel !== selectedIncome) return false;
      if (selectedCountries.length > 0 && !selectedCountries.includes(c.name)) return false;
      return true;
    });
  }, [countriesData, selectedRegion, selectedIncome, selectedCountries]);

  // Insights / KPIs Generation
  const kpis = useMemo(() => {
    if (filteredCountries.length === 0) return null;
    let sumGdp = 0, sumPop = 0, sumLife = 0, lifeCount = 0;
    let maxGdpC = filteredCountries[0], minGdpC = filteredCountries[0], maxLifeC = filteredCountries[0];

    filteredCountries.forEach(c => {
      sumGdp += c.gdp || 0;
      sumPop += c.population || 0;
      if (c.lifeExpectancy) {
        sumLife += c.lifeExpectancy;
        lifeCount++;
      }
      if ((c.gdp || 0) > (maxGdpC.gdp || 0)) maxGdpC = c;
      if ((c.gdp || Infinity) < (minGdpC.gdp || Infinity)) minGdpC = c;
      if ((c.lifeExpectancy || 0) > (maxLifeC.lifeExpectancy || 0)) maxLifeC = c;
    });

    return {
      total: filteredCountries.length,
      globalGdp: sumGdp,
      globalPop: sumPop,
      avgLife: lifeCount > 0 ? (sumLife / lifeCount).toFixed(1) : 'N/A',
      maxGdp: maxGdpC.name,
      minGdp: minGdpC.name,
      maxLife: maxLifeC.name
    };
  }, [filteredCountries]);

  // Chart Data Preparation
  const top10Gdp = [...filteredCountries].sort((a, b) => (b.gdp || 0) - (a.gdp || 0)).slice(0, 10);
  const top10Pop = [...filteredCountries].sort((a, b) => (b.population || 0) - (a.population || 0)).slice(0, 10);

  // Normalize Heatmap Data
  const heatmapData = useMemo(() => {
    const top5 = [...filteredCountries].sort((a, b) => (b.gdp || 0) - (a.gdp || 0)).slice(0, 5);
    const maxG = Math.max(...top5.map(c => c.gdp || 1));
    const maxP = Math.max(...top5.map(c => c.population || 1));
    const maxL = Math.max(...top5.map(c => c.lifeExpectancy || 1));
    
    return top5.map(c => [
      (c.gdp || 0) / maxG * 100,
      (c.population || 0) / maxP * 100,
      (c.lifeExpectancy || 0) / maxL * 100
    ]);
  }, [filteredCountries]);

  // CSV Data preparation
  const csvExportData = useMemo(() => {
    return filteredCountries.map(c => ({
      country: c.name,
      year: selectedYear || 2022,
      gdp: c.gdp,
      population: c.population,
      lifeExpectancy: c.lifeExpectancy,
      indicator: selectedIndicator || 'All'
    }));
  }, [filteredCountries, selectedYear, selectedIndicator]);

  if (countriesError) {
    return (
      <Box p={3}>
        <PageHeader title="Global Analytics" subtitle="Visualize and analyze worldwide economic indicators." />
        <ErrorState onRetry={refetch} />
      </Box>
    );
  }

  return (
    <Box sx={{ ...(isFullScreen ? { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999, bgcolor: 'background.default', overflow: 'auto', p: 3 } : {}) }}>
      <PageHeader 
        title="Global Analytics" 
        subtitle="Visualize and analyze worldwide economic indicators."
        action={
          <Stack direction="row" spacing={2}>
            <RefreshButton 
              onRefresh={refetch} 
              variant="outlined" 
              color="inherit" 
            />
            <ExportCSVButton 
              data={csvExportData}
              columns={[
                { key: 'country', header: 'Country' },
                { key: 'year', header: 'Year' },
                { key: 'gdp', header: 'GDP' },
                { key: 'population', header: 'Population' },
                { key: 'lifeExpectancy', header: 'Life Expectancy' },
                { key: 'indicator', header: 'Indicator' }
              ]}
              filename="analytics-data"
              variant="outlined"
              color="inherit"
            />
            <Button startIcon={<FullscreenRoundedIcon />} onClick={toggleFullScreen} variant="contained" disableElevation>
              {isFullScreen ? 'Exit Full Screen' : 'Full Screen'}
            </Button>
          </Stack>
        }
      />

      <Box component={motion.div} variants={containerVariants} initial="hidden" animate="visible">
        {/* Global Filter Bar */}
        <Paper elevation={0} sx={{ p: 2, mb: 4, borderRadius: 3, border: '1px solid', borderColor: 'divider', position: 'sticky', top: 16, zIndex: 10, bgcolor: 'background.paper' }} component={motion.div} variants={itemVariants}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={6} md={3}>
              <FormControl size="small" fullWidth>
                <InputLabel>Countries</InputLabel>
                <Select
                  multiple
                  value={selectedCountries}
                  onChange={(e) => setSelectedCountries(e.target.value)}
                  input={<OutlinedInput label="Countries" />}
                  renderValue={(selected) => selected.length + ' Selected'}
                  MenuProps={MenuProps}
                >
                  {countryNames.map((name) => (
                    <MenuItem key={name} value={name}>
                      <Checkbox checked={selectedCountries.indexOf(name) > -1} />
                      <ListItemText primary={name} />
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl size="small" fullWidth>
                <InputLabel>Region</InputLabel>
                <Select value={selectedRegion} label="Region" onChange={(e) => setSelectedRegion(e.target.value)}>
                  <MenuItem value=""><em>All</em></MenuItem>
                  {regions.map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl size="small" fullWidth>
                <InputLabel>Income Level</InputLabel>
                <Select value={selectedIncome} label="Income Level" onChange={(e) => setSelectedIncome(e.target.value)}>
                  <MenuItem value=""><em>All</em></MenuItem>
                  {incomeLevels.map(i => <MenuItem key={i} value={i}>{i}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl size="small" fullWidth>
                <InputLabel>Year</InputLabel>
                <Select value={selectedYear} label="Year" onChange={(e) => setSelectedYear(e.target.value)}>
                  <MenuItem value="2022">2022</MenuItem>
                  <MenuItem value="2021">2021</MenuItem>
                  <MenuItem value="2020">2020</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button fullWidth variant="text" color="inherit" onClick={useChartsStore.getState().resetFilters}>
                Clear Filters
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {/* Summary KPIs */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <motion.div variants={itemVariants} style={{ height: '100%' }}>
              <StatCard loading={countriesLoading} title="Filtered Countries" value={kpis?.total || 0} icon={<PublicRoundedIcon />} color={theme.palette.primary.main} />
            </motion.div>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <motion.div variants={itemVariants} style={{ height: '100%' }}>
              <StatCard loading={countriesLoading} title="Total GDP" value={formatCurrency(kpis?.globalGdp)} icon={<AttachMoneyRoundedIcon />} color={theme.palette.secondary.main} />
            </motion.div>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <motion.div variants={itemVariants} style={{ height: '100%' }}>
              <StatCard loading={countriesLoading} title="Total Population" value={formatNumber(kpis?.globalPop)} icon={<GroupsRoundedIcon />} color={theme.palette.warning.main} />
            </motion.div>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <motion.div variants={itemVariants} style={{ height: '100%' }}>
              <StatCard loading={countriesLoading} title="Avg Life Expectancy" value={kpis?.avgLife ? `${kpis.avgLife} yrs` : 'N/A'} icon={<FavoriteRoundedIcon />} color={theme.palette.info.main} />
            </motion.div>
          </Grid>
        </Grid>

        {filteredCountries.length === 0 && !countriesLoading ? (
          <EmptyState title="No Data Found" description="Try clearing some filters to see the charts." />
        ) : (
          <Grid container spacing={3}>
            {(chartType === 'all' || chartType === 'line') && (
              <Grid item xs={12} md={8}>
                <motion.div variants={itemVariants} style={{ height: '100%' }}>
                  <ChartCard title="Global GDP Trend" summary="Line chart illustrating the historical trend of global GDP." loading={gdpLoading} chartId="gdp-trend">
                    <LineChart 
                      chartId="gdp-trend"
                      data={[{
                        name: 'World GDP',
                        x: globalGdp?.map(d => d.date) || [],
                        y: globalGdp?.map(d => d.value) || []
                      }]} 
                    />
                  </ChartCard>
                </motion.div>
              </Grid>
            )}

            {(chartType === 'all' || chartType === 'pie') && (
              <Grid item xs={12} md={4}>
                <motion.div variants={itemVariants} style={{ height: '100%' }}>
                  <ChartCard title="GDP Distribution (Top 10)" summary="Pie chart breaking down the GDP distribution among the top 10 countries." loading={countriesLoading} chartId="gdp-distribution">
                    <PieChart 
                      chartId="gdp-distribution"
                      labels={top10Gdp.map(c => c.name)}
                      values={top10Gdp.map(c => c.gdp || 0)}
                    />
                  </ChartCard>
                </motion.div>
              </Grid>
            )}

            <Grid item xs={12} md={6}>
              <motion.div variants={itemVariants} style={{ height: '100%' }}>
                <ChartCard title="Population Comparison (Top 10)" summary="Horizontal bar chart comparing populations of the top 10 countries." loading={countriesLoading} chartId="population-comparison">
                  <BarChart 
                    chartId="population-comparison"
                    orientation="h"
                    data={[{
                      name: 'Population',
                      x: top10Pop.map(c => c.population || 0).reverse(), // Reverse for bottom-to-top rendering
                      y: top10Pop.map(c => c.name).reverse(),
                      color: theme.palette.secondary.main
                    }]} 
                  />
                </ChartCard>
              </motion.div>
            </Grid>

            <Grid item xs={12} md={6}>
              <motion.div variants={itemVariants} style={{ height: '100%' }}>
                <ChartCard title="Top 10 GDP" summary="Vertical bar chart displaying the GDP of the top 10 countries." loading={countriesLoading} chartId="top-10-gdp">
                  <BarChart 
                    chartId="top-10-gdp"
                    orientation="v"
                    data={[{
                      name: 'GDP',
                      x: top10Gdp.map(c => c.name),
                      y: top10Gdp.map(c => c.gdp || 0),
                      color: theme.palette.primary.main
                    }]} 
                  />
                </ChartCard>
              </motion.div>
            </Grid>

            <Grid item xs={12} md={6}>
              <motion.div variants={itemVariants} style={{ height: '100%' }}>
                <ChartCard title="GDP vs Population (Size: Life Expectancy)" summary="Scatter plot correlating GDP and Population, with bubble sizes representing Life Expectancy." loading={countriesLoading} chartId="gdp-vs-population">
                  <ScatterChart 
                    chartId="gdp-vs-population"
                    xTitle="Population"
                    yTitle="GDP"
                    data={[{
                      name: 'Countries',
                      x: top10Gdp.map(c => c.population || 0),
                      y: top10Gdp.map(c => c.gdp || 0),
                      text: top10Gdp.map(c => c.name),
                      size: top10Gdp.map(c => c.lifeExpectancy || 10),
                      color: theme.palette.warning.main
                    }]}
                  />
                </ChartCard>
              </motion.div>
            </Grid>

            <Grid item xs={12} md={6}>
              <motion.div variants={itemVariants} style={{ height: '100%' }}>
                <ChartCard title="Global Life Expectancy" summary="Area chart depicting global life expectancy trends over time." loading={lifeLoading} chartId="life-expectancy">
                  <AreaChart 
                    chartId="life-expectancy"
                    data={[{
                      name: 'Life Expectancy',
                      x: globalLife?.map(d => d.date) || [],
                      y: globalLife?.map(d => d.value) || []
                    }]}
                  />
                </ChartCard>
              </motion.div>
            </Grid>

            <Grid item xs={12} md={6}>
              <motion.div variants={itemVariants} style={{ height: '100%' }}>
                <ChartCard title="Normalized Metrics (Top 5 GDP)" summary="Heatmap displaying normalized economic metrics for the top 5 countries by GDP." loading={countriesLoading} chartId="economic-correlation">
                  <HeatmapChart 
                    chartId="economic-correlation"
                    xLabels={['GDP', 'Population', 'Life Exp.']}
                    yLabels={[...top10Gdp].slice(0, 5).map(c => c.name)}
                    zData={heatmapData}
                  />
                </ChartCard>
              </motion.div>
            </Grid>

            <Grid item xs={12}>
              <motion.div variants={itemVariants} style={{ height: '100%' }}>
                <ChartCard 
                  title={selectedCountries.length > 0 ? "Multi-Country GDP Comparison" : "GDP Comparison (Top 3 Defaults)"} 
                  summary="Line chart comparing the GDP growth of multiple selected countries over time."
                  loading={multiTrendLoading}
                  chartId="multi-country-comparison"
                >
                  <LineChart 
                    chartId="multi-country-comparison"
                    data={Object.keys(multiTrendData || {}).map(countryName => ({
                      name: countryName,
                      x: multiTrendData[countryName].map(d => d.date),
                      y: multiTrendData[countryName].map(d => d.value)
                    }))}
                  />
                </ChartCard>
              </motion.div>
            </Grid>
          </Grid>
        )}

        {/* Insights Panel */}
        {kpis && (
          <Box sx={{ mt: 4 }} component={motion.div} variants={itemVariants}>
            <Typography variant="h6" fontWeight="bold" mb={2} display="flex" alignItems="center">
              <EmojiObjectsRoundedIcon sx={{ mr: 1, color: theme.palette.warning.main }} />
              Quick Insights
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={4}>
                <DashboardCard title="Highest GDP">
                  <Typography variant="h5" fontWeight="bold" color="primary.main">{kpis.maxGdp}</Typography>
                </DashboardCard>
              </Grid>
              <Grid item xs={12} sm={4}>
                <DashboardCard title="Highest Life Expectancy">
                  <Typography variant="h5" fontWeight="bold" color="success.main">{kpis.maxLife}</Typography>
                </DashboardCard>
              </Grid>
              <Grid item xs={12} sm={4}>
                <DashboardCard title="Lowest GDP">
                  <Typography variant="h5" fontWeight="bold" color="error.main">{kpis.minGdp}</Typography>
                </DashboardCard>
              </Grid>
            </Grid>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ChartsAnalytics;
