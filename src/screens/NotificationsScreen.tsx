import React from 'react';
import { motion } from 'motion/react';
import { Bell, ChevronLeft, Info, Home, Calendar, Trash2 } from 'lucide-react';
import { NOTIFICATIONS } from '../constants';
import { cn } from '../lib/utils';

interface NotificationsScreenProps {
  onBack: () => void;
}

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({ onBack }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'status': return <Info size={18} />;
      case 'new_listing': return <Home size={18} />;
      case 'booking': return <Calendar size={18} />;
      default: return <Bell size={18} />;
    }
  };

  const getIconBg = (type: string) => {
    switch (type) {
      case 'status': return 'bg-status-warning/10 text-status-warning';
      case 'new_listing': return 'bg-deep-green/10 text-deep-green';
      case 'booking': return 'bg-warm-orange/10 text-warm-orange';
      default: return 'bg-charcoal/10 text-charcoal';
    }
  };

  return (
    <div className="pb-24 min-h-screen animate-in slide-in-from-right-4 duration-500">
      <header className="px-6 pt-12 pb-6 flex items-center gap-4 sticky top-0 bg-urban-beige z-30">
        <button onClick={onBack} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-black/5">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Notifications</h1>
      </header>

      <div className="px-6 grid gap-3">
        {NOTIFICATIONS.map((notification) => (
          <div 
            key={notification.id}
            className={cn(
              "p-4 rounded-2xl border flex gap-4 transition-all",
              notification.isRead ? "bg-white/50 border-black/5" : "bg-white border-warm-orange/20 shadow-sm"
            )}
          >
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
              getIconBg(notification.type)
            )}>
              {getIcon(notification.type)}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-sm">{notification.title}</h3>
                <span className="text-[10px] text-charcoal/40 font-bold uppercase">{notification.time}</span>
              </div>
              <p className="text-xs text-charcoal/60 leading-relaxed">
                {notification.message}
              </p>
            </div>
          </div>
        ))}

        <button className="mt-8 flex items-center justify-center gap-2 text-charcoal/40 text-xs font-bold uppercase tracking-widest">
          <Trash2 size={14} />
          Clear All Notifications
        </button>
      </div>
    </div>
  );
};
