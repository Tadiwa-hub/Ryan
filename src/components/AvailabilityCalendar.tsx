import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ROOMS } from '../constants';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface AvailabilityRecord {
  id: string;
  room_id: string;
  date: string;
  status: 'available' | 'fully_booked' | 'on_request';
  note?: string;
}

const AvailabilityCalendar = () => {
  const [selectedRoom, setSelectedRoom] = useState(ROOMS[0].id);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [availability, setAvailability] = useState<AvailabilityRecord[]>([]);

  const bookableRooms = ROOMS.filter(r => !r.isComplimentary);

  useEffect(() => {
    const fetchAvailability = async () => {
      const month = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;
      try {
        const res = await fetch(`/api/availability?room=${selectedRoom}&month=${month}`);
        const data = await res.json();
        setAvailability(data);
      } catch (e) {
        console.error("Failed to fetch availability", e);
      }
    };

    fetchAvailability();
  }, [selectedRoom, currentDate]);

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const getStatus = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const record = availability.find(a => a.date === dateStr);
    return record ? record.status : 'available';
  };

  return (
    <section id="availability" className="py-24 bg-brand-surface scroll-mt-16">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="font-headings text-[36px] text-brand-primary text-center mb-12">Check Availability</h2>

        {/* Room Selector */}
        <div className="flex overflow-x-auto pb-4 mb-8 gap-3 no-scrollbar justify-start md:justify-center">
          {bookableRooms.map((room) => (
            <button
              key={room.id}
              onClick={() => setSelectedRoom(room.id)}
              className={cn(
                "whitespace-nowrap px-6 py-2 rounded-full text-sm font-body transition-all border",
                selectedRoom === room.id
                  ? "bg-brand-accent text-white border-brand-accent"
                  : "bg-white text-brand-text-secondary border-brand-border hover:border-brand-accent"
              )}
            >
              {room.name}
            </button>
          ))}
        </div>

        {/* Calendar */}
        <div className="max-w-4xl mx-auto bg-white rounded-card shadow-card p-6 md:p-10 border border-brand-border">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-headings text-2xl text-brand-primary">
              {currentDate.toLocaleString('default', { month: 'long' })} {currentDate.getFullYear()}
            </h3>
            <div className="flex gap-2">
              <button onClick={prevMonth} className="p-2 hover:bg-brand-surface rounded-full transition-colors text-brand-primary">
                <ChevronLeft size={20} />
              </button>
              <button onClick={nextMonth} className="p-2 hover:bg-brand-surface rounded-full transition-colors text-brand-primary">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 md:gap-4 mb-8">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-[11px] uppercase tracking-widest text-brand-text-light font-bold mb-2">
                {day}
              </div>
            ))}
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const status = getStatus(day);
              return (
                <div
                  key={day}
                  className={cn(
                    "relative h-12 md:h-20 border border-brand-border flex flex-col items-center justify-center rounded-lg transition-all",
                    status === 'available' && "bg-white text-brand-primary hover:border-brand-accent cursor-pointer",
                    status === 'fully_booked' && "bg-red-50 text-brand-danger overflow-hidden",
                    status === 'on_request' && "bg-amber-50 text-amber-600"
                  )}
                >
                  <span className="text-sm font-medium z-10">{day}</span>
                  {status === 'fully_booked' && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                      <div className="w-full h-[1px] bg-brand-danger rotate-45" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Key */}
          <div className="flex flex-wrap gap-6 justify-center text-[12px] font-body text-brand-text-secondary pt-6 border-t border-brand-border">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-brand-success" /> Available
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-brand-danger" /> Fully Booked
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500" /> On Request
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AvailabilityCalendar;
