import { useEffect } from 'react';
import useAuthStore from '../../store/useAuthStore';
import useSettingsStore from '../../store/useSettingsStore';
import useCountriesStore from '../../store/useCountriesStore';
import useChartsStore from '../../store/useChartsStore';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

const AppInitializer = ({ children }) => {
  const checkSession = useAuthStore(state => state.checkSession);
  const currentUser = useAuthStore(state => state.currentUser);
  const updateUserSettings = useAuthStore(state => state.updateUserSettings);
  
  const resetSettings = useSettingsStore(state => state.resetSettings);
  const setProfile = useSettingsStore(state => state.setProfile);

  // Check session on mount
  useEffect(() => {
    checkSession();
  }, [checkSession]);

  // Sync settings when currentUser changes
  useEffect(() => {
    if (currentUser) {
      if (currentUser.settings) {
        useSettingsStore.setState(currentUser.settings);
        // Apply user preferences to application state
        if (currentUser.settings.profile?.preferredRegion) {
          useCountriesStore.getState().setRegionFilter(currentUser.settings.profile.preferredRegion);
          useChartsStore.getState().setSelectedRegion(currentUser.settings.profile.preferredRegion);
        }
        if (currentUser.settings.profile?.preferredCountry) {
          useCountriesStore.getState().setSearchQuery(currentUser.settings.profile.preferredCountry);
          useChartsStore.getState().setSelectedCountries([currentUser.settings.profile.preferredCountry]);
        }
        
        if (currentUser.settings.profile?.preferredLanguage) {
          const langMap = { 'English': 'en', 'Spanish': 'es', 'French': 'fr', 'German': 'de' };
          document.documentElement.lang = langMap[currentUser.settings.profile.preferredLanguage] || 'en';
        }

        if (currentUser.settings.profile?.timeZone) {
          const tzMap = {
            'UTC': 'UTC',
            'EST': 'America/New_York',
            'PST': 'America/Los_Angeles',
            'IST': 'Asia/Kolkata'
          };
          const mappedTz = tzMap[currentUser.settings.profile.timeZone] || 'UTC';
          dayjs.tz.setDefault(mappedTz);
        }
      } else {
        // First time login or no settings saved
        resetSettings();
        setProfile({ fullName: currentUser.name, email: currentUser.email });
        updateUserSettings(useSettingsStore.getState());
      }
    }
  }, [currentUser, resetSettings, setProfile, updateUserSettings]); // Only run when user ID changes

  // Subscribe to settings changes and save to current user
  useEffect(() => {
    const unsubscribe = useSettingsStore.subscribe((state) => {
      const current = useAuthStore.getState().currentUser;
      if (current) {
        useAuthStore.getState().updateUserSettings(state);
      }
    });
    return () => unsubscribe();
  }, []);

  return children;
};

export default AppInitializer;
