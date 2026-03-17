import React from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, ShieldCheck } from 'lucide-react';
import { Listing } from '../types';
import { StatusBadge } from './StatusBadge';
import { cn } from '../lib/utils';

interface ListingCardProps {
  listing: Listing;
  onClick: (listing: Listing) => void;
  variant?: 'vertical' | 'horizontal';
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing, onClick, variant = 'vertical' }) => {
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(listing)}
      className={cn(
        "bg-white rounded-2xl overflow-hidden shadow-sm border border-black/5 cursor-pointer",
        variant === 'horizontal' ? "flex h-32" : "flex flex-col"
      )}
    >
      <div className={cn(
        "relative",
        variant === 'horizontal' ? "w-32 h-full" : "w-full h-48"
      )}>
        <img
          src={listing.image}
          alt={listing.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-2 left-2">
          <StatusBadge status={listing.status} />
        </div>
        {listing.isVerified && (
          <div className="absolute top-2 right-2 bg-verified-blue p-1 rounded-full text-white">
            <ShieldCheck size={14} />
          </div>
        )}
      </div>

      <div className="p-3 flex flex-col justify-between flex-1">
        <div>
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold text-sm line-clamp-1">{listing.title}</h3>
            <div className="flex items-center gap-0.5 text-warm-orange">
              <Star size={12} fill="currentColor" />
              <span className="text-xs font-bold">{listing.rating}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-charcoal/60 text-xs mb-2">
            <MapPin size={12} />
            <span className="line-clamp-1">{listing.location}</span>
          </div>
        </div>

        <div className="flex justify-between items-center mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] text-charcoal/40 uppercase font-bold tracking-wider">{listing.type}</span>
            <span className="text-warm-orange font-bold text-sm">
              KSH {listing.price.toLocaleString()}
            </span>
          </div>
          <div className="bg-deep-green/5 px-2 py-1 rounded-lg">
            <span className="text-[10px] font-bold text-deep-green">
              {listing.confidenceScore}% Trust
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
