import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Filter, Search, X, Map as MapIcon, SlidersHorizontal, Car, Wifi, Droplets, Shield } from 'lucide-react';
import { LISTINGS } from '../constants';
import { ListingCard } from '../components/ListingCard';
import { Listing } from '../types';
import { cn } from '../lib/utils';

interface SearchScreenProps {
  onListingClick: (listing: Listing) => void;
  onMapToggle: () => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({ onListingClick, onMapToggle }) => {
  const [priceRange, setPriceRange] = useState(150000);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const houseTypes = ['Bedsitter', '1BR', '2BR', '3BR'];
  const amenities = [
    { id: 'parking', icon: Car, label: 'Parking' },
    { id: 'wifi', icon: Wifi, label: 'WiFi' },
    { id: 'water', icon: Droplets, label: 'Water' },
    { id: 'security', icon: Shield, label: 'Security' },
  ];

  return (
    <div className="pb-24 min-h-screen animate-in slide-in-from-bottom-4 duration-500">
      {/* Search Header */}
      <div className="bg-white px-6 pt-8 pb-4 sticky top-0 z-30 border-b border-black/5">
        <div className="flex gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" size={20} />
            <input
              type="text"
              placeholder="Where to?"
              className="w-full bg-urban-beige h-12 pl-12 pr-4 rounded-xl focus:outline-none text-sm"
            />
          </div>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
              showFilters ? "bg-warm-orange text-white" : "bg-urban-beige text-charcoal"
            )}
          >
            <SlidersHorizontal size={20} />
          </button>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-charcoal/40 uppercase tracking-widest">
            {LISTINGS.length} Results Found
          </span>
          <button 
            onClick={onMapToggle}
            className="flex items-center gap-2 text-deep-green font-bold text-sm"
          >
            <MapIcon size={16} />
            Map View
          </button>
        </div>
      </div>

      {/* Filters Overlay */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white px-6 py-6 border-b border-black/5 shadow-lg"
        >
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">Price Range (KSH)</h3>
              <span className="text-warm-orange font-bold">Up to {priceRange.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="5000"
              max="200000"
              step="5000"
              value={priceRange}
              onChange={(e) => setPriceRange(parseInt(e.target.value))}
              className="w-full accent-warm-orange h-2 bg-urban-beige rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div className="mb-6">
            <h3 className="font-bold mb-4">House Type</h3>
            <div className="flex gap-2 flex-wrap">
              {houseTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type === selectedType ? null : type)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-bold border transition-all",
                    selectedType === type
                      ? "bg-deep-green border-deep-green text-white"
                      : "bg-white border-black/10 text-charcoal/60"
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-bold mb-4">Amenities</h3>
            <div className="grid grid-cols-4 gap-2">
              {amenities.map((item) => (
                <button
                  key={item.id}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl border border-black/10 hover:border-warm-orange hover:bg-warm-orange/5 transition-all"
                >
                  <item.icon size={20} className="text-charcoal/60" />
                  <span className="text-[10px] font-bold">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setShowFilters(false)}
            className="w-full bg-warm-orange text-white py-4 rounded-2xl font-bold"
          >
            Apply Filters
          </button>
        </motion.div>
      )}

      {/* Results List */}
      <div className="px-6 py-6 grid gap-6">
        {LISTINGS.map((listing) => (
          <ListingCard key={listing.id} listing={listing} onClick={onListingClick} />
        ))}
      </div>
    </div>
  );
};
