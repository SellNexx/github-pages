// Blog: shared copy, helpers and product cards used by the blog pages.
export const blogMeta = {
  seo: {
    title: 'SellNexx Blog | IT Operations, Network & Security Insights',
    description:
      'Practical guides on network operations, self-hosted monitoring, device security and compliance from the team behind NettNexx, GuardNexx and HRNexx.',
  },
  eyebrow: 'SellNexx Blog',
  title: 'Insights for teams that run and secure modern IT.',
  highlight: 'run and secure',
  lead: 'Practical guides on network operations, device security and compliance, written by the team building NettNexx, GuardNexx and HRNexx.',
  upcoming: 'More guides on network operations, device security and privacy compliance are on the way.',
  authorBio:
    'The SellNexx team builds enterprise software for IT operations, security and workforce management, including NettNexx and GuardNexx.',
  cta: {
    title: 'See it in your own environment.',
    body: 'Get a walkthrough focused on your network, devices and the way your team works today.',
    primary: { label: 'Request a Demo', href: '/contact' },
    secondary: { label: 'Talk to Sales', href: '/contact' },
  },
};

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

/** Reading time at ~220 words per minute (minimum 1). */
export const readingTime = (body: string) => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));

type ProductCard = {
  name: string;
  logo: string;
  logoW: number;
  title: string;
  text: string;
  shot: string;
  shotAlt: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

/** Product card shown at the end of an article, picked by the post's `product` field. */
export const productInfo: Record<string, ProductCard | undefined> = {
  nettnexx: {
    name: 'NettNexx',
    logo: '/nettnexx-logo.svg',
    logoW: 133,
    title: 'Your entire network. One live console. On your server.',
    text: 'Wireless, infrastructure, WAN, firewall, virtualization and assets in one self-hosted platform, with no telemetry egress by default.',
    shot: '/images/nettnexx-network-monitoring-dashboard-800.webp',
    shotAlt: 'NettNexx global dashboard',
    primary: { label: 'Request a NettNexx Demo', href: '/contact?product=nettnexx' },
    secondary: { label: 'Explore NettNexx', href: '/netnexx' },
  },
  guardnexx: {
    name: 'GuardNexx',
    logo: '/guardnexx-logo.svg',
    logoW: 160,
    title: 'Secure identities. Control devices. Protect data.',
    text: 'Identity, device management, zero-trust access, consented remote assist, encryption, DLP, AI governance and compliance in one platform.',
    shot: '/images/guardnexx-endpoint-security-dashboard-800.webp',
    shotAlt: 'GuardNexx security dashboard',
    primary: { label: 'Request a GuardNexx Demo', href: '/contact?product=guardnexx' },
    secondary: { label: 'Explore GuardNexx', href: '/guardnexx' },
  },
};
