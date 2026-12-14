const rawApiUrl = import.meta.env.VITE_API_URL;
const API_BASE_URL = (
  rawApiUrl || (import.meta.env.DEV ? 'http://localhost:5000' : '')
).replace(/\/+$/, '');

async function request(path, options = {}) {
  if (!API_BASE_URL) {
    throw new Error(
      'Backend API URL (VITE_API_URL) is not configured for production.'
    );
  }
  const url = `${API_BASE_URL}${path}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  };

  let response;
  try {
    response = await fetch(url, config);
  } catch (networkErr) {
    const error = new Error(
      'Unable to reach the StudentHub backend server. Please verify the backend is running.'
    );
    error.isNetworkError = true;
    throw error;
  }

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    data = await response.json();
  } else {
    const text = await response.text();
    data = { error: text || 'Unexpected response from server.' };
  }

  if (!response.ok) {
    const error = new Error(data?.error || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.errors = data?.errors || {};
    throw error;
  }

  return data;
}

export const studentApi = {
  healthCheck: () => request('/api/health'),

  getDashboardStats: () => request('/api/dashboard/stats'),

  getStudents: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && String(value).trim() !== '') {
        query.set(key, String(value).trim());
      }
    });
    const qs = query.toString();
    return request(`/api/students${qs ? `?${qs}` : ''}`);
  },

  getStudentById: (id) => request(`/api/students/${id}`),

  createStudent: (payload) =>
    request('/api/students', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateStudent: (id, payload) =>
    request(`/api/students/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteStudent: (id) =>
    request(`/api/students/${id}`, {
      method: 'DELETE',
    }),
};
