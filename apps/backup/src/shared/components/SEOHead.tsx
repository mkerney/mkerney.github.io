import { useEffect } from 'react';
import { SITE_NAME, SITE_URL } from '@/shared/utils/site-data';

interface SEOHeadProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

function upsertMeta(name: string, content: string, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(property ? 'property' : 'name', name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

export function SEOHead({
  title,
  description = 'Multi-project portfolio hosted on GitHub Pages.',
  path = '/',
  image = `${SITE_URL}/og-image.svg`,
}: SEOHeadProps) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const url = `${SITE_URL}${path}`;

  useEffect(() => {
    document.title = fullTitle;
    upsertMeta('description', description);
    upsertMeta('og:title', fullTitle, true);
    upsertMeta('og:description', description, true);
    upsertMeta('og:url', url, true);
    upsertMeta('og:image', image, true);
    upsertMeta('twitter:title', fullTitle);
    upsertMeta('twitter:description', description);
    upsertMeta('twitter:image', image);
  }, [description, fullTitle, image, url]);

  return null;
}
