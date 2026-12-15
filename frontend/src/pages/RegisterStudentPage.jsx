import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { studentApi } from '../services/api';

export default function RegisterStudentPage({ showToast }) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    full_name: '',
    register_number: '',
    dob: '',
    gender: '',
    email: '',
    mobile: '',
    address: '',
    college_name: 'StudentHub College',
    department: '',
    study_year: 2,
    semester: 3,
    section: 'A',
    cgpa: 0,
    programming_languages: '',
    technical_skills: '',
    interests: '',
    projects: '',
    certifications: '',
    github_url: '',
    linkedin_url: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    setIsSubmitting(true);

    try {
      const payload = {
        ...formData,
        study_year: Number(formData.study_year),
        semester: Number(formData.semester),
        cgpa: Number(formData.cgpa)
      };

      await studentApi.createStudent(payload);

      if (typeof showToast === 'function') {
        showToast('Student registered successfully!', 'success');
      }

      navigate('/students');

    } catch (err) {
      setError(err.message || 'Failed to register student.');

      if (typeof showToast === 'function') {
        showToast(err.message || 'Registration failed', 'error');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const fields = [
    ['full_name', 'Full Name', 'text'],
    ['register_number', 'Register Number', 'text'],
    ['dob', 'Date of Birth', 'date'],
    ['email', 'Email', 'email'],
    ['mobile', 'Mobile Number', 'tel'],
    ['address', 'Address', 'text'],
    ['college_name', 'College Name', 'text'],
    ['department', 'Department', 'text'],
    ['study_year', 'Study Year', 'number'],
    ['semester', 'Semester', 'number'],
    ['section', 'Section', 'text'],
    ['cgpa', 'CGPA', 'number'],
    ['programming_languages', 'Programming Languages', 'text'],
    ['technical_skills', 'Technical Skills', 'text'],
    ['interests', 'Interests', 'text'],
    ['projects', 'Projects', 'text'],
    ['certifications', 'Certifications', 'text'],
    ['github_url', 'GitHub URL', 'url'],
    ['linkedin_url', 'LinkedIn URL', 'url']
  ];

  return (
    <Layout title="Register Student">
      <div style={{
        maxWidth: '850px',
        margin: '20px auto',
        padding: '24px',
        background: '#ffffff',
        borderRadius: '12px'
      }}>
        <h2>Student Registration</h2>

        {error && (
          <p style={{ color: 'red' }}>{error}</p>
        )}

        <form onSubmit={handleSubmit}>
          {fields.map(([name, label, type]) => (
            <div key={name} style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '6px' }}>
                {label}
                {![
                  'programming_languages',
                  'technical_skills',
                  'interests',
                  'projects',
                  'certifications',
                  'github_url',
                  'linkedin_url'
                ].includes(name) && ' *'}
              </label>

              <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                required={![
                  'programming_languages',
                  'technical_skills',
                  'interests',
                  'projects',
                  'certifications',
                  'github_url',
                  'linkedin_url'
                ].includes(name)}
                min={type === 'number' ? 0 : undefined}
                max={
                  name === 'study_year' ? 6 :
                  name === 'semester' ? 12 :
                  name === 'cgpa' ? 10 : undefined
                }
                step={name === 'cgpa' ? '0.01' : undefined}
                style={{
                  width: '100%',
                  padding: '11px',
                  border: '1px solid #ccc',
                  borderRadius: '6px',
                  boxSizing: 'border-box'
                }}
              />
            </div>
          ))}

          <div style={{ marginBottom: '18px' }}>
            <label>Gender *</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              style={{
                display: 'block',
                width: '100%',
                padding: '11px',
                marginTop: '6px'
              }}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              padding: '12px 24px',
              background: '#176b45',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            {isSubmitting ? 'Saving...' : 'Save Student'}
          </button>

          <button
            type="button"
            onClick={() => navigate('/students')}
            disabled={isSubmitting}
            style={{ padding: '12px 20px', marginLeft: '10px' }}
          >
            Cancel
          </button>
        </form>
      </div>
    </Layout>
  );
}
