import { categories } from './catalogue';
import type { NavItem } from './types';

export const brand = {
  name: 'RoboCraft',
  tagline: 'Make something move.',
  description: 'Thoughtful robotics kits and components for curious builders.',
};

export const navItems: NavItem[] = [
  {
    label: 'Store',
    href: '/category',
    children: [
      ...categories.map((category) => ({
        label: category.name,
        description: category.description,
        href: `/category?type=${category.id}`,
      })),
      { label: 'Compare all', description: 'Line up specifications side by side.', href: '/category#compare' },
    ],
  },
  {
    label: 'Explore',
    href: '/products/robocraft-x1-explorer',
    children: [
      { label: 'Xumi Explorer', description: 'The flagship build-from-scratch rover.', href: '/products/robocraft-x1-explorer' },
      { label: 'Circuit Lab Starter', description: 'Twenty-four guided experiments.', href: '/products/circuit-lab-starter' },
      { label: 'How it works', description: 'From first circuit to first autonomous drive.', href: '/support#how-it-works' },
    ],
  },
  { label: 'Account', href: '/account' },
  { label: 'Support', href: '/support' },
];

export const footerColumns = [
  {
    title: 'Products',
    links: [
      { label: 'All products', href: '/category' },
      { label: 'Robotics kits', href: '/category?type=robotics-kits' },
      { label: 'Electronics', href: '/category?type=electronics' },
      { label: 'Components', href: '/category?type=components' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Xumi Explorer', href: '/products/robocraft-x1-explorer' },
      { label: 'Compare kits', href: '/category#compare' },
      { label: 'How it works', href: '/support#how-it-works' },
      { label: 'FAQ', href: '/support#faq' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Sign in', href: '/signin' },
      { label: 'Your account', href: '/account' },
      { label: 'Bag', href: '/bag' },
      { label: 'Search', href: '/search' },
    ],
  },
];
