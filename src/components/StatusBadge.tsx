import React from 'react';
import { cn } from '../lib/utils';
import { HouseStatus } from '../types';

interface StatusBadgeProps {
  status: HouseStatus;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const config = {
    available: { label: 'Available', color: 'bg-status-available' },
    'almost-taken': { label: 'Almost Taken', color: 'bg-status-warning' },
    occupied: { label: 'Occupied', color: 'bg-status-occupied' },
  };

  const { label, color } = config[status];

  return (
    <div className={cn(
      "px-2 py-1 rounded-full text-[10px] font-bold text-white flex items-center gap-1",
      color,
      className
    )}>
      <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
      {label}
    </div>
  );
};
