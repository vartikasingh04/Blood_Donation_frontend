import React from 'react';

export default function DonorList({ donors = [], onDelete, onSelect }) {
  if (!donors.length) return <p>No donors yet.</p>;
  return (
    <div className="donor-list">
      {donors.map(d => (
        <div className="donor" key={d._id}>
          <div className="donor-info" onClick={() => onSelect(d)}>
            <strong>{d.name}</strong>
            <span>{d.bloodGroup}</span>
            <small>{d.city || '—'}</small>
            <div className="meta">Phone: {d.phone}</div>
            {d.lastDonationDate && <div className="meta">Last: {new Date(d.lastDonationDate).toLocaleDateString()}</div>}
          </div>
          <div>
            <button className="danger" onClick={() => { if (confirm('Delete donor?')) onDelete(d._id); }}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
