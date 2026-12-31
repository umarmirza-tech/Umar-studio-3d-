export const BRAND = {
  studioName: 'UMAR STUDIO',
  logoMark: 'UMAR.STUDIO',
  websiteIdentity: 'UMAR.DEV',
  ownerName: 'Mohammad Umar',
  heroMantra: 'DESIGN. DEVELOP. DOMINATE.',
  heroSubtitle:
    "Hey, I'm Mohammad Umar — Freelance Web Designer helping businesses across India build a powerful online presence.",
  tagline: 'I Build Websites That Bring You Customers, Not Just Likes.',
  location: 'Saharanpur, Uttar Pradesh, India',
  shortLocation: 'Saharanpur, India',
  workingArea: 'All Over India',
  whatsappDisplay: '+91 8449233101',
  whatsappNumber: '918449233101',
  whatsappBaseUrl: 'https://wa.me/918449233101',
  email: 'umarmirza1976@gmail.com',
  mailtoUrl: 'mailto:umarmirza1976@gmail.com',
  defaultWhatsAppMessage:
    "Hello Umar! I visited your UMAR STUDIO website and I'm interested in building a website for my business. Please share the details.",
  /**
   * Configure your real social media profile URLs here when ready.
   * Empty strings stay hidden so zero fake or broken links are shown.
   */
  socials: {
    instagram: '',
    linkedin: '',
    github: '',
  },
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = message ?? BRAND.defaultWhatsAppMessage;
  return `${BRAND.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

export function buildPackageWhatsAppUrl(planName: string, price: string): string {
  return buildWhatsAppUrl(
    `Hello Umar! I'm interested in the ${planName} Package (${price}) from UMAR STUDIO. Please share the next steps to get started.`
  );
}

export function buildServiceWhatsAppUrl(serviceTitle: string): string {
  return buildWhatsAppUrl(
    `Hello Umar! I'd like to discuss a ${serviceTitle} for my business. Please share details and timeline.`
  );
}

export function buildDemoWhatsAppUrl(projectTitle: string): string {
  return buildWhatsAppUrl(
    `Hello Umar! I just explored the "${projectTitle}" concept demo on UMAR STUDIO and would like a similar website for my business.`
  );
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const TRUST_STATS = [
  {
    value: '100%',
    label: 'Mobile Friendly',
    detail: 'Responsive layouts tuned for phones, tablets, and desktops.',
  },
  {
    value: '4–5 Days',
    label: 'Delivery',
    detail: 'Typical turnaround from kickoff to launch, based on scope.',
  },
  {
    value: 'India-Wide',
    label: 'Service',
    detail: 'Remote collaboration with businesses in every Indian city.',
  },
] as const;

export interface ServiceItem {
  id: 'business' | 'ecommerce' | 'landing';
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  listLabel: string;
  items: string[];
  deliverables: string[];
  bestOutcome: string;
  suggestedPlan: string;
  estimatedDays: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'business',
    index: '01',
    title: 'Business Website',
    shortTitle: 'Business Website',
    description:
      'Professional websites for businesses that want to build trust and attract more customers.',
    listLabel: 'Suitable For',
    items: ['Shops', 'Coaching Institutes', 'Gyms', 'Salons', 'Clinics', 'Local Businesses'],
    deliverables: [
      'Up to 5–10 custom-designed responsive pages',
      'Direct WhatsApp enquiry button & Google Maps location',
      'Clear service showcase and trust-focused layout',
      'Contact form and on-page SEO fundamentals',
    ],
    bestOutcome: 'Turns local searches and Instagram profile visits into direct phone and WhatsApp enquiries.',
    suggestedPlan: 'Basic (₹9,999) or Standard (₹19,999)',
    estimatedDays: '4–5 Days',
  },
  {
    id: 'ecommerce',
    index: '02',
    title: 'E-Commerce Website',
    shortTitle: 'E-Commerce Website',
    description:
      'Launch your online store and let customers explore and order your products.',
    listLabel: 'Key Features',
    items: [
      'Product Catalog',
      'Shopping Cart',
      'Order Management',
      'Payment Gateway Integration',
    ],
    deliverables: [
      'Clean product grid with categories, variants, and search',
      'Mobile-friendly cart and streamlined checkout experience',
      'Payment gateway integration (fees charged separately by provider)',
      'Optional WhatsApp ordering workflow for instant local orders',
    ],
    bestOutcome: 'Lets your customers browse, select sizes/options, and place orders 24/7 from their phones.',
    suggestedPlan: 'Premium (₹29,999)',
    estimatedDays: '7–10 Days (scope dependent)',
  },
  {
    id: 'landing',
    index: '03',
    title: 'Landing Page',
    shortTitle: 'Landing Page',
    description:
      'High-converting landing pages designed to generate enquiries and WhatsApp leads.',
    listLabel: 'Key Features',
    items: ['Modern Design', 'Clear Call-to-Action', 'Lead Generation', 'WhatsApp Integration'],
    deliverables: [
      'Single focused page built around one offer or campaign',
      'Fast-loading structure suited for Meta & Google Ads traffic',
      'Strategic CTA placement leading directly to WhatsApp or form',
      'Mobile-first typography and clear visual hierarchy',
    ],
    bestOutcome: 'Converts ad clicks and social media traffic into qualified leads without distractions.',
    suggestedPlan: 'Basic (₹9,999) or Custom Scope',
    estimatedDays: '3–4 Days',
  },
];

