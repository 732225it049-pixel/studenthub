
import React, { useState } from 'react';

export default function StudentForm({
  onSubmit,
  onCancel,
  isSubmitting = false,
  submitLabel = 'Save Student'
}) {
  const [formData, setFormData] = useState({
    name: '',
    register_number: '',
    department: '',
    email: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputStyle = {
    width: '100%',
    padding: '12px',
    marginTop: '6px',
    marginBottom: '16px',
    border: '1px solid #ccc',
    borderRadius: '6px',
    fontSize: '16px',
    boxSizing: 'border-box'
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Student Name</label>
      <input
        style={inputStyle}
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label>Register Number</label>
      <input
        style={inputStyle}
        name="register_number"
        value={formData.register_number}
        onChange={handleChange}
        required
      />

      <label>Department</label>
      <input
        style={inputStyle}
        name="department"
        value={formData.department}
        onChange={handleChange}
        required
      />

      <label>Email</label>
      <input
        style={inputStyle}
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : submitLabel}
      </button>

      <button
        type="button"
        onClick={onCancel}
        disabled={isSubmitting}
        style={{ marginLeft: '10px' }}
      >
        Cancel
      </button>
    </form>
  );
}
