import type { Metadata } from 'next';
import { SiteFooter, SiteHeader } from '../components/site-chrome';

export const metadata: Metadata = {
  title: 'FAQs | RoboCraft',
  description: 'Answers about product availability and browsing the RoboCraft storefront',
};

const questions = [
  {
    question: 'What do the availability labels mean?',
    answer: '“In stock” means more than five units are available. “Only N left” shows the exact available amount when it is five or fewer. “Out of stock” means none are currently available.',
  },
  {
    question: 'Does adding an item to the bag reserve it?',
    answer: 'No. A displayed availability label is informational and does not hold stock. The current storefront preview does not have checkout enabled.',
  },
  {
    question: 'Can availability change after I view a product?',
    answer: 'Yes. Inventory can change while you browse. Availability should be checked again when checkout is enabled.',
  },
  {
    question: 'Where can I read about how my information is used?',
    answer: 'See the Privacy Policy page. It is currently a draft and will be completed with RoboCraft’s actual data practices before launch.',
  },
];

export default function FAQsPage() {
  return (
    <main className="legal-shell">
      <SiteHeader />
      <section className="legal-hero"><p className="eyebrow">RoboCraft support</p><h1>FAQs</h1><p>Helpful answers about browsing products and availability.</p></section>
      <section className="faq-list" aria-label="Frequently asked questions">
        {questions.map(({ question, answer }) => <article className="faq-item" key={question}><h2>{question}</h2><p>{answer}</p></article>)}
      </section>
      <SiteFooter />
    </main>
  );
}
