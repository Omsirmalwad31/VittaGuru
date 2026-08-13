/**
 * Database Schema for VittGuru
 * This file contains the SQL schema for the application
 * 
 * To create these tables, run:
 * - From MySQL CLI: source path/to/schema.sql
 * - From Node.js: Use the createSchema() function in this file
 */

export const schema = `
-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  profile_data JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_created_at (created_at)
);

-- User Personas/Profiles
CREATE TABLE IF NOT EXISTS user_personas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  persona_type VARCHAR(50) NOT NULL,
  data JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id)
);

-- Chat Messages
CREATE TABLE IF NOT EXISTS chat_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  session_id VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  response TEXT,
  message_type VARCHAR(50),
  metadata JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_user_id (user_id),
  INDEX idx_session_id (session_id),
  INDEX idx_created_at (created_at)
);

-- Threat Detection Logs
CREATE TABLE IF NOT EXISTS threat_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  threat_type VARCHAR(100) NOT NULL,
  threat_level VARCHAR(20),
  description TEXT,
  recommendations TEXT,
  detected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_user_id (user_id),
  INDEX idx_threat_type (threat_type),
  INDEX idx_detected_at (detected_at)
);

-- Education Progress
CREATE TABLE IF NOT EXISTS education_progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  course_id VARCHAR(100) NOT NULL,
  lesson_id VARCHAR(100) NOT NULL,
  progress INT DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_course_id (course_id),
  UNIQUE KEY unique_user_course_lesson (user_id, course_id, lesson_id)
);

-- Sessions
CREATE TABLE IF NOT EXISTS sessions (
  id VARCHAR(255) PRIMARY KEY,
  user_id INT,
  data JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP,
  INDEX idx_user_id (user_id),
  INDEX idx_expires_at (expires_at)
);
`;

/**
 * Initialize database schema
 */
export async function createSchema(pool) {
  try {
    // Split schema into individual statements
    const statements = schema
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt && !stmt.startsWith('--'));

    for (const statement of statements) {
      await pool.execute(statement);
    }

    console.log('✓ Database schema created successfully');
  } catch (error) {
    console.error('✗ Failed to create database schema:', error);
    throw error;
  }
}
