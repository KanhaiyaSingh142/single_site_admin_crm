import React from 'react';
import { SiteAnalytics, WebsiteConfig } from '../../types';
import {
  BarChart3,
  TrendingUp,
  Users,
  Eye,
  Globe2,
  Smartphone,
  Laptop,
  Tablet,
  Activity,
  ArrowUpRight,
  Clock
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

interface MetricsAnalyticsTabProps {
  site: WebsiteConfig;
  analytics: SiteAnalytics;
}

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899'];

export const MetricsAnalyticsTab: React.FC<MetricsAnalyticsTabProps> = ({ site, analytics }) => {
  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-600" />
            Website Visitor & Traffic Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time web traffic statistics, bounce rates, page performance, and device demographics for {site.domain}.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg text-xs font-bold text-emerald-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>Analytics Telemetry Active</span>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <div className="text-xs text-slate-500 font-medium">30-Day Page Views</div>
          <div className="text-2xl font-bold text-slate-900 mt-2">{analytics.totalViews30Days.toLocaleString()}</div>
          <p className="text-[11px] text-emerald-600 mt-1 flex items-center gap-1 font-bold">
            <TrendingUp className="w-3.5 h-3.5" />
            +32% from last month
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <div className="text-xs text-slate-500 font-medium">Unique Visitors</div>
          <div className="text-2xl font-bold text-slate-900 mt-2">{analytics.totalUnique30Days.toLocaleString()}</div>
          <p className="text-[11px] text-indigo-600 mt-1 font-bold">Average 615 unique / day</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <div className="text-xs text-slate-500 font-medium">Average Bounce Rate</div>
          <div className="text-2xl font-bold text-slate-900 mt-2">{analytics.avgBounceRate}%</div>
          <p className="text-[11px] text-emerald-600 mt-1 font-bold">Healthy engagement score</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <div className="text-xs text-slate-500 font-medium">Conversion Rate</div>
          <div className="text-2xl font-bold text-slate-900 mt-2">{analytics.conversionRate}%</div>
          <p className="text-[11px] text-amber-600 mt-1 font-bold">Visitors to Lead conversion</p>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Traffic Graph (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-600" />
                Traffic Trends (Daily Page Views vs Unique Visitors)
              </h2>
              <p className="text-xs text-slate-500">Recorded over the current billing cycle</p>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.timeSeries} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="pvColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="uvColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284c7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', color: '#0f172a', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="pageViews" name="Page Views" stroke="#4f46e5" strokeWidth={2.5} fillOpacity={1} fill="url(#pvColor)" />
                <Area type="monotone" dataKey="uniqueVisitors" name="Unique Visitors" stroke="#0284c7" strokeWidth={2.5} fillOpacity={1} fill="url(#uvColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Traffic Sources Pie Breakdown (4 cols) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-emerald-600" />
              Acquisition Traffic Sources
            </h2>
            <p className="text-xs text-slate-500">Where your visitors originate from</p>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analytics.trafficSources}
                  dataKey="visitors"
                  nameKey="source"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                >
                  {analytics.trafficSources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', color: '#0f172a' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            {analytics.trafficSources.map((item, idx) => (
              <div key={item.source} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                  <span className="text-slate-600 font-medium truncate">{item.source}</span>
                </div>
                <span className="font-bold text-slate-900">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Top Pages & Device Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Top Visited Pages (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Eye className="w-4 h-4 text-indigo-600" />
              Top Performing Site Pages
            </h2>
            <p className="text-xs text-slate-500">Most visited URLs and average time spent</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-3">Page Path</th>
                  <th className="p-3 text-right">Views</th>
                  <th className="p-3 text-right">Unique</th>
                  <th className="p-3 text-right">Avg Duration</th>
                  <th className="p-3 text-right">Bounce Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {analytics.topPages.map((page) => (
                  <tr key={page.path} className="hover:bg-slate-50/80">
                    <td className="p-3 font-semibold text-indigo-700 flex items-center gap-1.5">
                      <span className="truncate">{page.path}</span>
                    </td>
                    <td className="p-3 text-right font-bold text-slate-900">{page.views.toLocaleString()}</td>
                    <td className="p-3 text-right text-slate-600">{page.uniqueViews.toLocaleString()}</td>
                    <td className="p-3 text-right text-slate-600">{page.avgTimeOnPage}</td>
                    <td className="p-3 text-right font-semibold text-emerald-600">{page.bounceRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Device Types (4 cols) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-amber-600" />
              Device Hardware Breakdown
            </h2>
            <p className="text-xs text-slate-500">User screen & device type</p>
          </div>

          <div className="space-y-4 pt-2">
            {analytics.devices.map((dev) => (
              <div key={dev.device} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span className="flex items-center gap-2">
                    {dev.device.includes('Desktop') && <Laptop className="w-4 h-4 text-indigo-600" />}
                    {dev.device.includes('Mobile') && <Smartphone className="w-4 h-4 text-emerald-600" />}
                    {dev.device.includes('Tablet') && <Tablet className="w-4 h-4 text-amber-600" />}
                    {dev.device}
                  </span>
                  <span>{dev.percentage}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 rounded-full"
                    style={{ width: `${dev.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
