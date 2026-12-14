const fs = require('fs');
const path = require('path');
const { Client } = require('pg');
const pool = require('./db');

/**
 * Creates the target database if it does not exist yet (PostgreSQL error 3D000).
 */
async function createDatabaseIfMissing(connectionString) {
  const parsed = new URL(connectionString);
  const targetDb = parsed.pathname.replace(/^\//, '');
  if (!targetDb) return;

  parsed.pathname = '/postgres';
  const adminClient = new Client({
    connectionString: parsed.toString(),
    ssl: pool.options.ssl,
  });

  await adminClient.connect();
  try {
    const exists = await adminClient.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [targetDb]
    );
    if (exists.rows.length === 0) {
      const safeName = targetDb.replace(/"/g, '""');
      await adminClient.query(`CREATE DATABASE "${safeName}"`);
      console.log(`Created PostgreSQL database "${targetDb}".`);
    }
  } finally {
    await adminClient.end();
  }
}

/**
 * Reads schema.sql and executes it against PostgreSQL on startup.
 * Uses CREATE TABLE IF NOT EXISTS so existing records are preserved.
 */
async function initializeDatabase() {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      'DATABASE_URL is not set. Please configure DATABASE_URL in backend/.env.'
    );
  }

  const schemaPath = path.join(__dirname, '../../schema.sql');
  console.log('InitDb folder:', __dirname);
  console.log('Schema file path:', schemaPath);
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');

  try {
    await pool.query(schemaSql);
  } catch (err) {
    if (err.code === '3D000') {
      await createDatabaseIfMissing(process.env.DATABASE_URL);
      await pool.query(schemaSql);
    } else {
      throw err;
    }
  }

  console.log('Database schema initialized successfully.');
}

module.exports = initializeDatabase;
