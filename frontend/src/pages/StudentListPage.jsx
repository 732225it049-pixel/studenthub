import React, { useState, useEffect } from 'react';
import {
  User,
  GraduationCap,
  Code2,
  Globe,
  Save,
  RotateCcw,
  X,
  AlertCircle,
} from 'lucide-react';

export const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Information Technology',
  'Artificial Intelligence & Data Science',
  'Electronics & Communication Engineering',
  'Electrical & Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Cyber Security',
];

const INITIAL_STATE = {
  full_name: '',
  register_number: '',
  dob: '',
  gender: '',
  email: '',
  mobile: '',
  address: '',
  college_name: '',
  department: '',
  study_year: '',
  semester: '',
  section: '',
  cgpa: '',
  programming_languages: '',
  technical_skills: '',
  interests: '',
  projects: '',
  certifications: '',
  github_url: '',
  linkedin_url: '',
};

function formatDateForInput(dateValue) {
  if (!dateValue) return '';
  const str = String(dateValue);
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
    return str.slice(0, 10);
  }
  const d = new Date(str);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

export default function StudentForm({
  initialData = null,
  onSubmit,
  onCancel,
  isSubmitting = false,
  submitLabel = 'Register Student',
}) {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        full_name: initialData.full_name || '',
        register_number: initialData.register_number || '',
        dob: formatDateForInput(initialData.dob),
        gender: initialData.gender || '',
        email: initialData.email || '',
        mobile: initialData.mobile || '',
        address: initialData.address || '',
        college_name: initialData.college_name || '',
        department: initialData.department || '',
        study_year: initialData.study_year ? String(initialData.study_year) : '',
        semester: initialData.semester ? String(initialData.semester) : '',
        section: initialData.section || '',
        cgpa: initialData.cgpa !== undefined && initialData.cgpa !== null ? String(initialData.cgpa) : '',
        programming_languages: initialData.programming_languages || '',
        technical_skills: initialData.technical_skills || '',
        interests: initialData.interests || '',
        projects: initialData.projects || '',
        certifications: initialData.certifications || '',
        github_url: initialData.github_url || '',
        linkedin_url: initialData.linkedin_url || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (apiError) setApiError('');
  };

  const validate = () => {
    const nextErrors = {};

    const required = [
      ['full_name', 'Full Name'],
      ['register_number', 'Register Number'],
      ['dob', 'Date of Birth'],
      ['gender', 'Gender'],
      ['email', 'Email Address'],
      ['mobile', 'Mobile Number'],
      ['address', 'Address'],
      ['college_name', 'College Name'],
      ['department', 'Department'],
      ['study_year', 'Year of Study'],
      ['semester', 'Semester'],
      ['section', 'Section'],
      ['cgpa', 'CGPA'],
    ];

    for (const [key, label] of required) {
      if (!String(formData[key] || '').trim()) {
        nextErrors[key] = `${label} is required.`;
      }
    }

    if (formData.dob && String(formData.dob).trim() !== '') {
      const dobStr = String(formData.dob).trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dobStr)) {
        nextErrors.dob = 'Please enter a valid Date of Birth.';
      } else {
        const [y, m, d] = dobStr.split('-').map(Number);
        const parsed = new Date(Date.UTC(y, m - 1, d));
        const today = new Date();
        const todayUtc = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
        if (
          parsed.getUTCFullYear() !== y ||
          parsed.getUTCMonth() !== m - 1 ||
          parsed.getUTCDate() !== d
        ) {
          nextErrors.dob = 'Please enter a valid calendar date for Date of Birth.';
        } else if (parsed.getTime() > todayUtc) {
          nextErrors.dob = 'Date of Birth cannot be in the future.';
        } else if (y < 1900) {
          nextErrors.dob = 'Please enter a valid Date of Birth (year 1900 or later).';
        }
      }
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (formData.mobile && formData.mobile.trim() !== '') {
      const mobileStr = formData.mobile.trim();
      const digits = mobileStr.replace(/\D/g, '');
      if (!/^[+]?[\d\s\-()]+$/.test(mobileStr) || digits.length < 10 || digits.length > 15) {
        nextErrors.mobile = 'Please enter a valid 10 to 15 digit mobile number.';
      }
    }

    if (String(formData.cgpa).trim() !== '') {
      const cgpaNum = Number(String(formData.cgpa).trim());
      if (!Number.isFinite(cgpaNum) || cgpaNum < 0 || cgpaNum > 10) {
        nextErrors.cgpa = 'CGPA must be between 0.00 and 10.00.';
      }
    }

    if (formData.github_url && formData.github_url.trim() !== '' && !/^https?:\/\/.+/i.test(formData.github_url.trim())) {
      nextErrors.github_url = 'GitHub URL must start with http:// or https://.';
    }

    if (formData.linkedin_url && formData.linkedin_url.trim() !== '' && !/^https?:\/\/.+/i.test(formData.linkedin_url.trim())) {
      nextErrors.linkedin_url = 'LinkedIn URL must start with http:// or https://.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    if (!validate()) {
      setApiError('Please fix the validation errors highlighted below.');
      return;
    }

    try {
      await onSubmit({
        ...formData,
        full_name: formData.full_name.trim(),
        register_number: formData.register_number.trim(),
        dob: formData.dob.trim(),
        gender: formData.gender.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile.trim(),
        address: formData.address.trim(),
        college_name: formData.college_name.trim(),
        department: formData.department.trim(),
        section: formData.section.trim(),
        study_year: Number(formData.study_year),
        semester: Number(formData.semester),
        cgpa: Number(String(formData.cgpa).trim()),
        programming_languages: formData.programming_languages.trim(),
        technical_skills: formData.technical_skills.trim(),
        interests: formData.interests.trim(),
        projects: formData.projects.trim(),
        certifications: formData.certifications.trim(),
        github_url: formData.github_url.trim(),
        linkedin_url: formData.linkedin_url.trim(),
      });
    } catch (err) {
      setApiError(err.message || 'Failed to save student record.');
      if (err.errors && typeof err.errors === 'object') {
        setErrors((prev) => ({ ...prev, ...err.errors }));
      }
    }
  };

  const handleReset = () => {
    if (initialData) {
      setFormData({
        full_name: initialData.full_name || '',
        register_number: initialData.register_number || '',
        dob: formatDateForInput(initialData.dob),
        gender: initialData.gender || '',
        email: initialData.email || '',
        mobile: initialData.mobile || '',
        address: initialData.address || '',
        college_name: initialData.college_name || '',
        department: initialData.department || '',
        study_year: initialData.study_year ? String(initialData.study_year) : '',
        semester: initialData.semester ? String(initialData.semester) : '',
        section: initialData.section || '',
        cgpa: initialData.cgpa !== undefined && initialData.cgpa !== null ? String(initialData.cgpa) : '',
        programming_languages: initialData.programming_languages || '',
        technical_skills: initialData.technical_skills || '',
        interests: initialData.interests || '',
        projects: initialData.projects || '',
        certifications: initialData.certifications || '',
        github_url: initialData.github_url || '',
        linkedin_url: initialData.linkedin_url || '',
      });
    } else {
      setFormData(INITIAL_STATE);
    }
    setErrors({});
    setApiError('');
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {apiError && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={20} style={{ flexShrink: 0, marginTop: 1 }} />
          <div>{apiError}</div>
        </div>
      )}

      {/* Personal Details */}
      <div className="form-section">
        <h2 className="form-section-title">
          <User size={20} style={{ color: 'var(--teal-600)' }} />
          Personal Details
        </h2>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="full_name">
              Full Name <span className="required">*</span>
            </label>
            <input
              id="full_name"
              name="full_name"
              type="text"
              className={`form-control ${errors.full_name ? 'error' : ''}`}
              placeholder="e.g., Ananya Sharma"
              value={formData.full_name}
              onChange={handleChange}
            />
            {errors.full_name && <span className="field-error">{errors.full_name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="register_number">
              Register Number <span className="required">*</span>
            </label>
            <input
              id="register_number"
              name="register_number"
              type="text"
              className={`form-control ${errors.register_number ? 'error' : ''}`}
              placeholder="e.g., 21CS045"
              value={formData.register_number}
              onChange={handleChange}
            />
            {errors.register_number && (
              <span className="field-error">{errors.register_number}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="dob">
              Date of Birth <span className="required">*</span>
            </label>
            <input
              id="dob"
              name="dob"
              type="date"
              className={`form-control ${errors.dob ? 'error' : ''}`}
              value={formData.dob}
              onChange={handleChange}
            />
            {errors.dob && <span className="field-error">{errors.dob}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="gender">
              Gender <span className="required">*</span>
            </label>
            <select
              id="gender"
              name="gender"
              className={`form-control ${errors.gender ? 'error' : ''}`}
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {errors.gender && <span className="field-error">{errors.gender}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email Address <span className="required">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className={`form-control ${errors.email ? 'error' : ''}`}
              placeholder="e.g., ananya.sharma@college.edu"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="mobile">
              Mobile Number <span className="required">*</span>
            </label>
            <input
              id="mobile"
              name="mobile"
              type="tel"
              className={`form-control ${errors.mobile ? 'error' : ''}`}
              placeholder="e.g., 9876543210"
              value={formData.mobile}
              onChange={handleChange}
            />
            {errors.mobile && <span className="field-error">{errors.mobile}</span>}
          </div>

          <div className="form-group full-width">
            <label className="form-label" htmlFor="address">
              Address <span className="required">*</span>
            </label>
            <textarea
              id="address"
              name="address"
              rows={2}
              className={`form-control ${errors.address ? 'error' : ''}`}
              placeholder="Enter permanent / residential address"
              value={formData.address}
              onChange={handleChange}
            />
            {errors.address && <span className="field-error">{errors.address}</span>}
          </div>
        </div>
      </div>

      {/* Academic Details */}
      <div className="form-section">
        <h2 className="form-section-title">
          <GraduationCap size={20} style={{ color: 'var(--teal-600)' }} />
          Academic Details
        </h2>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="college_name">
              College Name <span className="required">*</span>
            </label>
            <input
              id="college_name"
              name="college_name"
              type="text"
              className={`form-control ${errors.college_name ? 'error' : ''}`}
              placeholder="e.g., National Institute of Engineering"
              value={formData.college_name}
              onChange={handleChange}
            />
            {errors.college_name && (
              <span className="field-error">{errors.college_name}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="department">
              Department <span className="required">*</span>
            </label>
            <select
              id="department"
              name="department"
              className={`form-control ${errors.department ? 'error' : ''}`}
              value={formData.department}
              onChange={handleChange}
            >
              <option value="">Select department</option>
              {formData.department && !DEPARTMENTS.includes(formData.department) && (
                <option value={formData.department}>{formData.department}</option>
              )}
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && <span className="field-error">{errors.department}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="study_year">
              Year of Study <span className="required">*</span>
            </label>
            <select
              id="study_year"
              name="study_year"
              className={`form-control ${errors.study_year ? 'error' : ''}`}
              value={formData.study_year}
              onChange={handleChange}
            >
              <option value="">Select year</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
            {errors.study_year && <span className="field-error">{errors.study_year}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="semester">
              Semester <span className="required">*</span>
            </label>
            <select
              id="semester"
              name="semester"
              className={`form-control ${errors.semester ? 'error' : ''}`}
              value={formData.semester}
              onChange={handleChange}
            >
              <option value="">Select semester</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                <option key={sem} value={String(sem)}>
                  Semester {sem}
                </option>
              ))}
            </select>
            {errors.semester && <span className="field-error">{errors.semester}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="section">
              Section <span className="required">*</span>
            </label>
            <select
              id="section"
              name="section"
              className={`form-control ${errors.section ? 'error' : ''}`}
              value={formData.section}
              onChange={handleChange}
            >
              <option value="">Select section</option>
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
              <option value="D">Section D</option>
            </select>
            {errors.section && <span className="field-error">{errors.section}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="cgpa">
              CGPA (0.00 - 10.00) <span className="required">*</span>
            </label>
            <input
              id="cgpa"
              name="cgpa"
              type="number"
              step="0.01"
              min="0"
              max="10"
              className={`form-control ${errors.cgpa ? 'error' : ''}`}
              placeholder="e.g., 8.75"
              value={formData.cgpa}
              onChange={handleChange}
            />
            {errors.cgpa && <span className="field-error">{errors.cgpa}</span>}
          </div>
        </div>
      </div>

      {/* Technical Details */}
      <div className="form-section">
        <h2 className="form-section-title">
          <Code2 size={20} style={{ color: 'var(--teal-600)' }} />
          Technical Details
        </h2>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="programming_languages">
              Programming Languages Known
            </label>
            <input
              id="programming_languages"
              name="programming_languages"
              type="text"
              className="form-control"
              placeholder="e.g., JavaScript, Python, Java, C++"
              value={formData.programming_languages}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="technical_skills">
              Technical Skills
            </label>
            <input
              id="technical_skills"
              name="technical_skills"
              type="text"
              className="form-control"
              placeholder="e.g., React.js, Node.js, PostgreSQL, Docker"
              value={formData.technical_skills}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label className="form-label" htmlFor="interests">
              Areas of Interest
            </label>
            <input
              id="interests"
              name="interests"
              type="text"
              className="form-control"
              placeholder="e.g., Full-Stack Web Development, Cloud Computing, Machine Learning"
              value={formData.interests}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label className="form-label" htmlFor="projects">
              Projects Completed
            </label>
            <textarea
              id="projects"
              name="projects"
              rows={3}
              className="form-control"
              placeholder="Describe completed academic or personal projects"
              value={formData.projects}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label className="form-label" htmlFor="certifications">
              Certifications
            </label>
            <textarea
              id="certifications"
              name="certifications"
              rows={2}
              className="form-control"
              placeholder="List relevant certifications (e.g., AWS Cloud Practitioner, NPTEL Python)"
              value={formData.certifications}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      {/* Profile Details */}
      <div className="form-section">
        <h2 className="form-section-title">
          <Globe size={20} style={{ color: 'var(--teal-600)' }} />
          Profile Details
        </h2>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="github_url">
              GitHub URL
            </label>
            <input
              id="github_url"
              name="github_url"
              type="url"
              className={`form-control ${errors.github_url ? 'error' : ''}`}
              placeholder="https://github.com/username"
              value={formData.github_url}
              onChange={handleChange}
            />
            {errors.github_url && <span className="field-error">{errors.github_url}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="linkedin_url">
              LinkedIn URL
            </label>
            <input
              id="linkedin_url"
              name="linkedin_url"
              type="url"
              className={`form-control ${errors.linkedin_url ? 'error' : ''}`}
              placeholder="https://linkedin.com/in/username"
              value={formData.linkedin_url}
              onChange={handleChange}
            />
            {errors.linkedin_url && (
              <span className="field-error">{errors.linkedin_url}</span>
            )}
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="form-actions">
        <button
          type="button"
          className="btn btn-outline"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          <X size={17} />
          Cancel
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={handleReset}
          disabled={isSubmitting}
        >
          <RotateCcw size={17} />
          Reset
        </button>
        <button type="submit" className="btn btn-teal" disabled={isSubmitting}>
          <Save size={17} />
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
