import { useState } from 'react';
import { Link, useNavigate, Outlet } from 'react-router-dom';
import { LayoutDashboard, Calendar, BookOpen, PlusCircle, Settings, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { BRAND } from '../constants';

const AdminLayout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin' },
    { name: 'Availability', icon: <Calendar size={20} />, path: '/admin/availability' },
    { name: 'Bookings', icon: <BookOpen size={20} />, path: '/admin/bookings' },
    { name: 'Manual Entry', icon: <PlusCircle size={20} />, path: '/admin/manual-entry' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-brand-surface flex flex-col md:flex-row">
      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between bg-brand-primary text-white px-6 h-16 fixed top-0 left-0 right-0 z-30 border-b border-white/10 shadow-sm">
        <span className="font-headings text-[18px] text-brand-accent">{BRAND.name}</span>
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-white/10 rounded transition-colors text-white">
          <Menu size={24} />
        </button>
      </header>

      {/* Sidebar Backdrop Overlay on Mobile */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-35 md:hidden transition-opacity"
        />
      )}

      {/* Sidebar */}
      <aside className={`w-64 bg-brand-primary text-white flex flex-col fixed inset-y-0 left-0 z-40 transition-transform duration-300 transform md:translate-x-0 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-8 border-b border-white/10 flex items-center justify-between">
          <div>
            <h1 className="font-headings text-xl text-brand-accent">{BRAND.name}</h1>
            <p className="text-[10px] text-brand-text-light uppercase tracking-widest mt-1">Admin Portal</p>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-2 hover:bg-white/10 rounded text-brand-text-light">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-grow py-8 px-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className="flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-body text-brand-text-light hover:bg-white/5 hover:text-white transition-all"
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={() => {
              setIsSidebarOpen(false);
              handleLogout();
            }}
            className="flex items-center gap-4 px-4 py-3 w-full rounded-lg text-sm font-body text-brand-danger hover:bg-brand-danger/10 transition-all"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow ml-0 md:ml-64 p-6 md:p-12 pt-24 md:pt-12 transition-all">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
