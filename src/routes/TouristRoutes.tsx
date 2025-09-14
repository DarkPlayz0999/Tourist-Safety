import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import TouristApp from '../components/TouristApp';
import Dashboard from '../components/Dashboard';

const TouristRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<TouristApp />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/tourist/*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default TouristRoutes;
