import React, { useMemo, useState } from 'react';
import { Box, Grid, IconButton, Tooltip, Stack, MenuItem, Select, FormControl, InputLabel, useTheme } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { motion } from 'framer-motion';

// Components
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import SearchBar from '../../components/common/SearchBar';
import ErrorState from '../../components/common/ErrorState';
import EmptyState from '../../components/common/EmptyState';
import DashboardCard from '../../components/cards/DashboardCard';
import CountryDetailsDrawer from './components/CountryDetailsDrawer';
import ComparisonSection from './components/ComparisonSection';

// Hooks & Store
import { useCountriesAnalytics } from '../../hooks/useDashboardData';
import useCountriesStore from '../../store/useCountriesStore';
import { useShallow } from 'zustand/react/shallow';
import { formatCurrency, formatNumber } from '../../utils/formatters';

// Icons
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import CompareArrowsRoundedIcon from '@mui/icons-material/CompareArrowsRounded';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import RefreshButton from '../../components/common/RefreshButton';
import ExportCSVButton from '../../components/common/ExportCSVButton';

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

const Countries = () => {
  const theme = useTheme();
  const { data, isLoading, isError, refetch } = useCountriesAnalytics();
  
  // State from Zustand
  const { 
    searchQuery, setSearchQuery, 
    regionFilter, setRegionFilter, 
    incomeFilter, setIncomeFilter,
    selectedCountry, setSelectedCountry,
    compareCountries, toggleCompareCountry
  } = useCountriesStore(useShallow(state => ({
    searchQuery: state.searchQuery,
    setSearchQuery: state.setSearchQuery,
    regionFilter: state.regionFilter,
    setRegionFilter: state.setRegionFilter,
    incomeFilter: state.incomeFilter,
    setIncomeFilter: state.setIncomeFilter,
    selectedCountry: state.selectedCountry,
    setSelectedCountry: state.setSelectedCountry,
    compareCountries: state.compareCountries,
    toggleCompareCountry: state.toggleCompareCountry
  })));

  const [favorites, setFavorites] = useState({});

  // Filter Data
  const filteredData = useMemo(() => {
    if (!data) return [];
    let result = data;

    if (searchQuery) {
      result = result.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    if (regionFilter) {
      result = result.filter(c => c.region === regionFilter);
    }
    if (incomeFilter) {
      result = result.filter(c => c.incomeLevel === incomeFilter);
    }
    
    return result;
  }, [data, searchQuery, regionFilter, incomeFilter]);

  // KPIs
  const kpis = useMemo(() => {
    if (!data || data.length === 0) return null;
    let maxGdp = data[0];
    let maxPop = data[0];
    let sumLife = 0;
    let lifeCount = 0;

    data.forEach(c => {
      if (c.gdp > (maxGdp.gdp || 0)) maxGdp = c;
      if (c.population > (maxPop.population || 0)) maxPop = c;
      if (c.lifeExpectancy) {
        sumLife += c.lifeExpectancy;
        lifeCount++;
      }
    });

    return {
      total: data.length,
      highestGdp: maxGdp.name,
      highestPop: maxPop.name,
      avgLife: lifeCount > 0 ? (sumLife / lifeCount).toFixed(1) : 'N/A'
    };
  }, [data]);

  // Unique filters options
  const regions = useMemo(() => [...new Set((data || []).map(c => c.region).filter(Boolean))], [data]);
  const incomeLevels = useMemo(() => [...new Set((data || []).map(c => c.incomeLevel).filter(Boolean))], [data]);

  // Toggle favorite
  const handleToggleFavorite = (id) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Safe formatter extraction for DataGrid
  const safeFormatNumber = (params) => {
    const val = typeof params === 'object' && params !== null && 'value' in params ? params.value : params;
    return formatNumber(val);
  };
  const safeFormatCurrency = (params) => {
    const val = typeof params === 'object' && params !== null && 'value' in params ? params.value : params;
    return formatCurrency(val);
  };

  // DataGrid Columns
  const columns = useMemo(() => [
    { field: 'iso2Code', headerName: 'Code', width: 70 },
    { field: 'name', headerName: 'Country', flex: 1, minWidth: 150 },
    { field: 'capital', headerName: 'Capital', flex: 1, minWidth: 130 },
    { field: 'region', headerName: 'Region', flex: 1.5, minWidth: 180 },
    { field: 'incomeLevel', headerName: 'Income Level', flex: 1.2, minWidth: 150 },
    { 
      field: 'population', 
      headerName: 'Population', 
      type: 'number',
      width: 130,
      valueFormatter: safeFormatNumber
    },
    { 
      field: 'gdp', 
      headerName: 'GDP', 
      type: 'number',
      width: 130,
      valueFormatter: safeFormatCurrency
    },
    { 
      field: 'lifeExpectancy', 
      headerName: 'Life Exp.', 
      type: 'number',
      width: 100,
      valueFormatter: (params) => {
        const val = typeof params === 'object' && params !== null && 'value' in params ? params.value : params;
        return val ? `${val.toFixed(1)}y` : 'N/A';
      }
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      renderCell: (params) => {
        const isFav = favorites[params.row.id];
        const isCompared = compareCountries.some(c => c.id === params.row.id);
        
        return (
          <Stack direction="row" spacing={0.5}>
            <Tooltip title="View Details">
              <IconButton size="small" color="primary" onClick={() => setSelectedCountry(params.row)}>
                <VisibilityRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Compare">
              <IconButton size="small" color={isCompared ? "secondary" : "default"} onClick={() => toggleCompareCountry(params.row)}>
                <CompareArrowsRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Favorite">
              <IconButton size="small" color={isFav ? "warning" : "default"} onClick={() => handleToggleFavorite(params.row.id)}>
                {isFav ? <StarRoundedIcon fontSize="small" /> : <StarBorderRoundedIcon fontSize="small" />}
              </IconButton>
            </Tooltip>
          </Stack>
        );
      }
    }
  ], [favorites, compareCountries, setSelectedCountry, toggleCompareCountry]);

  return (
    <Box>
      <PageHeader 
        title="Countries Analytics" 
        subtitle="Explore and compare economic indicators across countries."
        action={
          <Stack direction="row" spacing={2}>
            <RefreshButton 
              onRefresh={refetch} 
              variant="outlined" 
              color="inherit" 
            />
            <ExportCSVButton 
              data={filteredData}
              columns={[
                { key: 'name', header: 'Country Name' },
                { key: 'iso2Code', header: 'Country Code' },
                { key: 'region', header: 'Region' },
                { key: 'incomeLevel', header: 'Income Level' },
                { key: 'population', header: 'Population' },
                { key: 'gdp', header: 'GDP' },
                { key: 'lifeExpectancy', header: 'Life Expectancy' },
                { key: 'lastUpdated', header: 'Last Updated' }
              ]}
              filename="countries"
              variant="contained"
            />
          </Stack>
        }
      />

      <Box component={motion.div} variants={containerVariants} initial="hidden" animate="visible">
        {/* KPI Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <motion.div variants={itemVariants} style={{ height: '100%' }}>
              <StatCard title="Total Countries" value={kpis?.total || 0} icon={<PublicRoundedIcon />} color={theme.palette.primary.main} />
            </motion.div>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <motion.div variants={itemVariants} style={{ height: '100%' }}>
              <StatCard title="Total GDP" value={formatCurrency(kpis?.totalGdp)} icon={<AttachMoneyRoundedIcon />} color={theme.palette.warning.main} />
            </motion.div>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <motion.div variants={itemVariants} style={{ height: '100%' }}>
              <StatCard loading={isLoading} title="Highest Population" value={kpis?.highestPop || 'N/A'} icon={<GroupsRoundedIcon />} color={theme.palette.secondary.main} />
            </motion.div>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <motion.div variants={itemVariants} style={{ height: '100%' }}>
              <StatCard title="Avg Life Expectancy" value={kpis?.avgLife ? `${kpis.avgLife} yrs` : 'N/A'} icon={<FavoriteRoundedIcon />} color={theme.palette.info.main} />
            </motion.div>
          </Grid>
        </Grid>

        {/* Comparison Section */}
        <Box component={motion.div} variants={itemVariants}>
          <ComparisonSection />
        </Box>

        {/* Filters & Table */}
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <motion.div variants={itemVariants} style={{ height: '100%' }}>
              <DashboardCard title="Countries Database" loading={isLoading}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 3 }}>
                  <Box sx={{ flexGrow: 1 }}>
                    <SearchBar placeholder="Search country name..." onChange={setSearchQuery} />
                  </Box>
                  <FormControl size="small" sx={{ minWidth: 200 }}>
                    <InputLabel>Region</InputLabel>
                    <Select value={regionFilter} label="Region" onChange={(e) => setRegionFilter(e.target.value)} sx={{ borderRadius: 2 }}>
                      <MenuItem value=""><em>All Regions</em></MenuItem>
                      {regions.map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}
                    </Select>
                  </FormControl>
                  <FormControl size="small" sx={{ minWidth: 200 }}>
                    <InputLabel>Income Level</InputLabel>
                    <Select value={incomeFilter} label="Income Level" onChange={(e) => setIncomeFilter(e.target.value)} sx={{ borderRadius: 2 }}>
                      <MenuItem value=""><em>All Income Levels</em></MenuItem>
                      {incomeLevels.map(i => <MenuItem key={i} value={i}>{i}</MenuItem>)}
                    </Select>
                  </FormControl>
                </Stack>
                
                <Box sx={{ height: 600, width: '100%' }}>
                  {isError ? (
                    <ErrorState onRetry={refetch} />
                  ) : filteredData.length === 0 && !isLoading ? (
                    <EmptyState title="No countries found" description="Adjust your filters to see more results." />
                  ) : (
                    <DataGrid
                      rows={filteredData}
                      columns={columns}
                      disableRowSelectionOnClick
                      initialState={{
                        pagination: { paginationModel: { pageSize: 15 } },
                      }}
                      pageSizeOptions={[15, 30, 50, 100]}
                      sx={{
                        border: 0,
                        '& .MuiDataGrid-columnHeaders': {
                          bgcolor: 'background.default',
                          fontWeight: 'bold'
                        },
                        '& .MuiDataGrid-cell:focus-within': { outline: 'none' }
                      }}
                    />
                  )}
                </Box>
              </DashboardCard>
            </motion.div>
          </Grid>
        </Grid>
      </Box>

      {/* Details Drawer */}
      <CountryDetailsDrawer 
        open={Boolean(selectedCountry)} 
        onClose={() => setSelectedCountry(null)}
        country={selectedCountry}
      />
    </Box>
  );
};

export default Countries;
