import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';

interface Booking {
  id: string;
  room_id: string;
  room_name: string;
  client_name: string;
  client_phone: string;
  check_in: string;
  check_out: string;
  num_guests: number;
  special_requests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  created_at?: string;
}

const AdminBookings = () => {
  const { token } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await fetch('/api/bookings', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        setBookings(data);
      } catch (e) {
        console.error(e);
      }
    };

    fetchBookings();
  }, [token]);

  const filteredBookings = filter === 'All' 
    ? bookings 
    : bookings.filter((b) => b.status.toLowerCase() === filter.toLowerCase());

  const handleAction = (booking: Booking, action: 'confirm' | 'cancel') => {
    const message = action === 'confirm'
      ? `Hi ${booking.client_name}! Your booking for ${booking.room_name} from ${booking.check_in} to ${booking.check_out} at Ryan's Guest House is confirmed. We look forward to welcoming you! 🏡`
      : `Hi ${booking.client_name}, unfortunately your booking for ${booking.room_name} on ${booking.check_in} cannot be accommodated. Please contact us to find an alternative. We apologise for any inconvenience.`;
    
    window.open(`https://wa.me/${booking.client_phone.replace(/\+/g, '')}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-headings text-3xl text-brand-primary">Bookings Manager</h1>
        <div className="flex gap-2">
          {['All', 'Pending', 'Confirmed', 'Cancelled'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-xs font-body transition-all border ${
                filter === f ? 'bg-brand-accent text-white border-brand-accent' : 'bg-white text-brand-text-secondary border-brand-border'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-card border border-brand-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-brand-surface border-b border-brand-border">
                <th className="px-6 py-4 text-[11px] font-body text-brand-text-secondary uppercase tracking-widest">Name</th>
                <th className="px-6 py-4 text-[11px] font-body text-brand-text-secondary uppercase tracking-widest">Room</th>
                <th className="px-6 py-4 text-[11px] font-body text-brand-text-secondary uppercase tracking-widest">Check-in</th>
                <th className="px-6 py-4 text-[11px] font-body text-brand-text-secondary uppercase tracking-widest">Check-out</th>
                <th className="px-6 py-4 text-[11px] font-body text-brand-text-secondary uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[11px] font-body text-brand-text-secondary uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {filteredBookings.map((b) => (
                <tr key={b.id} className="hover:bg-brand-surface/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-body text-brand-primary whitespace-nowrap">{b.client_name}</td>
                  <td className="px-6 py-4 text-sm font-body text-brand-text-secondary whitespace-nowrap">{b.room_name}</td>
                  <td className="px-6 py-4 text-sm font-body text-brand-text-secondary whitespace-nowrap">{b.check_in}</td>
                  <td className="px-6 py-4 text-sm font-body text-brand-text-secondary whitespace-nowrap">{b.check_out}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap ${
                      b.status === 'pending' ? 'bg-amber-100 text-amber-700' : 
                      b.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleAction(b, 'confirm')}
                        className="text-[11px] font-body font-bold text-brand-success hover:underline"
                      >
                        Confirm
                      </button>
                      <button 
                        onClick={() => handleAction(b, 'cancel')}
                        className="text-[11px] font-body font-bold text-brand-danger hover:underline"
                      >
                        Cancel
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminBookings;
