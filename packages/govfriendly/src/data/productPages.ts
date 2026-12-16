// Product pages (site audit, 2026-11-03): each product gets its own page, so a search for it can find one.
// The content comes from @shared/data/company; this file adds the address, the search title and description,
// and the accent colors shared with the all-products page.

export const PRODUCT_ACCENTS: Record<string, { accent: string; badgeClass: string; label: string }> = {
  asm: { accent: 'teal', badgeClass: 'bg-teal/10 text-teal', label: 'Flagship' },
  'ais-bridge': { accent: 'terracotta', badgeClass: 'bg-terracotta/10 text-terracotta', label: 'Modernization' },
  ibig: { accent: 'navy', badgeClass: 'bg-navy/10 text-navy', label: 'Next Gen' },
  'content-services': { accent: 'sage', badgeClass: 'bg-sage/10 text-sage', label: 'Platform' },
  'content-viewer': { accent: 'cyan', badgeClass: 'bg-cyan-50 text-cyan-700', label: 'Viewer' },
  'ais-ee': { accent: 'violet', badgeClass: 'bg-violet-50 text-violet-700', label: 'Client' },
  asimport: { accent: 'emerald', badgeClass: 'bg-emerald-50 text-emerald-700', label: 'Utility' },
  ip2cm: { accent: 'sky', badgeClass: 'bg-sky-50 text-sky-700', label: 'Migration' },
  'mvs-connect': { accent: 'slate', badgeClass: 'bg-slate-50 text-slate-700', label: 'Integration' },
};

export const PRODUCT_PAGES: Record<string, { slug: string; title: string; description: string }> = {
  asm: {
    slug: 'anysource-migrator',
    title: 'AnySource Migrator: ECM Content Migration Software | SYSCOM',
    description:
      'AnySource Migrator moves content between ECM platforms (FileNet, Content Manager, OnBase, SharePoint and more) with 25+ connectors and AI mapping.',
  },
  'ais-bridge': {
    slug: 'ais-bridge',
    title: 'AIS Bridge: IBM ImagePlus Replacement | SYSCOM',
    description:
      'AIS Bridge is a fully supported drop-in replacement for IBM ImagePlus that keeps every integration, workflow and user process working.',
  },
  ibig: {
    slug: 'ibig',
    title: 'IBIG 2.0: AI Content Discovery for ECM | SYSCOM',
    description:
      'IBIG 2.0 reads the documents in your existing repositories with AI and adds semantic, natural-language search across them.',
  },
  'content-services': {
    slug: 'content-services',
    title: 'SYSCOM Content Services: Config-Driven ECM Workflows',
    description:
      'SYSCOM Content Services builds ECM workflows and services through configuration, not custom code, with REST and SOAP interfaces.',
  },
  'content-viewer': {
    slug: 'content-viewer',
    title: 'SYSCOM Content Viewer: HTML5 Viewer for CM8 & FileNet',
    description:
      'An HTML5 document viewer for IBM CM8, ImagePlus, CMOD and FileNet content: PDF, AFP/MO:DCA and TIFF in any browser, nothing to install.',
  },
  'ais-ee': {
    slug: 'ais-ee',
    title: 'AIS+EE: Client for IBM Content Repositories | SYSCOM',
    description:
      'AIS+EE is a desktop and web client for IBM content repositories, with folder management, workflow integration and document retrieval.',
  },
  asimport: {
    slug: 'asimport',
    title: 'ASImport: Fast Import to IBM Content Manager | SYSCOM',
    description:
      'ASImport loads documents and metadata into IBM Content Manager at high speed from any source, on Windows or AIX, without disrupting operations.',
  },
  ip2cm: {
    slug: 'ip2cm',
    title: 'IP2CM: ImagePlus to Content Manager Migration | SYSCOM',
    description:
      'IP2CM migrates IBM ImagePlus content to IBM Content Manager at about one million documents an hour: assessment, execution, validation.',
  },
  'mvs-connect': {
    slug: 'mvs-connect',
    title: 'MVS Connect: Mainframe to Capture Integration | SYSCOM',
    description:
      'MVS Connect links IBM ImagePlus/390 on the mainframe with enterprise capture platforms, for real-time and batch document storage.',
  },
};

export const productPath = (id: string) => `/products/${PRODUCT_PAGES[id]?.slug ?? id}`;
