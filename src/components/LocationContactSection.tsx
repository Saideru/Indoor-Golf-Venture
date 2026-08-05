import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2, Calendar, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../data/golfData';
import { BookingFormData } from '../types';

interface LocationContactSectionProps {
  initialServiceInterest?: string;
}

export const LocationContactSection: React.FC<LocationContactSectionProps> = ({ initialServiceInterest }) => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    email: '',
    serviceInterest: initialServiceInterest || 'Coaching Session',
    preferredDate: '',
    preferredTime: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Construct prefilled message for Facebook Messenger or WhatsApp / Mailto fallback
    setSubmitted(true);
  };

  const handleMessengerRedirect = () => {
    const text = encodeURIComponent(
      `Hi Indoor Golf Venture! I'd like to book/inquire:\n- Name: ${formData.name}\n- Phone: ${formData.phone}\n- Interest: ${formData.serviceInterest}\n- Date: ${formData.preferredDate || 'Flexible'}\n- Time: ${formData.preferredTime || 'Flexible'}\n- Notes: ${formData.notes}`
    );
    window.open(`${BUSINESS_INFO.facebookMessengerUrl}?text=${text}`, '_blank');
  };

  return (
    <section id="location" className="py-20 bg-stone-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Location & Contact Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                Visit or Get in Touch
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Facility Location & <span className="text-amber-400">Contact</span>
              </h2>
              <p className="text-stone-300 text-sm sm:text-base">
                Conveniently located along Governor's Drive in General Trias, Cavite right beside Uno Fuel. Drop by for a lesson, simulator session, or to inspect golf club sets!
              </p>
            </div>

            {/* Business NAP Info Cards */}
            <div className="space-y-4">
              
              <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-sm">Facility Address</h3>
                  <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                    {BUSINESS_INFO.addressDetail}
                  </p>
                  <p className="text-[11px] text-amber-300 font-semibold mt-1">
                    Landmark: Beside Uno Fuel, Manggahan
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-center gap-4">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-sm">Phone Number</h3>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneClean}`}
                    className="text-sm font-extrabold text-amber-400 hover:underline mt-0.5 block"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                  <span className="text-[10px] text-stone-400">Tap to call directly</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-center gap-4">
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-sm">Email Address</h3>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-xs font-semibold text-stone-200 hover:text-amber-400 mt-0.5 block"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-center gap-4">
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-sm">Coaching & Facility Hours</h3>
                  <p className="text-xs text-stone-300 mt-0.5">
                    Coaching: <strong>{BUSINESS_INFO.coachingHours}</strong>
                  </p>
                  <p className="text-xs text-stone-300">
                    Facility: <strong>{BUSINESS_INFO.hours}</strong>
                  </p>
                </div>
              </div>

            </div>

            {/* Quick Map Directions Card */}
            <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-emerald-300">Need Directions on Waze / Google Maps?</p>
                <p className="text-[11px] text-stone-300">Search "Indoor Golf Venture Manggahan General Trias"</p>
              </div>
              <a
                href="https://maps.google.com/?q=Indoor+Golf+Venture+Manggahan+General+Trias"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Map</span>
              </a>
            </div>

          </div>

          {/* Booking / Inquiry Form Column */}
          <div className="lg:col-span-7 bg-stone-900 rounded-3xl p-6 sm:p-10 border border-stone-800 shadow-2xl">
            <div className="space-y-2 mb-6">
              <h3 className="font-display text-2xl font-bold text-white">
                Book a Session or Inquire
              </h3>
              <p className="text-xs sm:text-sm text-stone-400">
                Fill out this quick form for coaching bookings, simulator bay reservations, or Pasabuy golf set inquiries.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-center space-y-4 animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-display text-xl font-bold text-white">Booking Request Received!</h4>
                <p className="text-xs text-stone-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>! We have received your request for <strong>{formData.serviceInterest}</strong>. You can also send this directly to our Facebook Messenger for instant confirmation!
                </p>

                <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={handleMessengerRedirect}
                    className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via Messenger</span>
                  </button>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold text-xs uppercase tracking-wider"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">
                      Your Full Name <span className="text-amber-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Juan Dela Cruz"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">
                      Contact Phone Number <span className="text-amber-400">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0965 776 9819"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-300 mb-1">
                    Interested Service / Offer
                  </label>
                  <select
                    value={formData.serviceInterest}
                    onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                  >
                    <option value="Single Coaching Session (₱1,500)">Single Golf Lesson (₱1,500 with Coach Dan)</option>
                    <option value="Package 1 – Solo (₱16,990)">Package 1 – Solo (10 + 2 Bonus Sessions)</option>
                    <option value="Package 2 – Pax of 2 (₱33,980)">Package 2 – Pax of 2 (10 + 4 Bonus Sessions)</option>
                    <option value="Package 3 – Pax of 3 (₱50,987)">Package 3 – Pax of 3 (10 + 6 Bonus Sessions)</option>
                    <option value="Package 4 – Pax of 4 (₱67,960)">Package 4 – Pax of 4 (10 + 8 Bonus Sessions)</option>
                    <option value="Simulator Hourly Session">Simulator Bay Reservation</option>
                    <option value="Voucher Deal (10 / 20 / 25 Hours)">Simulator Voucher Deal Inquiry</option>
                    <option value="Golf Set Inquiry / Pasabuy">Golf Set Sale / Pasabuy Inquiry</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">
                      Preferred Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">
                      Preferred Time (Coaching 9am - 4pm)
                    </label>
                    <input
                      type="time"
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-300 mb-1">
                    Special Notes or Equipment Questions
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us any specific questions about coaching, golf sets, or preferred time slot..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-[10px] rounded-xl bg-stone-950 border border-stone-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-stone-950 font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 hover:brightness-110 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-stone-950" />
                    <span>Submit Booking Request</span>
                  </button>

                  <a
                    href={BUSINESS_INFO.facebookMessengerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Instant Messenger</span>
                  </a>
                </div>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
