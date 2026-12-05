import PlatformPage, { type PlatformContent } from '../../components/PlatformPage';

// DRAFT (website agent, 2026-12-05): text only from what syscom.com already says (company.ts partners and the
// AIS Bridge, IP2CM, MVS Connect and Content Viewer products). Mark supplies the numbers and example; `draft`
// comes out after that.
const content: PlatformContent = {
  path: '/platforms/ibm-imageplus',
  seo: {
    title: 'IBM ImagePlus Support and Migration | SYSCOM',
    description:
      'Support, modernization and migration for IBM ImagePlus: AIS Bridge, IP2CM, MVS Connect and Content Viewer.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'IBM ImagePlus Support, Modernization and Migration',
        serviceType: 'IBM ImagePlus support and migration',
        provider: { '@type': 'Organization', name: 'SYSCOM, Inc.', url: 'https://syscom.com' },
        areaServed: 'US',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: 'IBM ImagePlus',
        alternateName: ['ImagePlus/390'],
        category: 'Enterprise Content Management',
        brand: { '@type': 'Brand', name: 'IBM' },
      },
    ],
  },
  eyebrow: 'IBM ECM Partner',
  h1: 'IBM ImagePlus: Support, Modernization and Migration',
  heroLead:
    'IBM has been a decades-long partner, across FileNet P8, Content Manager, ImagePlus and BAW. SYSCOM supports ImagePlus sites three ways: keep it running, modernize around it, or migrate off it.',
  whatIs: {
    heading: 'Keep it, modernize it, or move off it',
    paragraphs: [
      'Keep ImagePlus running with AIS Bridge, connect it to modern capture with MVS Connect, view its content in any browser with Content Viewer, or move it into IBM Content Manager with IP2CM.',
    ],
  },
  howWeHelp: {
    heading: 'Our ImagePlus tools',
    items: [
      { title: 'AIS Bridge', description: 'A fully supported drop-in replacement for IBM ImagePlus that keeps every integration, workflow and user process working.' },
      { title: 'IP2CM', description: 'Migrates ImagePlus content to IBM Content Manager at about one million documents an hour: assessment, execution, validation.' },
      { title: 'MVS Connect', description: 'Links ImagePlus/390 on the mainframe with enterprise capture platforms.' },
      { title: 'Content Viewer', description: 'Views ImagePlus, CM8, CMOD and FileNet content (PDF, AFP/MO:DCA, TIFF) in any browser.' },
    ],
  },
  useCases: { heading: 'A migration example', items: [] },
  whySyscom: {
    heading: 'Why SYSCOM for ImagePlus',
    points: [
      { title: 'We build ImagePlus software', description: 'AIS Bridge, IP2CM, MVS Connect and Content Viewer are SYSCOM products.' },
      { title: 'Decades-long IBM partnership', description: 'FileNet P8, Content Manager, ImagePlus and BAW.' },
      { title: 'Three paths', description: 'Keep, modernize or migrate, at the pace your organization needs.' },
      { title: 'Since 1982', description: 'Four decades of enterprise content work.' },
    ],
  },
  cta: {
    heading: 'Still running ImagePlus?',
    body: 'Whether you want to keep it running, modernize around it or move off it, tell us about your environment.',
  },
  draft: {
    waitingOn: 'Mark',
    needed: [
      'How many ImagePlus sites we support today (a number, if it can be said).',
      'One migration example (no client names).',
    ],
  },
};

export default function IbmImagePlus() {
  return <PlatformPage content={content} />;
}
