import { useEffect } from 'react';
import useAuthStore from '../../store/useAuthStore';
import useSettingsStore from '../../store/useSettingsStore';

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
