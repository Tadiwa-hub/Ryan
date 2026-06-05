import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';

interface Booking {
  id: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

const AdminDashboard = () => {
  const { token } = useAuth();
  const [stats, setStats] = useState({
    bookingsWeek: 0,
    pendingConfirm: 0,
    bookedDaysMo: 0,
    revenueMo: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/bookings', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data: Booking[] = await res.json();
        
        // Basic mock stats logic for now
        setStats({
          bookingsWeek: data.length,
          pendingConfirm: data.filter((b) => b.status === 'pending').length,
          bookedDaysMo: 12, // Mocked
          revenueMo: data.reduce((acc: number) => acc + 50, 0) // Mocked calculation
        });
      } catch (e) {
        console.error(e);
      }
    };

    fetchStats();
  }, [token]);

  const statCards = [
    { label: 'Bookings This Week', value: stats.bookingsWeek },
    { label: 'Pending Confirm', value: stats.pendingConfirm },
    { label: 'Booked Days/Mo', value: stats.bookedDaysMo },
    { label: 'Revenue This Mo', value: `$${stats.revenueMo}` }
  ];

  return (
    <div>
      <h1 className="font-headings text-3xl text-brand-primary mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {statCards.map((card) => (
          <div key={card.label} className="bg-white p-8 rounded-card border border-brand-border shadow-card">
            <p className="text-[11px] font-body text-brand-text-secondary uppercase tracking-widest mb-2">{card.label}</p>
            <p className="text-3xl font-headings text-brand-primary">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-card border border-brand-border shadow-card">
        <h2 className="font-headings text-xl text-brand-primary mb-6">Recent Activity</h2>
        <p className="text-brand-text-secondary text-sm font-body">Welcome to your admin dashboard. Use the sidebar to manage availability and bookings.</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
