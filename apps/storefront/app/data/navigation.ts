import type { Category, NavItem } from './types';

export const brand = {
  name: 'RoboCraft',
  tagline: 'Make something move.',
  description: 'Thoughtful robotics kits and components for curious builders.',
};

export const categories: Category[] = [
  {
    id: 'robotics-kits',
    name: 'Robotics kits',
    description: 'Complete builds from chassis to code.',
  },
  {
    id: 'electronics',
    name: 'Electronics',
    description: 'Boards, sensors, and guided circuit labs.',
  },
  {
    id: 'components',
    name: 'Components',
    description: 'Motors, servos, wheels, and modular parts.',
  },
];

export const navItems: NavItem[] = [
  {
    label: 'Store',
    href: '/category',
    children: categories.map((category) => ({
      label: category.name,
      description: category.description,
      href: `/category?type=${category.id}`,
    })),
  },
  {
    label: 'Explore',
    href: '/support',
    children: [
      {
        label: 'How it works',
        description: 'From first circuit to first autonomous drive.',
        href: '/support#how-it-works',
      },
      {
        label: 'Compare kits',
        description: 'Find the right starting point for your build.',
        href: '/category#compare',
      },
      {
        label: 'Support & FAQ',
        description: 'Answers, guides, and help from the team.',
        href: '/support',
      },
    ],
  },
  {
    label: 'Account',
    href: '/account',
  },
  {
    label: 'Support',
    href: '/support',
  },
];

export const footerColumns = [
  {
    title: 'Shop',
    links: [
      { label: 'All products', href: '/category' },
      { label: 'Robotics kits', href: '/category?type=robotics-kits' },
      { label: 'Electronics', href: '/category?type=electronics' },
      { label: 'Components', href: '/category?type=components' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'How it works', href: '/support#how-it-works' },
      { label: 'Compare kits', href: '/category#compare' },
      { label: 'FAQ', href: '/support#faq' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Sign in', href: '/signin' },
      { label: 'Your account', href: '/account' },
      { label: 'Bag', href: '/bag' },
    ],
  },
];
