import React, { useState } from 'react';
import { ROOMS } from '../constants';

const ManualEntry = () => {
  const bookableRooms = ROOMS.filter(r => !r.isComplimentary);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    room: bookableRooms[0].id,
    checkIn: '',
    checkOut: '',
    guests: 1,
    requests: 'Manual Entry',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          room_id: formData.room,
          room_name: ROOMS.find(r => r.id === formData.room)?.name,
          client_name: formData.name,
          client_phone: formData.phone,
          check_in: formData.checkIn,
          check_out: formData.checkOut,
          num_guests: formData.guests,
          special_requests: formData.requests,
          status: 'confirmed'
        }),
      });
      if (res.ok) {
        setMsg('Manual booking recorded successfully!');
        setFormData({ ...formData, name: '', phone: '', checkIn: '', checkOut: '' });
      }
    } catch (err) {
      console.error("Manual booking error:", err);
      setMsg('Failed to record booking.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="font-headings text-3xl text-brand-primary mb-8">Manual Booking Entry</h1>
      <div className="bg-white p-8 rounded-card border border-brand-border shadow-card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Guest Name</label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4"
              />
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Phone</label>
              <input
                required
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Room</label>
            <select
              value={formData.room}
              onChange={(e) => setFormData({...formData, room: e.target.value})}
              className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4"
            >
              {bookableRooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Check-in</label>
              <input
                required
                type="date"
                value={formData.checkIn}
                onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
                className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4"
              />
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Check-out</label>
              <input
                required
                type="date"
                value={formData.checkOut}
                onChange={(e) => setFormData({...formData, checkOut: e.target.value})}
                className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4"
              />
            </div>
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full h-[52px] bg-brand-accent text-white font-body font-semibold rounded-lg transition-all hover:bg-[#B8935A]"
          >
            {loading ? "Recording..." : "Add Manual Booking"}
          </button>
          {msg && <p className="text-center text-sm font-body text-brand-success">{msg}</p>}
        </form>
      </div>
    </div>
  );
};

export default ManualEntry;
