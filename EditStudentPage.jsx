import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import StudentForm from '../components/StudentForm';
import { studentApi } from '../services/api';

export default function EditStudentPage({ showToast }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    studentApi
      .getStudentById(id)
      .then((data) => {
        if (active) setStudent(data.student);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load student details.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const handleUpdate = async (payload) => {
    setIsSubmitting(true);
    try {
      await studentApi.updateStudent(id, payload);
      showToast?.('Student record updated successfully!', 'success');
      navigate(`/students/${id}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout title="Edit Student">
      <div className="page-header">
        <div>
          <h1>Edit Student Record</h1>
          <p className="page-subtitle">
            Update personal, academic, technical, or profile details.
          </p>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <AlertCircle size={20} />
          <div>{error}</div>
        </div>
      )}

      {loading ? (
        <div className="card">
          <LoadingSpinner message="Loading student details..." />
        </div>
      ) : student ? (
        <StudentForm
          initialData={student}
          onSubmit={handleUpdate}
          onCancel={() => navigate(`/students/${id}`)}
          isSubmitting={isSubmitting}
          submitLabel="Update Student"
        />
      ) : null}
    </Layout>
  );
}
