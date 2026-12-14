
function validateStudent(req, res, next) {
  const requiredFields = [
    'full_name',
    'register_number',
    'dob',
    'gender',
    'email',
    'mobile',
    'address',
    'college_name',
    'department',
    'study_year',
    'semester',
    'section',
    'cgpa'
  ];

  const missingFields = requiredFields.filter(
    field => req.body[field] === undefined ||
             req.body[field] === null ||
             req.body[field] === ''
  );

  if (missingFields.length > 0) {
    return res.status(400).json({
      error: 'Required fields are missing',
      fields: missingFields
    });
  }

  next();
}

module.exports = validateStudent;