export type DemoSlug = 'salon' | 'gym' | 'coaching' | 'restaurant' | 'clothing' | 'dental';

export interface PortfolioProject {
  slug: DemoSlug;
  index: string;
  title: string;
  conceptBrand: string;
  category: string;
  summary: string;
  image: string;
  accentHex: string;
  secondaryHex: string;
  highlights: string[];
  devicePreviewLabel: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'salon',
    index: '01',
    title: 'Luxury Salon Website',
    conceptBrand: 'Noor Atelier Salon & Spa',
    category: 'Beauty & Lifestyle',
    summary:
      'Editorial hair & skincare showcase with interactive service menu filtering and instant WhatsApp appointment booking.',
    image: '/images/salon-interior.webp',
    accentHex: '#D4AF37',
    secondaryHex: '#2C2621',
    highlights: ['Service Menu', 'Appointment Booking', 'Bridal Packages'],
    devicePreviewLabel: 'Editorial booking flow',
  },
  {
    slug: 'gym',
    index: '02',
    title: 'Fitness Gym Website',
    conceptBrand: 'IronPulse Performance Club',
    category: 'Fitness & Wellness',
    summary:
      'High-energy strength studio site featuring day-by-day class schedules, membership plans, and a quick BMI calculator.',
    image: '/images/gym-interior.webp',
    accentHex: '#3B82F6',
    secondaryHex: '#0F172A',
    highlights: ['Class Schedule', 'Membership Plans', 'BMI Helper'],
    devicePreviewLabel: 'Schedule & trial pass',
  },
  {
    slug: 'coaching',
    index: '03',
    title: 'Coaching Institute Website',
    conceptBrand: 'Apex Scholars Academy',
    category: 'Education',
    summary:
      'Structured academic portal for JEE, NEET, and Foundation batches with course filtering and admission enquiry forms.',
    image: '/images/coaching-classroom.webp',
    accentHex: '#10B981',
    secondaryHex: '#0F241D',
    highlights: ['Course Filter', 'Batch Timings', 'Admission Form'],
    devicePreviewLabel: 'Student enquiry portal',
  },
  {
    slug: 'restaurant',
    index: '04',
    title: 'Restaurant Website',
    conceptBrand: 'Zaffran Courtyard Kitchen',
    category: 'Food & Hospitality',
    summary:
      'Atmospheric fine-dining experience with interactive veg/non-veg dish menus and a live table reservation form.',
    image: '/images/restaurant-interior.webp',
    accentHex: '#F59E0B',
    secondaryHex: '#1F1610',
    highlights: ['Interactive Menu', 'Table Booking', 'Chef Specials'],
    devicePreviewLabel: 'Menu & reservation',
  },
  {
    slug: 'clothing',
    index: '05',
    title: 'Clothing Store Website',
    conceptBrand: 'Kalaa Looms Apparel',
    category: 'Fashion & E-commerce',
    summary:
      'Minimalist fashion storefront with category tabs, size selectors, and a live interactive shopping bag drawer.',
    image: '/images/clothing-store-front.webp',
    accentHex: '#8B5CF6',
    secondaryHex: '#1A1822',
    highlights: ['Size Selector', 'Live Cart Drawer', 'WhatsApp Checkout'],
    devicePreviewLabel: 'Storefront & bag',
  },
  {
    slug: 'dental',
    index: '06',
    title: 'Dental Clinic Website',
    conceptBrand: 'CareAlign Dental Studio',
    category: 'Healthcare',
    summary:
      'Calm, trust-building clinic website with transparent treatment listings, patient FAQ accordions, and slot requests.',
    image: '/images/dental-treatment-room.webp',
    accentHex: '#0EA5E9',
    secondaryHex: '#0C2029',
    highlights: ['Treatments Guide', 'Slot Booking', 'Clinic FAQ'],
    devicePreviewLabel: 'Trust & appointments',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Fast Delivery',
    description:
      'Get your professional website delivered in approximately 4–5 days, depending on project requirements.',
  },
  {
    index: '02',
    title: 'Mobile First',
    description:
      'Your website will look beautiful and work smoothly on mobile, tablet, and desktop.',
  },
  {
    index: '03',
    title: 'Free Integrations',
    description:
      'WhatsApp chat and Google Maps integration included at no extra charge.',
  },
  {
    index: '04',
    title: 'Personal Support',
    description:
      'Easy communication and support in both Hindi and English.',
  },
] as const;

