const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

function getToken() {
  return localStorage.getItem('access_token');
}

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || 'Request failed.');
  }
  return data;
}

export async function fetchResumeAnalyses() {
  const token = getToken();
  const response = await fetch(`${API_BASE_URL}/api/ai/resume`, {
    headers: {
      Authorization: token ? `Bearer ${token}` : ''
    }
  });
  return parseResponse(response);
}

export async function uploadResume(file) {
  const token = getToken();
  const formData = new FormData();
  formData.append('resume', file);

  const response = await fetch(`${API_BASE_URL}/api/ai/resume`, {
    method: 'POST',
    headers: {
      Authorization: token ? `Bearer ${token}` : ''
    },
    body: formData
  });
  return parseResponse(response);
}
