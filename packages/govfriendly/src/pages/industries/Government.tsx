import PlatformPage, { type PlatformContent } from '../../components/PlatformPage';

// DRAFT (website agent, 2026-12-05): text only from what syscom.com already says (home page Industries, company.ts
// `verticals`). The compliance names are left out until Chris chooses a compliance-wording option. Mark supplies
// the example and checks the wording; `draft` comes out after that.
const content: PlatformContent = {
  path: '/industries/government',
  seo: {
    title: 'Document Management for Government Agencies | SYSCOM',
    description:
      'Document processing, records management and capture for federal and state agencies handling millions of citizen documents.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Content Management and Automation for Government',
      serviceType: 'Government document management',
      audience: { '@type': 'Audience', audienceType: 'Federal and state government agencies' },
      provider: { '@type': 'Organization', name: 'SYSCOM, Inc.', url: 'https://syscom.com' },
      areaServed: 'US',
    },
  },
  eyebrow: 'Industries',
  h1: 'Content Management and Automation for Government',
  heroLead:
    'Document processing and records management for federal and state agencies that handle millions of citizen documents.',
  whatIs: {
    heading: 'Human services and beyond',
    paragraphs: [
      'That includes more than 15 years with human services agencies (family investment, social services and child support programs), processing complex case documentation.',
    ],
  },
  howWeHelp: {
    heading: 'What we do for agencies',
    items: [
      { title: 'Capture and classification', description: 'Citizen documents captured and sorted with Tungsten TotalAgility and IBM Datacap.' },
      { title: 'Records and content', description: 'Records and content management on IBM FileNet and Content Manager.' },
      { title: 'Off legacy platforms', description: 'Migration off legacy platforms, including ImagePlus.' },
      { title: 'Staff augmentation', description: 'People for agency IT teams.' },
    ],
  },
  useCases: { heading: 'An example', items: [] },
  whySyscom: {
    heading: 'Why SYSCOM',
    points: [
      { title: 'Since 1982', description: 'Four decades of enterprise content and capture work.' },
      { title: '15+ years in human services', description: 'Family investment, social services and child support programs.' },
      { title: 'IBM and Tungsten partner', description: 'A decades-long IBM partnership and Silver-level Tungsten Automation partnership.' },
      { title: 'Our own products', description: 'Migration and viewing tools we build and support ourselves.' },
    ],
  },
  cta: {
    heading: 'Is your agency buried in paper or stuck on an old platform?',
    body: 'Tell us about your documents and systems, and we will talk through where to start.',
  },
  draft: {
    waitingOn: 'Mark',
    needed: [
      'One example: the agency type and the result (no agency names).',
      'Contract vehicles or registrations to name.',
      'Compliance names (NIST 800-53, CJIS, IRS Pub 1075) are left out until Chris chooses a compliance-wording option.',
    ],
  },
};

export default function Government() {
  return <PlatformPage content={content} />;
}
