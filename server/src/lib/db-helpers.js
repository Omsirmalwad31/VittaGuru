import { query } from '../services/database.js';

/**
 * User operations
 */
export const userQueries = {
  // Create or update user
  async upsertUser(username, email, profileData) {
    const sql = `
      INSERT INTO users (username, email, profile_data) 
      VALUES (?, ?, ?) 
      ON DUPLICATE KEY UPDATE 
        profile_data = VALUES(profile_data),
        updated_at = CURRENT_TIMESTAMP
    `;
    return query(sql, [username, email, JSON.stringify(profileData)]);
  },

  // Get user by email
  async getUserByEmail(email) {
    const sql = 'SELECT * FROM users WHERE email = ?';
    const results = await query(sql, [email]);
    return results[0] || null;
  },

  // Get user by ID
  async getUserById(userId) {
    const sql = 'SELECT * FROM users WHERE id = ?';
    const results = await query(sql, [userId]);
    return results[0] || null;
  },

  // Update user profile
  async updateUserProfile(userId, profileData) {
    const sql = 'UPDATE users SET profile_data = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?';
    return query(sql, [JSON.stringify(profileData), userId]);
  },
};

/**
 * Chat message operations
 */
export const chatQueries = {
  // Save chat message
  async saveChatMessage(userId, sessionId, message, response, type = 'text', metadata = {}) {
    const sql = `
      INSERT INTO chat_messages (user_id, session_id, message, response, message_type, metadata)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    return query(sql, [userId, sessionId, message, response, type, JSON.stringify(metadata)]);
  },

  // Get chat history for a session
  async getChatHistory(sessionId, limit = 50) {
    const sql = `
      SELECT * FROM chat_messages 
      WHERE session_id = ? 
      ORDER BY created_at DESC 
      LIMIT ?
    `;
    return query(sql, [sessionId, limit]);
  },

  // Get user's chat sessions
  async getUserSessions(userId, limit = 20) {
    const sql = `
      SELECT DISTINCT session_id, MAX(created_at) as last_message_at
      FROM chat_messages 
      WHERE user_id = ? 
      GROUP BY session_id
      ORDER BY last_message_at DESC 
      LIMIT ?
    `;
    return query(sql, [userId, limit]);
  },
};

/**
 * Threat detection operations
 */
export const threatQueries = {
  // Log threat detection
  async logThreat(userId, threatType, threatLevel, description, recommendations) {
    const sql = `
      INSERT INTO threat_logs (user_id, threat_type, threat_level, description, recommendations)
      VALUES (?, ?, ?, ?, ?)
    `;
    return query(sql, [userId, threatType, threatLevel, description, recommendations]);
  },

  // Get threat history for user
  async getUserThreats(userId, limit = 100) {
    const sql = `
      SELECT * FROM threat_logs 
      WHERE user_id = ? 
      ORDER BY detected_at DESC 
      LIMIT ?
    `;
    return query(sql, [userId, limit]);
  },

  // Get recent threats by type
  async getThreatsByType(threatType, limit = 50) {
    const sql = `
      SELECT * FROM threat_logs 
      WHERE threat_type = ? 
      ORDER BY detected_at DESC 
      LIMIT ?
    `;
    return query(sql, [threatType, limit]);
  },
};

/**
 * Education progress operations
 */
export const educationQueries = {
  // Update lesson progress
  async updateLessonProgress(userId, courseId, lessonId, progress, completed = false) {
    const sql = `
      INSERT INTO education_progress (user_id, course_id, lesson_id, progress, completed, started_at)
      VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
      ON DUPLICATE KEY UPDATE
        progress = VALUES(progress),
        completed = VALUES(completed),
        completed_at = IF(VALUES(completed), CURRENT_TIMESTAMP, NULL),
        updated_at = CURRENT_TIMESTAMP
    `;
    return query(sql, [userId, courseId, lessonId, progress, completed ? 1 : 0]);
  },

  // Get user's course progress
  async getUserCourseProgress(userId, courseId) {
    const sql = `
      SELECT * FROM education_progress 
      WHERE user_id = ? AND course_id = ? 
      ORDER BY lesson_id
    `;
    return query(sql, [userId, courseId]);
  },

  // Get completed lessons
  async getCompletedLessons(userId) {
    const sql = `
      SELECT * FROM education_progress 
      WHERE user_id = ? AND completed = TRUE 
      ORDER BY completed_at DESC
    `;
    return query(sql, [userId]);
  },
};

/**
 * Session operations
 */
export const sessionQueries = {
  // Create or update session
  async createSession(sessionId, userId, sessionData, expiresAt) {
    const sql = `
      INSERT INTO sessions (id, user_id, data, expires_at)
      VALUES (?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        data = VALUES(data),
        expires_at = VALUES(expires_at)
    `;
    return query(sql, [sessionId, userId, JSON.stringify(sessionData), expiresAt]);
  },

  // Get session
  async getSession(sessionId) {
    const sql = 'SELECT * FROM sessions WHERE id = ?';
    const results = await query(sql, [sessionId]);
    return results[0] || null;
  },

  // Delete expired sessions
  async deleteExpiredSessions() {
    const sql = 'DELETE FROM sessions WHERE expires_at < NOW()';
    return query(sql);
  },
};

/**
 * User persona operations
 */
export const personaQueries = {
  // Save user persona
  async savePersona(userId, personaType, personaData) {
    const sql = `
      INSERT INTO user_personas (user_id, persona_type, data)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE
        data = VALUES(data),
        updated_at = CURRENT_TIMESTAMP
    `;
    return query(sql, [userId, personaType, JSON.stringify(personaData)]);
  },

  // Get user persona
  async getUserPersona(userId, personaType) {
    const sql = 'SELECT * FROM user_personas WHERE user_id = ? AND persona_type = ?';
    const results = await query(sql, [userId, personaType]);
    return results[0] || null;
  },

  // Get all personas for user
  async getUserPersonas(userId) {
    const sql = 'SELECT * FROM user_personas WHERE user_id = ?';
    return query(sql, [userId]);
  },
};
