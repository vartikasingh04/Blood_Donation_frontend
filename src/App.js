import React, { useEffect, useState } from 'react';
import { fetchDonors, createDonor, deleteDonor, createDonation, fetchDonations } from './api';
import DonorForm from './components/DonorForm';
import DonorList from './components/DonorList';
import DonationForm from './components/DonationForm';

export default function App() {
  const [donors, setDonors] = useState([]);
  const [query, setQuery] = useState('');
  const [selectedDonor, setSelectedDonor] = useState(null);
  const [donations, setDonations] = useState([]);

  async function load(q = '') {
    const all = await fetchDonors(q);
    setDonors(all);
  }

  useEffect(() => { load(); }, []);

  async function onAddDonor(data) {
    const newDonor = await createDonor(data);
    setDonors(prev => [newDonor, ...prev]);
  }

  async function onDeleteDonor(id) {
    await deleteDonor(id);
    setDonors(prev => prev.filter(d => d._id !== id));
  }

  async function onSearch(q) {
    setQuery(q);
    await load(q);
  }

  async function onSelectDonor(donor) {
    setSelectedDonor(donor);
    const d = await fetchDonations(donor._id);
    setDonations(d);
  }

  async function onRecordDonation(data) {
    const donation = await createDonation(data);
    setDonations(prev => [donation, ...prev]);
    // update donor lastDonationDate locally if provided
    setDonors(prev => prev.map(d => d._id === donation.donor ? { ...d, lastDonationDate: donation.date } : d));
  }

  return (
    <div className="container">
      <h1>Blood Donation Registry</h1>
      <div className="grid">
        <div className="card">
          <h2>Add Donor</h2>
          <DonorForm onSubmit={onAddDonor} />
        </div>

        <div className="card">
          <h2>Donors</h2>
          <input placeholder="Search by name, city or blood group" value={query}
                 onChange={e => onSearch(e.target.value)} className="search" />
          <DonorList donors={donors} onDelete={onDeleteDonor} onSelect={onSelectDonor} />
        </div>

        <div className="card">
          <h2>{selectedDonor ? `Donations: ${selectedDonor.name}` : 'Record Donation'}</h2>
          <DonationForm donors={donors} selectedDonor={selectedDonor} onSubmit={onRecordDonation} />
          <div>
            {selectedDonor && (
              <>
                <h3>Recent donations</h3>
                <ul>
                  {donations.map(d => (
                    <li key={d._id}>
                      {new Date(d.date).toLocaleString()} — {d.units} unit(s) at {d.location || 'N/A'}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
