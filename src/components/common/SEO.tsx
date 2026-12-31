import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE } from '@/constants';

interface SEOProps {
  title: string;
  description: string;
  noindex?: boolean;
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

export function SEO({ title, description, noindex = false }: SEOProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const url = `${SITE.url}${pathname}`;
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex' : 'index, follow');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  }, [title, description, noindex, pathname]);

  return null;
}
