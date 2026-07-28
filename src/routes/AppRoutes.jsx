import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';
import PageLoader from '../components/common/PageLoader';
import { ROUTES } from './routeConfig';

// Lazy loaded components for code splitting
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Countries = lazy(() => import('../pages/Countries'));
const Charts = lazy(() => import('../pages/Charts'));
const Settings = lazy(() => import('../pages/Settings'));
const Login = lazy(() => import('../pages/Login'));
const NotFound = lazy(() => import('../pages/NotFound'));

const SuspenseWrapper = ({ children }) => (
  <Suspense fallback={<PageLoader />}>
    {children}
  </Suspense>
);

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route 
        path={ROUTES.LOGIN} 
        element={
          <SuspenseWrapper>
            <Login />
          </SuspenseWrapper>
        } 
      />

      {/* Protected Routes wrapped in Dashboard Layout */}
      <Route 
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route 
          path={ROUTES.DASHBOARD} 
          element={
            <SuspenseWrapper>
              <Dashboard />
            </SuspenseWrapper>
          } 
        />
        <Route 
          path={ROUTES.COUNTRIES} 
          element={
            <SuspenseWrapper>
              <Countries />
            </SuspenseWrapper>
          } 
        />
        <Route 
          path={ROUTES.CHARTS} 
          element={
            <SuspenseWrapper>
              <Charts />
            </SuspenseWrapper>
          } 
        />
        <Route 
          path={ROUTES.SETTINGS} 
          element={
            <SuspenseWrapper>
              <Settings />
            </SuspenseWrapper>
          } 
        />
      </Route>

      {/* Fallback Route */}
      <Route 
        path="*" 
        element={
          <SuspenseWrapper>
            <NotFound />
          </SuspenseWrapper>
        } 
      />
    </Routes>
  );
};

export default AppRoutes;
