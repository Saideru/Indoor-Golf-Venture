import React, { useState, useMemo } from 'react';
import { ShoppingBag, Plane, ArrowRight, Search, Filter, MessageCircle, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';
import { GOLF_SETS, PASABUY_CATEGORIES, BUSINESS_INFO } from '../data/golfData';
import { LOCAL_IMAGES } from '../data/imageAssets';
import { GolfSet } from '../types';

interface PasabuyShopSectionProps {
  onOpenBooking: (service?: string) => void;
}

export const PasabuyShopSection: React.FC<PasabuyShopSectionProps> = ({ onOpenBooking }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'low-high' | 'high-low' | 'default'>('default');

  const brands = ['All', 'Callaway', 'Honma', 'TaylorMade', 'Ping', 'Yonex'];

  const filteredSets = useMemo(() => {
    return GOLF_SETS.filter((set) => {
      const matchesSearch =
        set.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        set.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        set.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesBrand = selectedBrand === 'All' || set.brand.toLowerCase() === selectedBrand.toLowerCase();

      return matchesSearch && matchesBrand;
    }).sort((a, b) => {
      if (sortOrder === 'low-high') return a.price - b.price;
      if (sortOrder === 'high-low') return b.price - a.price;
      return 0;
    });
  }, [searchQuery, selectedBrand, sortOrder]);

  return (
    <section id="pasabuy" className="py-20 bg-[#f8f6f0] text-stone-900 relative">
      
      {/* Japan - PH Graphic Theme Background Accent */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Card Header */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-950 via-stone-900 to-emerald-900 text-white p-8 sm:p-12 shadow-2xl border border-stone-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Plane className="w-4 h-4" />
                <span>Personal Shopper & Import Service</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
                PASABUY Golf Items{' '}
                <span className="block text-amber-400 font-normal text-2xl sm:text-3xl mt-1">
                  Japan ➔ Philippines
                </span>
              </h2>

              <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                We source brand new and authentic pre-owned golf equipment directly from Japan pro shops. High quality irons, wedges, putters, driver heads, and complete golf sets delivered to Cavite and nationwide!
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="px-3 py-1 rounded-md bg-stone-800 text-stone-200 text-xs font-semibold">Titleist</span>
                <span className="px-3 py-1 rounded-md bg-stone-800 text-stone-200 text-xs font-semibold">Ping</span>
                <span className="px-3 py-1 rounded-md bg-stone-800 text-stone-200 text-xs font-semibold">Scotty Cameron</span>
                <span className="px-3 py-1 rounded-md bg-stone-800 text-stone-200 text-xs font-semibold">Callaway</span>
                <span className="px-3 py-1 rounded-md bg-stone-800 text-stone-200 text-xs font-semibold">TaylorMade</span>
                <span className="px-3 py-1 rounded-md bg-stone-800 text-stone-200 text-xs font-semibold">Honma</span>
              </div>
            </div>

            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-white/20 shadow-lg">
              <img
                src={LOCAL_IMAGES.pasabuyBanner}
                alt="Japan Pasabuy Golf equipment display with Titleist and Scotty Cameron clubs"
                className="w-full h-64 sm:h-80 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

          </div>
        </div>

        {/* Pasabuy Categories (Section 2D) */}
        <div className="mt-16">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900">
              Browse Pasabuy Categories
            </h3>
            <p className="text-stone-600 text-sm">
              Handpicked categories imported directly from Japanese retail racks and pro shop inventory.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PASABUY_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="h-32 rounded-xl overflow-hidden bg-stone-100">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      Japan Sourced
                    </span>
                    <h4 className="font-display font-bold text-lg text-stone-900 mt-1">{cat.title}</h4>
                    <p className="text-xs text-stone-500 line-clamp-2 mt-1">{cat.description}</p>
                  </div>
                </div>

                <button
                  onClick={() => onOpenBooking(`Pasabuy Request: ${cat.title}`)}
                  className="mt-4 w-full py-2 px-3 rounded-lg bg-stone-900 hover:bg-emerald-900 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Inquire {cat.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Golf Sets Inventory Grid (Section 2C) */}
        <div className="mt-20 pt-12 border-t border-stone-300">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                In-Store & Pasabuy Inventory
              </span>
              <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-stone-900 mt-2">
                Available Golf Sets For Sale
              </h3>
              <p className="text-stone-600 text-sm mt-1">
                Prices in Philippine Pesos (Php) — exact models as featured on our flyers.
              </p>
            </div>

            {/* Filter and Controls Bar */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Search input */}
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search sets or brands..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 text-xs rounded-xl bg-white border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-stone-900 w-48 sm:w-56"
                />
              </div>

              {/* Brand Selector */}
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="py-2 px-3 text-xs rounded-xl bg-white border border-stone-300 text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>Brand: {b}</option>
                ))}
              </select>

              {/* Price Sort Order */}
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="py-2 px-3 text-xs rounded-xl bg-white border border-stone-300 text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
              >
                <option value="default">Sort by Price</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Sets Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredSets.map((set) => (
              <div
                key={set.id}
                className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="relative h-52 bg-stone-100 overflow-hidden">
                  <img
                    src={set.image}
                    alt={set.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />

                  {set.badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-amber-500 text-stone-950 font-extrabold text-[10px] uppercase tracking-wider shadow">
                      {set.badge}
                    </span>
                  )}

                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-stone-900/80 backdrop-blur-sm text-stone-200 text-[11px] font-semibold">
                    {set.brand}
                  </span>
                </div>

                <div className="p-5 space-y-3 flex-grow">
                  <div>
                    <h4 className="font-display font-extrabold text-lg text-stone-900 line-clamp-1">{set.name}</h4>
                    <p className="text-xs text-stone-500 line-clamp-2 mt-1">{set.description}</p>
                  </div>

                  <div className="space-y-1 pt-1">
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Key Included Items</span>
                    <ul className="text-xs text-stone-700 space-y-1">
                      {set.includes.slice(0, 3).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-1.5 truncate">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 flex-shrink-0"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-stone-100 mt-2 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-stone-500 font-semibold">Price:</span>
                    <span className="font-display font-black text-2xl text-emerald-800">
                      {set.formattedPrice}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onOpenBooking(`Golf Set Inquiry: ${set.name} (${set.formattedPrice})`)}
                      className="py-2.5 px-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer text-center"
                    >
                      Inquire
                    </button>

                    <a
                      href={BUSINESS_INFO.facebookMessengerUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="py-2.5 px-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-amber-400" />
                      <span>Messenger</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredSets.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-stone-200">
              <p className="text-stone-500 text-sm font-semibold">No golf sets match your search filter.</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedBrand('All'); setSortOrder('default'); }}
                className="mt-3 px-4 py-2 rounded-lg bg-emerald-800 text-white text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* How Pasabuy Works Process Overview */}
        <div className="mt-16 bg-white rounded-3xl p-8 border border-stone-200 shadow-sm">
          <h3 className="font-display text-xl font-bold text-stone-900 text-center mb-6">
            How Pasabuy (Japan to PH Sourcing) Works
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-center space-y-2">
              <span className="w-8 h-8 rounded-full bg-emerald-800 text-white font-black text-sm flex items-center justify-center mx-auto">1</span>
              <h4 className="font-bold text-stone-900 text-sm">Choose or Request Equipment</h4>
              <p className="text-xs text-stone-600">Select from our available in-store sets or message us your specific club preferences.</p>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-center space-y-2">
              <span className="w-8 h-8 rounded-full bg-emerald-800 text-white font-black text-sm flex items-center justify-center mx-auto">2</span>
              <h4 className="font-bold text-stone-900 text-sm">Handpicked in Japan</h4>
              <p className="text-xs text-stone-600">Our personal buyers inspect authentic Japan pro shop inventory and prepare air/sea freight.</p>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-center space-y-2">
              <span className="w-8 h-8 rounded-full bg-emerald-800 text-white font-black text-sm flex items-center justify-center mx-auto">3</span>
              <h4 className="font-bold text-stone-900 text-sm">Pick up or Nationwide Delivery</h4>
              <p className="text-xs text-stone-600">Pick up directly at our General Trias facility or receive insured courier shipping.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
