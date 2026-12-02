// Global site configuration, navigation and footer content.
// Content lives here (and in the per-page data files) so UI components stay presentation-only.

export const site = {
  name: 'SellNexx',
  url: 'https://sellnexx.com',
  tagline: 'Build. Operate. Secure. Simplify.',
  description:
    'SellNexx builds enterprise software for IT operations, network management, device security, compliance and workforce management.',
  salesEmail: 'sales@sellnexx.com',
  logo: '/sellnexx-logo.svg',
  logoPng: '/sellnexx-logo.png',
  defaultOgImage: '/og/sellnexx-enterprise-it-software.png',
  /**
   * Form submissions go to the SellNexx Google Sheet through its Google Apps Script web app
   * (the same one the previous site's "Book a Demo" form used). Each submission is sent as
   * { fullName, workEmail, companyName, product, notes } plus extra context fields.
   * If this is emptied, forms fall back to opening a pre-filled email to `salesEmail`.
   */
  formEndpoint: 'https://script.google.com/macros/s/AKfycbyQGlkyK1qmLebbLvWFc_E-7ZtjAikNdV0K1W3uUM_t_eG18xkCnMaHZN84NiRYcc3w/exec',
  /**
   * Design options. `theme` is the site-wide default (pages can override it — NettNexx and GuardNexx
   * use 'blue'); variations are picked below.
   * While `showSwitcher` is true, every variation is rendered and a floating "Design options"
   * panel lets reviewers compare them (choices persist per browser). For production, pick the
   * defaults and set `showSwitcher: false` — then only the chosen variants are rendered.
   */
  design: {
    theme: 'purple' as 'blue' | 'indigo' | 'purple',
    /** CTA button style on every page: 1 solid purple pill, 2 Press (ink border, hard offset shadow, presses in on hover). */
    button: 1 as 1 | 2,
    showSwitcher: false,
  },
};

export type NavChild = { label: string; href: string; description?: string; badge?: string; tone?: 'net' | 'guard' | 'hr' | 'indigo'; icon?: string; group?: string };
export type NavItem = { label: string; href?: string; children?: NavChild[] };

export const nav: NavItem[] = [
  {
    label: 'Products',
    children: [
      { label: 'NettNexx', description: 'Self-Hosted Network Operations', href: '/netnexx', tone: 'net', icon: 'network' },
      { label: 'GuardNexx', description: 'Device & Data Protection', href: '/guardnexx', tone: 'guard', icon: 'shieldCheck' },
      { label: 'HRNexx', description: 'Workforce Management', href: '/hrnexx', badge: 'Coming Soon', tone: 'hr', icon: 'users' },
    ],
  },
  {
    label: 'Solutions',
    children: [
      { label: 'Network Operations', description: 'Unified visibility across every layer', href: '/netnexx', icon: 'activity', tone: 'net', group: 'By capability' },
      { label: 'Device & Endpoint Security', description: 'Inventory, posture and remediation', href: '/guardnexx#device-management', icon: 'laptop', tone: 'guard', group: 'By capability' },
      { label: 'Zero-Trust Access', description: 'Move beyond VPN-only access', href: '/guardnexx#zero-trust', icon: 'fingerprint', tone: 'guard', group: 'By capability' },
      { label: 'Privacy & Compliance', description: 'DPDP, GDPR and CCPA workflows', href: '/guardnexx#compliance', icon: 'clipboardCheck', tone: 'indigo', group: 'By capability' },
      { label: 'Data-Sensitive Environments', description: 'Self-hosted, no telemetry egress', href: '/netnexx#self-hosted', icon: 'lock', tone: 'net', group: 'By organization' },
      { label: 'MSPs & Service Providers', description: 'Multi-environment & white-label', href: '/guardnexx#white-label', icon: 'building', tone: 'indigo', group: 'By organization' },
    ],
  },
  {
    label: 'Resources',
    children: [
      { label: 'Blog', description: 'Guides on IT operations and security', href: '/blog', icon: 'fileText', tone: 'net' },
      { label: 'NettNexx Integrations', description: 'Works with what you already run', href: '/netnexx#integrations', icon: 'plug', tone: 'net' },
      { label: 'NettNexx Security Model', description: 'How data control is enforced', href: '/netnexx#security', icon: 'shield', tone: 'net' },
      { label: 'GuardNexx Deployment Models', description: 'Cloud SaaS, On-Premises, Hybrid', href: '/guardnexx#deployment', icon: 'layers', tone: 'guard' },
      { label: 'GuardNexx Implementation', description: 'From onboarding to protection', href: '/guardnexx#implementation', icon: 'workflow', tone: 'guard' },
    ],
  },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

/** Extra content for the desktop mega menus. */
export const navExtras = {
  products: {
    netnexx: { logo: '/nettnexx-logo.svg', logoW: 133, logoH: 20, status: 'Available now', pillar: 'Operate', shot: '/images/nettnexx-network-monitoring-dashboard-800.webp', alt: 'NettNexx global dashboard', line: 'Wireless, infrastructure, WAN, firewall, virtualization and assets in one self-hosted console.', cta: 'Explore NettNexx' },
    guardnexx: { logo: '/guardnexx-logo.svg', logoW: 160, logoH: 21, status: 'Available now', pillar: 'Protect', shot: '/images/guardnexx-endpoint-security-dashboard-800.webp', alt: 'GuardNexx security dashboard', line: 'Identity, devices, zero-trust access, encryption, DLP and compliance in one platform.', cta: 'Explore GuardNexx' },
    hrnexx: { logo: '', logoW: 0, logoH: 0, status: 'Coming soon', pillar: 'Manage', shot: '', alt: '', line: 'The next product in the SellNexx portfolio, built to simplify workforce and HR operations.', cta: 'Join the waitlist' },
  } as Record<string, { logo: string; logoW: number; logoH: number; status: string; pillar: string; shot: string; alt: string; line: string; cta: string }>,
  solutions: { title: 'Not sure where to start?', text: 'Tell us what you are trying to solve and we will point you to the right product and deployment model.', cta: { label: 'Talk to Sales', href: '/contact' } },
  resources: { kicker: 'Product tour', title: 'See NettNexx in action', text: 'Dashboard, access points, live network map and channel plan.', href: '/netnexx#product-tour', shot: '/images/nettnexx-live-network-topology-map-800.webp', alt: 'NettNexx network map' },
};

export const footer = {
  blurb:
    'Enterprise software for IT operations, security and workforce management. Build. Operate. Secure. Simplify.',
  columns: [
    {
      title: 'Products',
      links: [
        { label: 'NettNexx', href: '/netnexx' },
        { label: 'GuardNexx', href: '/guardnexx' },
        { label: 'HRNexx', href: '/hrnexx', badge: 'Soon' },
      ],
    },
    {
      title: 'Solutions',
      links: [
        { label: 'Network Operations', href: '/netnexx' },
        { label: 'Device Security', href: '/guardnexx#device-management' },
        { label: 'Zero-Trust Access', href: '/guardnexx#zero-trust' },
        { label: 'Privacy & Compliance', href: '/guardnexx#compliance' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Blog', href: '/blog' },
        { label: 'NettNexx Integrations', href: '/netnexx#integrations' },
        { label: 'GuardNexx Deployment', href: '/guardnexx#deployment' },
        { label: 'Implementation', href: '/guardnexx#implementation' },
        { label: 'Request a Demo', href: '/contact' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
        { label: 'Talk to Sales', href: '/contact' },
      ],
    },
  ],
};
