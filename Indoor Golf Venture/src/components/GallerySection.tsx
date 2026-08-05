import React, { useState } from 'react';
import { Camera, Eye, X, ZoomIn } from 'lucide-react';
import { LOCAL_IMAGES } from '../data/imageAssets';

export const GallerySection: React.FC = () => {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const galleryItems = [
    {
      title: 'High-Tech Simulator Bay',
      category: 'Facility',
      src: LOCAL_IMAGES.heroSimulator,
      caption: 'Projector screen displaying driving range telemetry and virtual courses.'
    },
    {
      title: 'Coaching with Coach Dan Cruz',
      category: 'Coaching',
      src: LOCAL_IMAGES.coachingDanCruz,
      caption: 'Personalized 1-on-1 instruction for swing accuracy and stance control.'
    },
    {
      title: 'Orange Sofas & Lounge Retail Wall',
      category: 'Lounge',
      src: LOCAL_IMAGES.loungeRetail,
      caption: 'Comfortable seating area with golf club display racks and open view of the simulator.'
    },
    {
      title: 'Pasabuy Japan Golf Inventory',
      category: 'Pasabuy',
      src: LOCAL_IMAGES.pasabuyBanner,
      caption: 'Authentic imported Titleist, Ping, and Scotty Cameron clubs from Japan.'
    },
    {
      title: 'Japanese Club Sets & Caddy Bags',
      category: 'Inventory',
      src: LOCAL_IMAGES.callawayWarbird,
      caption: 'Complete golf set options with caddy bags for beginners and advanced players.'
    },
    {
      title: 'Special Hourly Voucher Deals',
      category: 'Promo',
      src: LOCAL_IMAGES.voucherDealsPoster,
      caption: 'Discounts on 10hr, 20hr, and 25hr simulator practice vouchers.'
    }
  ];

  return (
    <section className="py-20 bg-stone-900 text-stone-100 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <Camera className="w-4 h-4" />
            <span>Facility & Equipment Showcase</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Indoor Golf Venture <span className="text-amber-400">Gallery</span>
          </h2>
          <p className="text-stone-300 text-sm sm:text-base">
            Take a look inside our General Trias facility, coaching in progress, and featured golf equipment inventory.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setActiveImage(item.src)}
              className="relative rounded-2xl overflow-hidden bg-stone-950 border border-stone-800 shadow-lg group cursor-pointer h-64"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <span className="self-end px-2.5 py-1 rounded bg-stone-900/80 text-amber-400 font-bold text-[10px] uppercase tracking-wider border border-white/10">
                  {item.category}
                </span>

                <div>
                  <h3 className="font-display font-bold text-white text-lg flex items-center justify-between">
                    <span>{item.title}</span>
                    <ZoomIn className="w-4 h-4 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-xs text-stone-300 mt-1 line-clamp-2">{item.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setActiveImage(null)}
        >
          <div className="relative max-w-4xl w-full bg-stone-900 rounded-2xl overflow-hidden border border-stone-800 shadow-2xl">
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-stone-950 text-white hover:text-amber-400 z-10"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={activeImage}
              alt="Expanded view"
              className="w-full max-h-[80vh] object-contain bg-black"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </section>
  );
};
