import React, { useState } from 'react';
import { WebsiteConfig, SiteSection } from '../../types';
import {
  Layers,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Edit3,
  Save,
  CheckCircle2,
  Globe,
  Plus,
  Trash2,
  Image as ImageIcon
} from 'lucide-react';

interface ContentManagerTabProps {
  site: WebsiteConfig;
  onUpdateSiteSections: (updatedSections: SiteSection[]) => void;
  onOpenLiveSite: () => void;
}

export const ContentManagerTab: React.FC<ContentManagerTabProps> = ({
  site,
  onUpdateSiteSections,
  onOpenLiveSite
}) => {
  const [sections, setSections] = useState<SiteSection[]>(
    [...site.sections].sort((a, b) => a.order - b.order)
  );
  const [activeEditingId, setActiveEditingId] = useState<string>(sections[0]?.id || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const activeSection = sections.find((s) => s.id === activeEditingId);

  const handleToggleSection = (id: string) => {
    const updated = sections.map((sec) =>
      sec.id === id ? { ...sec, enabled: !sec.enabled } : sec
    );
    setSections(updated);
    onUpdateSiteSections(updated);
  };

  const handleMoveOrder = (id: string, direction: 'up' | 'down') => {
    const index = sections.findIndex((s) => s.id === id);
    if (index < 0) return;
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === sections.length - 1) return;

    const newSections = [...sections];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const temp = newSections[index];
    newSections[index] = newSections[targetIndex];
    newSections[targetIndex] = temp;

    // re-assign order numbers
    const reordered = newSections.map((sec, idx) => ({ ...sec, order: idx + 1 }));
    setSections(reordered);
    onUpdateSiteSections(reordered);
  };

  const handleUpdateSectionField = (field: keyof SiteSection, value: any) => {
    if (!activeEditingId) return;
    const updated = sections.map((sec) =>
      sec.id === activeEditingId ? { ...sec, [field]: value } : sec
    );
    setSections(updated);
    onUpdateSiteSections(updated);
  };

  const handleUpdateSettingsField = (key: string, value: any) => {
    if (!activeEditingId || !activeSection) return;
    const updatedSettings = { ...(activeSection.settings || {}), [key]: value };
    const updated = sections.map((sec) =>
      sec.id === activeEditingId ? { ...sec, settings: updatedSettings } : sec
    );
    setSections(updated);
    onUpdateSiteSections(updated);
  };

  const handleSaveAll = () => {
    onUpdateSiteSections(sections);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600" />
            Website Section & Content CMS Editor
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Customize layout structure, reorder page sections, edit headlines, and update marketing copy for {site.name}.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {savedSuccess && (
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-4 h-4" />
              Changes Saved!
            </span>
          )}
          <button
            onClick={handleSaveAll}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg shadow-sm transition-all flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            <span>Save All Sections</span>
          </button>
          <button
            onClick={onOpenLiveSite}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg transition-all flex items-center gap-1.5"
          >
            <Globe className="w-4 h-4" />
            <span>Live Preview</span>
          </button>
        </div>
      </div>

      {/* Main Split Grid: Left Section Tree vs Right Editor & Visual Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Section List & Ordering (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
              Site Section Structure ({sections.length})
            </h2>

            <div className="space-y-2">
              {sections.map((sec, idx) => {
                const isSelected = sec.id === activeEditingId;
                return (
                  <div
                    key={sec.id}
                    onClick={() => setActiveEditingId(sec.id)}
                    className={`p-3 rounded-xl border text-xs flex items-center justify-between cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-indigo-50 border-indigo-200 text-indigo-900 font-bold shadow-sm'
                        : sec.enabled
                        ? 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                        : 'bg-slate-100 border-slate-200 text-slate-400 opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className="text-[10px] font-bold text-slate-400 w-4">{idx + 1}</span>
                      <span className="truncate">{sec.title}</span>
                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-200 text-indigo-700 border border-slate-300 shrink-0">
                        {sec.type}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 ml-2">
                      {/* Move buttons */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveOrder(sec.id, 'up');
                        }}
                        disabled={idx === 0}
                        className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveOrder(sec.id, 'down');
                        }}
                        disabled={idx === sections.length - 1}
                        className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>

                      {/* Enable/Disable switch */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleSection(sec.id);
                        }}
                        className={`p-1.5 rounded-lg transition-colors ${
                          sec.enabled ? 'text-emerald-600 hover:bg-emerald-50' : 'text-slate-400 hover:bg-slate-200'
                        }`}
                      >
                        {sec.enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Active Section Editor (7 cols) */}
        <div className="lg:col-span-7">
          {activeSection ? (
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div>
                  <span className="text-[10px] font-bold uppercase text-indigo-600 tracking-wider">
                    Editing Section
                  </span>
                  <h2 className="text-lg font-bold text-slate-900">{activeSection.title}</h2>
                </div>
              </div>

              {/* Title Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Section Headline / Title</label>
                <input
                  type="text"
                  value={activeSection.title}
                  onChange={(e) => handleUpdateSectionField('title', e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 font-medium"
                />
              </div>

              {/* Subtitle Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subtitle / Tagline</label>
                <input
                  type="text"
                  value={activeSection.subtitle || ''}
                  onChange={(e) => handleUpdateSectionField('subtitle', e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 font-medium"
                />
              </div>

              {/* Main Body Copy Textarea */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Section Body Content</label>
                <textarea
                  value={activeSection.content || ''}
                  onChange={(e) => handleUpdateSectionField('content', e.target.value)}
                  rows={4}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-3 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 leading-relaxed font-medium"
                />
              </div>

              {/* Hero Specific Settings (Background Image, CTA Button Text) */}
              {activeSection.type === 'hero' && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
                  <h3 className="text-xs font-bold text-indigo-700 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4" />
                    <span>Hero Visual & Call To Action Settings</span>
                  </h3>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Background Image URL</label>
                    <input
                      type="text"
                      value={activeSection.settings?.bgImageUrl || ''}
                      onChange={(e) => handleUpdateSettingsField('bgImageUrl', e.target.value)}
                      className="w-full bg-white border border-slate-200 text-slate-900 text-xs rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Primary CTA Button</label>
                      <input
                        type="text"
                        value={activeSection.settings?.ctaText || ''}
                        onChange={(e) => handleUpdateSettingsField('ctaText', e.target.value)}
                        className="w-full bg-white border border-slate-200 text-slate-900 text-xs rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Secondary Button</label>
                      <input
                        type="text"
                        value={activeSection.settings?.secondaryCta || ''}
                        onChange={(e) => handleUpdateSettingsField('secondaryCta', e.target.value)}
                        className="w-full bg-white border border-slate-200 text-slate-900 text-xs rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Live Sandbox Card Preview */}
              <div className="mt-6 border-t border-slate-200 pt-4">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Section Visual Render Preview
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center space-y-2 relative overflow-hidden text-white shadow-sm">
                  {activeSection.settings?.bgImageUrl && (
                    <div
                      className="absolute inset-0 opacity-20 bg-cover bg-center"
                      style={{ backgroundImage: `url(${activeSection.settings.bgImageUrl})` }}
                    />
                  )}
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold text-white">{activeSection.title}</h3>
                    {activeSection.subtitle && (
                      <p className="text-xs font-bold text-indigo-300">{activeSection.subtitle}</p>
                    )}
                    {activeSection.content && (
                      <p className="text-xs text-slate-300 max-w-lg mx-auto pt-2">{activeSection.content}</p>
                    )}
                    {activeSection.settings?.ctaText && (
                      <div className="pt-3">
                        <span className="inline-block bg-indigo-600 text-white text-xs font-bold px-4 py-2 rounded-lg shadow">
                          {activeSection.settings.ctaText}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-slate-400 text-xs">
              Select a section from the left column to begin editing.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
