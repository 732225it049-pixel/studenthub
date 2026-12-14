import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Building2,
  Award,
  UserPlus,
  AlertCircle,
  Eye,
  TrendingUp,
} from 'lucide-react';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import { studentApi } from '../services/api';

function formatYear(year) {
  const map = { 1: '1st Year', 2: '2nd Year', 3: '3rd Year', 4: '4th Year' };
  return map[year] || `Year ${year}`;
}

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await studentApi.getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const maxDeptCount =
    stats?.departmentStats?.reduce((max, d) => Math.max(max, d.count), 1) || 1;
  const maxYearCount =
    stats?.yearWiseCount?.reduce((max, y) => Math.max(max, y.count), 1) || 1;

  return (
    <Layout title="Dashboard">
      <div className="page-header">
        <div>
          <h1>Student Dashboard</h1>
          <p className="page-subtitle">
            Real-time student enrollment overview and department statistics from PostgreSQL.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/students" className="btn btn-outline">
            <Users size={17} />
            Manage Students
          </Link>
          <Link to="/register" className="btn btn-teal">
            <UserPlus size={17} />
            Register Student
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <AlertCircle size={20} style={{ flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <strong>Error loading dashboard:</strong> {error}
          </div>
          <button className="btn btn-outline btn-sm" onClick={fetchStats}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="card">
          <LoadingSpinner message="Loading live statistics from PostgreSQL..." />
        </div>
      ) : stats ? (
        <>
          {/* Summary KPI Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div>
                <div className="stat-label">Total Registered Students</div>
                <div className="stat-value">{stats.totalStudents}</div>
              </div>
              <div className="stat-icon navy">
                <Users size={24} />
              </div>
            </div>

            <div className="stat-card">
              <div>
                <div className="stat-label">Total Departments</div>
                <div className="stat-value">{stats.totalDepartments}</div>
              </div>
              <div className="stat-icon teal">
                <Building2 size={24} />
              </div>
            </div>

            <div className="stat-card">
              <div>
                <div className="stat-label">Average CGPA</div>
                <div className="stat-value">{Number(stats.averageCgpa || 0).toFixed(2)}</div>
              </div>
              <div className="stat-icon navy">
                <Award size={24} />
              </div>
            </div>

            <div className="stat-card">
              <div>
                <div className="stat-label">Recent Registrations</div>
                <div className="stat-value">{stats.recentRegistrations.length}</div>
              </div>
              <div className="stat-icon teal">
                <TrendingUp size={24} />
              </div>
            </div>
          </div>

          {/* Department-wise & Year-wise Statistics */}
          <div className="dashboard-grid">
            <div className="card">
              <div className="card-header">
                <h2>Department-wise Statistics</h2>
                <span className="badge badge-navy">
                  {stats.departmentStats.length} Departments
                </span>
              </div>
              <div className="card-body">
                {stats.departmentStats.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                    No department data yet. Register a student to see statistics.
                  </p>
                ) : (
                  stats.departmentStats.map((dept) => {
                    const pct = Math.round((dept.count / maxDeptCount) * 100);
                    return (
                      <div key={dept.department} className="bar-row">
                        <div className="bar-label-row">
                          <span style={{ color: 'var(--navy-900)' }}>{dept.department}</span>
                          <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                            {dept.count} {dept.count === 1 ? 'student' : 'students'} (Avg CGPA:{' '}
                            {Number(dept.avg_cgpa).toFixed(2)})
                          </span>
                        </div>
                        <div className="bar-track">
                          <div className="bar-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h2>Year-wise Student Count</h2>
                <span className="badge badge-teal">Academic Years</span>
              </div>
              <div className="card-body">
                {stats.yearWiseCount.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                    No year-wise records available yet.
                  </p>
                ) : (
                  stats.yearWiseCount.map((item) => {
                    const pct = Math.round((item.count / maxYearCount) * 100);
                    return (
                      <div key={item.study_year} className="bar-row">
                        <div className="bar-label-row">
                          <span style={{ color: 'var(--navy-900)' }}>
                            {formatYear(item.study_year)}
                          </span>
                          <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                            {item.count} {item.count === 1 ? 'student' : 'students'}
                          </span>
                        </div>
                        <div className="bar-track">
                          <div className="bar-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Recent Registrations */}
          <div className="card">
            <div className="card-header">
              <h2>Recent Registrations</h2>
              <Link to="/students" className="btn btn-outline btn-sm">
                View All Students
              </Link>
            </div>
            <div className="table-wrapper">
              {stats.recentRegistrations.length === 0 ? (
                <div style={{ padding: 28, textAlign: 'center', color: 'var(--text-muted)' }}>
                  No students registered yet.{' '}
                  <Link to="/register" style={{ color: 'var(--teal-600)', fontWeight: 600 }}>
                    Register the first student
                  </Link>
                  .
                </div>
              ) : (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Register No</th>
                      <th>Student Name</th>
                      <th>Department</th>
                      <th>Year / Sem</th>
                      <th>CGPA</th>
                      <th>Profile</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentRegistrations.map((s) => (
                      <tr key={s.id}>
                        <td>
                          <span className="badge badge-navy">{s.register_number}</span>
                        </td>
                        <td style={{ fontWeight: 600 }}>{s.full_name}</td>
                        <td>{s.department}</td>
                        <td>
                          {formatYear(s.study_year)} • Sem {s.semester}
                        </td>
                        <td>
                          <span className="badge badge-teal">{Number(s.cgpa).toFixed(2)}</span>
                        </td>
                        <td>
                          <Link to={`/students/${s.id}`} className="btn btn-outline btn-sm">
                            <Eye size={14} />
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </>
      ) : null}
    </Layout>
  );
}
