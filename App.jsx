import React, { useState, useCallback } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './HomePage';
import DashboardPage from './DashboardPage';
import StudentListPage from './StudentListPage';
import RegisterStudentPage from './RegisterStudentPage';
import EditStudentPage from './EditStudentPage';
import StudentProfilePage from './StudentProfilePage';
import Toast from './Toast';
export default function App() {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/students" element={<StudentListPage showToast={showToast} />} />
        <Route path="/register" element={<RegisterStudentPage showToast={showToast} />} />
        <Route path="/students/:id" element={<StudentProfilePage />} />
        <Route path="/students/:id/edit" element={<EditStudentPage showToast={showToast} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
