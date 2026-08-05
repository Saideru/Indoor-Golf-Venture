import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Calendar, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/golfData';
import { LOCAL_IMAGES } from '../data/imageAssets';

interface HeaderProps {
  onOpenBooking: (service?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Simulator', href: '#simulator' },
    { name: 'Coaching', href: '#coaching' },
    { name: 'Packages & Pricing', href: '#pricing' },
    { name: 'Shop (Pasabuy)', href: '#pasabuy' },
    { name: 'Vouchers', href: '#vouchers' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-stone-900/95 backdrop-blur-md py-3 shadow-xl border-b border-stone-800'
          : 'bg-stone-950/80 backdrop-blur-sm py-4 border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Lockup */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-white p-1 shadow-md border border-amber-500/30 group-hover:border-amber-400 transition-colors">
              <img
                src={LOCAL_IMAGES.logo}
                alt="Indoor Golf Venture Logo"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-amber-400 transition-colors">
                  INDOOR GOLF
                </span>
                <span className="font-display font-black text-lg sm:text-xl text-amber-500">
                  VENTURE
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-stone-400 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                {BUSINESS_INFO.tagline}
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-2 text-xs xl:text-sm font-medium text-stone-300 hover:text-amber-400 rounded-lg hover:bg-white/5 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={BUSINESS_INFO.facebookMessengerUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-md transition-all"
              title={`Messenger ID: ${BUSINESS_INFO.messengerId}`}
            >
              <MessageCircle className="w-4 h-4 text-white" />
              <span>Messenger</span>
            </a>

            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="hidden lg:flex items-center gap-2 px-3 py-2 text-xs font-semibold text-stone-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg border border-stone-700/60 transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>

            <button
              onClick={() => onOpenBooking()}
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-stone-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow-lg shadow-amber-500/20 active:scale-95 transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-stone-950" />
              <span>Book Session</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => onOpenBooking()}
              className="px-3 py-1.5 text-xs font-bold text-stone-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-sm"
            >
              Book
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-300 hover:text-white rounded-lg bg-white/5 border border-stone-800"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-stone-900 border-b border-stone-800 px-4 pt-3 pb-6 space-y-3 mt-3 animate-fadeIn">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-stone-200 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-stone-800 space-y-2.5">
            <div className="flex items-center gap-2 text-xs text-stone-400 px-3">
              <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
              <span>General Trias, Cavite (Beside Uno Fuel)</span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-stone-200 bg-stone-800 rounded-lg border border-stone-700"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>Call Now</span>
              </a>

              <a
                href={BUSINESS_INFO.facebookMessengerUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Messenger</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
