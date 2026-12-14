
const pool = require('../config/db');

exports.getDashboardStats = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*) AS total_students,
        COUNT(DISTINCT department) AS total_departments,
        COUNT(DISTINCT study_year) AS total_years,
        ROUND(AVG(cgpa), 2) AS average_cgpa
      FROM students
    `);

    res.json({
      totalStudents: Number(result.rows[0].total_students),
      totalDepartments: Number(result.rows[0].total_departments),
      totalYears: Number(result.rows[0].total_years),
      averageCgpa: Number(result.rows[0].average_cgpa || 0)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
