const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_CHARS_REGEX = /^[+]?[\d\s\-()]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const URL_REGEX = /^https?:\/\/.+/i;

const REQUIRED_FIELDS = [
  { key: 'full_name', label: 'Full Name' },
  { key: 'register_number', label: 'Register Number' },
  { key: 'dob', label: 'Date of Birth' },
  { key: 'gender', label: 'Gender' },
  { key: 'email', label: 'Email Address' },
  { key: 'mobile', label: 'Mobile Number' },
  { key: 'address', label: 'Address' },
  { key: 'college_name', label: 'College Name' },
  { key: 'department', label: 'Department' },
  { key: 'study_year', label: 'Year of Study' },
  { key: 'semester', label: 'Semester' },
  { key: 'section', label: 'Section' },
  { key: 'cgpa', label: 'CGPA' },
];

function isValidDob(dobStr) {
  if (!DATE_REGEX.test(dobStr)) return { valid: false, reason: 'Please enter a valid Date of Birth (YYYY-MM-DD).' };
  const [year, month, day] = dobStr.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return { valid: false, reason: 'Please enter a valid calendar date for Date of Birth.' };
  }
  const today = new Date();
  const todayUtc = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  if (parsed.getTime() > todayUtc) {
    return { valid: false, reason: 'Date of Birth cannot be in the future.' };
  }
  if (year < 1900) {
    return { valid: false, reason: 'Please enter a valid Date of Birth (year 1900 or later).' };
  }
  return { valid: true };
}

/**
 * Validates incoming student creation or update payloads.
 */
function validateStudent(req, res, next) {
  const body = req.body || {};
  const errors = {};

  for (const { key, label } of REQUIRED_FIELDS) {
    const value = body[key];
    if (value === undefined || value === null || String(value).trim() === '') {
      errors[key] = `${label} is required.`;
    }
  }

  if (body.dob !== undefined && body.dob !== null && String(body.dob).trim() !== '') {
    const dobCheck = isValidDob(String(body.dob).trim().slice(0, 10));
    if (!dobCheck.valid) {
      errors.dob = dobCheck.reason;
    }
  }

  if (body.email !== undefined && body.email !== null && String(body.email).trim() !== '') {
    if (!EMAIL_REGEX.test(String(body.email).trim())) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  if (body.mobile !== undefined && body.mobile !== null && String(body.mobile).trim() !== '') {
    const mobileStr = String(body.mobile).trim();
    const digitsOnly = mobileStr.replace(/\D/g, '');
    if (!MOBILE_CHARS_REGEX.test(mobileStr) || digitsOnly.length < 10 || digitsOnly.length > 15) {
      errors.mobile = 'Please enter a valid 10 to 15 digit mobile number.';
    }
  }

  if (body.study_year !== undefined && body.study_year !== null && String(body.study_year).trim() !== '') {
    const year = Number(body.study_year);
    if (!Number.isInteger(year) || year < 1 || year > 6) {
      errors.study_year = 'Year of Study must be between 1 and 6.';
    }
  }

  if (body.semester !== undefined && body.semester !== null && String(body.semester).trim() !== '') {
    const sem = Number(body.semester);
    if (!Number.isInteger(sem) || sem < 1 || sem > 12) {
      errors.semester = 'Semester must be between 1 and 12.';
    }
  }

  if (body.cgpa !== undefined && body.cgpa !== null && String(body.cgpa).trim() !== '') {
    const cgpa = Number(String(body.cgpa).trim());
    if (!Number.isFinite(cgpa) || cgpa < 0 || cgpa > 10) {
      errors.cgpa = 'CGPA must be a number between 0.00 and 10.00.';
    }
  }

  if (body.github_url && String(body.github_url).trim() !== '' && !URL_REGEX.test(String(body.github_url).trim())) {
    errors.github_url = 'GitHub URL must start with http:// or https://.';
  }

  if (body.linkedin_url && String(body.linkedin_url).trim() !== '' && !URL_REGEX.test(String(body.linkedin_url).trim())) {
    errors.linkedin_url = 'LinkedIn URL must start with http:// or https://.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      error: 'Validation failed. Please check the highlighted fields.',
      errors,
    });
  }

  next();
}

module.exports = validateStudent;
