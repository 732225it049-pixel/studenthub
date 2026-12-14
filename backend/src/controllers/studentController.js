
const pool = require('../config/db');

exports.getAllStudents = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM students ORDER BY id DESC'
    );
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

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createStudent = async (req, res) => {
  try {
    const {
      full_name, register_number, dob, gender, email,
      mobile, address, college_name, department,
      study_year, semester, section, cgpa,
      programming_languages, technical_skills,
      interests, projects, certifications,
      github_url, linkedin_url
    } = req.body;

    const result = await pool.query(
      `INSERT INTO students (
        full_name, register_number, dob, gender, email,
        mobile, address, college_name, department,
        study_year, semester, section, cgpa,
        programming_languages, technical_skills,
        interests, projects, certifications,
        github_url, linkedin_url
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
        $11,$12,$13,$14,$15,$16,$17,$18,$19,$20
      ) RETURNING *`,
      [
        full_name, register_number, dob, gender, email,
        mobile, address, college_name, department,
        study_year, semester, section, cgpa,
        programming_languages, technical_skills,
        interests, projects, certifications,
        github_url, linkedin_url
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateStudent = async (req, res) => {
  res.status(501).json({ error: 'Update not configured yet' });
};

exports.deleteStudent = async (req, res) => {
  res.status(501).json({ error: 'Delete not configured yet' });
};
