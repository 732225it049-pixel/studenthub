
const fs = require('fs');
const path = require('path');
const pool = require('./db');

async function initializeDatabase() {
  const schemaPath = path.join(__dirname, '../../schema.sql');

  if (!fs.existsSync(schemaPath)) {
    throw new Error('schema.sql file not found in backend folder');
  }

  const schemaSql = fs.readFileSync(schemaPath, 'utf8');

  await pool.query(schemaSql);

  console.log('Database initialized successfully');
}

module.exports = initializeDatabase;
