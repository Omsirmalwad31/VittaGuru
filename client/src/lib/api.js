// API utility for communicating with backend
const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Network error' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }
    return response.json();
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);
    throw error;
  }
}

export const api = {
  // Agent chat
  generateMirror: (answers, name, persona) =>
    request('/agents/profile', {
      method: 'POST',
      body: JSON.stringify({ answers, name, persona }),
    }),

  chat: (message, profile, history, options = {}) =>
    request('/agents/chat', {
      method: 'POST',
      body: JSON.stringify({ message, profile, history, ...options }),
    }),

  // Threat detection
  analyzeThreat: (text) =>
    request('/threat/analyze', {
      method: 'POST',
      body: JSON.stringify({ text }),
    }),

  // Education
  getModules: () => request('/education/modules'),
  getModule: (id) => request(`/education/${id}`),
  submitQuiz: (moduleId, answers) =>
    request('/education/quiz', {
      method: 'POST',
      body: JSON.stringify({ moduleId, answers }),
    }),

  health: () => request('/health'),
};

export default api;
