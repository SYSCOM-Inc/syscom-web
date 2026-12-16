import PlatformPage, { type PlatformContent } from '../../components/PlatformPage';

// IBM Content Manager (CM8) — site audit 2026-11-03: listed on /platforms and named across the site, but no page
// of its own. Every claim here is already on the site (shared/data/company.ts: the ECM service, ASImport, IP2CM,
// Content Viewer, AIS+EE, AnySource Migrator). No partner tier claimed.
const JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'IBM Content Manager (CM8) Support, Integration & Migration',
    serviceType: 'IBM Content Manager implementation partner',
    provider: {
      '@type': 'Organization',
      name: 'SYSCOM, Inc.',
      url: 'https://syscom.com',
      knowsAbout: ['IBM Content Manager', 'IBM Content Manager OnDemand', 'IBM ImagePlus', 'IBM FileNet'],
    },
    areaServed: 'US',
    description:
      'Support, integration, and migration for IBM Content Manager Enterprise Edition (CM8) and Content Manager for iSeries, with SYSCOM tools for high-speed import, ImagePlus migration, and browser viewing.',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'IBM Content Manager',
    alternateName: ['CM8', 'IBM CM8', 'Content Manager Enterprise Edition', 'Content Manager for iSeries'],
    category: 'Enterprise Content Management',
    brand: { '@type': 'Brand', name: 'IBM' },
    description:
      'IBM Content Manager is an IBM repository for high-volume document imaging and records. SYSCOM supports, integrates, and migrates Content Manager environments.',
  },
];

const content: PlatformContent = {
  path: '/platforms/ibm-content-manager',
  seo: {
    title: 'IBM Content Manager (CM8) Support & Migration | SYSCOM',
    description:
      'IBM Content Manager (CM8) and CM for iSeries support, integration and migration from SYSCOM, with our own CM8 tools: ASImport, IP2CM and Content Viewer.',
    jsonLd: JSON_LD,
  },
  eyebrow: 'IBM ECM Partner — 40+ years',
  h1: 'IBM Content Manager (CM8) Support, Integration & Migration',
  heroLead:
    'SYSCOM keeps IBM Content Manager environments running, connected, and moving forward. We support Content Manager Enterprise Edition (CM8) and Content Manager for iSeries, integrate them with the applications around them, and migrate content in or out with full metadata — using software we built for exactly this platform.',
  whatIs: {
    heading: 'What is IBM Content Manager?',
    paragraphs: [
      'IBM Content Manager (often called CM8) is an IBM repository for high-volume document imaging and records. Many agencies and financial institutions have run it for decades, alongside IBM Content Manager OnDemand for reports and statements and, often, IBM ImagePlus on the mainframe.',
      'Our work on it is usually support and upgrades, integration with capture (such as IBM Datacap) and line-of-business systems, high-speed loading of content, migration from ImagePlus into Content Manager, and migration from Content Manager to newer platforms such as IBM FileNet.',
    ],
  },
  howWeHelp: {
    heading: 'How SYSCOM helps with Content Manager',
    intro: 'Services from a decades-long IBM partner, backed by tools we build and support ourselves.',
    items: [
      {
        title: 'Support and integration',
        description:
          'Day-to-day support for CM8 and Content Manager for iSeries, and integration with capture, workflow, and line-of-business applications.',
      },
      {
        title: 'High-speed import (ASImport)',
        description:
          'Load documents and metadata into Content Manager from any source, on Windows or AIX, without disrupting daily operations.',
      },
      {
        title: 'ImagePlus to Content Manager (IP2CM)',
        description:
          'Move IBM ImagePlus content into Content Manager at about one million documents an hour, through assessment, execution, and validation.',
      },
      {
        title: 'Browser viewing (Content Viewer)',
        description:
          'An HTML5 viewer for CM8, ImagePlus, CMOD, and FileNet content: PDF, AFP/MO:DCA, and TIFF in any browser, replacing old Java applet viewers.',
      },
      {
        title: 'Migration in or out (AnySource Migrator)',
        description:
          'Migrate between Content Manager and FileNet, OnBase, SharePoint, and other repositories, with metadata, security, and folder structure preserved.',
      },
      {
        title: 'Desktop and web client (AIS+EE)',
        description:
          'Enhanced folder management, workflow integration, and document retrieval for IBM content repositories.',
      },
    ],
  },
  useCases: {
    heading: 'Common Content Manager projects',
    items: [
      {
        title: 'Keeping a long-running CM8 system healthy',
        description: 'Support, upgrades, and integration for repositories that agencies and banks rely on every day.',
      },
      {
        title: 'Retiring ImagePlus',
        description: 'Moving mainframe ImagePlus content into Content Manager with IP2CM, or keeping it running with AIS Bridge.',
      },
      {
        title: 'Bulk loading and backfile conversion',
        description: 'Ingesting large volumes of scanned documents and metadata with ASImport.',
      },
      {
        title: 'Moving to a newer platform',
        description: 'Migrating Content Manager content to FileNet or another repository with AnySource Migrator, gradually or in one cutover.',
      },
    ],
  },
  whySyscom: {
    heading: 'Why SYSCOM for IBM Content Manager',
    points: [
      {
        title: 'We build CM8 software',
        description:
          'ASImport, IP2CM, Content Viewer, and AIS+EE are SYSCOM products made for the IBM content stack, supported by the people who wrote them.',
      },
      {
        title: 'Decades-long IBM partnership',
        description:
          'A continuous IBM ECM partnership covering Content Manager, OnDemand, ImagePlus, FileNet, and Datacap.',
      },
      {
        title: 'Migration expertise',
        description:
          'AnySource Migrator and decades of migrations mean content moves with its metadata, security, and structure intact.',
      },
      {
        title: 'Government & financial focus',
        description:
          'Experience with the compliance, scale, and security requirements of regulated industries since 1982.',
      },
    ],
  },
  cta: {
    heading: 'Running Content Manager, or moving off it?',
    body:
      'Whether you need support for a CM8 system, a faster way to load content, or a plan to migrate from ImagePlus or to a newer platform, SYSCOM can help. Tell us about your environment.',
  },
};

export default function IbmContentManager() {
  return <PlatformPage content={content} />;
}
