import { WebsiteConfig, PropertyListing, Lead, SiteAnalytics } from '../types';

export const INITIAL_WEBSITES: WebsiteConfig[] = [
  {
    id: 'site-1',
    name: 'Aura Luxury Estates',
    type: 'real_estate',
    domain: 'auraluxuryestates.com',
    status: 'published',
    logoText: 'AURA ESTATES',
    primaryColor: '#0f172a',
    contactEmail: 'concierge@auraluxuryestates.com',
    contactPhone: '+1 (800) 555-0199',
    address: '742 Evergreen Terrace, Beverly Hills, CA 90210',
    createdAt: '2026-01-10',
    updatedAt: '2026-07-22',
    sections: [
      {
        id: 'sec-hero',
        type: 'hero',
        title: 'Architectural Masterpieces & Prime Coastal Estates',
        subtitle: 'Curated luxury living in the most sought-after coastal enclaves.',
        content: 'Discover ultra-exclusive residences, private penthouses, and waterfront villas with bespoke architectural craftsmanship.',
        enabled: true,
        order: 1,
        settings: {
          ctaText: 'Explore Exclusive Portfolio',
          secondaryCta: 'Schedule Private Tour',
          bgImageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80'
        }
      },
      {
        id: 'sec-props',
        type: 'featured_properties',
        title: 'Featured Premier Listings',
        subtitle: 'Handpicked luxury properties available for immediate acquisition',
        enabled: true,
        order: 2,
      },
      {
        id: 'sec-stats',
        type: 'stats',
        title: 'Excellence in Numbers',
        enabled: true,
        order: 3,
        settings: {
          stats: [
            { label: 'Volume Sold', value: '$1.4B+' },
            { label: 'Exclusive Listings', value: '180+' },
            { label: 'Average Days on Market', value: '24 Days' },
            { label: 'Client Satisfaction', value: '99.8%' }
          ]
        }
      },
      {
        id: 'sec-about',
        type: 'about',
        title: 'Redefining High-End Real Estate Brokerage',
        subtitle: 'Trusted by visionary buyers, investors, and elite architectural collectors worldwide.',
        content: 'With over two decades of premier real estate advisory experience, Aura Estates combines proprietary market intelligence with discreet personal service to navigate complex transactions effortlessly.',
        enabled: true,
        order: 4,
      },
      {
        id: 'sec-services',
        type: 'services',
        title: 'Bespoke Advisory Services',
        subtitle: 'Comprehensive real estate solutions tailored to high-net-worth clients',
        enabled: true,
        order: 5,
        settings: {
          items: [
            { title: 'Private Buyer Representation', desc: 'Discreet acquisition strategy for off-market luxury estates.' },
            { title: 'Global Listing Syndication', desc: 'Targeted marketing campaigns across international high-net-worth networks.' },
            { title: 'Property Valuation & Advisory', desc: 'Data-driven comparative market analyses and yield projections.' },
            { title: 'Architectural Consultation', desc: 'Design assessment, restoration guidance, and staging curation.' }
          ]
        }
      },
      {
        id: 'sec-testimonials',
        type: 'testimonials',
        title: 'What Our Esteemed Clients Say',
        enabled: true,
        order: 6,
        settings: {
          items: [
            { quote: 'Aura Estates negotiated our off-market oceanfront purchase flawlessly. Complete discretion and deep market insight.', author: 'Victoria S., Tech Founder' },
            { quote: 'The most seamless luxury listing experience we have had in California. Sold over asking price within 12 days.', author: 'Harrison M., Private Investor' }
          ]
        }
      },
      {
        id: 'sec-contact',
        type: 'contact',
        title: 'Connect With Our Private Concierge',
        subtitle: 'Inquire about private viewings, valuation reports, or off-market opportunities.',
        enabled: true,
        order: 7,
      }
    ]
  },
  {
    id: 'site-2',
    name: 'Apex Growth Digital Agency',
    type: 'business_agency',
    domain: 'apexgrowth.io',
    status: 'published',
    logoText: 'APEX DIGITAL',
    primaryColor: '#2563eb',
    contactEmail: 'hello@apexgrowth.io',
    contactPhone: '+1 (888) 902-3344',
    address: '100 Montgomery St, San Francisco, CA 94104',
    createdAt: '2026-02-15',
    updatedAt: '2026-07-20',
    sections: [
      {
        id: 'sec-agency-hero',
        type: 'hero',
        title: 'Scale Your Enterprise Revenue With Data-Driven Digital Marketing',
        subtitle: 'We engineer high-converting sales funnels, SEO dominance, and custom web applications.',
        content: 'Empowering enterprise brands and fast-growing tech startups with performance-first design and multi-channel acquisition engines.',
        enabled: true,
        order: 1,
        settings: {
          ctaText: 'Schedule Strategy Call',
          secondaryCta: 'View Case Studies',
          bgImageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80'
        }
      },
      {
        id: 'sec-agency-services',
        type: 'services',
        title: 'Our Core Capabilities',
        subtitle: 'End-to-end digital growth solutions designed to maximize ROI.',
        enabled: true,
        order: 2,
        settings: {
          items: [
            { title: 'Custom Web & Mobile Apps', desc: 'Next-gen React, TypeScript & cloud applications designed for high performance.' },
            { title: 'Search Engine Optimization', desc: 'Data-backed technical SEO and domain authority building to dominate rankings.' },
            { title: 'Performance Paid Media', desc: 'High-ROI Google Ads, LinkedIn & Meta campaigns optimized daily.' },
            { title: 'Conversion Rate Optimization', desc: 'A/B testing, user behavior analytics, and UX enhancements that convert visitors.' }
          ]
        }
      },
      {
        id: 'sec-agency-about',
        type: 'about',
        title: 'Built by Engineers & Growth Strategists',
        subtitle: 'We don’t just deliver projects; we drive measurable business scale.',
        content: 'Apex Digital was founded to bridge the gap between creative design and quantifiable revenue impact.',
        enabled: true,
        order: 3,
      },
      {
        id: 'sec-agency-contact',
        type: 'contact',
        title: 'Start Your Growth Journey Today',
        subtitle: 'Request a custom audit and tailored growth proposal from our senior strategists.',
        enabled: true,
        order: 4,
      }
    ]
  }
];

