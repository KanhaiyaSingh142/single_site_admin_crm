import React, { useState } from 'react';
import { Lead, LeadStatus, LeadSource, WebsiteConfig, PropertyListing } from '../../types';
import {
  Users,
  Plus,
  Search,
  Filter,
  Download,
  Kanban,
  Table as TableIcon,
  Phone,
  Mail,
  Calendar,
  MessageSquare,
  ChevronRight,
  X,
  Send,
  Tag,
  DollarSign,
  Check,
  Building
} from 'lucide-react';

interface CrmPipelineTabProps {
  leads: Lead[];
  site: WebsiteConfig;
  properties: PropertyListing[];
  onUpdateLeadStatus: (leadId: string, newStatus: LeadStatus) => void;
  onAddLeadNote: (leadId: string, noteText: string) => void;
  onOpenAddLeadModal: () => void;
  selectedLead: Lead | null;
  setSelectedLead: (lead: Lead | null) => void;
}

const STAGES: { id: LeadStatus; label: string; color: string; border: string }[] = [
  { id: 'new', label: 'New Inquiry', color: 'bg-amber-100 text-amber-700', border: 'border-amber-200' },
  { id: 'contacted', label: 'Contacted', color: 'bg-blue-100 text-blue-700', border: 'border-blue-200' },
  { id: 'scheduled_tour', label: 'Tour / Call Scheduled', color: 'bg-indigo-100 text-indigo-700', border: 'border-indigo-200' },
  { id: 'in_negotiation', label: 'In Negotiation', color: 'bg-violet-100 text-violet-700', border: 'border-violet-200' },
  { id: 'closed_won', label: 'Closed Deal', color: 'bg-emerald-100 text-emerald-700', border: 'border-emerald-200' },
  { id: 'closed_lost', label: 'Closed Lost', color: 'bg-slate-100 text-slate-600', border: 'border-slate-200' }
];

