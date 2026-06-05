import RoomCard from './RoomCard';
import { ROOMS } from '../constants';

interface RoomsSectionProps {
  onSelectRoom: (roomId: string) => void;
}

const RoomsSection: React.FC<RoomsSectionProps> = ({ onSelectRoom }) => {
  return (
    <section id="rooms" className="py-24 bg-brand-white scroll-mt-16">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-brand-accent text-[11px] uppercase tracking-[0.2em] font-body mb-4">
            ACCOMMODATIONS
          </p>
          <h2 className="font-headings text-[42px] text-brand-primary mb-6 leading-tight">
            Find Your Perfect Room
          </h2>
          <p className="text-brand-text-secondary text-[15px] font-body leading-relaxed">
            From intimate studios to spacious holiday homes. Something for every traveller.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROOMS.map((room) => (
            <RoomCard key={room.id} room={room} onSelectRoom={onSelectRoom} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomsSection;
