/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import getTheme from './theme/theme';
import { useAppStore } from './store/useAppStore';

// Layouts
import Layout from './components/common/Layout';

// Pages
import LoginPage from './pages/auth/LoginPage';
import Dashboard from './pages/dashboard/Dashboard';
import PumpsPage from './pages/pumps/PumpsPage';
import TankersPage from './pages/tankers/TankersPage';
import ClientsPage from './pages/clients/ClientsPage';
import DeliveriesPage from './pages/deliveries/DeliveriesPage';
import ReportsPage from './pages/reports/ReportsPage';
import PurchasesPage from './pages/purchases/PurchasesPage';
import AnalyticsPage from './pages/analytics/AnalyticsPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export default function App() {
  const { mode, user } = useAppStore();
  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/" />} />
            
            <Route path="/" element={user ? <Layout /> : <Navigate to="/login" />}>
              <Route index element={<Dashboard />} />
              <Route path="pumps" element={<PumpsPage />} />
              <Route path="tankers" element={<TankersPage />} />
              <Route path="clients" element={<ClientsPage />} />
              <Route path="purchases" element={<PurchasesPage />} />
              <Route path="deliveries" element={<DeliveriesPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="reports" element={<ReportsPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

