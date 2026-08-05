import React from 'react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { BUSINESS_INFO } from '../data/golfData';

interface StickyMobileBarProps {
  onOpenBooking: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ onOpenBooking }) => {
  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-stone-900/95 backdrop-blur-md border-t border-stone-800 p-2 shadow-2xl">
      <div className="grid grid-cols-3 gap-1.5">
        <a
          href={`tel:${BUSINESS_INFO.phoneClean}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold text-[10px] uppercase tracking-wider border border-stone-700 transition-colors"
        >
          <Phone className="w-4 h-4 text-amber-400 mb-0.5" />
          <span>Call</span>
        </a>

        <a
          href={BUSINESS_INFO.facebookMessengerUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px] uppercase tracking-wider transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-white mb-0.5" />
          <span>Messenger</span>
        </a>

        <button
          onClick={onOpenBooking}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-black text-[10px] uppercase tracking-wider shadow-lg shadow-amber-500/20 active:scale-95 transition-all cursor-pointer"
        >
          <Calendar className="w-4 h-4 text-stone-950 mb-0.5" />
          <span>Book</span>
        </button>
      </div>
    </div>
  );
};
