import React, { useState, useEffect } from 'react';

export default function DonationForm({ donors, selectedDonor, onSubmit }) {
  const [form, setForm] = useState({ donor: '', date: '', location: '', units: 1 });
  useEffect(() => {
    if (selectedDonor) setForm(prev => ({ ...prev, donor: selectedDonor._id }));
  }, [selectedDonor]);

  const handle = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    if (!form.donor) return alert('Select donor');
    try {
      await onSubmit({ ...form, units: Number(form.units) });
      setForm({ donor: '', date: '', location: '', units: 1 });
    } catch (err) { console.error(err); alert('Failed to record donation'); }
  };

  return (
    <form onSubmit={submit} className="form">
      <select name="donor" value={form.donor} onChange={handle}>
        <option value="">-- Select donor --</option>
        {donors.map(d => <option key={d._id} value={d._id}>{d.name} ({d.bloodGroup})</option>)}
      </select>
      <input name="date" type="datetime-local" value={form.date} onChange={handle} />
      <input name="location" placeholder="Location (hospital/camp)" value={form.location} onChange={handle} />
      <input name="units" type="number" min="1" value={form.units} onChange={handle} />
      <button type="submit">Record Donation</button>
    </form>
  );
}
