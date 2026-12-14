const pool = require('../config/db');

/**
 * GET /api/dashboard/stats
 * Returns aggregated student statistics from PostgreSQL.
 */
async function getDashboardStats(req, res, next) {
  try {
    const [
      totalsResult,
      yearStatsResult,
      deptStatsResult,
      recentResult,
    ] = await Promise.all([
      pool.query(`
        SELECT
          COUNT(*)::int AS total_students,
          COUNT(DISTINCT department)::int AS total_departments,
          COALESCE(ROUND(AVG(cgpa), 2), 0)::float AS average_cgpa
        FROM students
      `),
      pool.query(`
        SELECT study_year, COUNT(*)::int AS count
        FROM students
        GROUP BY study_year
        ORDER BY study_year ASC
      `),
      pool.query(`
        SELECT
          department,
          COUNT(*)::int AS count,
          COALESCE(ROUND(AVG(cgpa), 2), 0)::float AS avg_cgpa
        FROM students
        GROUP BY department
        ORDER BY count DESC, department ASC
      `),
      pool.query(`
        SELECT
          id, full_name, register_number, department,
          study_year, semester, email, cgpa, created_at
        FROM students
        ORDER BY created_at DESC, id DESC
        LIMIT 6
      `),
    ]);

    return res.status(200).json({
      totalStudents: totalsResult.rows[0].total_students,
      totalDepartments: totalsResult.rows[0].total_departments,
      averageCgpa: totalsResult.rows[0].average_cgpa,
      yearWiseCount: yearStatsResult.rows,
      departmentStats: deptStatsResult.rows,
      recentRegistrations: recentResult.rows,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getDashboardStats,
};
