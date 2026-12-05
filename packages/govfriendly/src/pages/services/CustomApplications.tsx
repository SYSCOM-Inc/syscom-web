import PlatformPage, { type PlatformContent } from '../../components/PlatformPage';

// DRAFT (website agent, 2026-12-05): text only from what syscom.com already says (Services page, company.ts
// `custom-apps`). Mark supplies the example and checks the wording; `draft` comes out after that.
const content: PlatformContent = {
  path: '/services/custom-applications',
  seo: {
    title: 'Custom Application Development | SYSCOM',
    description:
      'Web portals, system integrations, APIs and legacy modernization, built around how your organization works.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Custom Application Development',
      serviceType: 'Custom software development',
      provider: { '@type': 'Organization', name: 'SYSCOM, Inc.', url: 'https://syscom.com' },
      areaServed: 'US',
    },
  },
  eyebrow: 'Services',
  h1: 'Custom Application Development',
  heroLead:
    'We design and build custom applications tailored to your business processes. From web portals to backend integrations, our development team creates solutions that work the way your organization does, not the other way around.',
  whatIs: {
    heading: 'Built around how you work',
    paragraphs: [
      'From the first design to testing and deployment, we build applications that fit your processes and connect to the systems you already run.',
    ],
  },
  howWeHelp: {
    heading: 'What we build',
    items: [
      { title: 'Web portals', description: 'Custom web portals and client-facing applications.' },
      { title: 'Integration and APIs', description: 'Backend system integration and API development.' },
      { title: 'Legacy modernization', description: 'Modernizing legacy applications.' },
      { title: 'Mobile-responsive apps', description: 'Enterprise applications that work on any screen.' },
      { title: 'Databases', description: 'Database design and optimization.' },
      { title: 'Testing and deployment', description: 'End-to-end testing and deployment.' },
    ],
  },
  useCases: { heading: 'An example', items: [] },
  whySyscom: {
    heading: 'Why SYSCOM',
    points: [
      { title: 'Since 1982', description: 'Four decades of building enterprise software.' },
      { title: 'We ship our own products', description: 'The same team builds and supports SYSCOM software.' },
      { title: 'Content platform depth', description: 'Integrations with IBM, Tungsten Automation and Hyland platforms.' },
      { title: 'End to end', description: 'Design, build, testing and deployment.' },
    ],
  },
  cta: {
    heading: 'Have a process no product fits?',
    body: 'Tell us how your organization works and what it needs, and we will talk through what to build.',
  },
  draft: {
    waitingOn: 'Mark',
    needed: ['Languages and platforms to name.', 'One example (no client names).'],
  },
};

export default function CustomApplications() {
  return <PlatformPage content={content} />;
}
