const pool = require('../config/db');

exports.getAllStudents = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM students ORDER BY id DESC');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM students WHERE id = $1',
      [req.params.id]
    );
    if (!result.rows.length) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createStudent = async (req, res) => {
  res.status(501).json({ error: 'Create student not configured yet' });
};

exports.updateStudent = async (req, res) => {
  res.status(501).json({ error: 'Update student not configured yet' });
};

exports.deleteStudent = async (req, res) => {
  res.status(501).json({ error: 'Delete student not configured yet' });
};
