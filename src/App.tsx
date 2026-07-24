import React, { useState } from 'react';
import {
  WebsiteConfig,
  PropertyListing,
  Lead,
  LeadStatus,
  SiteSection
} from './types';
import {
  INITIAL_WEBSITES,
  INITIAL_PROPERTIES,
  INITIAL_LEADS,
  MOCK_ANALYTICS
} from './data/mockData';
import { Header } from './components/Header';
import { Sidebar, TabType } from './components/Sidebar';
import { OverviewTab } from './components/Dashboard/OverviewTab';
import { CrmPipelineTab } from './components/CRM/CrmPipelineTab';
import { ContentManagerTab } from './components/CMS/ContentManagerTab';
import { PropertyListingsTab } from './components/RealEstate/PropertyListingsTab';
import { MetricsAnalyticsTab } from './components/Analytics/MetricsAnalyticsTab';
import { SettingsModal } from './components/SettingsModal';
import { LiveFrontendView } from './components/LiveSite/LiveFrontendView';
import { X, Users } from 'lucide-react';

export default function App() {
  const [site, setSite] = useState<WebsiteConfig>(INITIAL_WEBSITES[0]);
  const [properties, setProperties] = useState<PropertyListing[]>(INITIAL_PROPERTIES);
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [analytics] = useState(MOCK_ANALYTICS);

  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [isLiveSiteOpen, setIsLiveSiteOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals
  const [isNewLeadModalOpen, setIsNewLeadModalOpen] = useState(false);
  const [isAddPropertyModalOpen, setIsAddPropertyModalOpen] = useState(false);
  const [selectedLeadForDrawer, setSelectedLeadForDrawer] = useState<Lead | null>(null);

  // New Lead Form State
  const [newLeadName, setNewLeadName] = useState('');
  const [newLeadEmail, setNewLeadEmail] = useState('');
  const [newLeadPhone, setNewLeadPhone] = useState('');
  const [newLeadValue, setNewLeadValue] = useState('5000000');
  const [newLeadMessage, setNewLeadMessage] = useState('');

  const newLeadsCount = leads.filter((l) => l.status === 'new').length;
  const sitePropertiesCount = properties.length;

  // Handlers
  const handleUpdateLeadStatus = (leadId: string, newStatus: LeadStatus) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
    );
  };

  const handleAddLeadNote = (leadId: string, noteText: string) => {
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id === leadId) {
          const newNote = {
            id: `note-${Date.now()}`,
            author: 'Admin Concierge',
            text: noteText,
            createdAt: new Date().toISOString()
          };
          return { ...l, notes: [newNote, ...l.notes] };
        }
        return l;
      })
    );
    if (selectedLeadForDrawer && selectedLeadForDrawer.id === leadId) {
      setSelectedLeadForDrawer({
        ...selectedLeadForDrawer,
        notes: [
          {
            id: `note-${Date.now()}`,
            author: 'Admin Concierge',
            text: noteText,
            createdAt: new Date().toISOString()
          },
          ...selectedLeadForDrawer.notes
        ]
      });
    }
  };

  const handleCreateNewLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadName || !newLeadEmail) return;

    const newLeadObj: Lead = {
      id: `lead-${Date.now()}`,
      siteId: site.id,
      clientName: newLeadName,
      clientEmail: newLeadEmail,
      clientPhone: newLeadPhone || '+1 (555) 019-2833',
      source: 'Direct Email',
      status: 'new',
      estimatedValue: Number(newLeadValue) || 1000000,
      createdAt: new Date().toISOString(),
      tags: ['Manual Lead', 'High Intent'],
      message: newLeadMessage || 'Manual lead logged directly from admin panel.',
      notes: [
        {
          id: `note-${Date.now()}`,
          author: 'Admin',
          text: 'Lead created manually via CRM panel.',
          createdAt: new Date().toISOString()
        }
      ]
    };

    setLeads([newLeadObj, ...leads]);
    setIsNewLeadModalOpen(false);
    setNewLeadName('');
    setNewLeadEmail('');
    setNewLeadPhone('');
    setNewLeadMessage('');
  };

  const handleUpdateSiteSections = (updatedSections: SiteSection[]) => {
    setSite((prev) => ({ ...prev, sections: updatedSections }));
  };

  const handleUpdateSiteConfig = (updatedSite: WebsiteConfig) => {
    setSite(updatedSite);
  };

  const handleAddProperty = (newProp: PropertyListing) => {
    setProperties([newProp, ...properties]);
  };

  const handleUpdateProperty = (updatedProp: PropertyListing) => {
    setProperties((prev) => prev.map((p) => (p.id === updatedProp.id ? updatedProp : p)));
  };

  const handleDeleteProperty = (propId: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== propId));
  };

  const handleFormSubmittedNewLead = (leadPartial: Partial<Lead>) => {
    const fullLead: Lead = {
      id: `lead-${Date.now()}`,
      siteId: leadPartial.siteId || site.id,
      clientName: leadPartial.clientName || 'Anonymous Visitor',
      clientEmail: leadPartial.clientEmail || 'visitor@example.com',
      clientPhone: leadPartial.clientPhone || '+1 (555) 019-2833',
      source: leadPartial.source || 'Website Contact Form',
      propertyId: leadPartial.propertyId,
      propertyTitle: leadPartial.propertyTitle,
      status: leadPartial.status || 'new',
      estimatedValue: leadPartial.estimatedValue || 2000000,
      createdAt: new Date().toISOString(),
      tags: leadPartial.tags || ['Inquiry'],
      message: leadPartial.message || 'Captured from live website form.',
      notes: [
        {
          id: `note-${Date.now()}`,
          author: 'Live Website Form',
          text: 'Captured from live client-facing website.',
          createdAt: new Date().toISOString()
        }
      ]
    };

    setLeads([fullLead, ...leads]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation Header */}
      <Header
        site={site}
        leads={leads}
        onOpenLiveSite={() => setIsLiveSiteOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Container Layout */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          newLeadsCount={newLeadsCount}
          propertiesCount={sitePropertiesCount}
        />

        {/* Tab Content Area */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {activeTab === 'overview' && (
            <OverviewTab
              site={site}
              leads={leads}
              properties={properties}
              analytics={analytics}
              onSelectLead={(l) => {
                setSelectedLeadForDrawer(l);
                setActiveTab('crm');
              }}
              onNavigateTab={(t) => setActiveTab(t)}
              onOpenLiveSite={() => setIsLiveSiteOpen(true)}
              onAddPropertyModal={() => {
                setActiveTab('properties');
                setIsAddPropertyModalOpen(true);
              }}
              onAddLeadModal={() => setIsNewLeadModalOpen(true)}
            />
          )}

          {activeTab === 'crm' && (
            <CrmPipelineTab
              leads={leads}
              site={site}
              properties={properties}
              onUpdateLeadStatus={handleUpdateLeadStatus}
              onAddLeadNote={handleAddLeadNote}
              onOpenAddLeadModal={() => setIsNewLeadModalOpen(true)}
              selectedLead={selectedLeadForDrawer}
              setSelectedLead={setSelectedLeadForDrawer}
            />
          )}

          {activeTab === 'cms' && (
            <ContentManagerTab
              site={site}
              onUpdateSiteSections={handleUpdateSiteSections}
              onOpenLiveSite={() => setIsLiveSiteOpen(true)}
            />
          )}

          {activeTab === 'properties' && (
            <PropertyListingsTab
              site={site}
              properties={properties}
              onAddProperty={handleAddProperty}
              onUpdateProperty={handleUpdateProperty}
              onDeleteProperty={handleDeleteProperty}
              isAddModalOpen={isAddPropertyModalOpen}
              setIsAddModalOpen={setIsAddPropertyModalOpen}
            />
          )}

          {activeTab === 'analytics' && (
            <MetricsAnalyticsTab site={site} analytics={analytics} />
          )}

          {activeTab === 'settings' && (
            <SettingsModal site={site} onUpdateSiteConfig={handleUpdateSiteConfig} />
          )}
        </main>
      </div>

      {/* LIVE FRONTEND WEBSITE PREVIEW MODAL */}
      {isLiveSiteOpen && (
        <LiveFrontendView
          site={site}
          properties={properties}
          onClose={() => setIsLiveSiteOpen(false)}
          onSubmitNewLead={handleFormSubmittedNewLead}
        />
      )}

      {/* MODAL: ADD MANUAL LEAD */}
      {isNewLeadModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-400" />
                Add New Client Lead
              </h3>
              <button
                onClick={() => setIsNewLeadModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNewLeadSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-300 mb-1">Client Full Name *</label>
                <input
                  type="text"
                  required
                  value={newLeadName}
                  onChange={(e) => setNewLeadName(e.target.value)}
                  placeholder="e.g. Harrison Miller"
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-2.5"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Client Email *</label>
                <input
                  type="email"
                  required
                  value={newLeadEmail}
                  onChange={(e) => setNewLeadEmail(e.target.value)}
                  placeholder="h.miller@example.com"
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-2.5"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={newLeadPhone}
                  onChange={(e) => setNewLeadPhone(e.target.value)}
                  placeholder="+1 (310) 880-1122"
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-2.5"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Estimated Deal Value ($)</label>
                <input
                  type="number"
                  value={newLeadValue}
                  onChange={(e) => setNewLeadValue(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-2.5"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Inquiry / Note</label>
                <textarea
                  rows={3}
                  value={newLeadMessage}
                  onChange={(e) => setNewLeadMessage(e.target.value)}
                  placeholder="Details regarding buyer budget or preferred specs..."
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-2.5"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewLeadModalOpen(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold px-4 py-2 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-5 py-2 rounded-xl shadow-lg"
                >
                  Add Lead to CRM
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
