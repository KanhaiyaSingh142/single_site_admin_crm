import React, { useState } from 'react';
import { WebsiteConfig, PropertyListing, Lead } from '../../types';
import {
  X,
  Building,
  Phone,
  Mail,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Calendar,
  Send,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Star,
  Globe,
  SlidersHorizontal
} from 'lucide-react';

interface LiveFrontendViewProps {
  site: WebsiteConfig;
  properties: PropertyListing[];
  onClose: () => void;
  onSubmitNewLead: (lead: Partial<Lead>) => void;
}

export const LiveFrontendView: React.FC<LiveFrontendViewProps> = ({
  site,
  properties,
  onClose,
  onSubmitNewLead
}) => {
  const [selectedPropertyForTour, setSelectedPropertyForTour] = useState<PropertyListing | null>(null);
  const [tourDate, setTourDate] = useState('2026-07-28');

  // Contact Form State
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientMessage, setClientMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Property filter
  const [propertyTypeFilter, setPropertyTypeFilter] = useState('all');

  const enabledSections = [...site.sections]
    .filter((s) => s.enabled)
    .sort((a, b) => a.order - b.order);

  const siteProperties = properties.filter((p) => p.siteId === site.id);
  const filteredProperties = siteProperties.filter(
    (p) => propertyTypeFilter === 'all' || p.propertyType === propertyTypeFilter
  );

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail) return;

    onSubmitNewLead({
      siteId: site.id,
      clientName,
      clientEmail,
      clientPhone: clientPhone || '+1 (555) 000-1234',
      source: 'Website Contact Form',
      message: clientMessage || 'Interested in inquiring about services and listings.',
      status: 'new',
      estimatedValue: site.type === 'real_estate' ? 5000000 : 25000,
      tags: ['Website Lead', 'Contact Page']
    });

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setClientName('');
      setClientEmail('');
      setClientPhone('');
      setClientMessage('');
    }, 4000);
  };

  const handleTourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail || !selectedPropertyForTour) return;

    onSubmitNewLead({
      siteId: site.id,
      clientName,
      clientEmail,
      clientPhone: clientPhone || '+1 (555) 000-1234',
      source: 'Schedule Tour',
      propertyId: selectedPropertyForTour.id,
      propertyTitle: selectedPropertyForTour.title,
      message: `Requested private walkthrough tour on ${tourDate}. Note: "${clientMessage || 'Looking forward to viewing.'}"`,
      status: 'scheduled_tour',
      estimatedValue: selectedPropertyForTour.price,
      tags: ['Tour Requested', selectedPropertyForTour.city]
    });

    setFormSubmitted(true);
    setSelectedPropertyForTour(null);
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-slate-100 flex flex-col overflow-y-auto animate-in fade-in">
      {/* Admin Live View Bar */}
      <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-4 py-2.5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-bold text-white">LIVE FRONTEND SIMULATOR:</span>
          <span className="text-indigo-300 font-mono bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-500/30">
            https://{site.domain}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-slate-400 text-[11px] hidden sm:inline">
            Form submissions sync live to CRM
          </span>
          <button
            onClick={onClose}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
          >
            <X className="w-4 h-4" />
            <span>Close Live Preview</span>
          </button>
        </div>
      </div>

      {/* SUCCESS TOAST NOTIFICATION */}
      {formSubmitted && (
        <div className="fixed top-16 right-6 z-50 bg-emerald-600 text-white font-bold text-xs px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-amber-300" />
          <span>Inquiry Submitted! Lead synced to CRM pipeline.</span>
        </div>
      )}

      {/* CLIENT-FACING WEBSITE HEADER */}
      <header className="bg-slate-950/90 border-b border-slate-800/80 sticky top-10 z-40 backdrop-blur-md px-6 lg:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-indigo-600 flex items-center justify-center font-black text-white tracking-widest text-lg">
              {site.logoText.charAt(0)}
            </div>
            <span className="font-black text-lg tracking-wider text-white uppercase">{site.logoText}</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-300">
            <a href="#hero" className="hover:text-indigo-400 transition-colors">Home</a>
            {site.type === 'real_estate' && <a href="#properties" className="hover:text-indigo-400 transition-colors">Properties</a>}
            <a href="#about" className="hover:text-indigo-400 transition-colors">About</a>
            <a href="#services" className="hover:text-indigo-400 transition-colors">Services</a>
            <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact Us</a>
          </nav>

          <a
            href="#contact"
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md"
          >
            Get In Touch
          </a>
        </div>
      </header>

      {/* WEBSITE SECTIONS RENDER LOOP */}
      <main className="flex-1">
        {enabledSections.map((sec) => {
          if (sec.type === 'hero') {
            return (
              <section key={sec.id} id="hero" className="relative min-h-[80vh] flex items-center justify-center py-20 px-6 overflow-hidden bg-slate-950">
                {sec.settings?.bgImageUrl && (
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-30 scale-105"
                    style={{ backgroundImage: `url(${sec.settings.bgImageUrl})` }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />

                <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
                  <div className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs px-4 py-1.5 rounded-full font-bold">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Premier Portfolio • {site.domain}</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
                    {sec.title}
                  </h1>

                  {sec.subtitle && (
                    <p className="text-lg sm:text-xl font-medium text-slate-300 max-w-2xl mx-auto">
                      {sec.subtitle}
                    </p>
                  )}

                  {sec.content && (
                    <p className="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
                      {sec.content}
                    </p>
                  )}

                  <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                    {sec.settings?.ctaText && (
                      <a
                        href="#properties"
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm px-6 py-3.5 rounded-2xl shadow-xl transition-all hover:scale-105"
                      >
                        {sec.settings.ctaText}
                      </a>
                    )}
                    {sec.settings?.secondaryCta && (
                      <a
                        href="#contact"
                        className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-sm px-6 py-3.5 rounded-2xl transition-all"
                      >
                        {sec.settings.secondaryCta}
                      </a>
                    )}
                  </div>
                </div>
              </section>
            );
          }

          if (sec.type === 'featured_properties' && site.type === 'real_estate') {
            return (
              <section key={sec.id} id="properties" className="py-20 px-6 lg:px-12 bg-slate-900/50 border-y border-slate-800">
                <div className="max-w-7xl mx-auto space-y-10">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                      <h2 className="text-2xl lg:text-3xl font-extrabold text-white">{sec.title}</h2>
                      {sec.subtitle && <p className="text-xs sm:text-sm text-slate-400 mt-1">{sec.subtitle}</p>}
                    </div>

                    <div className="flex items-center gap-2">
                      <SlidersHorizontal className="w-4 h-4 text-indigo-400" />
                      <select
                        value={propertyTypeFilter}
                        onChange={(e) => setPropertyTypeFilter(e.target.value)}
                        className="bg-slate-900 border border-slate-700 text-slate-200 text-xs font-semibold rounded-xl px-3 py-2 focus:outline-none"
                      >
                        <option value="all">All Properties</option>
                        <option value="Villa">Villas</option>
                        <option value="Penthouse">Penthouses</option>
                        <option value="Townhouse">Townhouses</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProperties.map((prop) => (
                      <div
                        key={prop.id}
                        className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:border-indigo-500/50 transition-all group"
                      >
                        <div className="h-56 relative overflow-hidden bg-slate-950">
                          <img
                            src={prop.mainImage}
                            alt={prop.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-emerald-400 text-xs font-bold px-3 py-1 rounded-lg">
                            {prop.status}
                          </div>
                          <div className="absolute bottom-3 right-3 bg-slate-950/90 text-white font-black text-sm px-3.5 py-1.5 rounded-xl">
                            ${prop.price.toLocaleString()} {prop.priceType === 'rent' ? '/mo' : ''}
                          </div>
                        </div>

                        <div className="p-5 space-y-3">
                          <div className="text-[10px] font-bold uppercase text-indigo-400 tracking-wider">
                            {prop.propertyType} • {prop.city}
                          </div>
                          <h3 className="text-base font-extrabold text-white">{prop.title}</h3>
                          <p className="text-xs text-slate-400 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-rose-400" />
                            {prop.address}
                          </p>

                          <div className="flex items-center justify-between text-xs text-slate-300 bg-slate-800/80 p-3 rounded-xl">
                            <span>🛏️ {prop.bedrooms} Beds</span>
                            <span>🚿 {prop.bathrooms} Baths</span>
                            <span>📐 {prop.sqft.toLocaleString()} sqft</span>
                          </div>

                          <button
                            onClick={() => setSelectedPropertyForTour(prop)}
                            className="w-full mt-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                          >
                            <Calendar className="w-4 h-4" />
                            <span>Schedule Private Tour</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          if (sec.type === 'about') {
            return (
              <section key={sec.id} id="about" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-4">
                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                      About {site.name}
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                      {sec.title}
                    </h2>
                    {sec.subtitle && <p className="text-sm font-semibold text-slate-300">{sec.subtitle}</p>}
                    {sec.content && (
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pt-2">
                        {sec.content}
                      </p>
                    )}
                  </div>

                  <div className="bg-gradient-to-tr from-slate-900 to-indigo-950 p-8 rounded-3xl border border-slate-800 shadow-2xl relative">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <ShieldCheck className="w-8 h-8 text-emerald-400" />
                        <div>
                          <h4 className="text-sm font-bold text-white">Full Transparency & Discretion</h4>
                          <p className="text-xs text-slate-400">Verified portfolio listings and private client advocacy.</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Building className="w-8 h-8 text-amber-400" />
                        <div>
                          <h4 className="text-sm font-bold text-white">Global Reach & Local Mastery</h4>
                          <p className="text-xs text-slate-400">Deep market intelligence across coastal enclaves.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          }

          if (sec.type === 'services') {
            return (
              <section key={sec.id} id="services" className="py-20 px-6 lg:px-12 bg-slate-900/40 border-t border-slate-800">
                <div className="max-w-7xl mx-auto space-y-10">
                  <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-2xl lg:text-3xl font-extrabold text-white">{sec.title}</h2>
                    {sec.subtitle && <p className="text-xs sm:text-sm text-slate-400 mt-2">{sec.subtitle}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {(sec.settings?.items || []).map((serv: any, idx: number) => (
                      <div
                        key={idx}
                        className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-indigo-500/50 transition-all"
                      >
                        <div className="h-10 w-10 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center font-bold text-sm">
                          0{idx + 1}
                        </div>
                        <h3 className="text-sm font-bold text-white">{serv.title}</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">{serv.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          if (sec.type === 'contact') {
            return (
              <section key={sec.id} id="contact" className="py-20 px-6 lg:px-12 bg-slate-950 border-t border-slate-800">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
                  <div className="lg:col-span-5 space-y-6">
                    <div>
                      <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                        Contact Office
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{sec.title}</h2>
                      {sec.subtitle && <p className="text-xs text-slate-400 mt-2">{sec.subtitle}</p>}
                    </div>

                    <div className="space-y-4 text-xs text-slate-300">
                      <div className="flex items-center gap-3 bg-slate-900 p-4 rounded-xl border border-slate-800">
                        <Mail className="w-5 h-5 text-indigo-400 shrink-0" />
                        <div>
                          <div className="font-bold text-white">Email Us</div>
                          <a href={`mailto:${site.contactEmail}`} className="text-slate-400">{site.contactEmail}</a>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 bg-slate-900 p-4 rounded-xl border border-slate-800">
                        <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                        <div>
                          <div className="font-bold text-white">Call Direct</div>
                          <a href={`tel:${site.contactPhone}`} className="text-slate-400">{site.contactPhone}</a>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 bg-slate-900 p-4 rounded-xl border border-slate-800">
                        <MapPin className="w-5 h-5 text-rose-400 shrink-0" />
                        <div>
                          <div className="font-bold text-white">Headquarters</div>
                          <div className="text-slate-400">{site.address}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* INTERACTIVE WORKING CONTACT FORM */}
                  <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
                    <h3 className="text-lg font-extrabold text-white mb-2">Send Private Inquiry</h3>
                    <p className="text-xs text-slate-400 mb-6">
                      Fill out the form below. Submissions trigger an immediate webhook into the CRM dashboard.
                    </p>

                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-300 mb-1">Your Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Eleanor Vance"
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 text-white text-xs rounded-xl p-3 focus:outline-none focus:border-indigo-500"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-300 mb-1">Email Address *</label>
                          <input
                            type="email"
                            required
                            placeholder="eleanor@example.com"
                            value={clientEmail}
                            onChange={(e) => setClientEmail(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 text-white text-xs rounded-xl p-3 focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">Phone Number</label>
                        <input
                          type="text"
                          placeholder="+1 (310) 555-0199"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 text-white text-xs rounded-xl p-3 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">Inquiry / Requirements</label>
                        <textarea
                          rows={4}
                          placeholder="Tell us about your property requirements, budget range, or preferred locations..."
                          value={clientMessage}
                          onChange={(e) => setClientMessage(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 text-white text-xs rounded-xl p-3 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-3.5 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Inquiry to CRM</span>
                      </button>
                    </form>
                  </div>
                </div>
              </section>
            );
          }

          return null;
        })}
      </main>

      {/* SCHEDULE TOUR MODAL */}
      {selectedPropertyForTour && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-400" />
                Schedule Tour: {selectedPropertyForTour.title}
              </h3>
              <button
                onClick={() => setSelectedPropertyForTour(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleTourSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-300 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Jonathan Sterling"
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-2.5"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="j.sterling@example.com"
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-2.5"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Preferred Tour Date</label>
                <input
                  type="date"
                  value={tourDate}
                  onChange={(e) => setTourDate(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-2.5"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl shadow-lg mt-2"
              >
                Confirm Tour Booking
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-800 py-8 px-6 text-center text-xs text-slate-400">
        <p>© 2026 {site.name}. All rights reserved. Powered by OmniSite CMS Engine.</p>
      </footer>
    </div>
  );
};
