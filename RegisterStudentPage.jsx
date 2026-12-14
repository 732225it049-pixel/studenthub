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
      const res = await studentApi.createStudent(payload);
      if (showToast) {
        showToast('Student registered successfully!', 'success');
      }
      navigate(`/students/${res.student.id}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout title="Register Student">
      <div className="page-header">
        <div>
          <h1>Student Registration</h1>
          <p className="page-subtitle">
            Enter complete personal, academic, technical, and profile details to register a student.
          </p>
        </div>
      </div>

      <StudentForm
        onSubmit={handleCreate}
        onCancel={() => navigate('/students')}
        isSubmitting={isSubmitting}
        submitLabel="Submit Registration"
      />
    </Layout>
  );
}
