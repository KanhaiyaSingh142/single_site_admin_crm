import React from 'react';
import {
  LayoutDashboard,
  Users,
  Layers,
  Building,
  BarChart3,
  Settings,
  Globe2,
  PhoneCall
} from 'lucide-react';

export type TabType = 'overview' | 'crm' | 'cms' | 'properties' | 'analytics' | 'settings';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  newLeadsCount: number;
  propertiesCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  newLeadsCount,
  propertiesCount
}) => {
  const navItems = [
    {
      id: 'overview' as TabType,
      label: 'Overview Dashboard',
      icon: LayoutDashboard,
      badge: null
    },
    {
      id: 'crm' as TabType,
      label: 'CRM Leads & Pipeline',
      icon: Users,
      badge: newLeadsCount > 0 ? `${newLeadsCount} new` : null,
      badgeColor: 'bg-rose-500 text-white font-bold'
    },
    {
      id: 'cms' as TabType,
      label: 'Site Sections CMS',
      icon: Layers,
      badge: null
    },
    {
      id: 'properties' as TabType,
      label: 'Real Estate Listings',
      icon: Building,
      badge: propertiesCount > 0 ? `${propertiesCount}` : null,
      badgeColor: 'bg-slate-100 text-slate-700 border border-slate-200 font-bold'
    },
    {
      id: 'analytics' as TabType,
      label: 'Site Visitor Metrics',
      icon: BarChart3,
      badge: 'Live',
      badgeColor: 'bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold'
    },
    {
      id: 'settings' as TabType,
      label: 'Site Settings',
      icon: Settings,
      badge: null
    }
  ];

  return (
    <aside className="w-full md:w-64 bg-white border-r border-slate-200 shrink-0 p-4 flex flex-col justify-between">
      <div className="space-y-6">
        <div>
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
            Main Management
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        item.badgeColor || 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quick Lead Capture Callout Box */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs">
          <div className="flex items-center gap-2 font-bold text-indigo-700 mb-1">
            <Globe2 className="w-4 h-4 text-emerald-600" />
            <span>Integrated Web Form</span>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed mb-2 font-medium">
            Your live website’s Contact Us & Schedule Tour forms sync directly to your CRM pipeline in real-time.
          </p>
          <div className="flex items-center justify-between text-[10px] text-slate-600 pt-2 border-t border-slate-200 font-semibold">
            <span className="flex items-center gap-1.5 text-emerald-700">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              Webhook Active
            </span>
            <PhoneCall className="w-3.5 h-3.5 text-slate-400" />
          </div>
        </div>
      </div>

      {/* Footer System Status */}
      <div className="pt-4 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between px-1">
        <div>
          <span className="font-bold text-slate-700">OmniSite v3.2</span>
          <p className="text-[10px] text-slate-400">Cloud Node Asia East</p>
        </div>
        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
          Online
        </span>
      </div>
    </aside>
  );
};
