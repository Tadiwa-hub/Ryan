import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { ROOMS } from '../constants';

const AdminAvailability = () => {
  const { token } = useAuth();
  const bookableRooms = ROOMS.filter(r => !r.isComplimentary);
  const [formData, setFormData] = useState({
    room_id: bookableRooms[0].id,
    from_date: '',
    to_date: '',
    status: 'fully_booked',
    note: ''
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');

    try {
      const res = await fetch('/api/availability/bulk', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });
      if (res.ok) setMsg('Availability updated successfully!');
    } catch (err) {
      console.error("Error updating availability:", err);
      setMsg('Failed to update availability.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="font-headings text-3xl text-brand-primary mb-8">Availability Manager</h1>

      <div className="bg-white p-8 rounded-card border border-brand-border shadow-card mb-12">
        <h2 className="font-headings text-xl text-brand-primary mb-6">Bulk Block / Update</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Room</label>
            <select
              value={formData.room_id}
              onChange={(e) => setFormData({...formData, room_id: e.target.value})}
              className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4"
            >
              {bookableRooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">From Date</label>
              <input
                type="date"
                required
                value={formData.from_date}
                onChange={(e) => setFormData({...formData, from_date: e.target.value})}
                className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4"
              />
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">To Date</label>
              <input
                type="date"
                required
                value={formData.to_date}
                onChange={(e) => setFormData({...formData, to_date: e.target.value})}
                className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
              className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4"
            >
              <option value="available">Available</option>
              <option value="fully_booked">Fully Booked</option>
              <option value="on_request">On Request</option>
            </select>
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full h-[52px] bg-brand-accent text-white font-body font-semibold rounded-lg transition-all hover:bg-[#B8935A]"
          >
            {loading ? "Updating..." : "Block Range"}
          </button>
          {msg && <p className="text-center text-sm font-body text-brand-success">{msg}</p>}
        </form>
      </div>
    </div>
  );
};

export default AdminAvailability;
