import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import CustomThemeProvider from './theme/CustomThemeProvider';
import AppRoutes from './routes/AppRoutes';
import ErrorBoundary from './components/common/ErrorBoundary';
import AppInitializer from './components/common/AppInitializer';
import useSettingsStore from './store/useSettingsStore';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes (data remains fresh)
      gcTime: 30 * 60 * 1000, // 30 minutes cache lifetime
      refetchOnWindowFocus: false, // Prevent unnecessary refetches on tab switch
      refetchOnReconnect: true,
      refetchOnMount: false, // Don't refetch on component remount if data is fresh
      retry: 1, // Only retry once before showing error
    },
  },
});

function App() {
  const refreshInterval = useSettingsStore(state => state.dashboard.refreshInterval);

  React.useEffect(() => {
    const intervalMinutes = parseInt(refreshInterval, 10);
    const intervalMs = intervalMinutes > 0 ? intervalMinutes * 60 * 1000 : false;
    
    queryClient.setDefaultOptions({
      queries: {
        ...queryClient.getDefaultOptions().queries,
        refetchInterval: intervalMs
      }
    });
  }, [refreshInterval]);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <CustomThemeProvider>
          <AppInitializer>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
            <Toaster position="top-right" />
          </AppInitializer>
        </CustomThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
