import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useSettingsStore = create(
  persist(
    (set) => ({
      // General Settings (Profile)
      profile: {
        fullName: 'Saravanan',
        email: 'info@pasee.in',

        organization: 'InsightX Inc.',
        preferredCountry: 'USA',
        preferredRegion: 'North America',
        preferredLanguage: 'English',
        timeZone: 'UTC',
      },
      setProfile: (data) => set((state) => ({ profile: { ...state.profile, ...data } })),

      // Appearance
      appearance: {
        themeMode: 'system', // light, dark, system
        primaryColor: 'blue',
        fontSize: 'medium', // small, medium, large
        borderRadius: 'medium', // small, medium, large
        compactMode: false,
      },
      setAppearance: (key, value) => set((state) => ({ 
        appearance: { ...state.appearance, [key]: value } 
      })),

      // Dashboard Preferences
      dashboard: {
        showKpis: true,
        showCharts: true,
        showTable: true,
        showInsights: true,
        landingPage: 'dashboard',
        refreshInterval: '5', // minutes
        enableAnimations: true,
        enableTooltips: true,
        enableLegends: true,
        enableGridLines: true,
      },
      setDashboardSetting: (key, value) => set((state) => ({ 
        dashboard: { ...state.dashboard, [key]: value } 
      })),

      // Notifications
      notifications: {
        email: true,
        browser: true,
        weekly: true,
        monthly: false,
        alerts: true,
        apiStatus: false,
        news: true,
      },
      toggleNotification: (key) => set((state) => ({
        notifications: { ...state.notifications, [key]: !state.notifications[key] }
      })),
      
      // Reset all to defaults
      resetSettings: () => set({
        appearance: {
          themeMode: 'system',
          primaryColor: 'blue',
          fontSize: 'medium',
          borderRadius: 'medium',
          compactMode: false,
        },
        dashboard: {
          showKpis: true,
          showCharts: true,
          showTable: true,
          showInsights: true,
          landingPage: 'dashboard',
          refreshInterval: '5',
          enableAnimations: true,
          enableTooltips: true,
          enableLegends: true,
          enableGridLines: true,
        },
        notifications: {
          email: true,
          browser: true,
          weekly: true,
          monthly: false,
          alerts: true,
          apiStatus: false,
          news: true,
        }
      })
    }),
    {
      name: 'insightx-settings', // key in localStorage
    }
  )
);

export default useSettingsStore;
