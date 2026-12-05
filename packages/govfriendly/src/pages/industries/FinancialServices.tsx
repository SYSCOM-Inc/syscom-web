import PlatformPage, { type PlatformContent } from '../../components/PlatformPage';

// DRAFT (website agent, 2026-12-05): text only from what syscom.com already says (home page Industries, company.ts
// `verticals` and partners). Mark supplies the examples and checks the wording; `draft` comes out after that.
const content: PlatformContent = {
  path: '/industries/financial-services',
  seo: {
    title: 'Content Management for Banks and Insurers | SYSCOM',
    description:
      'Content management, capture and claims workflows for banks, credit unions and P&C, life and auto insurers.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Content Management and Automation for Financial Services',
      serviceType: 'Financial services document management',
      audience: { '@type': 'Audience', audienceType: 'Banks, credit unions and insurance carriers' },
      provider: { '@type': 'Organization', name: 'SYSCOM, Inc.', url: 'https://syscom.com' },
      areaServed: 'US',
    },
  },
  eyebrow: 'Industries',
  h1: 'Content Management and Automation for Financial Services',
  heroLead:
    'Content management and automation for banks, credit unions and financial institutions with strict regulatory and statutory requirements, and claims processing, policy management and adjudication workflows for property and casualty, life and auto insurance carriers.',
  whatIs: {
    heading: 'Banking and insurance',
    paragraphs: [
      'For banks and credit unions: loan and account documents captured, classified and kept with the right retention and access controls.',
      'For insurers: claims processing, policy management and adjudication workflows.',
    ],
  },
  howWeHelp: {
    heading: 'What we do',
    items: [
      { title: 'Tungsten FPA partner', description: 'Silver-level Tungsten Automation partner in Financial Process Automation (FPA).' },
      { title: 'Capture and classification', description: 'Loan, account and claims documents.' },
      { title: 'Claims workflows', description: 'Claims and adjudication workflows.' },
      { title: 'Content repositories', description: 'Repositories with retention and access controls.' },
    ],
  },
  useCases: { heading: 'An example', items: [] },
  whySyscom: {
    heading: 'Why SYSCOM',
    points: [
      { title: 'Since 1982', description: 'Four decades of enterprise content and capture work.' },
      { title: 'Tungsten Automation partner', description: 'Silver-level in Financial Process Automation, Document Exchange and Intelligent Capture.' },
      { title: 'IBM partner', description: 'A decades-long partnership across FileNet P8, Content Manager and ImagePlus.' },
      { title: 'Our own products', description: 'Migration and viewing tools we build and support ourselves.' },
    ],
  },
  cta: {
    heading: 'Loans, accounts or claims piling up?',
    body: 'Tell us about your documents and workflows, and we will talk through what to automate first.',
  },
  draft: {
    waitingOn: 'Mark',
    needed: [
      'One example each for banking and insurance, if we have them (no client names).',
      'Should healthcare payers have their own page, or go here?',
    ],
  },
};

export default function FinancialServices() {
  return <PlatformPage content={content} />;
}
