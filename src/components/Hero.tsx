import { BRAND } from '../constants';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/Images/Holiday Home/WhatsApp Image 2026-06-04 at 16.24.46.jpeg"
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-6 md:px-12 z-10">
        <div className="max-w-2xl text-left md:text-left">
          <p className="text-brand-accent text-[11px] uppercase tracking-[0.2em] font-body mb-4 animate-fade-in">
            WELCOME TO
          </p>
          <h1 className="font-headings text-5xl md:text-7xl text-white font-light leading-tight mb-6">
            {BRAND.name}
          </h1>
          <p className="text-white/70 text-lg font-body leading-relaxed mb-10 max-w-lg">
            Comfort, warmth and a home away from home in every stay. Experience boutique luxury in the heart of the city.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#rooms" className="bg-white text-brand-primary px-8 py-3 rounded-button font-body text-center transition-all hover:bg-white/90">
              View Rooms
            </a>
            <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-outline-gold px-8 py-3 text-white border-white hover:bg-white hover:text-brand-primary">
              Book on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
