import React from 'react';
import { motion } from 'motion/react';
import { Home, Search, Map as MapIcon, Heart, Bell, LayoutDashboard } from 'lucide-react';
import { cn } from '../lib/utils';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'map', icon: MapIcon, label: 'Map' },
    { id: 'saved', icon: Heart, label: 'Saved' },
    { id: 'agency', icon: LayoutDashboard, label: 'Agency' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-black/5 px-4 pb-6 pt-2 flex justify-between items-center z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "flex flex-col items-center gap-1 transition-colors relative",
              isActive ? "text-warm-orange" : "text-charcoal/40"
            )}
          >
            <Icon size={24} />
            <span className="text-[10px] font-medium">{tab.label}</span>
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute -top-2 w-1 h-1 bg-warm-orange rounded-full"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
};
