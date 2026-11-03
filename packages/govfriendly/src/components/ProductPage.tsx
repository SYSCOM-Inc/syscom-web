import { Link } from 'react-router-dom';
import { products } from '@shared/data/company';
import WorkflowAnimation from './WorkflowAnimation';
import Seo from './Seo';
import { PRODUCT_ACCENTS, PRODUCT_PAGES, productPath } from '../data/productPages';

// One page per product (site audit, 2026-11-03): a page of its own, with the product's name in its title and H1,
// is what a search for that product finds. Content comes from @shared/data/company, the same data the
// all-products page shows; addresses, titles and descriptions are in data/productPages.ts.
export default function ProductPage({ id }: { id: string }) {
  const product = products.find((p) => p.id === id);
  const page = PRODUCT_PAGES[id];
  if (!product || !page) return null;
  const meta = PRODUCT_ACCENTS[product.id] || PRODUCT_ACCENTS.asm;
  const others = products.filter((p) => p.id !== product.id && PRODUCT_PAGES[p.id]);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    applicationCategory: 'BusinessApplication',
    description: product.description,
    url: `https://syscom.com${productPath(product.id)}`,
    publisher: { '@type': 'Organization', name: 'SYSCOM, Inc.', url: 'https://syscom.com' },
  };

  return (
    <div>
      <Seo title={page.title} description={page.description} path={productPath(product.id)} jsonLd={jsonLd} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-warm-cream to-warm-bg py-16 sm:py-20" aria-label={`${product.name} overview`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            <Link to="/products" className="text-teal font-semibold hover:underline">
              SYSCOM Products
            </Link>
          </p>
          <span className={`mt-4 inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${meta.badgeClass}`}>
            {product.badge}
          </span>
          <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-bold text-navy">{product.name}</h1>
          <p className="mt-3 text-lg text-warm-brown font-medium">{product.tagline}</p>
          <p className="mt-5 text-lg text-slate leading-relaxed">{product.description}</p>
          <Link to="/contact" className="mt-8 btn-primary inline-flex">
            Talk to us about {product.shortName}
          </Link>
        </div>
      </section>

      {/* How it works + what it does */}
      <section className="py-16 sm:py-20 bg-white" aria-labelledby="product-features-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <WorkflowAnimation steps={product.workflow} accentColor={meta.accent} />
          </div>
          <h2 id="product-features-heading" className="font-heading text-3xl font-bold text-navy text-center mb-8">
            What {product.name} does
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {product.features.map((feature) => (
              <div key={feature.title} className="bg-white rounded-warm border border-warm-border p-5">
                <h3 className="font-heading font-semibold text-base text-navy">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
          <h2 className="font-heading font-semibold text-sm text-muted uppercase tracking-wider mb-3 text-center">
            Works with
          </h2>
          <div className="flex flex-wrap justify-center gap-2">
            {product.connectors.map((connector) => (
              <span
                key={connector}
                className="text-xs px-3 py-1.5 bg-warm-light border border-warm-border rounded-full text-slate"
              >
                {connector}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Other products */}
      <section className="py-14 bg-warm-cream" aria-labelledby="other-products-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="other-products-heading" className="font-heading text-2xl font-bold text-navy text-center mb-6">
            More SYSCOM software
          </h2>
          <ul className="flex flex-wrap justify-center gap-3">
            {others.map((p) => (
              <li key={p.id}>
                <Link
                  to={productPath(p.id)}
                  className="inline-block text-sm px-4 py-2 bg-white border border-warm-border rounded-full text-navy hover:border-navy/40 transition-colors"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy" aria-label="Call to action">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-white">See {product.name} in action</h2>
          <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
            Tell us about your environment and we'll show you how {product.shortName} fits.
          </p>
          <Link to="/contact" className="mt-8 btn-white inline-flex">
            Request a Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
