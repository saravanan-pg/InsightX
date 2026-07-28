import React from 'react';
import {
  Box,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useTheme
} from '@mui/material';
import dayjs from 'dayjs';
import Plot from 'react-plotly.js';
import { motion } from 'framer-motion';

// Components
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/charts/ChartCard';
import DashboardCard from '../../components/cards/DashboardCard';
// Hooks & Utils
import {
  useGlobalGDP,
  useGlobalPopulation,
  useGlobalLifeExpectancy,
  useTopCountriesPop,
  useCountriesTable
} from '../../hooks/useDashboardData';
import useAuthStore from '../../store/useAuthStore';
import useSettingsStore from '../../store/useSettingsStore';
import { formatCurrency, formatNumber } from '../../utils/formatters';

// Icons
import MonetizationOnRoundedIcon from '@mui/icons-material/MonetizationOnRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.4 } }
};

const Dashboard = () => {
  const theme = useTheme();
  const currentUser = useAuthStore(state => state.currentUser);
  const dashboardSettings = useSettingsStore(state => state.dashboard);

  // API Data
  const { data: gdpData, isLoading: gdpLoading, isError: gdpError, refetch: gdpRefetch } = useGlobalGDP();
  const { data: popData, isLoading: popLoading } = useGlobalPopulation();
  const { data: lifeData, isLoading: lifeLoading, isError: lifeError, refetch: lifeRefetch } = useGlobalLifeExpectancy();
  const { data: topPopData, isLoading: topPopLoading, isError: topPopError, refetch: topPopRefetch } = useTopCountriesPop();
  const { data: tableData, isLoading: tableLoading } = useCountriesTable();

  // Extract latest data for KPI cards
  const getLatest = (data) => data && data.length > 0 ? data[data.length - 1] : null;
  const getPrev = (data) => data && data.length > 1 ? data[data.length - 2] : null;
  const calcTrend = (latest, prev) => latest && prev ? ((latest.value - prev.value) / prev.value * 100).toFixed(1) : 0;

  const latestGdp = getLatest(gdpData);
  const prevGdp = getPrev(gdpData);

  const latestPop = getLatest(popData);
  const prevPop = getPrev(popData);

  const latestLife = getLatest(lifeData);
  const prevLife = getPrev(lifeData);

  // Chart Layout defaults
  const chartLayout = React.useMemo(() => ({
    autosize: true,
    margin: { t: 10, r: 10, l: 40, b: 30 },
    paper_bgcolor: 'transparent',
    plot_bgcolor: 'transparent',
    font: { family: 'Inter, sans-serif', color: theme.palette.text.secondary },
    hovermode: dashboardSettings.enableTooltips ? 'closest' : false,
    showlegend: dashboardSettings.enableLegends,
    xaxis: { showgrid: false, zeroline: false },
    yaxis: { showgrid: dashboardSettings.enableGridLines, gridcolor: theme.palette.divider, zeroline: false },
  }), [theme.palette.text.secondary, theme.palette.divider, dashboardSettings]);

  const gdpPlotData = React.useMemo(() => ([
    {
      x: gdpData?.map(d => d.date) || [],
      y: gdpData?.map(d => d.value) || [],
      type: 'scatter',
      mode: 'lines',
      line: { color: theme.palette.primary.main, width: 3 },
      fill: 'tozeroy',
      fillcolor: theme.palette.mode === 'dark' ? 'rgba(37, 99, 235, 0.2)' : 'rgba(37, 99, 235, 0.1)',
      name: 'GDP',
    },
  ]), [gdpData, theme.palette.primary.main, theme.palette.mode]);

  const popPlotData = React.useMemo(() => ([
    {
      x: topPopData?.map(d => d.country.value) || [],
      y: topPopData?.map(d => d.value) || [],
      type: 'bar',
      marker: { color: theme.palette.secondary.main },
    },
  ]), [topPopData, theme.palette.secondary.main]);

  const lifePlotData = React.useMemo(() => ([
    {
      x: lifeData?.map(d => d.date) || [],
      y: lifeData?.map(d => d.value) || [],
      type: 'scatter',
      mode: 'lines',
      line: { color: theme.palette.warning.main, width: 3, shape: 'spline' },
      name: 'Life Expectancy',
    },
  ]), [lifeData, theme.palette.warning.main]);

  return (
    <Box>
      <PageHeader
        title={`Welcome, ${currentUser?.name || 'User'} `}
        subtitle={`Here's what's happening today, ${dayjs().format('MMMM D, YYYY')}`}
      />

      <Box component={dashboardSettings.enableAnimations ? motion.div : 'div'} variants={dashboardSettings.enableAnimations ? containerVariants : undefined} initial="hidden" animate="visible">
        {/* KPI Cards Grid */}
        {dashboardSettings.showKpis && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Box component={dashboardSettings.enableAnimations ? motion.div : 'div'} variants={dashboardSettings.enableAnimations ? itemVariants : undefined} style={{ height: '100%' }}>
              <StatCard
                title="Global GDP"
                value={formatCurrency(latestGdp?.value)}
                icon={<MonetizationOnRoundedIcon />}
                color={theme.palette.primary.main}
                trend={calcTrend(latestGdp, prevGdp) >= 0 ? 'up' : 'down'}
                percentage={Math.abs(calcTrend(latestGdp, prevGdp))}
                loading={gdpLoading}
              />
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box component={dashboardSettings.enableAnimations ? motion.div : 'div'} variants={dashboardSettings.enableAnimations ? itemVariants : undefined} style={{ height: '100%' }}>
              <StatCard
                title="World Population"
                value={formatNumber(latestPop?.value)}
                icon={<GroupsRoundedIcon />}
                color={theme.palette.secondary.main}
                trend={calcTrend(latestPop, prevPop) >= 0 ? 'up' : 'down'}
                percentage={Math.abs(calcTrend(latestPop, prevPop))}
                loading={popLoading}
              />
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box component={dashboardSettings.enableAnimations ? motion.div : 'div'} variants={dashboardSettings.enableAnimations ? itemVariants : undefined} style={{ height: '100%' }}>
              <StatCard
                title="Life Expectancy"
                value={latestLife?.value ? `${latestLife.value.toFixed(1)} yrs` : 'N/A'}
                icon={<FavoriteRoundedIcon />}
                color={theme.palette.warning.main}
                trend={calcTrend(latestLife, prevLife) >= 0 ? 'up' : 'down'}
                percentage={Math.abs(calcTrend(latestLife, prevLife))}
                loading={lifeLoading}
              />
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box component={dashboardSettings.enableAnimations ? motion.div : 'div'} variants={dashboardSettings.enableAnimations ? itemVariants : undefined} style={{ height: '100%' }}>
              <StatCard
                title="Countries Tracked"
                value={tableData?.length || 10}
                icon={<PublicRoundedIcon />}
                color={theme.palette.info.main}
                loading={tableLoading}
              />
            </Box>
          </Grid>
        </Grid>
        )}

        {/* Charts Grid */}
        {dashboardSettings.showCharts && (
          <>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {/* GDP Line Chart */}
              <Grid item xs={12} md={8}>
                <Box component={dashboardSettings.enableAnimations ? motion.div : 'div'} variants={dashboardSettings.enableAnimations ? itemVariants : undefined} style={{ height: '100%' }}>
                  <ChartCard
                    title="Global GDP Trend"
                    subtitle="2000 - 2022"
                    summary="A line chart showing the overall trend of Global GDP from the year 2000 to 2022."
                    loading={gdpLoading}
                    error={gdpError}
                    onRefresh={gdpRefetch}
                    empty={gdpData?.length === 0}
                  >
                    <Plot
                      data={gdpPlotData}
                      layout={chartLayout}
                      useResizeHandler={true}
                      style={{ width: '100%', height: '100%' }}
                      config={{ displayModeBar: false }}
                    />
                  </ChartCard>
                </Box>
              </Grid>

              {/* Population Bar Chart */}
              <Grid item xs={12} md={4}>
                <Box component={dashboardSettings.enableAnimations ? motion.div : 'div'} variants={dashboardSettings.enableAnimations ? itemVariants : undefined} style={{ height: '100%' }}>
                  <ChartCard
                    title="Top 10 Populations"
                    subtitle="Year 2022"
                    summary="A bar chart comparing the top 10 most populated countries in the year 2022."
                    loading={topPopLoading}
                    error={topPopError}
                    onRefresh={topPopRefetch}
                    empty={topPopData?.length === 0}
                  >
                    <Plot
                      data={popPlotData}
                      layout={{
                        ...chartLayout,
                        xaxis: { ...chartLayout.xaxis, tickangle: -45 },
                        margin: { t: 10, r: 10, l: 40, b: 60 }
                      }}
                      useResizeHandler={true}
                      style={{ width: '100%', height: '100%' }}
                      config={{ displayModeBar: false }}
                    />
                  </ChartCard>
                </Box>
              </Grid>
            </Grid>

            {/* Third Row: Life Expectancy Area Chart */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12}>
                <Box component={dashboardSettings.enableAnimations ? motion.div : 'div'} variants={dashboardSettings.enableAnimations ? itemVariants : undefined} style={{ height: '100%' }}>
                  <ChartCard
                    title="Global Life Expectancy"
                    summary="A line chart showing the trend of global average life expectancy over time."
                    loading={lifeLoading}
                    error={lifeError}
                    onRefresh={lifeRefetch}
                    empty={lifeData?.length === 0}
                  >
                    <Plot
                      data={lifePlotData}
                      layout={chartLayout}
                      useResizeHandler={true}
                      style={{ width: '100%', height: '100%' }}
                      config={{ displayModeBar: false }}
                    />
                  </ChartCard>
                </Box>
              </Grid>
            </Grid>
          </>
        )}

        {/* Table Section */}
        {dashboardSettings.showTable && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Box component={dashboardSettings.enableAnimations ? motion.div : 'div'} variants={dashboardSettings.enableAnimations ? itemVariants : undefined} style={{ height: '100%' }}>
              <DashboardCard title="Recent Countries Data" loading={tableLoading}>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold' }}>Country</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 'bold' }}>GDP</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 'bold' }}>Population</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 'bold' }}>Life Expectancy</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {tableData?.map((row) => (
                        <TableRow key={row.country} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                          <TableCell component="th" scope="row">{row.country}</TableCell>
                          <TableCell align="right">{formatCurrency(row.gdp)}</TableCell>
                          <TableCell align="right">{formatNumber(row.population)}</TableCell>
                          <TableCell align="right">{row.lifeExpectancy ? row.lifeExpectancy.toFixed(1) : 'N/A'}</TableCell>
                        </TableRow>
                      ))}
                      {tableData?.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={4} align="center" sx={{ py: 3 }}>
                            No data available
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </DashboardCard>
            </Box>
          </Grid>
        </Grid>
        )}
      </Box>
    </Box>
  );
};

export default Dashboard;
