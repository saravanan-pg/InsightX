import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Box, 
  Drawer, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  Typography,
  Divider,
  Avatar,
  IconButton,
  Stack,
  useTheme
} from '@mui/material';
import { motion } from 'framer-motion';

// Icons
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import TimelineRoundedIcon from '@mui/icons-material/TimelineRounded';
import useAuthStore from '../../store/useAuthStore';
import LogoutDialog from '../common/LogoutDialog';

const menuItems = [
  { text: 'Dashboard', icon: <HomeRoundedIcon />, path: '/' },
  { text: 'Countries', icon: <PublicRoundedIcon />, path: '/countries' },
  { text: 'Charts', icon: <BarChartRoundedIcon />, path: '/charts' },
  { text: 'Settings', icon: <SettingsRoundedIcon />, path: '/settings' },
];

const Sidebar = ({ open, onClose, isMobile, isTablet, drawerWidth = 260, miniDrawerWidth = 72 }) => {
  const theme = useTheme();
  const location = useLocation();
  const currentUser = useAuthStore(state => state.currentUser);
  const [logoutOpen, setLogoutOpen] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);

  const currentWidth = isMobile ? drawerWidth : (isTablet && !isHovered ? miniDrawerWidth : drawerWidth);

  const handleLogout = () => {
    setLogoutOpen(true);
  };

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: 'background.paper' }}>
      {/* Logo Section */}
      <Box sx={{ p: isTablet && !isHovered ? 2 : 3, display: 'flex', alignItems: 'center', gap: 2, justifyContent: isTablet && !isHovered ? 'center' : 'flex-start' }}>
        <Box sx={{ 
          width: 40, height: 40, minWidth: 40, borderRadius: 2, 
          bgcolor: 'primary.main', display: 'flex', 
          justifyContent: 'center', alignItems: 'center',
          color: theme.palette.primary.contrastText || '#fff',
          boxShadow: `0 4px 12px ${theme.palette.primary.main}40`
        }}>
          <TimelineRoundedIcon fontSize="small" />
        </Box>
        {(!isTablet || isHovered) && (
          <Box sx={{ opacity: (!isTablet || isHovered) ? 1 : 0, transition: 'opacity 0.3s' }}>
            <Typography variant="h6" fontWeight="bold" sx={{ lineHeight: 1.2 }}>
              InsightX
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', whiteSpace: 'nowrap' }}>
              Data Visualization
            </Typography>
          </Box>
        )}
      </Box>

      {/* Navigation */}
      <Box sx={{ flexGrow: 1, px: 2 }} component="nav" aria-label="Main Menu">
        <List sx={{ mt: 2, gap: 1, display: 'flex', flexDirection: 'column' }}>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            
            return (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={item.path}
                  onClick={isMobile ? onClose : undefined}
                  sx={{
                    borderRadius: 2,
                    mb: 0.5,
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    bgcolor: isActive ? 'primary.50' : 'transparent',
                    color: isActive ? 'primary.main' : 'text.secondary',
                    '&:hover': {
                      bgcolor: isActive ? 'primary.50' : 'action.hover',
                      color: isActive ? 'primary.main' : 'text.primary',
                      transform: 'translateX(4px)',
                    },
                  }}
                >
                  <ListItemIcon sx={{ 
                    minWidth: isTablet && !isHovered ? 'auto' : 40, 
                    mr: isTablet && !isHovered ? 0 : 2,
                    justifyContent: 'center',
                    color: 'inherit',
                    transition: 'all 0.3s ease',
                  }}>
                    {item.icon}
                  </ListItemIcon>
                  {(!isTablet || isHovered) && (
                  <ListItemText 
                    primary={item.text} 
                    primaryTypographyProps={{ 
                      fontWeight: isActive ? 600 : 500,
                      fontSize: '0.9rem'
                    }} 
                  />
                  )}
                  {isActive && (
                    <Box
                      component={motion.div}
                      layoutId="activeIndicator"
                      sx={{
                        position: 'absolute',
                        left: 0,
                        top: '10%',
                        bottom: '10%',
                        width: 4,
                        borderRadius: '0 4px 4px 0',
                        bgcolor: 'primary.main',
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      {/* User Profile Section */}
      <Divider sx={{ mx: isTablet && !isHovered ? 1 : 2 }} />
      <Box sx={{ p: isTablet && !isHovered ? 1 : 2 }}>
        <Stack 
          direction={isTablet && !isHovered ? "column" : "row"} 
          alignItems="center" 
          spacing={isTablet && !isHovered ? 1 : 2} 
          sx={{ 
            p: 1, 
            borderRadius: 2, 
            bgcolor: 'background.default',
            cursor: 'pointer'
          }}
          onClick={handleLogout}
        >
          <Avatar sx={{ width: 36, height: 36, bgcolor: 'secondary.main', fontWeight: 'bold' }}>
            {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
          </Avatar>
          {(!isTablet || isHovered) && (
            <>
              <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                <Typography variant="subtitle2" noWrap fontWeight="bold">
                  {currentUser?.name || 'User'}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>
                  {currentUser?.email || 'user@example.com'}
                </Typography>
              </Box>
              <IconButton size="small" color="error" title="Logout" aria-label="Logout">
                <LogoutRoundedIcon fontSize="small" />
              </IconButton>
            </>
          )}
        </Stack>
      </Box>
      <LogoutDialog open={logoutOpen} onClose={() => setLogoutOpen(false)} />
    </Box>
  );

  return (
    <Box
      component="aside"
      aria-label="Sidebar Navigation"
      sx={{ 
        width: isMobile ? 0 : currentWidth, 
        flexShrink: { sm: 0 },
        transition: theme.transitions.create('width', {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen,
        }),
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Drawer
        variant={isMobile ? "temporary" : "permanent"}
        open={isMobile ? open : true}
        onClose={onClose}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: currentWidth,
            borderRight: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper',
            overflowX: 'hidden',
            transition: theme.transitions.create('width', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
