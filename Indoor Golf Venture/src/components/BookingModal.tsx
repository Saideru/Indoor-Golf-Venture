import React, { useState, useEffect } from 'react';
import { X, Calendar, Send, MessageCircle, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/golfData';
import { BookingFormData } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledService?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  prefilledService = 'Golf Coaching / Lesson',
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    email: '',
    serviceInterest: prefilledService,
    preferredDate: '',
    preferredTime: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({ ...prev, serviceInterest: prefilledService }));
    }
  }, [prefilledService]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setSubmitted(true);
  };

  const handleMessengerRedirect = () => {
    const text = encodeURIComponent(
      `Hi Indoor Golf Venture! I'd like to book/inquire:\n- Name: ${formData.name}\n- Phone: ${formData.phone}\n- Service: ${formData.serviceInterest}\n- Date: ${formData.preferredDate || 'Flexible'}\n- Time: ${formData.preferredTime || 'Flexible'}\n- Notes: ${formData.notes}`
    );
    window.open(`${BUSINESS_INFO.facebookMessengerUrl}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="relative max-w-lg w-full bg-stone-900 rounded-3xl p-6 sm:p-8 border border-stone-800 shadow-2xl my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-stone-800 text-stone-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-xl text-white">
              Indoor Golf Venture Booking
            </h3>
            <p className="text-xs text-stone-400">General Trias, Cavite • Coach Dan Cruz</p>
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h4 className="font-display text-xl font-bold text-white">Booking Inquiry Submitted!</h4>
            <p className="text-xs text-stone-300">
              Thank you <strong>{formData.name}</strong>. We'll contact you at <strong>{formData.phone}</strong> to confirm your slot for <strong>{formData.serviceInterest}</strong>.
            </p>

            <div className="pt-2 space-y-2">
              <button
                onClick={handleMessengerRedirect}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on Facebook Messenger</span>
              </button>

              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-stone-800 text-stone-300 font-bold text-xs uppercase tracking-wider"
              >
                Close Modal
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-300 mb-1">
                Full Name <span className="text-amber-400">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Juan Dela Cruz"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-300 mb-1">
                Contact Phone <span className="text-amber-400">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. 0965 776 9819"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-300 mb-1">
                Selected Package / Interest
              </label>
              <input
                type="text"
                value={formData.serviceInterest}
                onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-amber-300 font-bold text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-300 mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-300 mb-1">
                  Preferred Time
                </label>
                <input
                  type="time"
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-white text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-300 mb-1">
                Additional Notes
              </label>
              <textarea
                rows={2}
                placeholder="Any special requests or questions..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-white text-xs"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-extrabold text-xs uppercase tracking-wider shadow-lg cursor-pointer"
              >
                Confirm Booking Request
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
