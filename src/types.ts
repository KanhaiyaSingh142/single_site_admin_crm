export type SiteType = 'real_estate' | 'business_agency' | 'corporate_portfolio' | 'landing_page';

export type LeadStatus = 'new' | 'contacted' | 'in_negotiation' | 'scheduled_tour' | 'closed_won' | 'closed_lost';

export type LeadSource = 'Website Contact Form' | 'Property Inquiry' | 'Schedule Tour' | 'Direct Email' | 'Phone' | 'Social Media';

export interface LeadNote {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface Lead {
  id: string;
  siteId: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  source: LeadSource;
  propertyId?: string;
  propertyTitle?: string;
  status: LeadStatus;
  estimatedValue: number;
  notes: LeadNote[];
  createdAt: string;
  lastFollowUp?: string;
  tags: string[];
  message?: string;
}

export interface PropertyListing {
  id: string;
  siteId: string;
  title: string;
  slug: string;
  price: number;
  priceType: 'sale' | 'rent';
  address: string;
  city: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  propertyType: 'Villa' | 'Apartment' | 'Penthouse' | 'Commercial' | 'Townhouse';
  status: 'For Sale' | 'For Rent' | 'Sold' | 'Pending';
  featured: boolean;
  mainImage: string;
  images: string[];
  description: string;
  amenities: string[];
  agentName: string;
  agentPhone: string;
  agentEmail: string;
  yearBuilt: number;
  garageSpaces: number;
}

export interface SiteSection {
  id: string;
  type: 'hero' | 'about' | 'featured_properties' | 'services' | 'testimonials' | 'stats' | 'contact' | 'faq' | 'cta';
  title: string;
  subtitle?: string;
  content?: string;
  enabled: boolean;
  order: number;
  settings?: Record<string, any>;
}

export interface WebsiteConfig {
  id: string;
  name: string;
  type: SiteType;
  domain: string;
  status: 'published' | 'draft' | 'maintenance';
  logoText: string;
  primaryColor: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  sections: SiteSection[];
  createdAt: string;
  updatedAt: string;
}

export interface MetricDataPoint {
  date: string;
  pageViews: number;
  uniqueVisitors: number;
  leadsCaptured: number;
}

export interface PageMetric {
  path: string;
  views: number;
  uniqueViews: number;
  avgTimeOnPage: string;
  bounceRate: string;
}

export interface TrafficSourceMetric {
  source: string;
  visitors: number;
  percentage: number;
}

export interface DeviceMetric {
  device: string;
  percentage: number;
  count: number;
}

export interface SiteAnalytics {
  timeSeries: MetricDataPoint[];
  topPages: PageMetric[];
  trafficSources: TrafficSourceMetric[];
  devices: DeviceMetric[];
  totalViews30Days: number;
  totalUnique30Days: number;
  avgBounceRate: number;
  conversionRate: number;
}
