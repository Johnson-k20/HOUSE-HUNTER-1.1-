import React from 'react';
import { motion } from 'motion/react';
import { Heart, Trash2, Calendar, ChevronRight } from 'lucide-react';
import { LISTINGS } from '../constants';
import { Listing } from '../types';
import { StatusBadge } from '../components/StatusBadge';

interface SavedScreenProps {
  onListingClick: (listing: Listing) => void;
}

export const SavedScreen: React.FC<SavedScreenProps> = ({ onListingClick }) => {
  const savedListings = LISTINGS.slice(0, 3);

  return (
    <div className="pb-24 min-h-screen animate-in fade-in duration-500">
      <header className="px-6 pt-12 pb-6">
        <h1 className="text-2xl font-bold">Saved Listings</h1>
        <p className="text-charcoal/60 text-sm">Keep track of your favorite homes</p>
      </header>

      <div className="px-6 grid gap-4">
        {savedListings.map((listing) => (
          <motion.div
            key={listing.id}
            layout
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-black/5 flex flex-col"
          >
            <div className="flex p-3 gap-4">
              <div 
                onClick={() => onListingClick(listing)}
                className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer"
              >
                <img
                  src={listing.image}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between py-1">
                <div onClick={() => onListingClick(listing)} className="cursor-pointer">
                  <h3 className="font-bold text-sm line-clamp-1">{listing.title}</h3>
                  <p className="text-xs text-charcoal/60">{listing.location}</p>
                  <div className="mt-2">
                    <StatusBadge status={listing.status} />
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-warm-orange font-bold text-sm">
                    KSH {listing.price.toLocaleString()}
                  </span>
                  <button className="text-charcoal/20 hover:text-status-occupied transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="px-3 pb-3 flex gap-2">
              <button className="flex-1 bg-warm-orange text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2">
                <Calendar size={14} />
                Book Visit
              </button>
              <button 
                onClick={() => onListingClick(listing)}
                className="flex-1 bg-urban-beige text-charcoal py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1"
              >
                Details <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        ))}

        {savedListings.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-urban-beige rounded-full flex items-center justify-center text-charcoal/20 mb-4">
              <Heart size={40} />
            </div>
            <h3 className="font-bold text-lg mb-1">No saved homes yet</h3>
            <p className="text-charcoal/40 text-sm px-12">
              Tap the heart icon on any listing to save it for later.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
