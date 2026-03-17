import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Calendar as CalendarIcon, Clock, MapPin, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Listing } from '../types';
import { cn } from '../lib/utils';

interface BookingScreenProps {
  listing: Listing;
  onBack: () => void;
  onConfirm: () => void;
}

export const BookingScreen: React.FC<BookingScreenProps> = ({ listing, onBack, onConfirm }) => {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const dates = [
    { day: 'Mon', date: 17 },
    { day: 'Tue', date: 18 },
    { day: 'Wed', date: 19 },
    { day: 'Thu', date: 20 },
    { day: 'Fri', date: 21 },
    { day: 'Sat', date: 22 },
  ];

  const times = ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'];

  const handleConfirm = () => {
    setIsConfirmed(true);
    setTimeout(() => {
      onConfirm();
    }, 2500);
  };

  if (isConfirmed) {
    return (
      <div className="h-screen bg-white flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-status-available rounded-full flex items-center justify-center text-white mb-6"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        <h1 className="text-2xl font-bold mb-2">Visit Booked!</h1>
        <p className="text-charcoal/60 mb-8">
          Your visit to <span className="font-bold text-charcoal">{listing.title}</span> has been scheduled. 
          The agency has been notified.
        </p>
        <div className="bg-urban-beige p-4 rounded-2xl w-full flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-warm-orange shadow-sm">
            <CalendarIcon size={24} />
          </div>
          <div className="text-left">
            <div className="font-bold text-sm">March {selectedDate}, 2026</div>
            <div className="text-xs text-charcoal/60">{selectedTime}</div>
          </div>
        </div>
        <p className="text-[10px] text-charcoal/40 font-bold uppercase tracking-widest animate-pulse">
          Redirecting to home...
        </p>
      </div>
    );
  }

  return (
    <div className="pb-32 min-h-screen animate-in slide-in-from-bottom-4 duration-500">
      <header className="px-6 pt-12 pb-6 flex items-center gap-4">
        <button onClick={onBack} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-black/5">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Book a Visit</h1>
      </header>

      <div className="px-6 mb-8">
        <div className="bg-white p-4 rounded-3xl border border-black/5 shadow-sm flex gap-4">
          <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
            <img src={listing.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <h3 className="font-bold text-sm line-clamp-1">{listing.title}</h3>
            <div className="flex items-center gap-1 text-charcoal/40 text-xs mt-1">
              <MapPin size={12} />
              {listing.neighborhood}
            </div>
            <div className="flex items-center gap-1 text-verified-blue text-[10px] font-bold mt-1">
              <ShieldCheck size={12} /> Verified Listing
            </div>
          </div>
        </div>
      </div>

      <section className="px-6 mb-8">
        <h2 className="font-bold mb-4">Select Date</h2>
        <div className="flex gap-3 overflow-x-auto no-scrollbar">
          {dates.map((d) => (
            <button
              key={d.date}
              onClick={() => setSelectedDate(d.date)}
              className={cn(
                "flex flex-col items-center gap-1 min-w-[64px] py-4 rounded-2xl border transition-all",
                selectedDate === d.date
                  ? "bg-deep-green border-deep-green text-white"
                  : "bg-white border-black/5 text-charcoal"
              )}
            >
              <span className={cn("text-[10px] font-bold uppercase", selectedDate === d.date ? "text-white/60" : "text-charcoal/40")}>
                {d.day}
              </span>
              <span className="text-lg font-bold">{d.date}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="px-6 mb-8">
        <h2 className="font-bold mb-4">Select Time</h2>
        <div className="grid grid-cols-2 gap-3">
          {times.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTime(t)}
              className={cn(
                "py-4 rounded-2xl border font-bold text-sm flex items-center justify-center gap-2 transition-all",
                selectedTime === t
                  ? "bg-warm-orange border-warm-orange text-white"
                  : "bg-white border-black/5 text-charcoal"
              )}
            >
              <Clock size={16} />
              {t}
            </button>
          ))}
        </div>
      </section>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-black/5 p-6 z-40">
        <button 
          disabled={!selectedDate || !selectedTime}
          onClick={handleConfirm}
          className={cn(
            "w-full py-4 rounded-2xl font-bold transition-all shadow-lg",
            selectedDate && selectedTime 
              ? "bg-warm-orange text-white shadow-warm-orange/20" 
              : "bg-charcoal/10 text-charcoal/30 cursor-not-allowed"
          )}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
};
