import React from 'react';
import { WebsiteConfig, Lead } from '../types';
import {
  Globe,
  Eye,
  Bell,
  Search,
  Building2
} from 'lucide-react';

interface HeaderProps {
  site: WebsiteConfig;
  leads: Lead[];
  onOpenLiveSite: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  site,
  leads,
  onOpenLiveSite,
  searchQuery,
  setSearchQuery
}) => {
  const newLeadsCount = leads.filter((l) => l.status === 'new').length;

  return (
    <header className="bg-white border-b border-slate-200 text-slate-900 sticky top-0 z-30 px-4 lg:px-8 py-3 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left: Brand & Single Website Identifier */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md font-black text-xl tracking-wider">
              {site.logoText ? site.logoText.slice(0, 1) : 'A'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 text-lg tracking-tight">{site.name}</span>
                <span className="bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs px-2 py-0.5 rounded-full font-semibold">
                  Site Control Panel
                </span>
              </div>
              <p className="text-xs text-slate-500">Website Management & CRM</p>
            </div>
          </div>

          <div className="h-6 w-px bg-slate-200 hidden sm:block" />

          {/* Single Site Badge */}
          <div className="flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5">
            <Globe className="w-4 h-4 text-indigo-600 shrink-0" />
            <div className="text-left">
              <div className="text-xs font-semibold text-slate-800 truncate max-w-[160px] sm:max-w-[220px]">
                {site.domain}
              </div>
              <div className="text-[10px] text-emerald-600 flex items-center gap-1 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Website Online
              </div>
            </div>
            <Building2 className="w-3.5 h-3.5 text-slate-400 ml-1" />
          </div>
        </div>

        {/* Center: Search input */}
        <div className="relative flex-1 max-w-md hidden lg:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search leads, clients, properties, sections..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-100 border border-slate-200 text-slate-900 text-xs rounded-lg pl-9 pr-3 py-2 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-3">
          {/* New Leads Notification Badge */}
          <div className="relative">
            <div className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 transition-colors cursor-pointer relative">
              <Bell className="w-4 h-4" />
              {newLeadsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold h-4 min-w-[16px] px-1 rounded-full flex items-center justify-center animate-bounce">
                  {newLeadsCount}
                </span>
              )}
            </div>
          </div>

          {/* View Live Website Button */}
          <button
            onClick={onOpenLiveSite}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-lg shadow-sm transition-all"
          >
            <Eye className="w-4 h-4" />
            <span>View Live Website</span>
          </button>
        </div>
      </div>
    </header>
  );
};
