import { BRAND, ROOMS } from '../constants';

const Footer = () => {
  return (
    <footer className="bg-brand-primary text-white py-16">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h2 className="font-headings text-[22px] text-brand-accent mb-4">{BRAND.name}</h2>
            <p className="text-brand-text-light text-sm font-body leading-relaxed max-w-xs">
              A home away from home. Boutique accommodation designed for comfort and elegance.
            </p>
          </div>

          {/* Rooms */}
          <div>
            <h3 className="font-body text-sm font-bold uppercase tracking-widest mb-6">Our Accommodations</h3>
            <div className="grid grid-cols-1 gap-2">
              {ROOMS.slice(0, 6).map(room => (
                <span key={room.id} className="text-brand-text-light text-xs font-body hover:text-brand-accent transition-colors cursor-default">
                  {room.name}
                </span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-body text-sm font-bold uppercase tracking-widest mb-6">Contact Us</h3>
            <a
              href={`https://wa.me/${BRAND.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-accent text-white px-6 py-3 rounded-button font-body text-sm hover:opacity-90 transition-opacity"
            >
              Contact on WhatsApp
            </a>
            <p className="mt-8 text-brand-text-light text-xs font-body">
              Site by Tadiwa
            </p>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-brand-text-light text-[11px] font-body uppercase tracking-tighter">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
