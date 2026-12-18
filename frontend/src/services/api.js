const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed. Please try again.');
  return data;
}

export const api = {
  list: (search = '', status = '') => request(`/applications?search=${encodeURIComponent(search)}&status=${encodeURIComponent(status)}`),
  stats: () => request('/applications/stats'),
  create: payload => request('/applications', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) => request(`/applications/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: id => request(`/applications/${id}`, { method: 'DELETE' })
};
