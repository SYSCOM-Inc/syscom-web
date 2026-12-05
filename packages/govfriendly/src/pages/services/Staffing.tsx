import PlatformPage, { type PlatformContent } from '../../components/PlatformPage';

// DRAFT (website agent, 2026-12-05): text only from what syscom.com already says (Services page, company.ts
// `staffing`). Mark supplies the example and checks the wording; `draft` comes out after that.
const content: PlatformContent = {
  path: '/services/staffing',
  seo: {
    title: 'IT Staffing & Workforce Augmentation | SYSCOM',
    description:
      'Project managers, architects, analysts, programmers, testers, DBAs and cybersecurity engineers with deep ECM knowledge.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Staffing and Workforce Augmentation',
      serviceType: 'IT staff augmentation',
      provider: { '@type': 'Organization', name: 'SYSCOM, Inc.', url: 'https://syscom.com' },
      areaServed: 'US',
    },
  },
  eyebrow: 'Services',
  h1: 'Staffing and Workforce Augmentation',
  heroLead:
    "Our contract staffing services deploy technical professionals with deep ECM knowledge: individual resources, teams or entire departments, from short engagements to long-term placements of more than 10 years, all backed by SYSCOM's decades of platform expertise.",
  whatIs: {
    heading: 'One person or a whole department',
    paragraphs: [
      'We place individual resources, teams or entire departments, for short engagements or long-term placements of more than 10 years.',
    ],
  },
  howWeHelp: {
    heading: 'Roles we staff',
    items: [
      { title: 'Project managers and architects', description: 'Leading and designing content and capture projects.' },
      { title: 'Business analysts and programmers', description: 'Requirements, development and integration.' },
      { title: 'Technical writers and testers', description: 'Documentation and end-to-end testing.' },
      { title: 'Database administrators', description: 'Keeping the data behind your platforms healthy.' },
      { title: 'Cybersecurity engineers', description: 'Securing content platforms and the systems around them.' },
    ],
  },
  useCases: { heading: 'An example', items: [] },
  whySyscom: {
    heading: 'Why SYSCOM',
    points: [
      { title: 'Since 1982', description: 'Four decades of enterprise content and capture work.' },
      { title: 'Deep ECM knowledge', description: 'People who know IBM, Tungsten Automation and Hyland platforms.' },
      { title: 'Long-term placements', description: 'Placements that have lasted more than 10 years.' },
      { title: 'Backed by SYSCOM', description: "Every placement has SYSCOM's platform expertise behind it." },
    ],
  },
  cta: {
    heading: 'Need people who already know your platform?',
    body: 'Tell us the roles and how long you need them, and we will find the right people.',
  },
  draft: {
    waitingOn: 'Mark',
    needed: [
      'Contract vehicles we can name, if any.',
      'Clearance levels we can staff.',
      'One example (no client names).',
    ],
  },
};

export default function Staffing() {
  return <PlatformPage content={content} />;
}
