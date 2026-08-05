import React from 'react';
import { Award, Clock, CheckCircle2, Users, Calendar, Sparkles, ChevronRight, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, COACHING_PACKAGES } from '../data/golfData';
import { LOCAL_IMAGES } from '../data/imageAssets';

interface CoachingSectionProps {
  onOpenBooking: (service?: string) => void;
}

export const CoachingSection: React.FC<CoachingSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="coaching" className="py-20 bg-stone-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Professional Golf Instruction</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            Golf Lessons with Coach <span className="text-amber-400">Dan Cruz</span>
          </h2>
          <p className="text-amber-200/90 text-lg font-medium italic">
            "Don't miss the opportunity to take golf classes with a professional coach."
          </p>
        </div>

        {/* Individual Lesson Overview Box */}
        <div className="mt-12 bg-gradient-to-br from-stone-900 via-stone-900 to-emerald-950 rounded-3xl p-6 sm:p-10 border border-emerald-500/30 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Coach Photo Spotlight */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-stone-950 border border-stone-800 shadow-xl group">
              <img
                src={LOCAL_IMAGES.coachingDanCruz}
                alt="Coach Dan Cruz instructing student on golf simulator turf"
                className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 bg-stone-900/90 backdrop-blur-md p-3.5 rounded-xl border border-white/10">
                <p className="font-display font-bold text-white text-sm">Professional Coach Dan Cruz</p>
                <p className="text-xs text-amber-400 font-medium">Head Instructor • Indoor Golf Venture</p>
              </div>
            </div>

            {/* Lesson Facts & Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Single Session Price</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-display text-4xl sm:text-5xl font-black text-amber-400">
                      {BUSINESS_INFO.formattedLessonPrice}
                    </span>
                    <span className="text-sm text-stone-300 font-semibold">/ Per Session</span>
                  </div>
                </div>

                <div className="bg-stone-900/80 px-4 py-2.5 rounded-xl border border-stone-800">
                  <div className="flex items-center gap-2 text-xs text-stone-400 font-semibold">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>Coaching Hours:</span>
                  </div>
                  <span className="font-display font-bold text-white text-sm">{BUSINESS_INFO.coachingHours}</span>
                </div>
              </div>

              {/* What's Included Bullets */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  Every Golf Lesson Includes:
                </h3>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <li className="flex items-start gap-3 p-3.5 rounded-xl bg-stone-950/60 border border-stone-800">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white text-sm font-bold block">Improve Swing Accuracy</strong>
                      <span className="text-xs text-stone-400">Posture, grip, tempo & clubhead path control.</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 p-3.5 rounded-xl bg-stone-950/60 border border-stone-800">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white text-sm font-bold block">1 Hour Personalized Instruction</strong>
                      <span className="text-xs text-stone-400">Dedicated 1-on-1 coaching adapted to your skill level.</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 p-3.5 rounded-xl bg-stone-950/60 border border-stone-800 sm:col-span-2">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-300 text-sm font-bold block">FREE Use of Cutting-Edge Golf Simulator</strong>
                      <span className="text-xs text-stone-300">Simulator bay usage included free during your coaching session.</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Booking Trigger */}
              <div className="pt-2">
                <button
                  onClick={() => onOpenBooking('Single Coaching Session (₱1,500)')}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-stone-950 font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-amber-500/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-stone-950" />
                  <span>Book Single Session with Coach Dan</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Promo Coaching Packages Table / Cards */}
        <div id="pricing" className="mt-20 pt-12 border-t border-stone-800">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
              Exclusive Package Pricing
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
              Promo Coaching Deals
            </h3>
            <p className="text-stone-300 text-sm sm:text-base">
              Save more with multi-session coaching packages. Get bonus sessions and free simulator access with every package!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COACHING_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative rounded-2xl bg-stone-900 border p-6 flex flex-col justify-between transition-all duration-300 shadow-xl ${
                  pkg.id === 'pkg-solo'
                    ? 'border-amber-400 ring-2 ring-amber-400/20 bg-stone-900/90'
                    : 'border-stone-800 hover:border-amber-500/50'
                }`}
              >
                {/* Badge header */}
                {pkg.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 text-[10px] font-black uppercase tracking-wider shadow-md whitespace-nowrap">
                    {pkg.badge}
                  </div>
                )}

                <div className="space-y-4 pt-2">
                  <div>
                    <h4 className="font-display font-extrabold text-xl text-white">{pkg.name}</h4>
                    <p className="text-xs text-stone-400 mt-0.5">{pkg.recommendedFor}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                    <div className="flex justify-between text-xs text-stone-300 font-semibold">
                      <span>Base Sessions:</span>
                      <strong className="text-white">{pkg.sessions} Sessions</strong>
                    </div>
                    <div className="flex justify-between text-xs text-emerald-400 font-bold">
                      <span>Bonus FREE Sessions:</span>
                      <span>+{pkg.bonusSessions} Sessions FREE</span>
                    </div>
                    <div className="pt-2 border-t border-stone-800 flex justify-between text-xs text-amber-300 font-extrabold">
                      <span>Total Lessons:</span>
                      <span>{pkg.totalSessions} Total Sessions</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-stone-400 block font-semibold">Total Package Price</span>
                    <span className="font-display text-3xl font-black text-amber-400">
                      {pkg.formattedPrice}
                    </span>
                  </div>

                  <div className="pt-2 text-xs text-stone-300 space-y-1.5 border-t border-stone-800/80">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>{pkg.pax === 1 ? '1 Student' : `Up to ${pkg.pax} Pax`}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>Coach Dan Cruz Instruction</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span className="font-semibold text-amber-300">Simulator usage included</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => onOpenBooking(`Coaching Package: ${pkg.name} (${pkg.formattedPrice})`)}
                    className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-xs uppercase tracking-wider shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    Choose This Package
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Table Note Footnote from Brief */}
          <div className="mt-8 p-4 rounded-xl bg-stone-900 border border-stone-800 text-center">
            <p className="text-xs sm:text-sm font-bold text-amber-300 flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Note: "Using of simulator is included in the package."</span>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
