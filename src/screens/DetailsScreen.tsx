import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Share2, Heart, Star, MapPin, ShieldCheck, Car, Wifi, Droplets, Shield, Calendar, MessageSquare } from 'lucide-react';
import { Listing } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { cn } from '../lib/utils';

interface DetailsScreenProps {
  listing: Listing;
  onBack: () => void;
  onBook: (listing: Listing) => void;
}

export const DetailsScreen: React.FC<DetailsScreenProps> = ({ listing, onBack, onBook }) => {
  const amenityIcons: Record<string, any> = {
    parking: Car,
    wifi: Wifi,
    water: Droplets,
    security: Shield,
  };

  return (
    <div className="pb-32 min-h-screen bg-white animate-in slide-in-from-right-4 duration-500">
      {/* Image Carousel Mockup */}
      <div className="relative h-[400px] w-full">
        <img
          src={listing.image}
          alt={listing.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-12 left-6 right-6 flex justify-between items-center">
          <button 
            onClick={onBack}
            className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="flex gap-3">
            <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
              <Share2 size={20} />
            </button>
            <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
              <Heart size={20} />
            </button>
          </div>
        </div>
        <div className="absolute bottom-6 left-6 flex gap-2">
          <StatusBadge status={listing.status} className="px-4 py-2 text-xs" />
          {listing.isVerified && (
            <div className="bg-verified-blue px-4 py-2 rounded-full text-white text-xs font-bold flex items-center gap-1">
              <ShieldCheck size={14} /> Verified
            </div>
          )}
        </div>
        <div className="absolute bottom-6 right-6 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold">
          1 / 5
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pt-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold mb-1">{listing.title}</h1>
            <div className="flex items-center gap-1 text-charcoal/60">
              <MapPin size={16} />
              <span className="text-sm">{listing.location}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-warm-orange text-2xl font-bold">
              KSH {listing.price.toLocaleString()}
            </div>
            <div className="text-charcoal/40 text-xs font-bold uppercase tracking-widest">Per Month</div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="flex gap-4 py-6 border-y border-black/5 mb-8">
          <div className="flex-1 flex flex-col items-center">
            <div className="flex items-center gap-1 text-warm-orange mb-1">
              <Star size={16} fill="currentColor" />
              <span className="font-bold">{listing.rating}</span>
            </div>
            <span className="text-[10px] text-charcoal/40 font-bold uppercase">Rating</span>
          </div>
          <div className="w-px h-8 bg-black/5" />
          <div className="flex-1 flex flex-col items-center">
            <span className="font-bold text-deep-green mb-1">{listing.confidenceScore}%</span>
            <span className="text-[10px] text-charcoal/40 font-bold uppercase">Trust Score</span>
          </div>
          <div className="w-px h-8 bg-black/5" />
          <div className="flex-1 flex flex-col items-center">
            <span className="font-bold mb-1">{listing.reviewsCount}</span>
            <span className="text-[10px] text-charcoal/40 font-bold uppercase">Reviews</span>
          </div>
        </div>

        {/* Description */}
        <div className="mb-8">
          <h2 className="font-bold text-lg mb-3">About this home</h2>
          <p className="text-charcoal/70 leading-relaxed text-sm">
            {listing.description}
          </p>
        </div>

        {/* Amenities */}
        <div className="mb-8">
          <h2 className="font-bold text-lg mb-4">Amenities</h2>
          <div className="grid grid-cols-2 gap-4">
            {listing.amenities.map((amenity) => {
              const Icon = amenityIcons[amenity] || Shield;
              return (
                <div key={amenity} className="flex items-center gap-3 p-3 bg-urban-beige rounded-xl">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-deep-green shadow-sm">
                    <Icon size={18} />
                  </div>
                  <span className="text-sm font-bold capitalize">{amenity}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reviews Preview */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-lg">Reviews</h2>
            <button className="text-warm-orange text-sm font-bold">See all</button>
          </div>
          <div className="bg-urban-beige p-4 rounded-2xl">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-deep-green rounded-full flex items-center justify-center text-white text-xs font-bold">
                  KM
                </div>
                <span className="font-bold text-sm">Kamau Maina</span>
              </div>
              <div className="flex text-warm-orange">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={12} fill="currentColor" />)}
              </div>
            </div>
            <p className="text-xs text-charcoal/60 italic">
              "Great place, very secure and the water supply is constant as advertised. Highly recommend!"
            </p>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-black/5 p-6 flex gap-4 z-40">
        <button className="flex-1 border-2 border-deep-green text-deep-green py-4 rounded-2xl font-bold flex items-center justify-center gap-2">
          <MessageSquare size={20} />
          Chat
        </button>
        <button 
          onClick={() => onBook(listing)}
          className="flex-[2] bg-warm-orange text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-warm-orange/20"
        >
          <Calendar size={20} />
          Book Visit
        </button>
      </div>
    </div>
  );
};
