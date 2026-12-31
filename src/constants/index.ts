export const NAV_LINKS = [
  { label: 'about', href: '#about', type: 'anchor' },
  { label: 'skills', href: '#skills', type: 'anchor' },
  { label: 'experience', href: '#experience', type: 'anchor' },
  { label: 'projects', href: '#projects', type: 'anchor' },
  { label: 'education', href: '#education', type: 'anchor' },
  { label: 'blog', href: '/blog', type: 'route' },
  { label: 'contact', href: '#contact', type: 'anchor' },
] as const;

// Set these in .env.local (see .env.example). Until then the contact form opens the visitor's email app.
export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export const EMAILJS_ENABLED = Object.values(EMAILJS_CONFIG).every(Boolean);
