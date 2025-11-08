const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000/api';

export async function fetchDonors(q) {
  const url = q ? `${API_BASE}/donors?q=${encodeURIComponent(q)}` : `${API_BASE}/donors`;
  const res = await fetch(url);
  return res.json();
}

export async function createDonor(data) {
  const res = await fetch(`${API_BASE}/donors`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deleteDonor(id) {
  const res = await fetch(`${API_BASE}/donors/${id}`, { method: 'DELETE' });
  return res.json();
}

export async function createDonation(data) {
  const res = await fetch(`${API_BASE}/donations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function fetchDonations(donorId) {
  const url = donorId ? `${API_BASE}/donations?donorId=${donorId}` : `${API_BASE}/donations`;
  const res = await fetch(url);
  return res.json();
}