export const INITIAL_PROPERTIES: PropertyListing[] = [
  {
    id: 'prop-1',
    siteId: 'site-1',
    title: 'The Glass Pavilion at Ocean Ridge',
    slug: 'glass-pavilion-ocean-ridge',
    price: 12850000,
    priceType: 'sale',
    address: '24000 Pacific Coast Hwy',
    city: 'Malibu, CA',
    bedrooms: 5,
    bathrooms: 7,
    sqft: 8400,
    propertyType: 'Villa',
    status: 'For Sale',
    featured: true,
    mainImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'An architectural tour de force featuring floor-to-ceiling motorized glass walls framing uninterrupted panoramic Pacific ocean views. Infinity pool, custom teak sauna, subterranean 6-car gallery, and private beach access.',
    amenities: ['Oceanfront View', 'Infinity Pool', 'Wine Cellar', 'Private Elevator', 'Subterranean Garage', 'Smart Home Automation', 'Spa & Sauna'],
    agentName: 'Marcus Vance',
    agentPhone: '+1 (310) 890-2211',
    agentEmail: 'marcus@auraluxuryestates.com',
    yearBuilt: 2024,
    garageSpaces: 6
  },
  {
    id: 'prop-2',
    siteId: 'site-1',
    title: 'Skyline Crown Penthouse',
    slug: 'skyline-crown-penthouse',
    price: 8900000,
    priceType: 'sale',
    address: '9200 Wilshire Blvd, Unit 3800',
    city: 'Beverly Hills, CA',
    bedrooms: 4,
    bathrooms: 5,
    sqft: 6200,
    propertyType: 'Penthouse',
    status: 'For Sale',
    featured: true,
    mainImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Unrivaled 360-degree views from downtown LA to Santa Monica mountain crests. Dual primary suites, private rooftop plunge pool, personal concierge service, and interior design by Minotti.',
    amenities: ['Rooftop Plunge Pool', '360 View', '24/7 Doorman', 'Private Elevator', 'Chef Kitchen', 'Tesla Supercharger'],
    agentName: 'Elena Rostova',
    agentPhone: '+1 (310) 772-9011',
    agentEmail: 'elena@auraluxuryestates.com',
    yearBuilt: 2023,
    garageSpaces: 3
  },
  {
    id: 'prop-3',
    siteId: 'site-1',
    title: 'The Modernist Sanctuary at Bel Air',
    slug: 'modernist-sanctuary-bel-air',
    price: 16500000,
    priceType: 'sale',
    address: '10450 Bellagio Rd',
    city: 'Bel Air, CA',
    bedrooms: 6,
    bathrooms: 9,
    sqft: 11200,
    propertyType: 'Villa',
    status: 'Pending',
    featured: true,
    mainImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Ultra-private Bel Air sanctuary set on 1.8 lush manicured acres. Heated lap pool, screening room, private tennis court, and state-of-the-art security compound.',
    amenities: ['Tennis Court', 'Screening Room', 'Security Guard Compound', 'Guest House', 'Wine Room', 'Lap Pool'],
    agentName: 'Marcus Vance',
    agentPhone: '+1 (310) 890-2211',
    agentEmail: 'marcus@auraluxuryestates.com',
    yearBuilt: 2022,
    garageSpaces: 8
  },
  {
    id: 'prop-4',
    siteId: 'site-1',
    title: 'Modern Coastal Modernist Retreat',
    slug: 'coastal-modernist-retreat',
    price: 25000,
    priceType: 'rent',
    address: '422 Strand Ave',
    city: 'Manhattan Beach, CA',
    bedrooms: 3,
    bathrooms: 4,
    sqft: 3800,
    propertyType: 'Townhouse',
    status: 'For Rent',
    featured: false,
    mainImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Fully furnished Strand beachfront townhouse with expansive sunset decks, outdoor kitchen, and private ocean access. Available for monthly executive lease.',
    amenities: ['Beach Access', 'Sunset Deck', 'Furnished', 'Outdoor BBQ', 'Fire Pit'],
    agentName: 'Elena Rostova',
    agentPhone: '+1 (310) 772-9011',
    agentEmail: 'elena@auraluxuryestates.com',
    yearBuilt: 2021,
    garageSpaces: 2
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-101',
    siteId: 'site-1',
    clientName: 'Alexander Wright',
    clientEmail: 'a.wright@horizoncap.com',
    clientPhone: '+1 (415) 332-9081',
    source: 'Property Inquiry',
    propertyId: 'prop-1',
    propertyTitle: 'The Glass Pavilion at Ocean Ridge',
    status: 'new',
    estimatedValue: 12850000,
    createdAt: '2026-07-23T18:45:00Z',
    tags: ['High Priority', 'Cash Buyer', 'Verified Net Worth'],
    message: 'Hello, I am interested in scheduling a private discreet viewing of the Glass Pavilion in Malibu this Friday afternoon. Please have Marcus contact me directly.',
    notes: [
      {
        id: 'note-1',
        author: 'System Auto-Capture',
        text: 'Lead captured via Malibu Glass Pavilion property detail page.',
        createdAt: '2026-07-23T18:45:00Z'
      }
    ]
  },
  {
    id: 'lead-102',
    siteId: 'site-1',
    clientName: 'Dr. Sophia Martinez',
    clientEmail: 'smartinez@ucla.edu',
    clientPhone: '+1 (310) 451-9920',
    source: 'Schedule Tour',
    propertyId: 'prop-2',
    propertyTitle: 'Skyline Crown Penthouse',
    status: 'scheduled_tour',
    estimatedValue: 8900000,
    createdAt: '2026-07-22T14:10:00Z',
    lastFollowUp: '2026-07-23T10:00:00Z',
    tags: ['Local Relocation', 'Penthouse Buyer'],
    message: 'Looking to move from Brentwood to Beverly Hills. Require 24/7 security and high ceiling height.',
    notes: [
      {
        id: 'note-2',
        author: 'Elena Rostova',
        text: 'Confirmed walkthrough for Saturday 2:00 PM with Dr. Martinez and her architect.',
        createdAt: '2026-07-23T10:00:00Z'
      }
    ]
  },
  {
    id: 'lead-103',
    siteId: 'site-1',
    clientName: 'David & Claire Vance',
    clientEmail: 'claire.vance@techfounders.io',
    clientPhone: '+1 (650) 802-1144',
    source: 'Website Contact Form',
    status: 'in_negotiation',
    estimatedValue: 16500000,
    createdAt: '2026-07-20T09:30:00Z',
    lastFollowUp: '2026-07-22T16:20:00Z',
    tags: ['Off-Market Request', 'Bel Air'],
    message: 'We are seeking an off-market 5+ bed compound in Bel Air or Holmby Hills. Budget up to $18M.',
    notes: [
      {
        id: 'note-3',
        author: 'Marcus Vance',
        text: 'Presented Bel Air Sanctuary. Buyer drafted LOI at $16.2M. Counter-offer under review.',
        createdAt: '2026-07-22T16:20:00Z'
      }
    ]
  },
  {
    id: 'lead-104',
    siteId: 'site-2',
    clientName: 'Jonathan Sterling',
    clientEmail: 'j.sterling@sterlinglogistics.com',
    clientPhone: '+1 (212) 604-8833',
    source: 'Website Contact Form',
    status: 'contacted',
    estimatedValue: 45000,
    createdAt: '2026-07-22T11:15:00Z',
    lastFollowUp: '2026-07-23T09:00:00Z',
    tags: ['Web Development', 'SEO Retainer'],
    message: 'We want to redesign our logistics portal and implement a scalable customer portal with tracking.',
    notes: [
      {
        id: 'note-4',
        author: 'Growth Specialist',
        text: 'Sent discovery questionnaire and scheduled zoom call for Monday.',
        createdAt: '2026-07-23T09:00:00Z'
      }
    ]
  },
  {
    id: 'lead-105',
    siteId: 'site-1',
    clientName: 'Isabella Chen',
    clientEmail: 'ichen@globalinvest.sg',
    clientPhone: '+65 9123 4567',
    source: 'Direct Email',
    status: 'closed_won',
    estimatedValue: 14200000,
    createdAt: '2026-07-10T08:00:00Z',
    lastFollowUp: '2026-07-19T11:00:00Z',
    tags: ['International Buyer', 'Completed Deal'],
    message: 'Inquiring about foreign buyer escrow procedures and wire transfers.',
    notes: [
      {
        id: 'note-5',
        author: 'Marcus Vance',
        text: 'Escrow closed successfully! Commission received.',
        createdAt: '2026-07-19T11:00:00Z'
      }
    ]
  }
];

