const pool = require('../config/db');

/**
 * Extracts and normalizes student fields from request body.
 */
function extractStudentParams(body) {
  return [
    String(body.full_name).trim(),
    String(body.register_number).trim().toUpperCase(),
    body.dob,
    String(body.gender).trim(),
    String(body.email).trim().toLowerCase(),
    String(body.mobile).trim(),
    String(body.address).trim(),
    String(body.college_name).trim(),
    String(body.department).trim(),
    Number(body.study_year),
    Number(body.semester),
    String(body.section).trim().toUpperCase(),
    Number(Number(body.cgpa).toFixed(2)),
    body.programming_languages ? String(body.programming_languages).trim() : '',
    body.technical_skills ? String(body.technical_skills).trim() : '',
    body.interests ? String(body.interests).trim() : '',
    body.projects ? String(body.projects).trim() : '',
    body.certifications ? String(body.certifications).trim() : '',
    body.github_url ? String(body.github_url).trim() : '',
    body.linkedin_url ? String(body.linkedin_url).trim() : '',
  ];
}

/**
 * POST /api/students
 * Registers a new student.
 */
async function createStudent(req, res, next) {
  try {
    const regNo = String(req.body.register_number).trim().toUpperCase();
    const existing = await pool.query(
      'SELECT id FROM students WHERE UPPER(register_number) = $1',
      [regNo]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({
        error: `Register number "${regNo}" is already registered.`,
        errors: { register_number: 'This register number is already in use.' },
      });
    }

    const params = extractStudentParams(req.body);
    const insertSql = `
      INSERT INTO students (
        full_name, register_number, dob, gender, email, mobile, address,
        college_name, department, study_year, semester, section, cgpa,
        programming_languages, technical_skills, interests, projects,
        certifications, github_url, linkedin_url
      )
      VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8, $9, $10, $11, $12, $13,
        $14, $15, $16, $17,
        $18, $19, $20
      )
      RETURNING *
    `;

    const result = await pool.query(insertSql, params);
    return res.status(201).json({
      message: 'Student registered successfully.',
      student: result.rows[0],
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/students
 * Lists students with optional search, filters, and pagination.
 */
async function getStudents(req, res, next) {
  try {
    const {
      search = '',
      department = '',
      year = '',
      semester = '',
      page = '1',
      limit = '10',
      all = 'false',
    } = req.query;

    const conditions = [];
    const values = [];

    if (search && String(search).trim() !== '') {
      values.push(`%${String(search).trim()}%`);
      const idx = values.length;
      conditions.push(`(full_name ILIKE $${idx} OR register_number ILIKE $${idx})`);
    }

    if (department && String(department).trim() !== '') {
      values.push(String(department).trim());
      conditions.push(`department = $${values.length}`);
    }

    if (year && String(year).trim() !== '') {
      values.push(Number(year));
      conditions.push(`study_year = $${values.length}`);
    }

    if (semester && String(semester).trim() !== '') {
      values.push(Number(semester));
      conditions.push(`semester = $${values.length}`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const countResult = await pool.query(
      `SELECT COUNT(*)::int AS total FROM students ${whereClause}`,
      values
    );
    const total = countResult.rows[0].total;

    const deptResult = await pool.query(
      'SELECT DISTINCT department FROM students ORDER BY department ASC'
    );
    const departments = deptResult.rows.map((r) => r.department);

    if (all === 'true') {
      const allResult = await pool.query(
        `SELECT * FROM students ${whereClause} ORDER BY created_at DESC, id DESC`,
        values
      );
      return res.status(200).json({
        students: allResult.rows,
        total,
        departments,
      });
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
    const offset = (pageNum - 1) * limitNum;

    const dataValues = [...values, limitNum, offset];
    const dataSql = `
      SELECT * FROM students
      ${whereClause}
      ORDER BY created_at DESC, id DESC
      LIMIT $${dataValues.length - 1} OFFSET $${dataValues.length}
    `;

    const dataResult = await pool.query(dataSql, dataValues);

    return res.status(200).json({
      students: dataResult.rows,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.max(1, Math.ceil(total / limitNum)),
      },
      departments,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/students/:id
 * Fetches a single student by ID.
 */
async function getStudentById(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: 'Invalid student ID.' });
    }

    const result = await pool.query('SELECT * FROM students WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found.' });
    }

    return res.status(200).json({ student: result.rows[0] });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/students/:id
 * Updates an existing student record.
 */
async function updateStudent(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: 'Invalid student ID.' });
    }

    const existingStudent = await pool.query('SELECT id FROM students WHERE id = $1', [id]);
    if (existingStudent.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found.' });
    }

    const regNo = String(req.body.register_number).trim().toUpperCase();
    const duplicate = await pool.query(
      'SELECT id FROM students WHERE UPPER(register_number) = $1 AND id <> $2',
      [regNo, id]
    );
    if (duplicate.rows.length > 0) {
      return res.status(409).json({
        error: `Register number "${regNo}" belongs to another student.`,
        errors: { register_number: 'Register number must be unique.' },
      });
    }

    const params = extractStudentParams(req.body);
    params.push(id);

    const updateSql = `
      UPDATE students SET
        full_name = $1,
        register_number = $2,
        dob = $3,
        gender = $4,
        email = $5,
        mobile = $6,
        address = $7,
        college_name = $8,
        department = $9,
        study_year = $10,
        semester = $11,
        section = $12,
        cgpa = $13,
        programming_languages = $14,
        technical_skills = $15,
        interests = $16,
        projects = $17,
        certifications = $18,
        github_url = $19,
        linkedin_url = $20
      WHERE id = $21
      RETURNING *
    `;

    const result = await pool.query(updateSql, params);
    return res.status(200).json({
      message: 'Student updated successfully.',
      student: result.rows[0],
    });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/students/:id
 * Deletes a student record.
 */
async function deleteStudent(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: 'Invalid student ID.' });
    }

    const result = await pool.query(
      'DELETE FROM students WHERE id = $1 RETURNING id, full_name, register_number',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found.' });
    }

    return res.status(200).json({
      message: 'Student deleted successfully.',
      deleted: result.rows[0],
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
