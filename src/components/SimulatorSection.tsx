import React, { useState } from 'react';
import { Target, MapPin, Trophy, Globe, Flag, Sparkles, Check, Clock, Calendar, Ticket } from 'lucide-react';
import { SIMULATOR_MODES, VOUCHER_DEALS, BUSINESS_INFO } from '../data/golfData';
import { LOCAL_IMAGES } from '../data/imageAssets';

interface SimulatorSectionProps {
  onOpenBooking: (service?: string) => void;
}

export const SimulatorSection: React.FC<SimulatorSectionProps> = ({ onOpenBooking }) => {
  const [activeModeId, setActiveModeId] = useState('driving-range');

  const getModeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Target': return <Target className="w-5 h-5 text-amber-500" />;
      case 'MapPin': return <MapPin className="w-5 h-5 text-emerald-500" />;
      case 'Trophy': return <Trophy className="w-5 h-5 text-amber-500" />;
      case 'Globe': return <Globe className="w-5 h-5 text-blue-500" />;
      case 'Flag': return <Flag className="w-5 h-5 text-emerald-500" />;
      default: return <Sparkles className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <section id="simulator" className="py-20 bg-stone-900 text-stone-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/60 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Target className="w-4 h-4" />
            <span>State-of-the-Art Golf Technology</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            Cutting-Edge <span className="text-amber-400">Golf Simulator</span> & Lounge
          </h2>
          <p className="text-stone-300 text-base sm:text-lg">
            Experience realistic ball flight telemetry, 18-hole virtual course play, and a relaxing lounge environment inside our General Trias facility.
          </p>
        </div>

        {/* Feature Grid: Technology & Lounge */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mt-12">
          
          {/* Simulator Visual Preview */}
          <div className="relative rounded-2xl overflow-hidden bg-stone-950 border border-stone-800 shadow-xl group">
            <img
              src={LOCAL_IMAGES.heroSimulator}
              alt="Golf simulator showing Driving Range mode"
              className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-90" />
            
            <div className="absolute bottom-0 inset-x-0 p-6 space-y-2">
              <span className="px-3 py-1 rounded bg-amber-500 text-stone-950 font-extrabold text-xs tracking-wider uppercase">
                Featured Course
              </span>
              <h3 className="font-display text-2xl font-bold text-white">
                Stone Mountain Golf & 100+ Virtual Ranges
              </h3>
              <p className="text-xs text-stone-300">
                High-definition projection, impact sensing, and real-time ball trajectory data.
              </p>
            </div>
          </div>

          {/* Lounge & Facility Facility Photo */}
          <div className="relative rounded-2xl overflow-hidden bg-stone-950 border border-stone-800 shadow-xl group">
            <img
              src={LOCAL_IMAGES.loungeRetail}
              alt="Indoor Golf Venture lounge area with plush orange leather sofas and club racks"
              className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-90" />
            
            <div className="absolute bottom-0 inset-x-0 p-6 space-y-2">
              <span className="px-3 py-1 rounded bg-emerald-500 text-stone-950 font-extrabold text-xs tracking-wider uppercase">
                Comfortable Lounge Area
              </span>
              <h3 className="font-display text-2xl font-bold text-white">
                Relaxed Environment & Retail Display
              </h3>
              <p className="text-xs text-stone-300">
                Lounge on our comfortable orange leather sofas while viewing your friends play or exploring our retail wall of Japan golf clubs.
              </p>
            </div>
          </div>

        </div>

        {/* Interactive Simulator Modes Explorer */}
        <div className="mt-16 bg-stone-950 rounded-2xl p-6 sm:p-8 border border-stone-800">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white text-center mb-6">
            Available Simulator Software Modes
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SIMULATOR_MODES.map((mode) => {
              const isSelected = activeModeId === mode.id;
              return (
                <button
                  key={mode.id}
                  onClick={() => setActiveModeId(mode.id)}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500/15 border-amber-500 text-amber-300 shadow-md shadow-amber-500/10'
                      : 'bg-stone-900 border-stone-800 text-stone-300 hover:bg-stone-800 hover:text-white'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-stone-800 w-fit mb-3">
                    {getModeIcon(mode.iconName)}
                  </div>
                  <h4 className="font-display font-bold text-sm text-white">{mode.name}</h4>
                </button>
              );
            })}
          </div>

          {/* Active Mode Details Card */}
          {activeModeId && (
            <div className="mt-6 p-5 rounded-xl bg-stone-900 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fadeIn">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Selected Simulator Mode
                </span>
                <h4 className="font-display text-lg font-bold text-white">
                  {SIMULATOR_MODES.find(m => m.id === activeModeId)?.name}
                </h4>
                <p className="text-xs text-stone-300 max-w-xl">
                  {SIMULATOR_MODES.find(m => m.id === activeModeId)?.description}
                </p>
              </div>

              <button
                onClick={() => onOpenBooking(`Simulator Session - ${SIMULATOR_MODES.find(m => m.id === activeModeId)?.name}`)}
                className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider shadow-md flex-shrink-0"
              >
                Book Simulator Bay
              </button>
            </div>
          )}
        </div>

        {/* Voucher Deals Sub-Section */}
        <div id="vouchers" className="mt-20 pt-12 border-t border-stone-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-7 space-y-3 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Ticket className="w-4 h-4" />
                <span>Bulk Hour Savings</span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-white">
                Simulator Voucher Deals
              </h3>
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                All vouchers are valid and consumable for <strong>6 months</strong>. Perfect for regular golfers and practice routines!
              </p>
              <div className="inline-block px-4 py-1.5 rounded-lg bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-black uppercase tracking-wider">
                ⚠️ ADVANCE BOOKING IS A MUST!
              </div>
            </div>

            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl">
              <img
                src={LOCAL_IMAGES.voucherDealsPoster}
                alt="Indoor Golf Venture Voucher Deals Official Poster"
                className="w-full h-48 sm:h-60 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VOUCHER_DEALS.map((voucher) => (
              <div
                key={voucher.id}
                className="relative rounded-2xl bg-gradient-to-b from-stone-900 to-stone-950 p-6 border border-amber-500/30 hover:border-amber-400 transition-all shadow-xl space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded bg-stone-800 text-amber-400 font-extrabold text-xs">
                      {voucher.hours} Hours
                    </span>
                    <span className="text-xs text-stone-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      Valid {voucher.validity}
                    </span>
                  </div>

                  <div className="pt-2">
                    <span className="font-display text-4xl font-extrabold text-white">
                      {voucher.formattedPrice}
                    </span>
                    <p className="text-xs text-stone-400 mt-1">
                      Consumable simulator hours across 6 months
                    </p>
                  </div>

                  <p className="text-xs text-amber-200/80 font-medium italic bg-amber-950/40 p-2.5 rounded-lg border border-amber-500/20">
                    "{voucher.tagline}"
                  </p>
                </div>

                <button
                  onClick={() => onOpenBooking(`Voucher Deal (${voucher.hours} Hours - ${voucher.formattedPrice})`)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
                >
                  Inquire & Purchase Voucher
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