export const CrmPipelineTab: React.FC<CrmPipelineTabProps> = ({
  leads,
  site,
  properties,
  onUpdateLeadStatus,
  onAddLeadNote,
  onOpenAddLeadModal,
  selectedLead,
  setSelectedLead
}) => {
  const [viewMode, setViewMode] = useState<'kanban' | 'table'>('kanban');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSource, setFilterSource] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [newNoteInput, setNewNoteInput] = useState('');

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.clientEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.propertyTitle && lead.propertyTitle.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSource = filterSource === 'all' || lead.source === filterSource;
    const matchesStatus = filterStatus === 'all' || lead.status === filterStatus;
    return matchesSearch && matchesSource && matchesStatus;
  });

  const handleExportCSV = () => {
    const headers = ['ID', 'Client Name', 'Email', 'Phone', 'Source', 'Property Title', 'Status', 'Estimated Value ($)', 'Created At', 'Message', 'Notes Count'];
    const rows = filteredLeads.map((l) => [
      l.id,
      `"${(l.clientName || '').replace(/"/g, '""')}"`,
      `"${(l.clientEmail || '').replace(/"/g, '""')}"`,
      `"${(l.clientPhone || '').replace(/"/g, '""')}"`,
      `"${(l.source || '').replace(/"/g, '""')}"`,
      `"${(l.propertyTitle || '').replace(/"/g, '""')}"`,
      l.status,
      l.estimatedValue || 0,
      l.createdAt || '',
      `"${(l.message || '').replace(/"/g, '""')}"`,
      (l.notes || []).length
    ]);
    const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    const siteSlug = site.name ? site.name.toLowerCase().replace(/[^a-z0-9]+/g, '_') : 'website';
    link.setAttribute('download', `${siteSlug}_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleAddNote = () => {
    if (!selectedLead || !newNoteInput.trim()) return;
    onAddLeadNote(selectedLead.id, newNoteInput.trim());
    setNewNoteInput('');
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-600" />
            CRM Client Leads & Pipeline
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Track incoming property inquiries, deal values, schedule walkthroughs, and client touchpoints.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* View Mode Toggle */}
          <div className="bg-slate-100 border border-slate-200 p-1 rounded-lg flex items-center gap-1">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                viewMode === 'kanban' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Kanban className="w-3.5 h-3.5 inline mr-1" />
              <span>Kanban</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                viewMode === 'table' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5 inline mr-1" />
              <span>Table</span>
            </button>
          </div>

          <button
            onClick={handleExportCSV}
            className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-indigo-600" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={onOpenAddLeadModal}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg shadow-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>New Lead</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-white border border-slate-200 p-3 rounded-xl shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search leads by client name, email, or property title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-lg pl-9 pr-3 py-2 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          >
            <option value="all">All Stages</option>
            {STAGES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <select
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          >
            <option value="all">All Lead Sources</option>
            <option value="Website Contact Form">Website Contact Form</option>
            <option value="Property Inquiry">Property Inquiry</option>
            <option value="Schedule Tour">Schedule Tour</option>
            <option value="Direct Email">Direct Email</option>
          </select>
        </div>
      </div>

      {/* KANBAN BOARD VIEW */}
      {viewMode === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 overflow-x-auto pb-4">
          {STAGES.map((stage) => {
            const stageLeads = filteredLeads.filter((l) => l.status === stage.id);
            const stageTotalVal = stageLeads.reduce((a, b) => a + (b.estimatedValue || 0), 0);

            return (
              <div
                key={stage.id}
                className="bg-slate-100/70 border border-slate-200 rounded-xl p-3 flex flex-col min-w-[260px] shadow-sm"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${stage.color} ${stage.border}`}>
                      {stage.label}
                    </span>
                    <span className="text-xs font-bold text-slate-500">({stageLeads.length})</span>
                  </div>
                  <span className="text-[11px] font-bold text-slate-600">
                    ${(stageTotalVal / 1000000).toFixed(1)}M
                  </span>
                </div>

                {/* Column Cards Container */}
                <div className="space-y-3 flex-1 overflow-y-auto max-h-[600px] pr-1">
                  {stageLeads.map((lead) => (
                    <div
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      className="bg-white border border-slate-200 hover:border-indigo-300 rounded-xl p-3.5 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {lead.clientName}
                        </h3>
                        <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                          ${(lead.estimatedValue / 1000).toFixed(0)}k
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-500 mt-1 truncate">{lead.clientEmail}</p>

                      {lead.propertyTitle && (
                        <div className="mt-2.5 bg-slate-50 p-2 rounded-lg border border-slate-200 text-[11px] text-indigo-700 font-semibold truncate flex items-center gap-1">
                          <Building className="w-3 h-3 shrink-0 text-amber-600" />
                          <span className="truncate">{lead.propertyTitle}</span>
                        </div>
                      )}

                      {/* Move Stage Selector */}
                      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[10px]">
                        <span className="text-slate-500 font-medium">{lead.source}</span>
                        <select
                          value={lead.status}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => {
                            e.stopPropagation();
                            onUpdateLeadStatus(lead.id, e.target.value as LeadStatus);
                          }}
                          className="bg-slate-50 border border-slate-200 text-slate-700 rounded px-1.5 py-0.5 text-[10px] focus:outline-none"
                        >
                          {STAGES.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}

                  {stageLeads.length === 0 && (
                    <div className="border border-dashed border-slate-300 rounded-xl p-6 text-center text-slate-400 text-xs">
                      No leads in this stage
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* TABLE LIST VIEW */
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Client Name</th>
                  <th className="p-3.5">Contact Info</th>
                  <th className="p-3.5">Inquired Property</th>
                  <th className="p-3.5">Source</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Est. Value</th>
                  <th className="p-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3.5 font-bold text-slate-900">{lead.clientName}</td>
                    <td className="p-3.5">
                      <div className="font-medium text-slate-800">{lead.clientEmail}</div>
                      <div className="text-[11px] text-slate-400">{lead.clientPhone}</div>
                    </td>
                    <td className="p-3.5 font-semibold text-indigo-600 max-w-[200px] truncate">
                      {lead.propertyTitle || 'General Contact Inquiry'}
                    </td>
                    <td className="p-3.5 text-slate-500">{lead.source}</td>
                    <td className="p-3.5">
                      <select
                        value={lead.status}
                        onChange={(e) => onUpdateLeadStatus(lead.id, e.target.value as LeadStatus)}
                        className="bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-md px-2 py-1"
                      >
                        {STAGES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-3.5 text-right font-bold text-emerald-600">
                      ${lead.estimatedValue.toLocaleString()}
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => setSelectedLead(lead)}
                        className="bg-indigo-50 hover:bg-indigo-100 text-indigo-600 px-3 py-1 rounded-lg text-xs font-bold transition-colors"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* LEAD DETAIL DRAWER MODAL */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex justify-end animate-in fade-in">
          <div className="w-full max-w-xl bg-white border-l border-slate-200 h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl text-slate-900">
            <div>
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                    Client Lead Record
                  </span>
                  <span className="text-xs text-slate-500">ID: {selectedLead.id}</span>
                </div>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Client Summary Header */}
              <div className="mt-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">{selectedLead.clientName}</h2>
                    <p className="text-xs text-indigo-600 font-semibold mt-0.5">{selectedLead.source}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-emerald-600">
                      ${selectedLead.estimatedValue.toLocaleString()}
                    </div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider">Est. Deal Value</span>
                  </div>
                </div>

                {/* Quick Action Triggers */}
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <a
                    href={`mailto:${selectedLead.clientEmail}`}
                    className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-bold p-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-indigo-600" />
                    <span>Email Client</span>
                  </a>
                  <a
                    href={`tel:${selectedLead.clientPhone}`}
                    className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-bold p-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-emerald-600" />
                    <span>Call Phone</span>
                  </a>
                </div>
              </div>

              {/* Message / Inquiry Box */}
              {selectedLead.message && (
                <div className="mt-5 bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-amber-600" />
                    <span>Inquiry Message</span>
                  </div>
                  <p className="text-xs text-slate-700 italic leading-relaxed">
                    "{selectedLead.message}"
                  </p>
                </div>
              )}

              {/* Inquired Property Banner */}
              {selectedLead.propertyTitle && (
                <div className="mt-4 bg-indigo-50 border border-indigo-200 rounded-xl p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Building className="w-5 h-5 text-amber-600" />
                    <div>
                      <div className="text-[10px] uppercase font-bold text-indigo-700">Target Property</div>
                      <div className="text-xs font-bold text-slate-900">{selectedLead.propertyTitle}</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Timestamped Agent Notes */}
              <div className="mt-6">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                  Interaction Activity Notes
                </h3>

                <div className="space-y-2 mb-4 max-h-48 overflow-y-auto pr-1">
                  {selectedLead.notes.map((note) => (
                    <div key={note.id} className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs">
                      <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                        <span className="font-bold text-indigo-600">{note.author}</span>
                        <span>{new Date(note.createdAt).toLocaleString()}</span>
                      </div>
                      <p className="text-slate-800 font-medium">{note.text}</p>
                    </div>
                  ))}
                  {selectedLead.notes.length === 0 && (
                    <p className="text-xs text-slate-400 italic">No notes logged yet.</p>
                  )}
                </div>

                {/* Add Note Input */}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Log call outcome, private offer detail..."
                    value={newNoteInput}
                    onChange={(e) => setNewNoteInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
                    className="flex-1 bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-xl px-3 py-2 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    onClick={handleAddNote}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3 py-2 rounded-xl transition-colors flex items-center gap-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Log</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Status Changer */}
            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Pipeline Stage:</span>
              <select
                value={selectedLead.status}
                onChange={(e) => {
                  const newS = e.target.value as LeadStatus;
                  onUpdateLeadStatus(selectedLead.id, newS);
                  setSelectedLead({ ...selectedLead, status: newS });
                }}
                className="bg-slate-50 border border-slate-300 text-slate-900 text-xs font-bold rounded-xl px-3 py-1.5 focus:outline-none"
              >
                {STAGES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
