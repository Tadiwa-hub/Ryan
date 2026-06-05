import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND } from '../constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Rooms', href: '#rooms' },
    { name: 'Gallery', href: '#gallery' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-brand-border z-50 flex items-center justify-between px-6 md:px-12">
      <Link to="/" className="font-headings text-[20px] text-brand-primary font-medium">
        {BRAND.name}
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-brand-text-secondary hover:text-brand-primary transition-colors font-body text-sm"
          >
            {link.name}
          </a>
        ))}
        <a href="#book" className="btn-gold">
          Book Now
        </a>
      </div>

      {/* Mobile Toggle */}
      <button className="md:hidden text-brand-primary" onClick={() => setIsOpen(true)}>
        <Menu size={24} />
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-white z-[60] flex flex-col items-center justify-center gap-8">
          <button className="absolute top-6 right-6 text-brand-primary" onClick={() => setIsOpen(false)}>
            <X size={28} />
          </button>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-headings text-3xl text-brand-primary"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setIsOpen(false)}
            className="btn-gold text-lg px-12 py-4"
          >
            Book Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
