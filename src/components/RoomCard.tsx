import { ArrowRight, Heart } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface RoomCardProps {
  room: {
    id: string;
    name: string;
    price: number;
    label: string;
    desc: string;
    images: string[];
    isHoneymoon?: boolean;
    isNew?: boolean;
    isFullWidth?: boolean;
    isComplimentary?: boolean;
    capacity?: number;
  };
  onSelectRoom?: (roomId: string) => void;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, onSelectRoom }) => {
  return (
    <div
      className={cn(
        "card overflow-hidden group flex flex-col",
        room.isFullWidth && "md:col-span-2 lg:col-span-3",
        room.isComplimentary && "bg-brand-accent/5 border-brand-accent/20"
      )}
    >
      {/* Image Layout */}
      {room.images.length === 1 ? (
        <div className={cn("w-full relative overflow-hidden", room.isFullWidth ? "aspect-[21/9]" : "aspect-[16/10]")}>
          <img
            src={room.images[0]}
            alt={room.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {room.isHoneymoon && (
            <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-sm text-brand-danger z-10">
              <Heart size={16} fill="currentColor" />
            </div>
          )}
          {room.isNew && (
            <div className="absolute top-4 left-4 bg-brand-accent text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase z-10">
              NEW
            </div>
          )}
        </div>
      ) : (
        <div className={cn("grid gap-1 grid-cols-4", room.isFullWidth ? "aspect-[21/9]" : "aspect-[16/10]")}>
          {/* Large Main Image */}
          <div className="col-span-3 h-full relative overflow-hidden">
            <img
              src={room.images[0]}
              alt={room.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {room.isHoneymoon && (
              <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-sm text-brand-danger z-10">
                <Heart size={16} fill="currentColor" />
              </div>
            )}
            {room.isNew && (
              <div className="absolute top-4 left-4 bg-brand-accent text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase z-10">
                NEW
              </div>
            )}
          </div>
          
          {/* Three Small Images on the Right */}
          <div className="col-span-1 grid grid-rows-3 gap-1 h-full">
            {room.images.slice(1, 4).map((img, i) => (
              <div key={i} className="h-full overflow-hidden">
                <img
                  src={img}
                  alt={`${room.name} view ${i + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
            {/* Fallback if less than 4 images */}
            {room.images.length < 4 && Array.from({ length: 4 - room.images.length }).map((_, i) => (
              <div key={`fallback-${i}`} className="h-full bg-brand-surface" />
            ))}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-brand-accent text-[10px] uppercase tracking-widest font-body mb-2">
          {room.label}
        </p>
        <h3 className="font-headings text-[20px] font-bold text-brand-primary mb-3 leading-tight">
          {room.name}
        </h3>
        <p className="text-brand-text-secondary text-[13px] font-body mb-6 leading-relaxed flex-grow">
          {room.desc}
        </p>

        {/* Divider */}
        <div className="h-px w-full bg-brand-border mb-6" />

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto">
          <div>
            <p className="font-headings text-[24px] font-bold text-brand-accent leading-none">
              {room.isComplimentary ? "Included" : `$${room.price}`}
            </p>
            <p className="text-brand-text-light text-[11px] font-body mt-1 uppercase tracking-tighter">
              {room.isComplimentary ? "with your stay" : "per night"}
            </p>
          </div>

          {!room.isComplimentary ? (
            <a
              href="#book"
              onClick={() => onSelectRoom?.(room.id)}
              className="flex items-center gap-2 bg-brand-primary text-white px-4 py-2 rounded-md text-[13px] font-body transition-colors hover:bg-brand-accent"
            >
              Book Now <ArrowRight size={14} />
            </a>
          ) : (
            <div className="text-brand-success flex items-center gap-1 text-[13px] font-medium uppercase tracking-wider">
              Included ✓
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
