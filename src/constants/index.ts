import { blogPosts } from '@/data/blog';
import { projects } from '@/data/resume';

export const HAS_BLOG = blogPosts.length > 0;
export const HAS_PROJECTS = projects.length > 0;

const ALL_NAV_LINKS = [
  { label: 'about', href: '#about', type: 'anchor' },
  { label: 'skills', href: '#skills', type: 'anchor' },
  { label: 'experience', href: '#experience', type: 'anchor' },
  { label: 'projects', href: '#projects', type: 'anchor' },
  { label: 'education', href: '#education', type: 'anchor' },
  { label: 'blog', href: '/blog', type: 'route' },
  { label: 'contact', href: '#contact', type: 'anchor' },
] as const;

// Links to sections with no published content are hidden.
export const NAV_LINKS = ALL_NAV_LINKS.filter(
  (link) => (link.href !== '/blog' || HAS_BLOG) && (link.href !== '#projects' || HAS_PROJECTS)
);

export const SITE = {
  name: 'Sahim Sakir',
  url: 'https://sahim.dev',
};

// Set these in .env.local (see .env.example). Until then the contact form opens the visitor's email app.
export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
