import React, { useEffect } from 'react';
import { useLocation, Link as RouterLink } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  InputBase,
  Badge,
  Avatar,
  Stack,
  Tooltip,
  Breadcrumbs,
  Link,
  useTheme,
  Menu,
  MenuItem,
  ListItemIcon,
  Divider
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { motion, AnimatePresence } from 'framer-motion';

import { PAGE_TITLES, ROUTES } from '../../routes/routeConfig';
import useSettingsStore from '../../store/useSettingsStore';
import useAuthStore from '../../store/useAuthStore';
import RefreshButton from '../common/RefreshButton';
import LogoutDialog from '../common/LogoutDialog';

// Icons
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: 20,
  backgroundColor: alpha(theme.palette.text.primary, 0.04),
  '&:hover': {
    backgroundColor: alpha(theme.palette.text.primary, 0.08),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
  transition: 'all 0.3s ease',
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.text.secondary,
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
      '&:focus': {
        width: '30ch',
      },
    },
    fontSize: '0.9rem',
  },
}));

const drawerWidth = 260;

const Navbar = ({ onMenuClick }) => {
  const location = useLocation();
  const theme = useTheme();
  const { setAppearance } = useSettingsStore();
  const currentUser = useAuthStore(state => state.currentUser);
  
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [logoutOpen, setLogoutOpen] = React.useState(false);
  const open = Boolean(anchorEl);

  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleProfileClose = () => {
    setAnchorEl(null);
  };
  const currentTitle = PAGE_TITLES[location.pathname] || 'Not Found';

  useEffect(() => {
    document.title = `${currentTitle} | InsightX`;
  }, [currentTitle]);

  const isDarkMode = theme.palette.mode === 'dark';

  const handleThemeToggle = () => {
    setAppearance('themeMode', isDarkMode ? 'light' : 'dark');
  };

  const breadcrumbs = [
    <Link
      underline="hover"
      key="1"
      color={location.pathname === ROUTES.DASHBOARD ? 'text.primary' : 'inherit'}
      component={RouterLink}
      to={ROUTES.DASHBOARD}
      sx={{ display: 'flex', alignItems: 'center' }}
    >
      Dashboard
    </Link>,
  ];

  if (location.pathname !== ROUTES.DASHBOARD && PAGE_TITLES[location.pathname]) {
    breadcrumbs.push(
      <Typography key="2" color="text.primary" fontWeight="500">
        {currentTitle}
      </Typography>
    );
  }

  const getRefreshConfig = () => {
    if (location.pathname === ROUTES.DASHBOARD || location.pathname === '/') {
      return { queryKeys: ['globalTrend', 'topCountries', 'countriesTable', 'countriesAnalytics'] };
    }
    if (location.pathname === ROUTES.COUNTRIES) {
      return { queryKeys: ['countriesTable', 'countriesAnalytics'] };
    }
    if (location.pathname === ROUTES.CHARTS) {
      return { queryKeys: ['globalTrend', 'topCountries', 'countriesAnalytics'] };
    }
    if (location.pathname === ROUTES.SETTINGS) {
      return { 
        onRefresh: async () => {
          await new Promise(resolve => setTimeout(resolve, 600)); // Simulate loading
          useSettingsStore.persist.rehydrate();
        },
        successMessage: 'Settings reloaded successfully.'
      };
    }
    return { queryKeys: [] }; // global refresh
  };

  const refreshConfig = getRefreshConfig();

  return (
    <AppBar
      position="fixed"
      component="header"
      aria-label="Main Top Navigation"
      sx={{
        width: { xs: '100%', sm: `calc(100% - 72px)`, md: `calc(100% - ${drawerWidth}px)` },
        ml: { sm: '72px', md: `${drawerWidth}px` },
        boxShadow: 'none',
        bgcolor: alpha(theme.palette.background.default, 0.8),
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
        color: 'text.primary',
      }}
    >
      <Toolbar sx={{ height: 70 }} component="nav" aria-label="Toolbar Navigation">
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={onMenuClick}
          sx={{ mr: { xs: 1, sm: 2 }, display: { sm: 'none' } }}
        >
          <MenuRoundedIcon />
        </IconButton>

        <Box sx={{ flexGrow: { xs: 1, sm: 0 }, mr: { xs: 1, sm: 3 }, display: 'flex', alignItems: 'center' }}>
          <AnimatePresence mode="wait">
            <Box
              component={motion.div}
              key={location.pathname}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              sx={{ display: { xs: 'none', sm: 'block' } }}
            >
              <Breadcrumbs aria-label="breadcrumb">
                {breadcrumbs}
              </Breadcrumbs>
            </Box>
            <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
              <Typography variant="subtitle1" fontWeight="bold">
                {currentTitle}
              </Typography>
            </Box>
          </AnimatePresence>
        </Box>

        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
          <Search>
            <SearchIconWrapper>
              <SearchRoundedIcon fontSize="small" />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search..."
              inputProps={{ 'aria-label': 'search' }}
            />
          </Search>
        </Box>

        <Stack direction="row" spacing={{ xs: 0, sm: 1 }} alignItems="center" aria-label="User actions">
          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton color="inherit" size="large" aria-label="Search">
              <SearchRoundedIcon />
            </IconButton>
          </Box>
          <RefreshButton 
            iconOnly 
            aria-label="Refresh Data"
            {...refreshConfig} 
            sx={{ color: 'inherit' }} 
          />
          <Tooltip title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
            <IconButton color="inherit" onClick={handleThemeToggle} aria-label={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
              {isDarkMode ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Notifications">
            <IconButton color="inherit" aria-label="Notifications (4 unread)">
              <Badge badgeContent={4} color="primary">
                <NotificationsRoundedIcon />
              </Badge>
            </IconButton>
          </Tooltip>
          <Box sx={{ pl: { xs: 0.5, sm: 1 } }}>
            <Tooltip title="Account settings">
              <IconButton
                onClick={handleProfileClick}
                size="small"
                sx={{ ml: { xs: 1, sm: 2 } }}
                aria-controls={open ? 'account-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
              >
                <Avatar 
                  sx={{ 
                    width: { xs: 32, sm: 36 }, 
                    height: { xs: 32, sm: 36 }, 
                    bgcolor: 'secondary.main', 
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: { xs: '0.8rem', sm: '0.9rem' },
                    border: `2px solid ${theme.palette.background.paper}`,
                    boxShadow: `0 2px 8px ${alpha(theme.palette.common.black || '#000', 0.1)}`
                  }}
                >
                  {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                </Avatar>
              </IconButton>
            </Tooltip>
          </Box>
        </Stack>
      </Toolbar>

      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleProfileClose}
        onClick={handleProfileClose}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: 'visible',
            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.15))',
            mt: 1.5,
            minWidth: 220,
            '& .MuiAvatar-root': {
              width: 32,
              height: 32,
              ml: -0.5,
              mr: 1,
            },
            '&:before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography variant="subtitle1" fontWeight="bold" noWrap>
            {currentUser?.name || 'User Name'}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap>
            {currentUser?.email || 'user@example.com'}
          </Typography>
          {currentUser?.settings?.profile?.organization && (
            <Typography variant="caption" color="primary.main" fontWeight="500" sx={{ display: 'block', mt: 0.5 }}>
              {currentUser.settings.profile.organization}
            </Typography>
          )}
          <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 0.5 }}>
            Joined: {currentUser?.createdAt ? new Date(currentUser.createdAt).toLocaleDateString() : 'N/A'}
          </Typography>
        </Box>
        <Divider />
        <MenuItem onClick={handleProfileClose} component={RouterLink} to={ROUTES.SETTINGS}>
          <ListItemIcon>
            <PersonRoundedIcon fontSize="small" />
          </ListItemIcon>
          Profile
        </MenuItem>
        <MenuItem onClick={handleProfileClose} component={RouterLink} to={ROUTES.SETTINGS}>
          <ListItemIcon>
            <SettingsRoundedIcon fontSize="small" />
          </ListItemIcon>
          Account Settings
        </MenuItem>
        <MenuItem onClick={handleThemeToggle}>
          <ListItemIcon>
            <PaletteRoundedIcon fontSize="small" />
          </ListItemIcon>
          Appearance
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => { handleProfileClose(); setLogoutOpen(true); }} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <LogoutRoundedIcon fontSize="small" color="error" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      <LogoutDialog open={logoutOpen} onClose={() => setLogoutOpen(false)} />
    </AppBar>
  );
};

export default Navbar;