export const MOCK_ANALYTICS: SiteAnalytics = {
  totalViews30Days: 48920,
  totalUnique30Days: 18450,
  avgBounceRate: 34.2,
  conversionRate: 4.8,
  timeSeries: [
    { date: 'Jul 1', pageViews: 1200, uniqueVisitors: 540, leadsCaptured: 3 },
    { date: 'Jul 4', pageViews: 1350, uniqueVisitors: 610, leadsCaptured: 5 },
    { date: 'Jul 7', pageViews: 1100, uniqueVisitors: 490, leadsCaptured: 2 },
    { date: 'Jul 10', pageViews: 1580, uniqueVisitors: 720, leadsCaptured: 6 },
    { date: 'Jul 13', pageViews: 1820, uniqueVisitors: 890, leadsCaptured: 8 },
    { date: 'Jul 16', pageViews: 2100, uniqueVisitors: 980, leadsCaptured: 9 },
    { date: 'Jul 19', pageViews: 1950, uniqueVisitors: 910, leadsCaptured: 7 },
    { date: 'Jul 22', pageViews: 2450, uniqueVisitors: 1150, leadsCaptured: 12 },
    { date: 'Jul 23', pageViews: 2680, uniqueVisitors: 1290, leadsCaptured: 14 }
  ],
  topPages: [
    { path: '/', views: 18200, uniqueViews: 9400, avgTimeOnPage: '2m 14s', bounceRate: '28.5%' },
    { path: '/properties/glass-pavilion-ocean-ridge', views: 9800, uniqueViews: 4100, avgTimeOnPage: '4m 02s', bounceRate: '22.1%' },
    { path: '/properties/skyline-crown-penthouse', views: 7400, uniqueViews: 3200, avgTimeOnPage: '3m 45s', bounceRate: '25.8%' },
    { path: '/contact', views: 4900, uniqueViews: 2800, avgTimeOnPage: '1m 50s', bounceRate: '18.4%' },
    { path: '/about', views: 3200, uniqueViews: 1800, avgTimeOnPage: '2m 10s', bounceRate: '42.0%' }
  ],
  trafficSources: [
    { source: 'Organic Search (Google)', visitors: 8200, percentage: 44.4 },
    { source: 'Direct / Bookmarks', visitors: 4500, percentage: 24.4 },
    { source: 'Social Media (Instagram / LinkedIn)', visitors: 3600, percentage: 19.5 },
    { source: 'Referrals & News Outlets', visitors: 2150, percentage: 11.7 }
  ],
  devices: [
    { device: 'Desktop / Laptop', percentage: 58, count: 10701 },
    { device: 'Mobile Smartphone', percentage: 36, count: 6642 },
    { device: 'Tablet / iPad', percentage: 6, count: 1107 }
  ]
};
