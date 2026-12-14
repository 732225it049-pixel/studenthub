import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Pencil,
  User,
  GraduationCap,
  Code2,
  FolderGit2,
  Award,
  Github,
  Linkedin,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import { studentApi } from '../services/api';

function splitTags(value) {
  if (!value) return [];
  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function formatYear(year) {
  const map = { 1: '1st Year', 2: '2nd Year', 3: '3rd Year', 4: '4th Year' };
  return map[year] || `Year ${year}`;
}

export default function StudentProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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
        if (active) setError(err.message || 'Failed to load student profile.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <Layout title="Student Profile">
      <div className="page-header">
        <div>
          <h1>Student Profile</h1>
          <p className="page-subtitle">
            Complete personal, academic, technical, and portfolio record.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => navigate('/students')}
          >
            <ArrowLeft size={17} />
            Back
          </button>
          {student && (
            <Link to={`/students/${student.id}/edit`} className="btn btn-teal">
              <Pencil size={17} />
              Edit
            </Link>
          )}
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
          <LoadingSpinner message="Loading student profile..." />
        </div>
      ) : student ? (
        <>
          {/* Profile Header Banner */}
          <div className="profile-banner">
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div className="profile-avatar">
                {student.full_name?.charAt(0)?.toUpperCase() || 'S'}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <h2 style={{ color: '#ffffff', fontSize: '1.55rem' }}>
                    {student.full_name}
                  </h2>
                  <span
                    style={{
                      background: 'rgba(20, 184, 166, 0.24)',
                      border: '1px solid rgba(20, 184, 166, 0.5)',
                      color: '#ccfbf1',
                      padding: '3px 10px',
                      borderRadius: 999,
                      fontSize: '0.8rem',
                      fontWeight: 600,
                    }}
                  >
                    {student.register_number}
                  </span>
                </div>
                <div style={{ color: '#cbd5e1', marginTop: 4, fontSize: '0.95rem' }}>
                  {student.department} • {formatYear(student.study_year)} (Sem {student.semester}, Sec {student.section})
                </div>
                <div style={{ color: '#94a3b8', fontSize: '0.88rem', marginTop: 2 }}>
                  {student.college_name}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {student.github_url && (
                <a
                  href={student.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                  style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}
                >
                  <Github size={16} />
                  GitHub
                  <ExternalLink size={13} />
                </a>
              )}
              {student.linkedin_url && (
                <a
                  href={student.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                  style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}
                >
                  <Linkedin size={16} />
                  LinkedIn
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>

          <div className="profile-grid">
            {/* Personal Information */}
            <div className="card">
              <div className="card-header">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <User size={18} style={{ color: 'var(--teal-600)' }} />
                  Personal Information
                </h3>
              </div>
              <div className="card-body">
                <div className="info-list">
                  <div className="info-item">
                    <div className="info-label">Full Name</div>
                    <div className="info-value">{student.full_name}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Register Number</div>
                    <div className="info-value">{student.register_number}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Date of Birth</div>
                    <div className="info-value">
                      {student.dob ? String(student.dob).slice(0, 10) : '—'}
                    </div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Gender</div>
                    <div className="info-value">{student.gender}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Email Address</div>
                    <div className="info-value">{student.email}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Mobile Number</div>
                    <div className="info-value">{student.mobile}</div>
                  </div>
                  <div className="info-item" style={{ gridColumn: '1 / -1' }}>
                    <div className="info-label">Address</div>
                    <div className="info-value">{student.address}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Information */}
            <div className="card">
              <div className="card-header">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <GraduationCap size={18} style={{ color: 'var(--teal-600)' }} />
                  Academic Information
                </h3>
              </div>
              <div className="card-body">
                <div className="info-list">
                  <div className="info-item" style={{ gridColumn: '1 / -1' }}>
                    <div className="info-label">College Name</div>
                    <div className="info-value">{student.college_name}</div>
                  </div>
                  <div className="info-item" style={{ gridColumn: '1 / -1' }}>
                    <div className="info-label">Department</div>
                    <div className="info-value">{student.department}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Year of Study</div>
                    <div className="info-value">{formatYear(student.study_year)}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Semester</div>
                    <div className="info-value">Semester {student.semester}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Section</div>
                    <div className="info-value">Section {student.section}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">CGPA</div>
                    <div className="info-value">
                      <span className="badge badge-teal" style={{ fontSize: '0.9rem' }}>
                        {Number(student.cgpa).toFixed(2)} / 10.00
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="card">
              <div className="card-header">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Code2 size={18} style={{ color: 'var(--teal-600)' }} />
                  Technical Skills & Interests
                </h3>
              </div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div>
                  <div className="info-label" style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>
                    Programming Languages
                  </div>
                  <div className="chips-list">
                    {splitTags(student.programming_languages).length > 0 ? (
                      splitTags(student.programming_languages).map((lang) => (
                        <span key={lang} className="chip">{lang}</span>
                      ))
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Not specified</span>
                    )}
                  </div>
                </div>

                <div>
                  <div className="info-label" style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>
                    Technical Skills
                  </div>
                  <div className="chips-list">
                    {splitTags(student.technical_skills).length > 0 ? (
                      splitTags(student.technical_skills).map((skill) => (
                        <span key={skill} className="chip teal">{skill}</span>
                      ))
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Not specified</span>
                    )}
                  </div>
                </div>

                <div>
                  <div className="info-label" style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>
                    Areas of Interest
                  </div>
                  <div className="chips-list">
                    {splitTags(student.interests).length > 0 ? (
                      splitTags(student.interests).map((interest) => (
                        <span key={interest} className="chip">{interest}</span>
                      ))
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Not specified</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Projects & Certifications */}
            <div className="card">
              <div className="card-header">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FolderGit2 size={18} style={{ color: 'var(--teal-600)' }} />
                  Projects & Certifications
                </h3>
              </div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>
                    Projects Completed
                  </div>
                  <p style={{ margin: 0, whiteSpace: 'pre-line', color: student.projects ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                    {student.projects || 'No projects listed.'}
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>
                    <Award size={14} style={{ color: 'var(--teal-600)' }} />
                    Certifications
                  </div>
                  <p style={{ margin: 0, whiteSpace: 'pre-line', color: student.certifications ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                    {student.certifications || 'No certifications listed.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </Layout>
  );
}
