import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ProvidersPage from './pages/ProvidersPage';
import CareersPage from './pages/CareersPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import { Role } from './types';
import PatientDashboard from './pages/dashboard/Patient';
import ProviderDashboard from './pages/dashboard/Provider';
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/dashboard/admin/Index';
import AdminBookingManagement from './pages/dashboard/admin/Bookings';
import AdminProviderManagement from './pages/dashboard/admin/Providers';
import AdminApplicationManagement from './pages/dashboard/admin/Applications';

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <HashRouter>
          <Routes>
            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={[Role.ADMIN]} />}>
              <Route element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="bookings" element={<AdminBookingManagement />} />
                <Route path="providers" element={<AdminProviderManagement />} />
                <Route path="applications" element={<AdminApplicationManagement />} />
              </Route>
            </Route>
            
            {/* All other routes use the main Layout */}
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/providers" element={<ProvidersPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />

              {/* Patient Routes */}
              <Route element={<ProtectedRoute allowedRoles={[Role.PATIENT]} />}>
                  <Route path="/dashboard/patient" element={<PatientDashboard />} />
              </Route>
              
              {/* Provider Routes */}
              <Route element={<ProtectedRoute allowedRoles={[Role.DOCTOR, Role.NURSE]} />}>
                  <Route path="/dashboard/provider" element={<ProviderDashboard />} />
              </Route>
            </Route>
            
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </HashRouter>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
