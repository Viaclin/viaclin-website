export interface NavLink {
  title: string;
  href: string;
  summary?: string;
}

export const services: NavLink[] = [
  {
    title: 'Supply Chain Consultancy',
    href: '/services/supply-chain-consultancy',
    summary: 'Clinical-phase and pre-launch supply expertise.',
  },
  {
    title: 'Project Management',
    href: '/services/project-management',
    summary: 'End-to-end ownership of the projects that decide your timeline.',
  },
  {
    title: 'Optimised Operations',
    href: '/services/optimised-operations',
    summary: 'Proven technology and AI applied with precision, next-gen ready.',
  },
];

// The header menu. Contact has no entry here: the header's "Start a Conversation" button goes to the same page.
export const primary: NavLink[] = [
  { title: 'SCM Training', href: '/scm-training' },
  { title: 'Films', href: '/films' },
  { title: 'Our Team', href: '/our-team' },
];

// The footer's company list keeps Contact.
export const company: NavLink[] = [
  { title: 'Our Team', href: '/our-team' },
  { title: 'SCM Training', href: '/scm-training' },
  { title: 'Films', href: '/films' },
  { title: 'Contact', href: '/contact' },
  { title: 'Search', href: '/search' },
];

// Expertise pages, listed under the services in the footer. Titles and addresses mirror src/data/expertise.ts.
export const expertiseLinks: NavLink[] = [
  { title: 'Biotech supply chain', href: '/expertise/biotech-supply-chain-consultants' },
  { title: 'Clinical trial supply', href: '/expertise/clinical-trial-supply-consultancy' },
  { title: 'CDMO selection', href: '/expertise/cdmo-selection' },
];

export const legal: NavLink[] = [
  { title: 'Privacy notice', href: '/privacy' },
  { title: 'Terms of use', href: '/terms' },
  { title: 'Cookie policy', href: '/cookies' },
  { title: 'Accessibility', href: '/accessibility' },
  { title: 'Legal and compliance', href: '/legal' },
];
