import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Layout from '../components/Layout';
import StudentForm from '../components/StudentForm';
import { studentApi } from '../services/api';

export default function RegisterStudentPage({ showToast }) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreate = async (payload) => {
    setIsSubmitting(true);

    try {
      await studentApi.createStudent(payload);

      if (typeof showToast === 'function') {
        showToast('Student registered successfully!', 'success');
      }

      navigate('/students');
    } catch (error) {
      if (typeof showToast === 'function') {
        showToast(error.message || 'Failed to save student.', 'error');
      }
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout title="Register Student">
      <StudentForm
        onSubmit={handleCreate}
        onCancel={() => navigate('/students')}
        isSubmitting={isSubmitting}
        submitLabel="Save Student"
      />
    </Layout>
  );
}
