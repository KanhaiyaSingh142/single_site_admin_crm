import React, { useState } from 'react';
import { PropertyListing, WebsiteConfig } from '../../types';
import {
  Building,
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  X,
  Check,
  Tag
} from 'lucide-react';

interface PropertyListingsTabProps {
  site: WebsiteConfig;
  properties: PropertyListing[];
  onAddProperty: (newProp: PropertyListing) => void;
  onUpdateProperty: (updatedProp: PropertyListing) => void;
  onDeleteProperty: (propId: string) => void;
  isAddModalOpen: boolean;
  setIsAddModalOpen: (open: boolean) => void;
}

export const PropertyListingsTab: React.FC<PropertyListingsTabProps> = ({
  site,
  properties,
  onAddProperty,
  onUpdateProperty,
  onDeleteProperty,
  isAddModalOpen,
  setIsAddModalOpen
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const [editingProp, setEditingProp] = useState<PropertyListing | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<PropertyListing>>({
    title: '',
    price: 1500000,
    priceType: 'sale',
    address: '',
    city: 'Beverly Hills, CA',
    bedrooms: 4,
    bathrooms: 4,
    sqft: 4500,
    propertyType: 'Villa',
    status: 'For Sale',
    featured: true,
    mainImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    description: '',
    amenities: ['Ocean View', 'Pool', 'Smart Home', 'Garage'],
    agentName: site.name,
    agentPhone: site.contactPhone,
    agentEmail: site.contactEmail,
    yearBuilt: 2024,
    garageSpaces: 3
  });

  const siteProps = properties.filter((p) => p.siteId === site.id);

  const filteredProps = siteProps.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesType = typeFilter === 'all' || p.propertyType === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleOpenEdit = (prop: PropertyListing) => {
    setEditingProp(prop);
    setFormData(prop);
    setIsAddModalOpen(true);
  };

  const handleOpenNew = () => {
    setEditingProp(null);
    setFormData({
      title: '',
      price: 2500000,
      priceType: 'sale',
      address: '',
      city: 'Malibu, CA',
      bedrooms: 4,
      bathrooms: 5,
      sqft: 5000,
      propertyType: 'Villa',
      status: 'For Sale',
      featured: true,
      mainImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      description: '',
      amenities: ['Pool', 'Spa', 'Wine Cellar'],
      agentName: 'Lead Broker',
      agentPhone: site.contactPhone,
      agentEmail: site.contactEmail,
      yearBuilt: 2024,
      garageSpaces: 3
    });
    setIsAddModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.price || !formData.address) {
      alert('Please fill in required fields: Title, Address, and Price');
      return;
    }

    if (editingProp) {
      const updated: PropertyListing = {
        ...editingProp,
        ...(formData as PropertyListing)
      };
      onUpdateProperty(updated);
    } else {
      const newListing: PropertyListing = {
        id: `prop-${Date.now()}`,
        siteId: site.id,
        title: formData.title || 'Luxury Estate',
        slug: (formData.title || '').toLowerCase().replace(/[^a-z0-0]/g, '-'),
        price: Number(formData.price) || 1000000,
        priceType: formData.priceType || 'sale',
        address: formData.address || '',
        city: formData.city || 'California',
        bedrooms: Number(formData.bedrooms) || 3,
        bathrooms: Number(formData.bathrooms) || 3,
        sqft: Number(formData.sqft) || 3000,
        propertyType: formData.propertyType || 'Villa',
        status: formData.status || 'For Sale',
        featured: formData.featured ?? true,
        mainImage: formData.mainImage || 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
        images: [formData.mainImage || 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'],
        description: formData.description || 'Luxury residence with modern finishes.',
        amenities: formData.amenities || ['Pool', 'Security'],
        agentName: formData.agentName || 'Concierge',
        agentPhone: formData.agentPhone || site.contactPhone,
        agentEmail: formData.agentEmail || site.contactEmail,
        yearBuilt: Number(formData.yearBuilt) || 2024,
        garageSpaces: Number(formData.garageSpaces) || 2
      };
      onAddProperty(newListing);
    }

    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Building className="w-5 h-5 text-amber-600" />
            Real Estate Portfolio Catalog ({siteProps.length})
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage luxury properties, pricing, specs, virtual tour galleries, and status badges shown on {site.domain}.
          </p>
        </div>

        <button
          onClick={handleOpenNew}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg shadow-sm transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Listing</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-white border border-slate-200 p-3 rounded-xl shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search listings by title, city, or address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-lg pl-9 pr-3 py-2 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 font-medium"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Statuses</option>
            <option value="For Sale">For Sale</option>
            <option value="For Rent">For Rent</option>
            <option value="Pending">Pending</option>
            <option value="Sold">Sold</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Property Types</option>
            <option value="Villa">Villa</option>
            <option value="Penthouse">Penthouse</option>
            <option value="Apartment">Apartment</option>
            <option value="Townhouse">Townhouse</option>
          </select>
        </div>
      </div>

      {/* Property Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProps.map((prop) => (
          <div
            key={prop.id}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:border-slate-300 hover:shadow-md transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="h-48 relative overflow-hidden bg-slate-100">
                <img
                  src={prop.mainImage}
                  alt={prop.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-md shadow ${
                      prop.status === 'For Sale'
                        ? 'bg-emerald-600 text-white'
                        : prop.status === 'For Rent'
                        ? 'bg-blue-600 text-white'
                        : 'bg-amber-600 text-white'
                    }`}
                  >
                    {prop.status}
                  </span>
                  {prop.featured && (
                    <span className="text-[10px] font-bold bg-indigo-600 text-white px-2 py-1 rounded-md shadow">
                      ★ Featured
                    </span>
                  )}
                </div>

                <div className="absolute bottom-3 right-3 bg-slate-900 text-white font-bold text-sm px-3 py-1 rounded-lg shadow">
                  ${prop.price.toLocaleString()} {prop.priceType === 'rent' ? '/mo' : ''}
                </div>
              </div>

              <div className="p-4 space-y-2">
                <div className="text-[10px] font-bold uppercase text-indigo-600 tracking-wider">
                  {prop.propertyType} • Built {prop.yearBuilt}
                </div>
                <h2 className="text-sm font-bold text-slate-900 line-clamp-1">{prop.title}</h2>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  <span className="truncate">{prop.address}, {prop.city}</span>
                </p>

                <p className="text-xs text-slate-600 line-clamp-2 pt-1">{prop.description}</p>

                {/* Specs */}
                <div className="flex items-center justify-between text-xs text-slate-700 bg-slate-50 border border-slate-200 p-2.5 rounded-xl mt-3">
                  <span className="flex items-center gap-1 font-semibold">
                    <BedDouble className="w-3.5 h-3.5 text-indigo-600" />
                    {prop.bedrooms} Beds
                  </span>
                  <span className="flex items-center gap-1 font-semibold">
                    <Bath className="w-3.5 h-3.5 text-indigo-600" />
                    {prop.bathrooms} Baths
                  </span>
                  <span className="flex items-center gap-1 font-semibold">
                    <Maximize2 className="w-3.5 h-3.5 text-indigo-600" />
                    {prop.sqft.toLocaleString()} sqft
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-4 pt-0 border-t border-slate-100 mt-3 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 font-medium">Broker: {prop.agentName}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEdit(prop)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete listing "${prop.title}"?`)) {
                      onDeleteProperty(prop.id);
                    }
                  }}
                  className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredProps.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-400 text-xs bg-white border border-slate-200 rounded-xl shadow-sm">
            No properties matching filter criteria.
          </div>
        )}
      </div>

      {/* ADD / EDIT PROPERTY MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full p-6 shadow-2xl space-y-5 my-8 text-slate-900">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Building className="w-5 h-5 text-amber-600" />
                {editingProp ? 'Edit Property Listing' : 'Add New Real Estate Property'}
              </h2>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Property Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title || ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. The Glass Villa at Malibu Coast"
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Price ($) *</label>
                  <input
                    type="number"
                    required
                    value={formData.price || ''}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Price Type</label>
                  <select
                    value={formData.priceType || 'sale'}
                    onChange={(e) => setFormData({ ...formData, priceType: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="sale">For Sale (Full Price)</option>
                    <option value="rent">For Rent (Monthly)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Address *</label>
                  <input
                    type="text"
                    required
                    value={formData.address || ''}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">City, State</label>
                  <input
                    type="text"
                    value={formData.city || ''}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Bedrooms</label>
                  <input
                    type="number"
                    value={formData.bedrooms || 3}
                    onChange={(e) => setFormData({ ...formData, bedrooms: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Bathrooms</label>
                  <input
                    type="number"
                    value={formData.bathrooms || 3}
                    onChange={(e) => setFormData({ ...formData, bathrooms: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Square Feet (sqft)</label>
                  <input
                    type="number"
                    value={formData.sqft || 3000}
                    onChange={(e) => setFormData({ ...formData, sqft: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Property Type</label>
                  <select
                    value={formData.propertyType || 'Villa'}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Villa">Villa</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Townhouse">Townhouse</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Main Image URL</label>
                  <input
                    type="text"
                    value={formData.mainImage || ''}
                    onChange={(e) => setFormData({ ...formData, mainImage: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Listing Description</label>
                  <textarea
                    rows={3}
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Enter full property details, views, features..."
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-4 py-2 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold uppercase tracking-wider px-5 py-2 rounded-lg shadow-sm"
                >
                  {editingProp ? 'Update Listing' : 'Save New Property'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
