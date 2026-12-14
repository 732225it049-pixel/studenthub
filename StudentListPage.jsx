import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import {
  Search,
  Download,
  UserPlus,
  Eye,
  Pencil,
  Trash2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';

import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmModal from '../components/ConfirmModal';
import { DEPARTMENTS } from '../components/StudentForm';
import { studentApi } from '../services/api';

function escapeCsvCell(value) {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function formatYear(year) {
  const map = { 1: '1st Year', 2: '2nd Year', 3: '3rd Year', 4: '4th Year' };
  return map[year] || `Year ${year}`;
}

export default function StudentListPage({ showToast }) {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState(DEPARTMENTS);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState('');
  const [semester, setSemester] = useState('');
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [exporting, setExporting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await studentApi.getStudents({
        search,
        department,
        year,
        semester,
        page,
        limit: 10,
      });
      setStudents(data.students || []);
      setPagination(
        data.pagination || { total: 0, page: 1, limit: 10, totalPages: 1 }
      );
      if (data.departments && data.departments.length > 0) {
        const merged = Array.from(new Set([...DEPARTMENTS, ...data.departments])).sort();
        setDepartments(merged);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch student records.');
    } finally {
      setLoading(false);
    }
  }, [search, department, year, semester, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStudents();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchStudents]);

  const handleResetFilters = () => {
    setSearch('');
    setDepartment('');
    setYear('');
    setSemester('');
    setPage(1);
  };

  const handleExportCsv = async () => {
    setExporting(true);
    try {
      const data = await studentApi.getStudents({
        search,
        department,
        year,
        semester,
        all: 'true',
      });
      const rows = data.students || [];
      if (rows.length === 0) {
        showToast?.('No student records available to export.', 'error');
        return;
      }

      const headers = [
        'ID',
        'Register Number',
        'Full Name',
        'Date of Birth',
        'Gender',
        'Email',
        'Mobile',
        'Address',
        'College Name',
        'Department',
        'Year',
        'Semester',
        'Section',
        'CGPA',
        'Programming Languages',
        'Technical Skills',
        'Interests',
        'Projects',
        'Certifications',
        'GitHub URL',
        'LinkedIn URL',
      ];

      const csvLines = [
        headers.map(escapeCsvCell).join(','),
        ...rows.map((s) =>
          [
            s.id,
            s.register_number,
            s.full_name,
            s.dob ? String(s.dob).slice(0, 10) : '',
            s.gender,
            s.email,
            s.mobile,
            s.address,
            s.college_name,
            s.department,
            s.study_year,
            s.semester,
            s.section,
            s.cgpa,
            s.programming_languages,
            s.technical_skills,
            s.interests,
            s.projects,
            s.certifications,
            s.github_url,
            s.linkedin_url,
          ]
            .map(escapeCsvCell)
            .join(',')
        ),
      ];

      const blob = new Blob([csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `studenthub-records-${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showToast?.(`Exported ${rows.length} student record(s) to CSV.`, 'success');
    } catch (err) {
      showToast?.(err.message || 'Failed to export CSV.', 'error');
    } finally {
      setExporting(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await studentApi.deleteStudent(deleteTarget.id);
      showToast?.(`Deleted ${deleteTarget.full_name} (${deleteTarget.register_number}).`, 'success');
      setDeleteTarget(null);
      if (students.length === 1 && page > 1) {
        setPage((p) => p - 1);
      } else {
        fetchStudents();
      }
    } catch (err) {
      showToast?.(err.message || 'Failed to delete student.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Layout title="Student Management">
      <div className="page-header">
        <div>
          <h1>Student Management</h1>
          <p className="page-subtitle">
            Search, filter, view, edit, export, and manage all registered college students.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleExportCsv}
            disabled={exporting}
          >
            <Download size={17} />
            {exporting ? 'Exporting...' : 'Export CSV'}
          </button>
          <Link to="/register" className="btn btn-teal">
            <UserPlus size={17} />
            Register Student
          </Link>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="card" style={{ padding: 18, marginBottom: 20 }}>
        <div className="filters-bar" style={{ marginBottom: 0 }}>
          <div className="input-with-icon">
            <Search size={17} />
            <input
              type="text"
              className="form-control"
              placeholder="Search by student name or register number..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <select
            className="form-control"
            aria-label="Filter by department"
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          <select
            className="form-control"
            aria-label="Filter by year"
            value={year}
            onChange={(e) => {
              setYear(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Years</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
          </select>

          <select
            className="form-control"
            aria-label="Filter by semester"
            value={semester}
            onChange={(e) => {
              setSemester(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Semesters</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
              <option key={sem} value={String(sem)}>
                Semester {sem}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn btn-outline"
            onClick={handleResetFilters}
            title="Clear filters"
          >
            <RotateCcw size={16} />
            Reset
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <AlertCircle size={20} style={{ flexShrink: 0 }} />
          <div style={{ flex: 1 }}>{error}</div>
          <button className="btn btn-outline btn-sm" onClick={fetchStudents}>
            Retry
          </button>
        </div>
      )}

      <div className="card">
        {loading ? (
          <LoadingSpinner message="Fetching student records..." />
        ) : students.length === 0 ? (
          <div style={{ padding: 48, textAlign: 'center', color: 'var(--text-muted)' }}>
            <p style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--navy-900)', marginBottom: 6 }}>
              No students found
            </p>
            <p style={{ marginBottom: 18 }}>
              {search || department || year || semester
                ? 'Try adjusting your search or filter criteria.'
                : 'Get started by registering your first student.'}
            </p>
            <Link to="/register" className="btn btn-teal">
              <UserPlus size={17} />
              Register Student
            </Link>
          </div>
        ) : (
          <>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Register Number</th>
                    <th>Student Name</th>
                    <th>Department</th>
                    <th>Year</th>
                    <th>Semester</th>
                    <th>Email</th>
                    <th>Mobile Number</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <span className="badge badge-navy">{student.register_number}</span>
                      </td>
                      <td style={{ fontWeight: 600 }}>{student.full_name}</td>
                      <td>{student.department}</td>
                      <td>{formatYear(student.study_year)}</td>
                      <td>Sem {student.semester}</td>
                      <td>{student.email}</td>
                      <td>{student.mobile}</td>
                      <td>
                        <div className="actions-cell">
                          <button
                            type="button"
                            className="btn-icon teal"
                            title="View Profile"
                            aria-label={`View ${student.full_name}`}
                            onClick={() => navigate(`/students/${student.id}`)}
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            type="button"
                            className="btn-icon"
                            title="Edit Student"
                            aria-label={`Edit ${student.full_name}`}
                            onClick={() => navigate(`/students/${student.id}/edit`)}
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            type="button"
                            className="btn-icon danger"
                            title="Delete Student"
                            aria-label={`Delete ${student.full_name}`}
                            onClick={() => setDeleteTarget(student)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Showing page <strong>{pagination.page}</strong> of{' '}
                <strong>{pagination.totalPages}</strong> ({pagination.total} total records)
              </span>

              <div className="pagination-controls">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  disabled={pagination.page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Student Record"
        message={
          deleteTarget
            ? `Are you sure you want to permanently delete ${deleteTarget.full_name} (${deleteTarget.register_number})? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Student"
        isProcessing={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </Layout>
  );
}
