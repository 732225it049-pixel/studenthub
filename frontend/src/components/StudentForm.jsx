
import React from 'react';

function StudentForm({ student = {}, onSubmit, onChange, loading = false }) {
  const handleChange = (e) => {
    if (onChange) {
      onChange({
        ...student,
        [e.target.name]: e.target.value
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(student);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Student Name
        <input
          type="text"
          name="name"
          value={student.name || ''}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Register Number
        <input
          type="text"
          name="register_number"
          value={student.register_number || ''}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Department
        <input
          type="text"
          name="department"
          value={student.department || ''}
          onChange={handleChange}
        />
      </label>

      <label>
        Email
        <input
          type="email"
          name="email"
          value={student.email || ''}
          onChange={handleChange}
        />
      </label>

      <button type="submit" disabled={loading}>
        {loading ? 'Saving...' : 'Save Student'}
      </button>
    </form>
  );
}

export default StudentForm;
