import React from 'react';
import { Calendar, MessageCircle, Phone, Award, ShieldCheck, Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/golfData';
import { LOCAL_IMAGES } from '../data/imageAssets';

interface HeroProps {
  onOpenBooking: (service?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 bg-stone-950 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Copy Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Pill Tagline */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-semibold tracking-wide">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Premier Indoor Golf Hub in General Trias, Cavite</span>
            </div>

            {/* Main Headline from Brief */}
            <h1 className="font-display text-3xl sm:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
              Take Golf Lessons With a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">
                Professional Coach
              </span>
            </h1>

            {/* Subheadline covering 3 pillars */}
            <p className="text-stone-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Elevate your game at <strong className="text-white">Indoor Golf Venture</strong>. Experience cutting-edge simulator software, 1-on-1 swing lessons with <strong className="text-amber-400">Coach Dan Cruz</strong>, and authentic Japan-to-PH <strong className="text-white">Pasabuy golf sets</strong>.
            </p>

            {/* Key Value Points Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-stone-900/80 border border-stone-800 text-stone-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-semibold">₱1,500 / Session Coaching</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-stone-900/80 border border-stone-800 text-stone-200">
                <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-semibold">FREE Simulator with Lesson</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-stone-900/80 border border-stone-800 text-stone-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-semibold">Japan Imported Golf Sets</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-4">
              <button
                onClick={() => onOpenBooking('Golf Coaching / Lesson')}
                className="flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-base font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow-lg shadow-amber-500/20 active:scale-95 transition-all cursor-pointer"
              >
                <Calendar className="w-5 h-5 text-stone-950" />
                <span>Book Coaching Session</span>
                <ChevronRight className="w-4 h-4 text-stone-950" />
              </button>

              <a
                href={BUSINESS_INFO.facebookMessengerUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-600/20 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Message on Messenger</span>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="flex items-center justify-center gap-2.5 px-5 py-4 text-sm font-semibold text-stone-300 hover:text-white bg-stone-900 hover:bg-stone-800 rounded-xl border border-stone-800 transition-all"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
            </div>

            {/* Sub-note Location */}
            <p className="text-xs text-stone-400 pt-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Beside Uno Fuel, Manggahan Governor's Ave., General Trias, Cavite</span>
            </p>
          </div>

          {/* Hero Visual Card Column */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden bg-stone-900 border border-stone-800 shadow-2xl group">
              {/* Simulator Bay Photo */}
              <div className="relative h-72 sm:h-96 w-full">
                <img
                  src={LOCAL_IMAGES.heroSimulator}
                  alt="Indoor Golf Simulator Screen showing Stone Mountain Golf"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
              </div>

              {/* Card Floating Overlay Content */}
              <div className="absolute bottom-0 inset-x-0 p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                    Cutting-Edge Technology
                  </span>
                  <span className="text-xs font-semibold text-amber-400 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    <span>Coach Dan Cruz</span>
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-xl font-bold text-white">
                    8 Play & Practice Modes
                  </h3>
                  <p className="text-xs text-stone-300">
                    Driving Range • Online Match • Stroke Play • Putt-Putt • Course Mode (e.g. Stone Mountain)
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-white/10 text-xs text-stone-300">
                  <span>Coaching Hours: <strong>9am – 4pm</strong></span>
                  <button
                    onClick={() => onOpenBooking('Simulator Session')}
                    className="text-amber-400 font-bold hover:underline flex items-center gap-1"
                  >
                    <span>Reserve Bay</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
