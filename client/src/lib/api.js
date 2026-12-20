const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.fields = data.fields || null;
    throw error;
  }

  return data;
}

export function fetchEvents() {
  return request('/api/events', { method: 'GET' });
}

export function postContact(payload) {
  return request('/api/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function postJoin(payload) {
  return request('/api/join', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
