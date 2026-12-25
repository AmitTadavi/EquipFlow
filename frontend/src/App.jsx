import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

// Layout
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './components/layout/ProtectedRoute';

// Pages
import LoginPage from './pages/auth/LoginPage';
import LiveTrackingPage from './pages/common/LiveTrackingPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import EquipmentInventoryPage from './pages/admin/EquipmentInventoryPage';
import OperatorDirectoryPage from './pages/admin/OperatorDirectoryPage';
import BookingPipelinePage from './pages/admin/BookingPipelinePage';
import DispatchAssignmentsPage from './pages/admin/DispatchAssignmentsPage';
import MaintenancePage from './pages/admin/MaintenancePage';
import UsageLogsPage from './pages/admin/UsageLogsPage';
import UserManagementPage from './pages/admin/UserManagementPage';
import AnalyticsPage from './pages/admin/AnalyticsPage';
import CustomerPortalPage from './pages/customer/CustomerPortalPage';

function RootRedirect() {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (user?.role === 'ADMIN') {
    return <Navigate to="/admin/dashboard" replace />;
  } else {
    return <Navigate to="/customer/portal" replace />;
  }
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />

            {/* Authenticated / Public Hybrid Route for Tracking inside Dashboard Layout */}
            <Route element={<DashboardLayout />}>
              <Route path="/track" element={<LiveTrackingPage />} />
            </Route>

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                <Route path="/admin/equipment" element={<EquipmentInventoryPage />} />
                <Route path="/admin/operators" element={<OperatorDirectoryPage />} />
                <Route path="/admin/bookings" element={<BookingPipelinePage />} />
                <Route path="/admin/dispatch" element={<DispatchAssignmentsPage />} />
                <Route path="/admin/maintenance" element={<MaintenancePage />} />
                <Route path="/admin/usage" element={<UsageLogsPage />} />
                <Route path="/admin/users" element={<UserManagementPage />} />
                <Route path="/admin/analytics" element={<AnalyticsPage />} />
              </Route>
            </Route>

            {/* Customer Routes */}
            <Route element={<ProtectedRoute allowedRoles={['CUSTOMER']} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/customer/portal" element={<CustomerPortalPage />} />
              </Route>
            </Route>

            {/* Default redirect */}
            <Route path="/" element={<RootRedirect />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  );
}
