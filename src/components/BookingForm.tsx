import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ROOMS, BRAND } from '../constants';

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

interface BookingFormProps {
  selectedRoomId?: string;
}

const BookingForm: React.FC<BookingFormProps> = ({ selectedRoomId }) => {
  const bookableRooms = ROOMS.filter(r => !r.isComplimentary);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    room: bookableRooms[0].id,
    checkIn: '',
    checkOut: '',
    guests: 1,
    requests: '',
  });

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [availability, setAvailability] = useState<AvailabilityRecord[]>([]);

  useEffect(() => {
    if (selectedRoomId) {
      setFormData(prev => ({ ...prev, room: selectedRoomId }));
    }
  }, [selectedRoomId]);

  useEffect(() => {
    const fetchAvailability = async () => {
      const month = `${calendarDate.getFullYear()}-${String(calendarDate.getMonth() + 1).padStart(2, '0')}`;
      try {
        const res = await fetch(`/api/availability?room=${formData.room}&month=${month}`);
        const data = await res.json();
        setAvailability(data);
      } catch (e) {
        console.error("Failed to fetch availability", e);
        setAvailability([]); // fallback
      }
    };

    if (isCalendarOpen) {
      fetchAvailability();
    }
  }, [formData.room, calendarDate, isCalendarOpen]);

  const getStatus = (day: number) => {
    const dateStr = `${calendarDate.getFullYear()}-${String(calendarDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    if (!Array.isArray(availability)) return 'available';
    const record = availability.find(a => a.date === dateStr);
    return record ? record.status : 'available';
  };

  const handleDateClick = (dateStr: string) => {
    if (!formData.checkIn || (formData.checkIn && formData.checkOut)) {
      setFormData(prev => ({ ...prev, checkIn: dateStr, checkOut: '' }));
    } else {
      if (dateStr <= formData.checkIn) {
        setFormData(prev => ({ ...prev, checkIn: dateStr, checkOut: '' }));
      } else {
        setFormData(prev => ({ ...prev, checkOut: dateStr }));
        setIsCalendarOpen(false);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const roomName = ROOMS.find(r => r.id === formData.room)?.name || formData.room;

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          room_id: formData.room,
          room_name: roomName,
          client_name: formData.name,
          client_phone: formData.phone,
          check_in: formData.checkIn,
          check_out: formData.checkOut,
          num_guests: formData.guests,
          special_requests: formData.requests,
        }),
      });

      if (res.ok) {
        const message = `Hello Ryan's Guest House! 
I would like to book ${roomName}.
Check-in: ${formData.checkIn} Check-out: ${formData.checkOut}
Guests: ${formData.guests}
Name: ${formData.name} Phone: ${formData.phone}
Special requests: ${formData.requests}`;

        window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
      }
    } catch (e) {
      console.error("Booking failed", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="book" className="py-24 bg-brand-white scroll-mt-16">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-[540px] mx-auto bg-white rounded-card shadow-card p-8 md:p-12 border border-brand-border">
          <h2 className="font-headings text-[32px] text-brand-primary text-center mb-8">Reserve Your Room</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Full Name</label>
              <input
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4 focus:outline-none focus:border-brand-accent transition-colors"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Phone Number</label>
              <input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+263..."
                className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4 focus:outline-none focus:border-brand-accent transition-colors"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Select Room</label>
              <select
                name="room"
                value={formData.room}
                onChange={handleChange}
                className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4 focus:outline-none focus:border-brand-accent transition-colors"
              >
                {bookableRooms.map(room => (
                  <option key={room.id} value={room.id}>{room.name} — ${room.price}/night</option>
                ))}
              </select>
            </div>

            {/* Custom Date Picker Fields */}
            <div className="relative z-30">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Check-in</label>
                  <button
                    type="button"
                    onClick={() => setIsCalendarOpen(true)}
                    className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4 flex items-center justify-between text-left focus:outline-none focus:border-brand-accent transition-colors"
                  >
                    <span className={formData.checkIn ? "text-brand-primary text-sm font-body" : "text-brand-text-light text-sm font-body"}>
                      {formData.checkIn || "Select date"}
                    </span>
                    <CalendarIcon size={16} className="text-brand-text-light" />
                  </button>
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Check-out</label>
                  <button
                    type="button"
                    onClick={() => setIsCalendarOpen(true)}
                    className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4 flex items-center justify-between text-left focus:outline-none focus:border-brand-accent transition-colors"
                  >
                    <span className={formData.checkOut ? "text-brand-primary text-sm font-body" : "text-brand-text-light text-sm font-body"}>
                      {formData.checkOut || "Select date"}
                    </span>
                    <CalendarIcon size={16} className="text-brand-text-light" />
                  </button>
                </div>
              </div>

              {/* Outside click handler underlay */}
              {isCalendarOpen && (
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setIsCalendarOpen(false)}
                />
              )}

              {/* Compact Date Picker Popover */}
              {isCalendarOpen && (
                <div className="absolute top-[82px] left-0 right-0 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 w-full max-w-[280px] bg-white border border-brand-border rounded-card shadow-card-hover p-3 z-20 animate-fade-in mx-auto">
                  {/* Popover Header */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-headings text-[14px] font-bold text-brand-primary">
                      {calendarDate.toLocaleString('default', { month: 'long' })} {calendarDate.getFullYear()}
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1))}
                        className="p-1 hover:bg-brand-surface rounded text-brand-primary text-brand-primary border-none"
                      >
                        <ChevronLeft size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1))}
                        className="p-1 hover:bg-brand-surface rounded text-brand-primary text-brand-primary border-none"
                      >
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Calendar Days Grid */}
                  <div className="grid grid-cols-7 gap-0.5 text-center mb-3">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                      <span key={`${day}-${idx}`} className="text-[9px] uppercase font-bold text-brand-text-light py-0.5">
                        {day}
                      </span>
                    ))}
                    {/* Empty Slots */}
                    {Array.from({ length: new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1).getDay() }).map((_, i) => (
                      <div key={`empty-${i}`} />
                    ))}
                    {/* Days */}
                    {Array.from({ length: new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 0).getDate() }).map((_, i) => {
                      const day = i + 1;
                      const dateStr = `${calendarDate.getFullYear()}-${String(calendarDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                      const status = getStatus(day);
                      const isPast = new Date(dateStr) < new Date(new Date().setHours(0,0,0,0));
                      
                      const isSelectedCheckIn = formData.checkIn === dateStr;
                      const isSelectedCheckOut = formData.checkOut === dateStr;
                      const isInRange = formData.checkIn && formData.checkOut && dateStr > formData.checkIn && dateStr < formData.checkOut;

                      const isBooked = status === 'fully_booked' || isPast;

                      return (
                        <button
                          key={day}
                          type="button"
                          disabled={isBooked}
                          onClick={() => handleDateClick(dateStr)}
                          className={cn(
                            "h-7 text-[10px] rounded flex items-center justify-center font-medium transition-all border-none cursor-pointer",
                            isBooked && "bg-red-50 text-red-300 cursor-not-allowed",
                            status === 'on_request' && "bg-amber-50 text-amber-600 hover:bg-amber-100",
                            status === 'available' && !isSelectedCheckIn && !isSelectedCheckOut && "bg-white text-brand-primary hover:bg-brand-surface",
                            (isSelectedCheckIn || isSelectedCheckOut) && "bg-brand-accent text-white font-bold",
                            isInRange && "bg-brand-accent/20 text-brand-primary"
                          )}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>

                  {/* Actions & Summary */}
                  <div className="flex justify-between items-center pt-2 border-t border-brand-border text-[10px]">
                    <span className="text-brand-text-secondary line-clamp-1 font-body">
                      {formData.checkIn ? `${formData.checkIn.substring(5)}` : "Start"} 
                      {formData.checkOut ? ` to ${formData.checkOut.substring(5)}` : ""}
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setFormData(prev => ({ ...prev, checkIn: '', checkOut: '' }));
                        }}
                        className="text-brand-danger hover:underline px-1 py-0.5 border-none bg-transparent cursor-pointer font-body text-[10px]"
                      >
                        Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsCalendarOpen(false)}
                        className="bg-brand-primary text-white px-2 py-0.5 rounded hover:bg-brand-accent transition-colors border-none cursor-pointer font-body text-[10px]"
                      >
                        OK
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Number of Guests</label>
              <input
                required
                type="number"
                min="1"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="w-full h-[50px] bg-brand-surface border border-brand-border rounded-lg px-4 focus:outline-none focus:border-brand-accent transition-colors"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-brand-primary mb-2 uppercase tracking-wider">Special Requests</label>
              <textarea
                name="requests"
                value={formData.requests}
                onChange={handleChange}
                rows={4}
                placeholder="Any dietary requirements or special occasions?"
                className="w-full bg-brand-surface border border-brand-border rounded-lg p-4 focus:outline-none focus:border-brand-accent transition-colors"
              />
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full h-[52px] bg-brand-accent text-white font-body font-semibold rounded-lg transition-all hover:bg-[#B8935A] disabled:opacity-50"
            >
              {loading ? "Processing..." : "Send Booking Request on WhatsApp →"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
