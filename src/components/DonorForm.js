import React, { useState } from 'react';

const BLOOD_GROUPS = ['A+','A-','B+','B-','AB+','AB-','O+','O-'];

export default function DonorForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', bloodGroup: 'A+', phone: '', email: '', city: '' });
  const [loading, setLoading] = useState(false);

  const handle = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    if (!form.name || !form.phone) return alert('Please enter name and phone');
    setLoading(true);
    try {
      await onSubmit(form);
      setForm({ name: '', bloodGroup: 'A+', phone: '', email: '', city: '' });
    } catch (err) { console.error(err); alert('Failed to add donor'); }
    setLoading(false);
  };

  return (
    <form onSubmit={submit} className="form">
      <input name="name" placeholder="Full name" value={form.name} onChange={handle} />
      <select name="bloodGroup" value={form.bloodGroup} onChange={handle}>
        {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
      </select>
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handle} />
      <input name="email" placeholder="Email (optional)" value={form.email} onChange={handle} />
      <input name="city" placeholder="City" value={form.city} onChange={handle} />
      <button type="submit" disabled={loading}>{loading ? 'Adding...' : 'Add Donor'}</button>
    </form>
  );
}
