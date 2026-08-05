import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../data/golfData';
import { LOCAL_IMAGES } from '../data/imageAssets';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800 pt-16 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Col 1: Brand Lockup */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1 overflow-hidden border border-amber-500/30">
                <img
                  src={LOCAL_IMAGES.logo}
                  alt="Indoor Golf Venture Logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-display font-black text-xl text-white tracking-tight">
                  INDOOR GOLF <span className="text-amber-500">VENTURE</span>
                </span>
                <p className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">
                  {BUSINESS_INFO.tagline}
                </p>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              General Trias' premier indoor golf hub offering state-of-the-art golf simulators, professional golf lessons with Coach Dan Cruz, and authentic Japan Pasabuy golf club equipment.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.facebookMessengerUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-stone-900 hover:bg-blue-600 text-stone-300 hover:text-white transition-colors"
                aria-label="Facebook Messenger"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="p-2.5 rounded-xl bg-stone-900 hover:bg-amber-500 text-stone-300 hover:text-stone-950 transition-colors"
                aria-label="Phone Call"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="p-2.5 rounded-xl bg-stone-900 hover:bg-emerald-600 text-stone-300 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-white text-sm">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#simulator" className="hover:text-amber-400 transition-colors">Golf Simulator Bay</a></li>
              <li><a href="#coaching" className="hover:text-amber-400 transition-colors">Coaching with Coach Dan Cruz</a></li>
              <li><a href="#pricing" className="hover:text-amber-400 transition-colors">Promo Coaching Packages</a></li>
              <li><a href="#pasabuy" className="hover:text-amber-400 transition-colors">Golf Sets & Pasabuy Japan</a></li>
              <li><a href="#vouchers" className="hover:text-amber-400 transition-colors">Simulator Vouchers (6 Mo)</a></li>
              <li><a href="#location" className="hover:text-amber-400 transition-colors">Location & Hours</a></li>
            </ul>
          </div>

          {/* Col 3: Business Facts (NAP) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-display font-bold text-white text-sm">Location & Contact</h4>
            <div className="space-y-2 text-xs">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.addressDetail}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneClean}`} className="hover:text-white font-semibold">
                  {BUSINESS_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white">
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2 pt-1 text-[11px] text-stone-400">
                <Clock className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>Coaching: 9:00 AM – 4:00 PM Daily</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Indoor Golf Venture. All Rights Reserved.</p>
          <p className="flex items-center gap-1 text-stone-400">
            <span>Powered by</span>
            <strong className="text-amber-400 font-bold">Jay & Markizzshyne</strong>
          </p>
        </div>

      </div>
    </footer>
  );
};
