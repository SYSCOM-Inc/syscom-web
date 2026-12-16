import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

// Privacy policy (site audit, 2026-11-03: the site had none, although the contact form collects names,
// emails and phone numbers). Describes only what this site actually does. Review with counsel before relying
// on it; update the date below whenever it changes.
const UPDATED = 'November 3, 2026';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-heading text-2xl font-bold text-navy">{title}</h2>
      <div className="mt-3 space-y-3 text-slate leading-relaxed">{children}</div>
    </section>
  );
}

export default function Privacy() {
  return (
    <div>
      <Seo
        title="Privacy Policy | SYSCOM"
        description="How SYSCOM, Inc. handles the information you share through syscom.com: the contact form, the chat assistant, site analytics, and your choices."
        path="/privacy"
      />
      <section className="bg-gradient-to-b from-warm-cream to-warm-bg py-16 sm:py-20" aria-label="Privacy policy">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-navy">Privacy Policy</h1>
          <p className="mt-4 text-lg text-slate leading-relaxed">
            SYSCOM, Inc. respects your privacy. This page explains what information syscom.com collects, why, and
            what you can ask us to do with it.
          </p>
          <p className="mt-2 text-sm text-muted">Last updated {UPDATED}</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <Section title="Information you send us">
          <p>
            When you use the <Link to="/contact" className="text-teal font-semibold hover:underline">contact form</Link>,
            we receive your name, email address, organization, phone number, the service you're interested in, and
            your message. It reaches our team by email, and we use it only to answer you and to follow up on your
            inquiry. We keep it in our business email system for as long as it's useful for that conversation and
            any work that follows.
          </p>
          <p>
            When you use the chat assistant, the messages you type are sent to our website's server and to Anthropic,
            which provides the AI model that writes the answers, under its commercial terms. Our website does not
            store chat conversations. Please don't enter sensitive personal information in the chat.
          </p>
        </Section>

        <Section title="Information collected automatically">
          <p>
            Our site is delivered and protected by Cloudflare, which processes technical details of each visit (such as
            IP address, browser type and the pages requested) to serve the site and block attacks. Cloudflare may set
            strictly necessary security cookies.
          </p>
          <p>
            We use Cloudflare Web Analytics to count visits and see which pages are read. It does not use cookies and
            does not track you across other websites. Site search runs in your browser; your searches are not sent to us.
          </p>
          <p>We do not use advertising or tracking cookies.</p>
        </Section>

        <Section title="Sharing">
          <p>
            We do not sell or rent personal information. We share it only with the service providers named above, which
            help us run the site and answer you, or when the law requires it.
          </p>
        </Section>

        <Section title="Your choices">
          <p>
            You can ask us what information you've sent us, ask us to correct it, or ask us to delete it, by emailing{' '}
            <a href="mailto:sales@syscom.com" className="text-teal font-semibold hover:underline">sales@syscom.com</a>{' '}
            or calling (410) 539-3737. We'll answer within a reasonable time.
          </p>
          <p>This site is not directed to children under 13, and we do not knowingly collect their information.</p>
        </Section>

        <Section title="Changes and contact">
          <p>
            If this policy changes, we'll update this page and its date. Questions: SYSCOM, Inc., 400 East Pratt Street,
            Suite 600, Baltimore, MD 21202 · (410) 539-3737 · sales@syscom.com.
          </p>
        </Section>
      </div>
    </div>
  );
}
