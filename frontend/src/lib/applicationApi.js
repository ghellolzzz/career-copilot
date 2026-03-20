const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

function getToken() {
  return localStorage.getItem('access_token');
}

async function request(path, options = {}) {
  const token = getToken();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: token ? `Bearer ${token}` : '',
      ...(options.headers || {})
    }
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || 'Request failed.');
  }
  return data;
}

export function listApplications() {
  return request('/api/applications');
}

export function createApplication(payload) {
  return request('/api/applications', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateApplication(id, payload) {
  return request(`/api/applications/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  });
}

export function deleteApplication(id) {
  return request(`/api/applications/${id}`, {
    method: 'DELETE'
  });
}
