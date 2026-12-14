export const siteConfig = {
  // Basic info
  name: 'Volt Local',
  shortName: 'Volt Local',
  tagline: 'Websites and local search for home services companies, built from what you already tell customers.',
  description:
    'Websites, local SEO, and Google Business Profile management for home services companies. $1,000 a month, no setup fee, no contract.',

  // URLs
  url: 'https://volt-local.com',
  baseUrl: '/',

  // Contact
  contact: {
    email: 'sean@volt-local.com',
  },

  // Booking
  booking: {
    // On-site page all "book a consultation" CTAs point to
    path: '/book/',
    // Google Calendar appointment schedule embed (Beacon Local's schedule for now)
    embedUrl:
      'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3Xr4Sq3uLkVR35FtBAYB-WaorQ350QeNLEWTkRf9bLfm8KcutKIGNfHGpcA0fXnfvAXZfX94DM?gv=true',
  },

  // Owner info (used in schema.org structured data only, not displayed on site)
  owner: {
    name: 'Sean McKee',
    title: 'Founder, Volt Local',
  },

  // Branding
  brand: {
    colors: {
      primary: '#1E3A5F',
      'primary-dark': '#152C47',
      'primary-light': '#2563EB',
      accent: '#F59E0B',
      'accent-dark': '#D97706',
      'accent-light': '#FBBF24',
      dark: '#0F172A',
      'dark-light': '#475569',
    },
  },

  // SEO defaults
  seo: {
    titleTemplate: '%s | Volt Local',
    defaultTitle: 'Volt Local | Websites and Local Search for Home Services Companies',
    defaultDescription:
      'Websites, local SEO, and Google Business Profile management for home services companies, built from what you already tell customers. $1,000 a month, no setup fee, no contract.',
    defaultImage: '/images/og-image.jpg',
    keywords: [
      'home services website design',
      'HVAC website',
      'plumber website',
      'electrician SEO',
      'contractor website',
      'local SEO for contractors',
      'Google Business Profile management',
      'Volt Local',
    ],
  },

  // Navigation structure
  navigation: {
    main: [
      { name: 'About', href: '/about/' },
      { name: 'Services', href: '/services/' },
      { name: 'Results', href: '/results/temp-control/' },
      { name: 'Blog', href: '/blog/' },
      { name: 'Contact', href: '/contact/' },
    ],
    footer: {
      quickLinks: [
        { name: 'About', href: '/about/' },
        { name: 'Services', href: '/services/' },
        { name: 'Results', href: '/results/temp-control/' },
        { name: 'Blog', href: '/blog/' },
        { name: 'Contact', href: '/contact/' },
      ],
    },
  },

  // Pricing
  pricing: {
    monthly: {
      price: '$1,000',
      label: '/month',
      name: 'Website and local search',
      description: 'One price for everything below. No setup fee, no contract, and the website is yours to keep.',
      features: [
        'A custom website for your company, built in code, hosted and kept up to date',
        'Service pages and posts built from what you and your techs tell customers',
        'Weekly Google Business Profile posts and upkeep',
        'Local rankings and your listings across the web, checked every month',
        'A plain-English report every month',
        'Direct access to me, no account managers',
        'Your website, your code, yours to keep',
      ],
    },
  },

  // Services
  services: [
    {
      name: 'Custom website',
      description:
        'A fast site built in code for your company, not a template with your logo dropped in. Hosting, security, and updates are included. The code and content are yours.',
    },
    {
      name: 'Content from what you already tell customers',
      description:
        'Service pages and posts built from calls and voice notes with you and your techs: what usually breaks, what it costs, when a repair makes more sense than a replacement. You review everything before it goes live.',
    },
    {
      name: 'Google Business Profile',
      description:
        'Weekly posts, accurate services and hours, and help keeping photos and reviews coming in. The profile and the website get checked against each other so they say the same thing.',
    },
    {
      name: 'Local SEO and listings',
      description:
        'Where you show up on the map across your service area, how your pages do in Google, and whether directories and AI tools have your details right.',
    },
    {
      name: 'Monthly report',
      description:
        'What changed, what it did, and what comes next, in plain English. No dashboard to log into.',
    },
  ],
};

export type SiteConfig = typeof siteConfig;
