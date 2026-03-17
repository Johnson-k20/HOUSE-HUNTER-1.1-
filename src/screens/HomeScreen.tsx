import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Bell, MapPin, ChevronRight } from 'lucide-react';
import { NEIGHBORHOODS, LISTINGS } from '../constants';
import { ListingCard } from '../components/ListingCard';
import { Listing } from '../types';

interface HomeScreenProps {
  onListingClick: (listing: Listing) => void;
  onNotificationClick: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onListingClick, onNotificationClick }) => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="pb-24 animate-in fade-in duration-500">
      {/* Header */}
      <header className="px-6 pt-8 pb-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Habari, John! 👋</h1>
          <p className="text-charcoal/60 text-sm">Find your perfect home in Nairobi</p>
        </div>
        <button 
          onClick={onNotificationClick}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-black/5 relative"
        >
          <Bell size={20} />
          <div className="absolute top-2 right-2 w-2 h-2 bg-warm-orange rounded-full border-2 border-white" />
        </button>
      </header>

      {/* Search Bar */}
      <div className="px-6 mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" size={20} />
          <input
            type="text"
            placeholder="Search neighborhood or house type..."
            className="w-full bg-white h-14 pl-12 pr-4 rounded-2xl shadow-sm border border-black/5 focus:outline-none focus:ring-2 focus:ring-warm-orange/20 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Neighborhoods */}
      <section className="mb-8">
        <div className="px-6 flex justify-between items-center mb-4">
          <h2 className="font-bold text-lg">Top Neighborhoods</h2>
          <button className="text-warm-orange text-sm font-bold flex items-center gap-1">
            See all <ChevronRight size={16} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto px-6 no-scrollbar">
          {NEIGHBORHOODS.map((area) => (
            <button
              key={area}
              className="px-6 py-3 bg-white rounded-xl shadow-sm border border-black/5 font-bold text-sm whitespace-nowrap hover:bg-deep-green hover:text-white transition-colors"
            >
              {area}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section className="mb-8">
        <div className="px-6 flex justify-between items-center mb-4">
          <h2 className="font-bold text-lg">Featured Homes</h2>
          <button className="text-warm-orange text-sm font-bold">View all</button>
        </div>
        <div className="flex gap-4 overflow-x-auto px-6 no-scrollbar pb-4">
          {LISTINGS.slice(0, 3).map((listing) => (
            <div key={listing.id} className="w-72 flex-shrink-0">
              <ListingCard listing={listing} onClick={onListingClick} />
            </div>
          ))}
        </div>
      </section>

      {/* Nearby Listings */}
      <section className="px-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-lg">Near Your Location</h2>
          <div className="flex items-center gap-1 text-deep-green text-xs font-bold">
            <MapPin size={12} />
            Westlands, Nairobi
          </div>
        </div>
        <div className="grid gap-4">
          {LISTINGS.slice(3).map((listing) => (
            <ListingCard key={listing.id} listing={listing} onClick={onListingClick} variant="horizontal" />
          ))}
        </div>
      </section>
    </div>
  );
};
