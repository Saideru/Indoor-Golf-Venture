import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/golfData';

export const FloatingMessengerButton: React.FC = () => {
  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 group">
      <a
        href={BUSINESS_INFO.facebookMessengerUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2.5 p-3.5 sm:px-5 sm:py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-2xl hover:shadow-blue-600/40 border border-blue-400/30 transition-all duration-300 transform hover:scale-105"
        title={`Chat on Messenger (ID: ${BUSINESS_INFO.messengerId})`}
      >
        <div className="relative">
          <MessageCircle className="w-6 h-6 text-white" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-blue-600 animate-pulse" />
        </div>
        <div className="hidden sm:flex flex-col text-left">
          <span className="font-display font-extrabold text-xs tracking-tight leading-none text-white">
            Chat on Messenger
          </span>
          <span className="text-[10px] text-blue-100 font-medium leading-tight mt-0.5">
            ID: {BUSINESS_INFO.messengerId}
          </span>
        </div>
      </a>
    </div>
  );
};
