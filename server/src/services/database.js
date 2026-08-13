import mysql from 'mysql2/promise';
import config from '../config/index.js';
import { createSchema } from '../data/schema.js';

let pool = null;

/**
 * Initialize MySQL connection pool
 */
export async function initializeDatabase() {
  try {
    const dbConfig = parseConnectionString(config.databaseUrl);
    
    pool = mysql.createPool({
      host: dbConfig.host,
      user: dbConfig.user,
      password: dbConfig.password,
      database: dbConfig.database,
      port: dbConfig.port,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true,
    });

    // Test the connection
    const connection = await pool.getConnection();
    await connection.ping();

    const [tables] = await pool.query('SHOW TABLES');
    if (!tables.length) {
      console.log('ℹ No tables found, creating schema...');
      try {
        await createSchema(pool);
      } catch (schemaError) {
        if (schemaError.message.toLowerCase().includes('read-only')) {
          console.warn('⚠ Database is read-only, schema creation skipped. Ensure the schema exists before deployment.');
        } else {
          throw schemaError;
        }
      }
    }

    connection.release();
    console.log(`✓ Database connected successfully: ${dbConfig.database}@${dbConfig.host}`);
    return pool;
  } catch (error) {
    console.error('✗ Database connection failed:', error.message);
    if (!config.demoMode) {
      process.exit(1);
    }
    return null;
  }
}

/**
 * Parse MySQL connection string
 * Format: mysql://user:password@host:port/database
 */
function parseConnectionString(connectionString) {
  if (!connectionString) {
    throw new Error('DATABASE_URL not provided');
  }

  const normalized = connectionString.replace(/^mysql\+pymysql:\/\//i, 'mysql://');
  const url = new URL(normalized);
  return {
    host: url.hostname || 'localhost',
    port: url.port || 3306,
    user: url.username || 'root',
    password: url.password || '',
    database: url.pathname.slice(1) || 'vittguru',
  };
}

/**
 * Get the database connection pool
 */
export function getPool() {
  if (!pool) {
    throw new Error('Database pool not initialized. Call initializeDatabase() first.');
  }
  return pool;
}

/**
 * Execute a query with the connection pool
 */
export async function query(sql, values = []) {
  try {
    const [results] = await pool.execute(sql, values);
    return results;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

/**
 * Close the database connection pool
 */
export async function closeDatabase() {
  if (pool) {
    await pool.end();
    pool = null;
    console.log('Database pool closed');
  }
}
