import React from 'react';
import { WebsiteConfig, Lead, PropertyListing, SiteAnalytics } from '../../types';
import {
  Users,
  DollarSign,
  Eye,
  TrendingUp,
  Building,
  Plus,
  ArrowUpRight,
  Clock,
  Sparkles,
  Phone,
  Mail,
  ChevronRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface OverviewTabProps {
  site: WebsiteConfig;
  leads: Lead[];
  properties: PropertyListing[];
  analytics: SiteAnalytics;
  onSelectLead: (lead: Lead) => void;
  onNavigateTab: (tab: any) => void;
  onOpenLiveSite: () => void;
  onAddPropertyModal: () => void;
  onAddLeadModal: () => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  site,
  leads,
  properties,
  analytics,
  onSelectLead,
  onNavigateTab,
  onOpenLiveSite,
  onAddPropertyModal,
  onAddLeadModal
}) => {
  const activeLeads = leads.filter((l) => l.siteId === site.id);
  const totalPipelineValue = activeLeads.reduce((acc, curr) => acc + (curr.estimatedValue || 0), 0);
  const newLeads = activeLeads.filter((l) => l.status === 'new');
  const siteProperties = properties.filter((p) => p.siteId === site.id);

  const formatCurrency = (val: number) => {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `$${(val / 1000).toFixed(0)}k`;
    return `$${val}`;
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner & Quick Action Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs px-3 py-1 rounded-full font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Real Estate & Website Operations Hub
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
              {site.name} Control Center
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Manage live site sections, catalog listings, track incoming client leads in real time, and monitor visitor traffic performance.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onAddLeadModal}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add CRM Lead</span>
            </button>
            {site.type === 'real_estate' && (
              <button
                onClick={onAddPropertyModal}
                className="bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-xs font-semibold px-4 py-2.5 rounded-xl transition-all flex items-center gap-2"
              >
                <Building className="w-4 h-4 text-amber-400" />
                <span>New Property</span>
              </button>
            )}
            <button
              onClick={onOpenLiveSite}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all flex items-center gap-2"
            >
              <ArrowUpRight className="w-4 h-4" />
              <span>Preview Site</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Total Leads */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:border-indigo-200 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Total Client Leads</span>
            <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900">{activeLeads.length}</span>
            {newLeads.length > 0 && (
              <span className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {newLeads.length} New
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-500 mt-2 flex items-center gap-1">
            <span className="text-emerald-600 font-bold">+18%</span> vs last month
          </p>
        </div>

        {/* Metric 2: Pipeline Value */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:border-indigo-200 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Pipeline Deal Value</span>
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-bold text-slate-900">{formatCurrency(totalPipelineValue)}</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Active qualified buyer negotiations</p>
        </div>

        {/* Metric 3: Page Views */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:border-indigo-200 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">30-Day Visitors</span>
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
              <Eye className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900">{analytics.totalUnique30Days.toLocaleString()}</span>
            <span className="text-xs font-bold text-emerald-600 flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" />
              +24%
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Unique web sessions recorded</p>
        </div>

        {/* Metric 4: Conversion Rate */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:border-indigo-200 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Conversion Rate</span>
            <div className="p-2.5 rounded-xl bg-violet-50 text-violet-600">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-bold text-slate-900">{analytics.conversionRate}%</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Form submission vs traffic visitors</p>
        </div>
      </div>

      {/* Main Grid: Traffic Chart & Incoming Leads Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Traffic Analytics Graph (2 cols) */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-600" />
                Website Visitor & Lead Capture Activity
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">Daily page views and inquiries for {site.domain}</p>
            </div>
            <button
              onClick={() => onNavigateTab('analytics')}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 uppercase tracking-wider"
            >
              <span>Full Analytics</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.timeSeries} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1', borderRadius: '12px', fontSize: '12px', color: '#0f172a' }}
                />
                <Area type="monotone" dataKey="pageViews" name="Page Views" stroke="#4f46e5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorPv)" />
                <Area type="monotone" dataKey="leadsCaptured" name="Captured Leads" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-around pt-3 border-t border-slate-100 text-xs text-slate-500 font-medium">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-indigo-600" />
              <span>Page Views (Peak 2.6k)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span>Daily Leads Captured</span>
            </div>
          </div>
        </div>

        {/* Incoming Leads Feed (1 col) */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-rose-500" />
                  Recent Client Leads
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Incoming web inquiries</p>
              </div>
              <button
                onClick={() => onNavigateTab('crm')}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 uppercase tracking-wider"
              >
                <span>Pipeline</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {activeLeads.slice(0, 4).map((lead) => (
                <div
                  key={lead.id}
                  onClick={() => onSelectLead(lead)}
                  className="bg-slate-50 border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30 rounded-xl p-3 cursor-pointer transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xs font-bold text-slate-900">{lead.clientName}</h3>
                      <p className="text-[11px] text-slate-500 truncate max-w-[180px]">{lead.clientEmail}</p>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        lead.status === 'new'
                          ? 'bg-rose-100 text-rose-700 border border-rose-200'
                          : lead.status === 'scheduled_tour'
                          ? 'bg-amber-100 text-amber-700 border border-amber-200'
                          : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {lead.status.replace('_', ' ')}
                    </span>
                  </div>

                  {lead.propertyTitle && (
                    <p className="text-[11px] text-indigo-700 mt-2 font-semibold truncate">
                      🏠 {lead.propertyTitle}
                    </p>
                  )}

                  {lead.message && (
                    <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 italic bg-white p-1.5 rounded border border-slate-200">
                      "{lead.message}"
                    </p>
                  )}

                  <div className="flex items-center justify-between text-[10px] text-slate-500 mt-2.5 pt-2 border-t border-slate-200">
                    <span className="flex items-center gap-1">
                      <Mail className="w-3 h-3 text-slate-400" />
                      {lead.source}
                    </span>
                    <span className="font-bold text-slate-800">{formatCurrency(lead.estimatedValue)}</span>
                  </div>
                </div>
              ))}

              {activeLeads.length === 0 && (
                <div className="text-center py-8 text-slate-400 text-xs">
                  No incoming leads recorded for this site yet.
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('crm')}
            className="w-full mt-4 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider py-2 rounded-lg transition-colors text-center"
          >
            View All {activeLeads.length} Leads in CRM
          </button>
        </div>
      </div>

      {/* Featured Property Catalog / Sections Grid */}
      {site.type === 'real_estate' && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Building className="w-4 h-4 text-amber-600" />
                Managed Real Estate Listings ({siteProperties.length})
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">Active portfolio listings displayed on {site.domain}</p>
            </div>
            <button
              onClick={() => onNavigateTab('properties')}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 uppercase tracking-wider"
            >
              <span>Manage Properties</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {siteProperties.map((prop) => (
              <div
                key={prop.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 hover:shadow-md transition-all group"
              >
                <div className="h-40 relative overflow-hidden bg-slate-100">
                  <img
                    src={prop.mainImage}
                    alt={prop.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-md text-emerald-700 text-[10px] font-bold uppercase px-2 py-0.5 rounded-md border border-slate-200">
                    {prop.status}
                  </div>
                  <div className="absolute bottom-2 right-2 bg-slate-900 text-white font-bold text-xs px-2.5 py-1 rounded-md shadow">
                    {formatCurrency(prop.price)} {prop.priceType === 'rent' ? '/mo' : ''}
                  </div>
                </div>

                <div className="p-3.5">
                  <h3 className="text-xs font-bold text-slate-900 truncate">{prop.title}</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 truncate">{prop.address}, {prop.city}</p>

                  <div className="flex items-center gap-3 text-[11px] text-slate-600 mt-3 pt-2 border-t border-slate-100 font-medium">
                    <span>🛏️ {prop.bedrooms} Beds</span>
                    <span>🚿 {prop.bathrooms} Baths</span>
                    <span>📐 {prop.sqft.toLocaleString()} sqft</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
