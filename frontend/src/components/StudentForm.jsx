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

function formatDateForInput(value) {
  if (!value) return '';
  const str = String(value);
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) return str.slice(0, 10);
  const date = new Date(str);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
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
    if (!initialData) {
      setFormData(INITIAL_STATE);
      return;
    }

    setFormData({
      ...INITIAL_STATE,
      ...initialData,
      dob: formatDateForInput(initialData.dob),
      study_year: initialData.study_year ? String(initialData.study_year) : '',
      semester: initialData.semester ? String(initialData.semester) : '',
      cgpa: initialData.cgpa != null ? String(initialData.cgpa) : '',
    });
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });

    setApiError('');
  };

  const validate = () => {
    const next = {};

    const requiredFields = [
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

    requiredFields.forEach(([key, label]) => {
      if (!String(formData[key] || '').trim()) {
        next[key] = `${label} is required.`;
      }
    });

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      next.email = 'Enter a valid email address.';
    }

    if (formData.mobile) {
      const digits = formData.mobile.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) {
        next.mobile = 'Enter a valid mobile number.';
      }
    }

    if (formData.dob) {
      const date = new Date(`${formData.dob}T00:00:00`);
      if (Number.isNaN(date.getTime()) || date > new Date()) {
        next.dob = 'Enter a valid date of birth.';
      }
    }

    if (formData.cgpa !== '') {
      const value = Number(formData.cgpa);
      if (!Number.isFinite(value) || value < 0 || value > 10) {
        next.cgpa = 'CGPA must be between 0 and 10.';
      }
    }

    ['github_url', 'linkedin_url'].forEach((key) => {
      const value = formData[key].trim();
      if (value && !/^https?:\/\/.+/i.test(value)) {
        next[key] = 'URL must start with http:// or https://.';
      }
    });

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    if (!validate()) {
      setApiError('Please fix the errors highlighted below.');
      return;
    }

    if (typeof onSubmit !== 'function') {
      setApiError('Form submit function is not connected. Please check RegisterStudentPage.');
      return;
    }

    const payload = {
      ...formData,
      full_name: formData.full_name.trim(),
      register_number: formData.register_number.trim(),
      dob: formData.dob,
      gender: formData.gender,
      email: formData.email.trim(),
      mobile: formData.mobile.trim(),
      address: formData.address.trim(),
      college_name: formData.college_name.trim(),
      department: formData.department,
      study_year: Number(formData.study_year),
      semester: Number(formData.semester),
      section: formData.section,
      cgpa: Number(formData.cgpa),
      programming_languages: formData.programming_languages.trim(),
      technical_skills: formData.technical_skills.trim(),
      interests: formData.interests.trim(),
      projects: formData.projects.trim(),
      certifications: formData.certifications.trim(),
      github_url: formData.github_url.trim(),
      linkedin_url: formData.linkedin_url.trim(),
    };

    try {
      await onSubmit(payload);
    } catch (error) {
      setApiError(error.message || 'Failed to save student.');
      if (error.errors) {
        setErrors((prev) => ({ ...prev, ...error.errors }));
      }
    }
  };

  const handleReset = () => {
    if (initialData) {
      setFormData({
        ...INITIAL_STATE,
        ...initialData,
        dob: formatDateForInput(initialData.dob),
        study_year: initialData.study_year ? String(initialData.study_year) : '',
        semester: initialData.semester ? String(initialData.semester) : '',
        cgpa: initialData.cgpa != null ? String(initialData.cgpa) : '',
      });
    } else {
      setFormData(INITIAL_STATE);
    }

    setErrors({});
    setApiError('');
  };

  const fieldClass = (name) =>
    `form-control ${errors[name] ? 'error' : ''}`;

  const errorText = (name) =>
    errors[name] && <span className="field-error">{errors[name]}</span>;

  return (
    <form onSubmit={handleSubmit} noValidate>
      {apiError && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={20} />
          <div>{apiError}</div>
        </div>
      )}

      {/* Personal Details */}
      <div className="form-section">
        <h2 className="form-section-title">
          <User size={20} /> Personal Details
        </h2>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input name="full_name" className={fieldClass('full_name')}
              value={formData.full_name} onChange={handleChange} />
            {errorText('full_name')}
          </div>

          <div className="form-group">
            <label className="form-label">Register Number *</label>
            <input name="register_number" className={fieldClass('register_number')}
              value={formData.register_number} onChange={handleChange} />
            {errorText('register_number')}
          </div>

          <div className="form-group">
            <label className="form-label">Date of Birth *</label>
            <input type="date" name="dob" className={fieldClass('dob')}
              value={formData.dob} onChange={handleChange} />
            {errorText('dob')}
          </div>

          <div className="form-group">
            <label className="form-label">Gender *</label>
            <select name="gender" className={fieldClass('gender')}
              value={formData.gender} onChange={handleChange}>
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {errorText('gender')}
          </div>

          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input type="email" name="email" className={fieldClass('email')}
              value={formData.email} onChange={handleChange} />
            {errorText('email')}
          </div>

          <div className="form-group">
            <label className="form-label">Mobile Number *</label>
            <input type="tel" name="mobile" className={fieldClass('mobile')}
              value={formData.mobile} onChange={handleChange} />
            {errorText('mobile')}
          </div>

          <div className="form-group full-width">
            <label className="form-label">Address *</label>
            <textarea name="address" rows={2} className={fieldClass('address')}
              value={formData.address} onChange={handleChange} />
            {errorText('address')}
          </div>
        </div>
      </div>

      {/* Academic Details */}
      <div className="form-section">
        <h2 className="form-section-title">
          <GraduationCap size={20} /> Academic Details
        </h2>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">College Name *</label>
            <input name="college_name" className={fieldClass('college_name')}
              value={formData.college_name} onChange={handleChange} />
            {errorText('college_name')}
          </div>

          <div className="form-group">
            <label className="form-label">Department *</label>
            <select name="department" className={fieldClass('department')}
              value={formData.department} onChange={handleChange}>
              <option value="">Select department</option>
              {formData.department && !DEPARTMENTS.includes(formData.department) && (
                <option value={formData.department}>{formData.department}</option>
              )}
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            {errorText('department')}
          </div>

          <div className="form-group">
            <label className="form-label">Year of Study *</label>
            <select name="study_year" className={fieldClass('study_year')}
              value={formData.study_year} onChange={handleChange}>
              <option value="">Select year</option>
              {[1, 2, 3, 4].map((year) => (
                <option key={year} value={year}>{year} Year</option>
              ))}
            </select>
            {errorText('study_year')}
          </div>

          <div className="form-group">
            <label className="form-label">Semester *</label>
            <select name="semester" className={fieldClass('semester')}
              value={formData.semester} onChange={handleChange}>
              <option value="">Select semester</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                <option key={sem} value={sem}>Semester {sem}</option>
              ))}
            </select>
            {errorText('semester')}
          </div>

          <div className="form-group">
            <label className="form-label">Section *</label>
            <select name="section" className={fieldClass('section')}
              value={formData.section} onChange={handleChange}>
              <option value="">Select section</option>
              {['A', 'B', 'C', 'D'].map((section) => (
                <option key={section} value={section}>Section {section}</option>
              ))}
            </select>
            {errorText('section')}
          </div>

          <div className="form-group">
            <label className="form-label">CGPA *</label>
            <input type="number" step="0.01" min="0" max="10"
              name="cgpa" className={fieldClass('cgpa')}
              value={formData.cgpa} onChange={handleChange} />
            {errorText('cgpa')}
          </div>
        </div>
      </div>

      {/* Technical Details */}
      <div className="form-section">
        <h2 className="form-section-title">
          <Code2 size={20} /> Technical Details
        </h2>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Programming Languages Known</label>
            <input name="programming_languages" className="form-control"
              value={formData.programming_languages} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Technical Skills</label>
            <input name="technical_skills" className="form-control"
              value={formData.technical_skills} onChange={handleChange} />
          </div>

          <div className="form-group full-width">
            <label className="form-label">Areas of Interest</label>
            <input name="interests" className="form-control"
              value={formData.interests} onChange={handleChange} />
          </div>

          <div className="form-group full-width">
            <label className="form-label">Projects Completed</label>
            <textarea name="projects" rows={3} className="form-control"
              value={formData.projects} onChange={handleChange} />
          </div>

          <div className="form-group full-width">
            <label className="form-label">Certifications</label>
            <textarea name="certifications" rows={2} className="form-control"
              value={formData.certifications} onChange={handleChange} />
          </div>
        </div>
      </div>

      {/* Profile Details */}
      <div className="form-section">
        <h2 className="form-section-title">
          <Globe size={20} /> Profile Details
        </h2>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">GitHub URL</label>
            <input type="url" name="github_url"
              className={fieldClass('github_url')}
              value={formData.github_url} onChange={handleChange} />
            {errorText('github_url')}
          </div>

          <div className="form-group">
            <label className="form-label">LinkedIn URL</label>
            <input type="url" name="linkedin_url"
              className={fieldClass('linkedin_url')}
              value={formData.linkedin_url} onChange={handleChange} />
            {errorText('linkedin_url')}
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="form-actions">
        <button type="button" className="btn btn-outline"
          onClick={onCancel} disabled={isSubmitting}>
          <X size={17} /> Cancel
        </button>

        <button type="button" className="btn btn-outline"
          onClick={handleReset} disabled={isSubmitting}>
          <RotateCcw size={17} /> Reset
        </button>

        <button type="submit" className="btn btn-teal"
          disabled={isSubmitting}>
          <Save size={17} />
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
