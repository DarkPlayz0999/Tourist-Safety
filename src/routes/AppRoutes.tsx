import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import TouristRoutes from './TouristRoutes';
import AdminRoutes from './AdminRoutes';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Tourist Routes */}
      <Route path="/*" element={<TouristRoutes />} />
      
      {/* Admin Routes */}
      <Route path="/admin/*" element={<AdminRoutes />} />
      
      {/* Default redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
