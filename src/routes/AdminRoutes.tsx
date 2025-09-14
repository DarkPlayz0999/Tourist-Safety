import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from '../components/AdminLogin';
import AdminDashboard from '../components/AdminDashboard';
import ProtectedRoute from '../components/ProtectedRoute';
import { ROUTES } from './constants';

const AdminRoutes: React.FC = () => {
  return (
    <Routes>
      <Route 
        path="/login" 
        element={<AdminLogin onLogin={() => window.location.href = ROUTES.ADMIN_DASHBOARD} />} 
      />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<Navigate to={ROUTES.ADMIN_LOGIN} replace />} />
    </Routes>
  );
};

export default AdminRoutes;
