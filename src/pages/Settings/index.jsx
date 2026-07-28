import React, { useState } from 'react';
import { Box, Tabs, Tab, Paper, useTheme } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import PageHeader from '../../components/common/PageHeader';
import GeneralTab from './components/GeneralTab';
import AppearanceTab from './components/AppearanceTab';
import DashboardTab from './components/DashboardTab';
import NotificationsTab from './components/NotificationsTab';
import SecurityTab from './components/SecurityTab';
import AboutTab from './components/AboutTab';

// Icons
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';

const tabVariants = {
  hidden: { opacity: 0, y: 10 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
};

const Settings = () => {
  const [activeTab, setActiveTab] = useState(0);
  const theme = useTheme();

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const tabs = [
    { label: 'General', icon: <PersonRoundedIcon />, component: <GeneralTab /> },
    { label: 'Appearance', icon: <PaletteRoundedIcon />, component: <AppearanceTab /> },
    { label: 'Dashboard', icon: <DashboardRoundedIcon />, component: <DashboardTab /> },
    { label: 'Notifications', icon: <NotificationsRoundedIcon />, component: <NotificationsTab /> },
    { label: 'Security', icon: <SecurityRoundedIcon />, component: <SecurityTab /> },
    { label: 'About', icon: <InfoRoundedIcon />, component: <AboutTab /> },
  ];

  return (
    <Box>
      <PageHeader 
        title="Settings" 
        subtitle="Manage your dashboard preferences and application settings."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Settings' }
        ]}
      />

      <Paper 
        elevation={0} 
        sx={{ 
          borderRadius: 4, 
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          overflow: 'hidden'
        }}
      >
        <Box sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: theme.palette.action.hover }}>
          <Tabs 
            value={activeTab} 
            onChange={handleTabChange} 
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              px: 2,
              '& .MuiTab-root': {
                minHeight: 64,
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.95rem',
              }
            }}
          >
            {tabs.map((tab, index) => (
              <Tab 
                key={index} 
                icon={tab.icon} 
                iconPosition="start" 
                label={tab.label} 
              />
            ))}
          </Tabs>
        </Box>

        <Box sx={{ p: { xs: 2, md: 4 }, minHeight: 400 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={tabVariants}
              initial="hidden"
              animate="enter"
              exit="exit"
            >
              {tabs[activeTab].component}
            </motion.div>
          </AnimatePresence>
        </Box>
      </Paper>
    </Box>
  );
};

export default Settings;
