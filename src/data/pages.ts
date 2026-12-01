// HRNexx, About and Contact content
export const hrnexx = {
  seo: {
    title: 'HRNexx | Workforce Management Software — Coming Soon',
    description:
      'HRNexx is the next product in the SellNexx portfolio, being developed to simplify workforce and HR operations. Join the waitlist for launch updates.',
  },
  badge: 'Coming Soon',
  title: 'HRNexx',
  subtitle: 'Workforce Management, simplified.',
  body: 'HRNexx is the next product in the SellNexx portfolio, being developed to simplify workforce and HR operations.',
  cta: 'Join the Waitlist',
  waitlist: {
    title: 'Join the HRNexx waitlist',
    body: 'Be among the first to hear when HRNexx is ready. We will only contact you about HRNexx.',
  },
  related: {
    title: 'Available today from SellNexx',
    lead: 'While HRNexx is in development, NettNexx and GuardNexx are ready to deploy today.',
  },
};

export const about = {
  seo: {
    title: 'About SellNexx | Enterprise IT Operations & Security Software',
    description:
      'SellNexx builds focused enterprise software for IT operations, security and workforce management, making complex environments easier to understand and secure.',
  },
  eyebrow: 'About SellNexx',
  title: 'Building software for the complexity behind modern businesses.',
  body: [
    'SellNexx builds focused enterprise software for IT operations, security and workforce management.',
    'We believe enterprise software should make complex environments easier to understand, manage and secure.',
    'Our products are designed around practical operational problems — giving teams better visibility, stronger control and simpler workflows.',
  ],
  beliefs: {
    eyebrow: 'What we believe',
    title: 'Build. Operate. Secure. Simplify.',
    lead: 'Four words describe how we approach every product we build, and what customers should expect from each one.',
    items: [
      { title: 'Build', icon: 'puzzle', tone: 'indigo', description: 'Focused products, each built to solve a specific operational problem well.' },
      { title: 'Operate', icon: 'activity', tone: 'net', description: 'Visibility that leads to understanding — not just more dashboards.' },
      { title: 'Secure', icon: 'shieldCheck', tone: 'guard', description: 'Control over devices, identities and data, deployed the way you need.' },
      { title: 'Simplify', icon: 'sparkles', tone: 'hr', description: 'Fewer disconnected tools, clearer information and simpler day-to-day workflows.' },
    ],
  },
  principles: {
    eyebrow: 'How we build',
    title: 'Principles behind every SellNexx product.',
    lead: 'The same principles guide product decisions across NettNexx, GuardNexx and HRNexx.',
    items: [
      { title: 'Answers over dashboards', icon: 'lightbulb', description: 'Turn operational data into information, decisions and actions.' },
      { title: 'Your environment, your choice', icon: 'layers', description: 'Self-hosted, on-premises, cloud or hybrid — where the product supports it.' },
      { title: 'Humans stay in control', icon: 'userPlus', description: 'Automation proposes; people approve the actions that matter.' },
      { title: 'Modular by design', icon: 'grid', description: 'Adopt the capabilities you need and expand as you grow.' },
    ],
  },
  cta: {
    title: "Let's talk about your environment.",
    body: "Tell us what you're trying to solve. We'll help you identify the right product, deployment model and next step.",
    primary: { label: 'Talk to SellNexx', href: '/contact' },
    secondary: { label: 'Explore Products', href: '/#products' },
  },
};

export const contact = {
  seo: {
    title: 'Contact SellNexx | Talk to Sales About NettNexx & GuardNexx',
    description:
      'Talk to SellNexx about network operations, device and data protection or workforce management. Tell us about your environment and what you want to improve.',
  },
  eyebrow: 'Contact',
  title: "Let's talk about what you're trying to solve.",
  body: 'Tell us about your environment, your challenges and what you want to improve.',
  fields: [
    { name: 'name', label: 'Name', required: true, autocomplete: 'name' },
    { name: 'email', label: 'Work Email', type: 'email', required: true, autocomplete: 'email' },
    { name: 'company', label: 'Company', required: true, autocomplete: 'organization' },
    { name: 'role', label: 'Role', autocomplete: 'organization-title' },
    { name: 'product', label: 'Product Interest', type: 'select', required: true, options: ['NettNexx', 'GuardNexx', 'HRNexx', 'General'], full: true },
    { name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'Your environment, current tools and what you want to improve…' },
  ],
  submit: 'Send Inquiry',
  next: [
    { title: 'We review your inquiry', icon: 'fileText' },
    { title: 'We match the right product and specialist', icon: 'users' },
    { title: 'We agree the next step together', icon: 'compass' },
  ],
};