export interface PricingPlan {
  id: 'basic' | 'standard' | 'premium';
  index: string;
  name: string;
  price: string;
  popular?: boolean;
  ctaLabel: string;
  description: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    index: '01',
    name: 'Basic',
    price: '₹9,999',
    ctaLabel: 'Get Started',
    description: 'Ideal for local businesses and professionals launching a clean online presence.',
    features: [
      'Up to 5 Pages',
      'Modern UI Design',
      'Mobile Responsive',
      'Contact Form',
      'WhatsApp Integration',
      'Google Maps Integration',
      'Basic SEO Setup',
    ],
  },
  {
    id: 'standard',
    index: '02',
    name: 'Standard',
    price: '₹19,999',
    popular: true,
    ctaLabel: 'Choose Standard',
    description: 'Best for growing brands that want richer design, motion, and direct WhatsApp ordering.',
    features: [
      'Up to 10 Pages',
      'Premium UI/UX Design',
      'Mobile Responsive',
      'WhatsApp Ordering',
      'Google Maps Integration',
      'Contact Forms',
      'Basic SEO Setup',
      'Smooth Animations',
    ],
  },
  {
    id: 'premium',
    index: '03',
    name: 'Premium',
    price: '₹29,999',
    ctaLabel: 'Go Premium',
    description: 'Complete online storefront built to showcase products and accept online orders.',
    features: [
      'E-commerce Website',
      'Product Catalog',
      'Shopping Cart',
      'Payment Gateway Integration',
      'Order Management',
      'Mobile Responsive',
      'Premium UI Design',
      'Basic SEO Setup',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Discuss',
    description: 'Tell me about your business and your requirements.',
  },
  {
    index: '02',
    title: 'Design',
    description: 'I create a modern design that matches your brand.',
  },
  {
    index: '03',
    title: 'Develop',
    description: 'I build and optimize your website for all devices.',
  },
  {
    index: '04',
    title: 'Launch',
    description: 'Your website goes live and your business gets online.',
  },
] as const;

export const WEBSITE_TYPES = [
  'Business Website',
  'E-Commerce Website',
  'Landing Page',
  'Salon / Spa Website',
  'Gym / Fitness Website',
  'Coaching Institute Website',
  'Restaurant Website',
  'Dental / Clinic Website',
  'Other Custom Website',
] as const;

export const PROJECT_BUDGETS = [
  '₹9,999 — Basic Plan',
  '₹19,999 — Standard Plan',
  '₹29,999 — Premium E-Commerce',
  'Custom Scope / Not Sure Yet',
] as const;
