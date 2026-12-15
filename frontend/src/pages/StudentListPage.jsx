import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Layout from '../components/Layout';
import { studentApi } from '../services/api';

export default function StudentListPage() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await studentApi.getStudents();

      // Backend returns an array of students
      const list = Array.isArray(data)
        ? data
        : Array.isArray(data.students)
          ? data.students
          : [];

      setStudents(list);
    } catch (err) {
      setError(err.message || 'Unable to load students.');
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = students.filter((student) => {
    const text = search.toLowerCase();

    return (
      (student.full_name || '').toLowerCase().includes(text) ||
      (student.register_number || '').toLowerCase().includes(text) ||
      (student.department || '').toLowerCase().includes(text) ||
      (student.email || '').toLowerCase().includes(text)
    );
  });

  return (
    <Layout title="Students">
      <div className="page-header">
        <div>
          <h2>Student Management</h2>
          <p>View and manage registered students.</p>
        </div>

        <button
          className="btn btn-teal"
          onClick={() => navigate('/register')}
        >
          + Register Student
        </button>
      </div>

      <div className="form-section">
        <input
          type="text"
          className="form-control"
          placeholder="Search by name, register number, department or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div style={{ marginTop: '20px' }}>
          {loading ? (
            <p>Loading students...</p>
          ) : error ? (
            <div className="alert alert-error">
              {error}
              <button onClick={loadStudents}>Retry</button>
            </div>
          ) : filteredStudents.length === 0 ? (
            <p>
              {students.length === 0
                ? 'No students registered yet.'
                : 'No matching students found.'}
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                textAlign: 'left'
              }}>
                <thead>
                  <tr>
                    <th style={{ padding: '12px' }}>Register Number</th>
                    <th style={{ padding: '12px' }}>Name</th>
                    <th style={{ padding: '12px' }}>Department</th>
                    <th style={{ padding: '12px' }}>Email</th>
                    <th style={{ padding: '12px' }}>Year</th>
                    <th style={{ padding: '12px' }}>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td style={{ padding: '12px' }}>
                        {student.register_number}
                      </td>
                      <td style={{ padding: '12px' }}>
                        {student.full_name}
                      </td>
                      <td style={{ padding: '12px' }}>
                        {student.department}
                      </td>
                      <td style={{ padding: '12px' }}>
                        {student.email}
                      </td>
                      <td style={{ padding: '12px' }}>
                        {student.study_year}
                      </td>
                      <td style={{ padding: '12px' }}>
                        <button
                          className="btn btn-outline"
                          onClick={() => navigate(`/students/${student.id}`)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}   
