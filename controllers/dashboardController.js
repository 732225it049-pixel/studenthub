const pool = require('../config/db');

exports.getDashboardStats = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*) AS total_students
      FROM students
    `);

    res.json({
      totalStudents: Number(result.rows[0].total_students)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
