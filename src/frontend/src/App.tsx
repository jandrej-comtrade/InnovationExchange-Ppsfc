import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';

// Pages
import { HomePage } from './pages/HomePage';
import { OnboardingPage } from './pages/OnboardingPage';
import { AdvisorDashboard } from './pages/AdvisorDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { ClientsPage } from './pages/ClientsPage';
import { InstructionsPage } from './pages/InstructionsPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Components
import { LoadingSpinner } from './components/common/LoadingSpinner';
import { ErrorBoundary } from './components/common/ErrorBoundary';

// Layouts
import { OnboardingLayout } from './layouts/OnboardingLayout';
import { DashboardLayout } from './layouts/DashboardLayout';

// Hooks
import { useAuth } from './hooks/useAuth';

function App() {
  const { user, loading: authLoading } = useAuth();

  if (authLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <ErrorBoundary>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/instructions" element={<InstructionsPage />} />
        
        {/* Client onboarding routes */}
        <Route
          path="/onboard/:clientId"
          element={
            <OnboardingLayout>
              <OnboardingPage />
            </OnboardingLayout>
          }
        />
        
        {/* Public client onboarding route */}
        <Route
          path="/onboard"
          element={
            <OnboardingLayout>
              <OnboardingPage />
            </OnboardingLayout>
          }
        />

        {/* Protected routes */}
        {user && (
          <>
            {/* Advisor routes */}
            {user.role === 'advisor' && (
              <>
                <Route
                  path="/advisor"
                  element={
                    <DashboardLayout>
                      <AdvisorDashboard />
                    </DashboardLayout>
                  }
                />
                <Route
                  path="/advisor/clients"
                  element={
                    <DashboardLayout>
                      <ClientsPage />
                    </DashboardLayout>
                  }
                />
              </>
            )}

            {/* Admin routes */}
            {user.role === 'admin' && (
              <Route
                path="/admin/*"
                element={
                  <DashboardLayout>
                    <AdminDashboard />
                  </DashboardLayout>
                }
              />
            )}
          </>
        )}

        {/* Redirect authenticated users to appropriate dashboard */}
        {user && (
          <Route
            path="/dashboard"
            element={
              <Navigate
                to={
                  user.role === 'advisor'
                    ? '/advisor'
                    : user.role === 'admin'
                    ? '/admin'
                    : '/'
                }
                replace
              />
            }
          />
        )}

        {/* Catch all route */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ErrorBoundary>
  );
}

export default App;

