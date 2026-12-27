import type { Metadata } from 'next';
import { SiteFooter, SiteHeader } from '../components/site-chrome';

export const metadata: Metadata = {
  title: 'Privacy Policy | RoboCraft',
  description: 'RoboCraft privacy policy draft for review before launch',
};

const sections = [
  ['Information we collect', '[Describe the personal information collected through the storefront, accounts, orders, support requests, and device or usage data.]'],
  ['How information is used', '[Describe the purposes for collecting and using each category of information.]'],
  ['Sharing and service providers', '[List the payment, shipping, hosting, analytics, and other providers that receive information, and explain what they do.]'],
  ['Retention and security', '[State how long each category is kept and the safeguards used to protect it.]'],
  ['Your choices and rights', '[Describe how customers can access, correct, delete, or otherwise manage their information, and how to submit a request.]'],
  ['Children’s information', '[Describe the storefront’s policy for information relating to children.]'],
  ['Contact RoboCraft', '[Add the responsible legal entity and a working privacy contact address.]'],
];

export default function PrivacyPolicyPage() {
  return (
    <main className="legal-shell">
      <SiteHeader />
      <section className="legal-hero"><p className="eyebrow">RoboCraft</p><h1>Privacy Policy</h1><p>Draft for review before the storefront launches.</p></section>
      <section className="privacy-content">
        <div className="draft-note"><strong>Draft notice</strong><p>This page contains prompts, not a final privacy notice. Replace each bracketed section with RoboCraft’s actual practices and have the policy reviewed before publishing.</p></div>
        <p className="policy-date">Last updated: December 24, 2026</p>
        {sections.map(([heading, body]) => <article className="policy-section" key={heading}><h2>{heading}</h2><p>{body}</p></article>)}
      </section>
      <SiteFooter />
    </main>
  );
}
