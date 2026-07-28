# InsightX Project Documentation

This document outlines the core architecture and development principles of the InsightX Dashboard, designed to ensure scalability, enterprise-grade performance, and long-term maintainability.

---

## 1. Architecture Overview
InsightX is built as a single-page application (SPA) using React 19 and Vite. The application follows a feature-driven architecture where components, hooks, and services are logically separated to maintain clean code and scalability.
- **Frontend Framework**: React (with Vite for blazing-fast HMR and building).
- **Core Principles**: Reusability, Accessibility (WCAG 2.1 AA), and PWA readiness.

## 2. Routing
Routing is handled by `react-router-dom` v7.
- **AppRoutes (`src/routes/AppRoutes.jsx`)**: The central routing hub utilizing `Suspense` and `lazy` for code splitting.
- **ProtectedRoute**: A higher-order component that checks the Zustand auth state to prevent unauthorized access.
- **Dynamic Redirection**: Users are routed to their preferred default landing page (configured in Settings) immediately upon login.

## 3. Authentication
- **Store (`useAuthStore`)**: Manages the current user, session initialization, and a mocked persistence layer using LocalStorage.
- **Flow**: Sign Up -> Encrypted Storage -> Login -> Protected Route verification.
- **Security**: No sensitive data is exposed; passwords are theoretically hashed (mocked securely), and session states are rigorously validated before navigating to private routes.

## 4. State Management
State is modularized to prevent unnecessary re-renders.
- **Zustand**: Used for global synchronous state:
  - `useAuthStore`: User sessions and global authentication flags.
  - `useSettingsStore`: Personalized dashboard parameters, themes, and global preferences.
  - `useCountriesStore` / `useChartsStore`: Maintains active filters, sorting preferences, and view modes.

## 5. React Query Usage
TanStack Query (React Query) handles all asynchronous data fetching.
- **Configuration**: Globally configured in `App.jsx` with a custom `staleTime` and optimized retries to prevent network spam.
- **Hooks (`src/hooks/useDashboardData.js`)**: Encapsulates `useQuery` calls to the World Bank API, handling loading states, errors, and data transformations.
- **Dynamic Refresh**: The React Query `refetchInterval` is dynamically tied to the user's "Data Refresh Interval" preference (e.g., 5m, 15m).

## 6. Charts & Visualizations
Powered by `react-plotly.js`.
- **Component Wrapper (`ChartCard.jsx`)**: Standardizes loading spinners, empty states, error boundaries, and generic layout properties across all visual elements.
- **Dynamic Theming**: Chart layout configurations adapt to the active Material UI theme (e.g., swapping grid line colors, tooltip styles, and typography colors automatically).

## 7. Settings System
The settings system is heavily robust, user-isolated, and reactive.
- **Isolation**: When a user logs in, `AppInitializer` synchronizes their unique settings from `useAuthStore` down to `useSettingsStore`.
- **Reactivity**: Changing a setting like "Theme" or "Landing Page" immediately executes across the application without requiring a reload.

## 8. Theme System
Implemented via Material UI's `ThemeProvider` and CSS variables.
- **Configuration (`CustomThemeProvider.jsx`)**: Defines primary, secondary, background, and text tokens for both Light and Dark modes.
- **Typography**: Relies on modern web fonts (Inter, Roboto).
- **Dynamic Injection**: A listener in the theme provider maps MUI palette values directly to CSS Variables on the `:root`, allowing non-MUI components (or standard HTML) to easily inherit enterprise styling.

## 9. Reusable Components
- **Error Boundaries (`ErrorBoundary.jsx`)**: Wraps the application to catch crashes, offering intuitive UI fallbacks (Reload, Retry, Go to Dashboard).
- **StatCard / DashboardCard**: Standardizes the presentation of KPIs and data grids.
- **AppInitializer**: A headless component that acts as the synchronization layer between global stores and runtime API settings on app mount.

## 10. Folder Structure
- `src/api`: API clients and interceptors.
- `src/components`: Generic UI blocks.
- `src/hooks`: Custom React hooks (logic).
- `src/pages`: Distinct route views.
- `src/store`: Zustand stores.
- `src/theme`: MUI configuration files.
