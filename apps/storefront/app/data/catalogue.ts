import type { Category, Product, ProductView, StoryChapter } from './types';

export const categories: Category[] = [];

function chapters(name: string): StoryChapter[] {
  return [
    {
      eyebrow: '01 / FORM',
      title: `Meet the ${name}.`,
      body: 'Every surface has a purpose. Clean geometry, honest materials, and a layout designed to be understood at a glance.',
    },
    {
      eyebrow: '02 / ENGINEERING',
      title: 'Built to be opened.',
      body: 'No glue, no secrets. Modular mounting points and clearly labelled ports make every iteration feel effortless.',
    },
    {
      eyebrow: '03 / IN MOTION',
      title: 'From idea to movement.',
      body: 'Power up, load your first sketch, and watch a handful of parts become something that responds to the world.',
    },
  ];
}

function views(name: string, details: [string, string, string]): ProductView[] {
  return [
    { label: '01 / FORM', title: name, detail: details[0] },
    { label: '02 / ENGINEERING', title: 'Built to be opened.', detail: details[1] },
    { label: '03 / IN MOTION', title: 'From idea to movement.', detail: details[2] },
  ];
}

export const products: Product[] = [];

export const faqs = [
  {
    question: 'Do I need prior robotics experience?',
    answer: 'No. Every kit includes an illustrated build guide and starts from the first connection. Circuit Lab Starter is our recommended starting point if you are completely new.',
  },
  {
    question: 'What does the stock label mean?',
    answer: 'Availability is calculated as on-hand stock minus reserved units. Exact counts appear only when five or fewer units remain; otherwise you will simply see “In stock”.',
  },
  {
    question: 'Can I expand my kit later?',
    answer: 'Yes. All RoboCraft kits share a 20 mm mounting grid and standard 3-pin PWM connectors, so servos, sensors, and chassis plates mix across the range.',
  },
  {
    question: 'How does delivery work?',
    answer: 'Standard delivery takes 4–6 business days and express delivery takes 1–2 business days. This site uses mock checkout, so no payment is taken and no goods ship.',
  },
  {
    question: 'What is your return policy?',
    answer: 'Unopened kits can be returned within 14 days of delivery. Because this is a demonstration storefront, returns are described for illustrative purposes only.',
  },
];
