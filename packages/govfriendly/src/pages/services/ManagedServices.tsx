import PlatformPage, { type PlatformContent } from '../../components/PlatformPage';

// DRAFT (website agent, 2026-12-05): text only from what syscom.com already says (Services page, company.ts
// `managed-services`). Mark supplies the example and checks the wording; `draft` comes out after that.
const content: PlatformContent = {
  path: '/services/managed-services',
  seo: {
    title: 'Managed Services for Content and Capture | SYSCOM',
    description:
      'SYSCOM runs day-to-day capture and content operations: intake, quality checks, exceptions and monitoring, backed by SLAs.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Managed Services for Content and Capture Platforms',
      serviceType: 'Managed services',
      provider: { '@type': 'Organization', name: 'SYSCOM, Inc.', url: 'https://syscom.com' },
      areaServed: 'US',
    },
  },
  eyebrow: 'Services',
  h1: 'Managed Services for Content and Capture Platforms',
  heroLead:
    'Ongoing operational support for enterprise content and capture platforms. SYSCOM embeds dedicated teams to run day-to-day production operations so your organization can focus on its mission.',
  whatIs: {
    heading: 'From intake to final disposition',
    paragraphs: [
      'We manage the entire pipeline from intake through final disposition, with SLA-backed performance and continuous process improvement.',
    ],
  },
  howWeHelp: {
    heading: 'What we do',
    items: [
      { title: 'Capture operations', description: 'Document capture, run every day by an embedded SYSCOM team.' },
      { title: 'Quality and exceptions', description: 'Quality assurance and exception handling.' },
      { title: 'System monitoring', description: 'Watching the platform so problems are caught early.' },
      { title: 'SLA-backed', description: 'Performance backed by SLAs, with continuous process improvement.' },
    ],
  },
  useCases: { heading: 'An example', items: [] },
  whySyscom: {
    heading: 'Why SYSCOM',
    points: [
      { title: 'Since 1982', description: 'Four decades of enterprise content and capture work.' },
      { title: 'Platform depth', description: 'IBM, Tungsten Automation and Hyland platforms, supported by people who implement them.' },
      { title: 'Our own products', description: 'SYSCOM builds and supports software for the platforms we run.' },
      { title: 'Your mission first', description: 'We run the operations so your staff can focus on their work.' },
    ],
  },
  cta: {
    heading: 'Want someone else to run the day-to-day?',
    body: 'Tell us which platform and what volume, and we will talk through how a SYSCOM team would run it.',
  },
  draft: {
    waitingOn: 'Mark',
    needed: [
      'Which platforms we run this way today, and a typical team size.',
      'One example (no client names).',
      'Do we offer remote monitoring or help-desk support separately from embedded teams?',
    ],
  },
};

export default function ManagedServices() {
  return <PlatformPage content={content} />;
}
