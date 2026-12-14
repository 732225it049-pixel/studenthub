-- StudentHub PostgreSQL Schema
-- Safe to run multiple times; preserves all existing records.

CREATE TABLE IF NOT EXISTS students (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  register_number VARCHAR(50) UNIQUE NOT NULL,
  dob DATE NOT NULL,
  gender VARCHAR(20) NOT NULL,
  email VARCHAR(150) NOT NULL,
  mobile VARCHAR(20) NOT NULL,
  address TEXT NOT NULL,
  college_name VARCHAR(200) NOT NULL,
  department VARCHAR(100) NOT NULL,
  study_year INTEGER NOT NULL CHECK (study_year BETWEEN 1 AND 6),
  semester INTEGER NOT NULL CHECK (semester BETWEEN 1 AND 12),
  section VARCHAR(10) NOT NULL,
  cgpa NUMERIC(4, 2) NOT NULL CHECK (cgpa >= 0 AND cgpa <= 10),
  programming_languages TEXT DEFAULT '',
  technical_skills TEXT DEFAULT '',
  interests TEXT DEFAULT '',
  projects TEXT DEFAULT '',
  certifications TEXT DEFAULT '',
  github_url VARCHAR(255) DEFAULT '',
  linkedin_url VARCHAR(255) DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_students_department ON students(department);
CREATE INDEX IF NOT EXISTS idx_students_study_year ON students(study_year);
CREATE INDEX IF NOT EXISTS idx_students_semester ON students(semester);
CREATE INDEX IF NOT EXISTS idx_students_created_at ON students(created_at DESC);
