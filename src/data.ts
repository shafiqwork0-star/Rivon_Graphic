import { Project, ServiceItem, Testimonial } from './types';

import imgPackaging from './assets/images/packaging_demo_1781807188986.jpg';
import imgLogo from './assets/images/logo_design_demo_1781807203469.jpg';
import imgMarketing from './assets/images/marketing_demo_1781807222616.jpg';
import imgSocial from './assets/images/social_media_demo_1781807235863.jpg';
import imgBranding from './assets/images/branding_demo_1781807249104.jpg';
import imgMarketing2 from './assets/images/marketing_demo_2_1781807268443.jpg';

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'Logo & Brand Identity',
    description: 'Distinctive, memorable logos and comprehensive brand guidelines that tell your unique story.',
    iconName: 'Sparkles',
  },
  {
    id: 's2',
    title: 'Packaging Design',
    description: 'Eye-catching packaging that stands out on shelves and creates memorable unboxing experiences.',
    iconName: 'PackageOpen',
  },
  {
    id: 's3',
    title: 'Website UI/UX Design',
    description: 'High-converting, visually stunning web experiences tailored for your target audience.',
    iconName: 'MonitorSmartphone',
  },
  {
    id: 's4',
    title: 'Social Media Creatives',
    description: 'Engaging, shareable content designs that grow your audience and drive engagement.',
    iconName: 'Share2',
  },
  {
    id: 's5',
    title: 'Motion Graphics',
    description: 'Dynamic animations and video assets that bring your brand to life and captivate viewers.',
    iconName: 'Video',
  },
  {
    id: 's6',
    title: 'Marketing Collateral',
    description: 'Brochures, flyers, and print materials designed to leave a lasting physical impression.',
    iconName: 'FileImage',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'd1',
    title: 'Lumière Skincare',
    category: 'Packaging',
    imageUrl: imgPackaging,
  },
  {
    id: 'd2',
    title: 'Nexus Fintech',
    category: 'Logo Design',
    imageUrl: imgLogo,
  },
  {
    id: 'd3',
    title: 'Aura Digital Strategy',
    category: 'Marketing',
    imageUrl: imgMarketing,
  },
  {
    id: 'd4',
    title: 'Roasted Coffee Co.',
    category: 'Social Media',
    imageUrl: imgSocial,
  },
  {
    id: 'd5',
    title: 'Equinox Stationery',
    category: 'Branding',
    imageUrl: imgBranding,
  },
  {
    id: 'd6',
    title: 'Abstract Ad Campaign',
    category: 'Marketing',
    imageUrl: imgMarketing2,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    company: 'TechFlow Startup',
    content: 'Rivon completely transformed our visual identity. The level of detail and strategic thinking they brought to our rebrand was phenomenal. We\'ve seen a 40% increase in user engagement since launch.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Marcus Chen',
    company: 'Global Retailers',
    content: 'Our packaging design needed a modern facelift, and Rivon delivered beyond our expectations. The new designs are flying off the shelves. Their team is communicative, fast, and incredibly talented.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Elena Rodriguez',
    company: 'Wellness App',
    content: 'The UI/UX design they created for our app is stunning. They perfectly captured the calming yet premium vibe we wanted. It\'s rare to find an agency that nails both aesthetics and usability so well.',
    rating: 5,
  },
];

export const FAQS = [
  {
    question: 'How long does a typical project take?',
    answer: 'Timelines vary based on the scope. A standard logo and brand identity takes 2-3 weeks, while a full website UI/UX design might take 4-6 weeks. We always establish clear milestones before starting.',
  },
  {
    question: 'How many revisions are included?',
    answer: 'Most of our packages include 2-3 rounds of strategic revisions to ensure the final product aligns perfectly with your vision. Unlimited revisions are available on our Enterprise tier.',
  },
  {
    question: 'What files will I receive upon completion?',
    answer: 'You receive full ownership of the final designs. We deliver all necessary formats including vector sources (AI, EPS, SVG) and high-res exports (PNG, JPG, PDF) organized neatly.',
  },
  {
    question: 'Do you offer custom design packages?',
    answer: 'Absolutely. While we have standard pricing tiers, we frequently create custom proposals tailored to the specific needs, budget, and scale of your business.',
  },
];
