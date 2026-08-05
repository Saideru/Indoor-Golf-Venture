import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SimulatorSection } from './components/SimulatorSection';
import { CoachingSection } from './components/CoachingSection';
import { PasabuyShopSection } from './components/PasabuyShopSection';
import { GallerySection } from './components/GallerySection';
import { LocationContactSection } from './components/LocationContactSection';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { FloatingMessengerButton } from './components/FloatingMessengerButton';
import { BookingModal } from './components/BookingModal';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string>('Golf Coaching / Lesson');

  const handleOpenBooking = (service?: string) => {
    if (service) {
      setPrefilledService(service);
    } else {
      setPrefilledService('Golf Coaching / Lesson');
    }
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-stone-900 font-sans flex flex-col">
      {/* Sticky Header */}
      <Header onOpenBooking={handleOpenBooking} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero onOpenBooking={handleOpenBooking} />
        <SimulatorSection onOpenBooking={handleOpenBooking} />
        <CoachingSection onOpenBooking={handleOpenBooking} />
        <PasabuyShopSection onOpenBooking={handleOpenBooking} />
        <GallerySection />
        <LocationContactSection initialServiceInterest={prefilledService} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Mobile Conversion Bar */}
      <StickyMobileBar onOpenBooking={() => handleOpenBooking()} />

      {/* Floating Messenger Quick Access Button (Desktop & Mobile) */}
      <FloatingMessengerButton />

      {/* Global Booking / Inquiry Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        prefilledService={prefilledService}
      />
    </div>
  );
}
