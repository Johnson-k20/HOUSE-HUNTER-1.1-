import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Navigation, Filter, ChevronLeft, Star, ShieldCheck } from 'lucide-react';
import { LISTINGS } from '../constants';
import { Listing } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { cn } from '../lib/utils';

interface MapViewScreenProps {
  onListingClick: (listing: Listing) => void;
  onBack: () => void;
}

export const MapViewScreen: React.FC<MapViewScreenProps> = ({ onListingClick, onBack }) => {
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  return (
    <div className="h-screen w-full relative overflow-hidden bg-[#e5e7eb] animate-in fade-in duration-500">
      {/* Mock Map Background */}
      <div className="absolute inset-0 bg-urban-beige">
        <div className="absolute inset-0 opacity-20" style={{ 
          backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }} />
        
        {/* Mock Roads */}
        <div className="absolute top-1/2 left-0 right-0 h-8 bg-white/50 -rotate-12" />
        <div className="absolute top-0 bottom-0 left-1/3 w-8 bg-white/50 rotate-12" />
        <div className="absolute top-1/4 left-0 right-0 h-12 bg-white/50 rotate-3" />

        {/* Map Pins */}
        {LISTINGS.map((listing, idx) => {
          const statusColors = {
            available: 'bg-status-available',
            'almost-taken': 'bg-status-warning',
            occupied: 'bg-status-occupied',
          };

          return (
            <motion.button
              key={listing.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedListing(listing)}
              className="absolute z-10"
              style={{ 
                top: `${20 + (idx * 15)}%`, 
                left: `${15 + (idx * 18)}%` 
              }}
            >
              <div className={cn(
                "relative flex flex-col items-center",
                selectedListing?.id === listing.id ? "scale-125 z-20" : ""
              )}>
                <div className={cn(
                  "px-3 py-1 rounded-full text-white font-bold text-xs shadow-lg flex items-center gap-1",
                  statusColors[listing.status]
                )}>
                  KSH {listing.price / 1000}k
                </div>
                <div className={cn(
                  "w-3 h-3 rotate-45 -mt-1.5 shadow-lg",
                  statusColors[listing.status]
                )} />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Header Controls */}
      <div className="absolute top-12 left-6 right-6 flex gap-3 z-30">
        <button 
          onClick={onBack}
          className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-black/5"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" size={20} />
          <input
            type="text"
            placeholder="Search in Westlands..."
            className="w-full h-12 bg-white pl-12 pr-4 rounded-2xl shadow-lg border border-black/5 focus:outline-none text-sm"
          />
        </div>
        <button className="w-12 h-12 bg-deep-green text-white rounded-2xl flex items-center justify-center shadow-lg">
          <Filter size={20} />
        </button>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute right-6 bottom-40 flex flex-col gap-3 z-30">
        <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border border-black/5 text-deep-green">
          <Navigation size={20} />
        </button>
        <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border border-black/5 text-charcoal">
          <MapPin size={20} />
        </button>
      </div>

      {/* Selected Listing Preview Card */}
      <AnimatePresence>
        {selectedListing && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="absolute bottom-24 left-6 right-6 z-40"
          >
            <div 
              onClick={() => onListingClick(selectedListing)}
              className="bg-white rounded-3xl p-4 shadow-2xl border border-black/5 flex gap-4 cursor-pointer"
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                <img
                  src={selectedListing.image}
                  alt={selectedListing.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-sm line-clamp-1">{selectedListing.title}</h3>
                    <div className="flex items-center gap-0.5 text-warm-orange">
                      <Star size={12} fill="currentColor" />
                      <span className="text-xs font-bold">{selectedListing.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-charcoal/40 text-[10px] uppercase font-bold tracking-wider mt-1">
                    {selectedListing.type} • {selectedListing.neighborhood}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-warm-orange font-bold">
                    KSH {selectedListing.price.toLocaleString()}
                  </div>
                  <StatusBadge status={selectedListing.status} />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
