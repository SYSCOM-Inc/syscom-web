import PlatformPage, { type PlatformContent } from '../../components/PlatformPage';

// DRAFT (website agent, 2026-12-05): text only from what syscom.com already says (Services page, company.ts `ai`,
// AnySource Migrator and IBIG). Mark supplies the example and checks the wording; `draft` comes out after that.
const content: PlatformContent = {
  path: '/services/ai-document-processing',
  seo: {
    title: 'AI & Intelligent Document Processing | SYSCOM',
    description:
      'Zero-shot document classification, semantic search and AI-assisted migration, run in the cloud, on premises or air-gapped.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'AI and Intelligent Document Processing',
      serviceType: 'Intelligent document processing',
      provider: { '@type': 'Organization', name: 'SYSCOM, Inc.', url: 'https://syscom.com' },
      areaServed: 'US',
    },
  },
  eyebrow: 'Services',
  h1: 'AI and Intelligent Document Processing',
  heroLead:
    'Our AI practice applies proven machine learning and large language models to content challenges. Capture solutions built on Tungsten TotalAgility turn paper and unstructured content into actionable data, with advanced recognition and AI-powered classification.',
  whatIs: {
    heading: 'AI where your documents already are',
    paragraphs: [
      'We add AI to the content and capture platforms you already run: document classification, decision support and predictive routing inside existing workflows.',
      'Models run where your data has to stay: in the cloud, on premises, or in air-gapped environments.',
    ],
  },
  howWeHelp: {
    heading: 'What we do',
    items: [
      { title: 'Zero-shot classification', description: 'Document classification without templates.' },
      { title: 'AI-assisted migration', description: 'AI-powered auto-mapping in AnySource Migrator 2.0.' },
      { title: 'Semantic search', description: 'Semantic search and knowledge graphs with IBIG 2.0.' },
      { title: 'Compliance-as-Code', description: 'Automated security documentation.' },
      { title: 'Deploy anywhere', description: 'Models in the cloud or on premises, including air-gapped environments.' },
      { title: 'AI in existing workflows', description: 'Document classification, decision support and predictive routing.' },
    ],
  },
  useCases: { heading: 'An example', items: [] },
  whySyscom: {
    heading: 'Why SYSCOM',
    points: [
      { title: 'Since 1982', description: 'Four decades of enterprise content and capture work.' },
      { title: 'Tungsten Automation partner', description: 'Silver-level partner with 30+ years in enterprise capture and intelligent document processing.' },
      { title: 'Our own products', description: 'AnySource Migrator and IBIG are SYSCOM software, supported by the people who wrote them.' },
      { title: 'Your environment', description: 'Cloud, on premises or air-gapped, whichever your data requires.' },
    ],
  },
  cta: {
    heading: 'Have documents that need reading, sorting or finding?',
    body: 'Tell us about your documents and where they live, and we will show you what AI can do with them.',
  },
  draft: {
    waitingOn: 'Mark',
    needed: [
      'One example: the kind of documents, the volume and the result (no client names).',
      'Is "IDP" the term our buyers search for?',
      'Should Alpha-Z (mainframe AI) be named here?',
    ],
  },
};

export default function AiDocumentProcessing() {
  return <PlatformPage content={content} />;
}
