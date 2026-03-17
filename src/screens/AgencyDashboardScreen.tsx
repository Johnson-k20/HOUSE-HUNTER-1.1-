import React from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  TrendingUp, 
  Users, 
  Home, 
  BarChart3, 
  MoreVertical, 
  CheckCircle2, 
  Clock, 
  XCircle,
  ArrowUpRight,
  Database
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { LISTINGS } from '../constants';
import { StatusBadge } from '../components/StatusBadge';

const data = [
  { name: 'Mon', views: 400, bookings: 24 },
  { name: 'Tue', views: 300, bookings: 13 },
  { name: 'Wed', views: 200, bookings: 98 },
  { name: 'Thu', views: 278, bookings: 39 },
  { name: 'Fri', views: 189, bookings: 48 },
  { name: 'Sat', views: 239, bookings: 38 },
  { name: 'Sun', views: 349, bookings: 43 },
];

export const AgencyDashboardScreen: React.FC = () => {
  return (
    <div className="pb-32 min-h-screen animate-in fade-in duration-500">
      <header className="px-6 pt-12 pb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Agency Dashboard</h1>
          <p className="text-charcoal/60 text-sm">Prime Realty Solutions</p>
        </div>
        <button className="w-12 h-12 bg-warm-orange text-white rounded-2xl flex items-center justify-center shadow-lg shadow-warm-orange/20">
          <Plus size={24} />
        </button>
      </header>

      {/* Stats Overview */}
      <div className="px-6 grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-sm">
          <div className="w-8 h-8 bg-deep-green/10 rounded-lg flex items-center justify-center text-deep-green mb-3">
            <TrendingUp size={18} />
          </div>
          <div className="text-2xl font-bold">128</div>
          <div className="text-[10px] text-charcoal/40 font-bold uppercase tracking-wider">Total Views</div>
          <div className="flex items-center gap-1 text-status-available text-[10px] font-bold mt-1">
            <ArrowUpRight size={10} /> +12% this week
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-sm">
          <div className="w-8 h-8 bg-warm-orange/10 rounded-lg flex items-center justify-center text-warm-orange mb-3">
            <Users size={18} />
          </div>
          <div className="text-2xl font-bold">42</div>
          <div className="text-[10px] text-charcoal/40 font-bold uppercase tracking-wider">Active Leads</div>
          <div className="flex items-center gap-1 text-status-available text-[10px] font-bold mt-1">
            <ArrowUpRight size={10} /> +5% this week
          </div>
        </div>
      </div>

      {/* Analytics Chart */}
      <section className="px-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-lg">Demand Trends</h2>
          <div className="flex gap-2">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-deep-green rounded-full" />
              <span className="text-[10px] font-bold text-charcoal/40">Views</span>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-3xl border border-black/5 shadow-sm h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1E5631" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#1E5631" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 10, fill: '#999'}} 
              />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Area 
                type="monotone" 
                dataKey="views" 
                stroke="#1E5631" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorViews)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Manage Listings */}
      <section className="px-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-lg">Manage Listings</h2>
          <button className="text-warm-orange text-sm font-bold">View all</button>
        </div>
        <div className="grid gap-3">
          {LISTINGS.slice(0, 4).map((listing) => (
            <div key={listing.id} className="bg-white p-3 rounded-2xl border border-black/5 shadow-sm flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                <img src={listing.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm line-clamp-1">{listing.title}</h4>
                <div className="flex items-center gap-2 mt-0.5">
                  <StatusBadge status={listing.status} className="scale-75 origin-left" />
                  <span className="text-[10px] text-charcoal/40 font-bold">ID: {listing.id}042</span>
                </div>
              </div>
              <button className="p-2 text-charcoal/20">
                <MoreVertical size={20} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* API Integration Section */}
      <section className="px-6 mt-8">
        <div className="bg-deep-green p-6 rounded-3xl text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Database size={20} className="text-warm-orange" />
              <h3 className="font-bold">API Integration</h3>
            </div>
            <p className="text-xs text-white/70 mb-4">
              Sync your internal agency records with House Hunter real-time status updates.
            </p>
            <button className="bg-white text-deep-green px-4 py-2 rounded-xl text-xs font-bold">
              Connect Records
            </button>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <BarChart3 size={120} />
          </div>
        </div>
      </section>
    </div>
  );
};
