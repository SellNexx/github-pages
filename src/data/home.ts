// Homepage content
export const home = {
  seo: {
    title: 'SellNexx | Network Monitoring & Endpoint Security Software',
    description:
      'Enterprise IT software from SellNexx: NettNexx for self-hosted network monitoring and GuardNexx for endpoint security, device management and compliance.',
  },
  hero: {
    eyebrow: 'Network monitoring & endpoint security software',
    /** Banner headline, one array per line (always 3 lines). `hl` marks the highlighted words. */
    titleLines: [
      [{ t: 'Software that helps' }],
      [{ t: 'IT teams ' }, { t: 'operate', hl: true }, { t: ',' }],
      [{ t: 'secure', hl: true }, { t: ' and ' }, { t: 'scale', hl: true }, { t: '.' }],
    ] as { t: string; hl?: boolean }[][],
    body: 'SellNexx builds focused enterprise software for IT operations, network monitoring, endpoint security, compliance and workforce management — designed to solve complex operational problems without adding unnecessary complexity.',
    primary: { label: 'Explore Our Products', href: '#products' },
    secondary: { label: 'Talk to Sales', href: '/contact' },
  },
  problems: {
    title: 'Built around the problems IT teams actually face.',
    body: [
      'IT environments are becoming more distributed, more connected and more difficult to manage.',
      'Network infrastructure, endpoints, identities, security policies, compliance requirements and workforce systems often live across separate tools.',
      'SellNexx brings a product-first approach to that complexity — building software that helps teams gain visibility, automate routine work and make better operational decisions.',
    ],
    silos: ['Network infrastructure', 'Endpoints', 'Identities', 'Security policies', 'Compliance', 'Workforce systems'],
    cards: [
      { title: 'Operate', icon: 'activity', tone: 'net', description: 'Gain visibility across infrastructure and IT environments.' },
      { title: 'Secure', icon: 'shieldCheck', tone: 'guard', description: 'Protect devices, identities, applications and sensitive data.' },
      { title: 'Scale', icon: 'trendingUp', tone: 'indigo', description: 'Automate processes and expand capabilities without multiplying tools.' },
    ],
  },
  portfolio: {
    eyebrow: 'Product portfolio',
    title: 'One company. Three products. Different problems solved.',
    lead: 'Each SellNexx product is built for a specific operational job. Start with the problem in front of you, then add capabilities as your needs grow.',
    products: [
      {
        name: 'NettNexx', pillar: 'Operate', tone: 'net', icon: 'network',
        subtitle: 'Unified Network Operations. Self-Hosted. Answer-First.',
        description:
          "NettNexx brings wireless, wired networks, WAN, firewalls, virtualization, servers, storage and IT assets into a single self-hosted network monitoring and operations platform. It doesn't just show dashboards. It helps teams understand what's wrong, identify the likely cause and take approved action.",
        tags: ['Network Operations', 'Self-Hosted', 'Wireless', 'Infrastructure', 'Firewall', 'Virtualization', 'AI Assistant'],
        cta: { label: 'Explore NettNexx', href: '/netnexx' },
      },
      {
        name: 'GuardNexx', pillar: 'Protect', tone: 'guard', icon: 'shieldCheck',
        subtitle: 'Enterprise Device & Data Protection.',
        description:
          'GuardNexx is an endpoint security platform that combines identity and access control, device management (MDM), zero trust access, consented remote assist, encryption, DLP, AI governance and compliance in one platform, so security policies follow every user, device and piece of data.',
        tags: ['Device Management', 'Identity & Access', 'ZTNA', 'Encryption', 'DLP', 'AI Governance', 'Compliance'],
        cta: { label: 'Explore GuardNexx', href: '/guardnexx' },
      },
      {
        name: 'HRNexx', pillar: 'Manage', tone: 'hr', icon: 'users', soon: true, badge: 'Coming Soon',
        subtitle: 'Workforce Management, simplified.',
        description:
          'HRNexx is the next product in the SellNexx portfolio, being developed to simplify workforce and HR operations.',
        tags: [],
        cta: { label: 'Join the HRNexx Waitlist', href: '/hrnexx#waitlist' },
      },
    ],
  },
  why: {
    eyebrow: 'Why SellNexx',
    title: 'Software built to fit the way your business operates.',
    lead: 'We build fewer, deeper products for the people who run IT every day, and let you deploy them the way your organization requires.',
    cards: [
      { title: 'Purpose-Built', icon: 'target', description: 'Focused products for specific operational challenges — without unnecessary complexity.' },
      { title: 'Flexible Deployment', icon: 'layers', description: 'Choose the deployment model that fits your environment: cloud, self-hosted or on-premises, where supported.' },
      { title: 'Built for IT Teams', icon: 'terminal', description: 'Designed around visibility, control, automation and the practical realities of day-to-day IT operations.' },
      { title: 'Built to Grow', icon: 'puzzle', description: "Modular capabilities and a product portfolio designed to expand with your organization's needs." },
    ],
  },
  statement: {
    eyebrow: 'Our principle',
    title: 'From visibility to action.',
    intro: ["Modern IT teams don't need more dashboards.", 'They need answers.'],
    questions: ['What happened?', 'Why did it happen?', 'What needs attention?', 'What can be automated?', 'What action should be taken next?'],
    outro: 'SellNexx products are designed around that principle — turning operational data into useful information, decisions and actions.',
    /** Variation 2: each question, the stage of the data-to-action journey it reaches, and how SellNexx answers it. */
    answers: [
      { stage: 1, title: 'Every signal in one view.', text: 'Events from network devices, endpoints, identities and logs are brought together, so the full picture sits in one place instead of five consoles.' },
      { stage: 2, title: 'The likely cause, next to the symptom.', text: 'Related events are cross-referenced across layers, so teams see what triggered an issue instead of piecing it together by hand.' },
      { stage: 3, title: 'Priorities, not noise.', text: 'Conditions that need a person are surfaced and prioritized, so the team starts with what matters most rather than the longest alert list.' },
      { stage: 4, title: 'Routine work, handled by policy.', text: 'Repeatable checks and known fixes, such as restoring a configuration that drifted from its baseline, run automatically under the policies you define.' },
      { stage: 4, title: 'Proposed, approved, recorded.', text: 'Recommended actions are proposed for a person to approve, and every decision is kept in an auditable record.' },
    ],
    steps: [
      { label: 'DATA', icon: 'database', caption: 'Signals from across the environment' },
      { label: 'VISIBILITY', icon: 'eye', caption: 'One view instead of many' },
      { label: 'INSIGHT', icon: 'lightbulb', caption: 'Context that explains why' },
      { label: 'DECISION', icon: 'compass', caption: 'Clear, prioritized next steps' },
      { label: 'ACTION', icon: 'zap', caption: 'Approved, auditable response' },
    ],
  },
  audiences: {
    eyebrow: 'Who we serve',
    title: 'Built for teams responsible for keeping businesses running.',
    lead: 'From in-house IT and network teams to service providers managing many environments, SellNexx is built for the people accountable for uptime, security and control.',
    cards: [
      { title: 'IT Teams', icon: 'monitor', tone: 'net', description: 'Improve visibility across your environment and simplify the everyday work of running IT.' },
      { title: 'Network Teams', icon: 'network', tone: 'net', description: 'Monitor infrastructure and diagnose network issues faster.' },
      { title: 'Security Teams', icon: 'shield', tone: 'guard', description: 'Strengthen device, identity and data controls, and close the gaps between security tools.' },
      { title: 'MSPs & IT Service Providers', icon: 'building', tone: 'indigo', description: 'Standardize operations and manage multiple environments.' },
      { title: 'Regulated Organizations', icon: 'landmark', tone: 'guard', description: 'Maintain greater control over infrastructure and sensitive data.' },
      { title: 'Growing Enterprises', icon: 'rocket', tone: 'indigo', description: 'Build an IT foundation that can scale with the business.' },
    ],
  },
  capabilities: {
    eyebrow: 'Enterprise capabilities',
    title: 'Built with enterprise requirements in mind.',
    lead: 'Architecture and deployment options vary by product. Talk to us about the model that fits your environment.',
    badges: [
      { label: 'Self-Hosted', icon: 'server', where: 'NettNexx · GuardNexx On-Prem' },
      { label: 'Cloud Ready', icon: 'cloud', where: 'GuardNexx Cloud SaaS' },
      { label: 'On-Premises', icon: 'building', where: 'Customer-hosted options' },
      { label: 'Zero-Trust', icon: 'fingerprint', where: 'GuardNexx ZTNA' },
      { label: 'Automation', icon: 'workflow', where: 'Approved actions & remediation' },
      { label: 'Compliance', icon: 'clipboardCheck', where: 'DPDP · GDPR · CCPA workflows' },
      { label: 'Modular Architecture', icon: 'puzzle', where: 'License what you need' },
      { label: 'API-Driven', icon: 'plug', where: 'Integrate with existing tools' },
    ],
  },
  cta: {
    title: 'Find the right SellNexx product for your team.',
    body: "Tell us what you're trying to solve. We'll help you identify the right product, deployment model and next step.",
    primary: { label: 'Talk to SellNexx', href: '/contact' },
    secondary: { label: 'Explore Products', href: '#products' },
  },
};
