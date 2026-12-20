import { useEffect } from 'react';
import { SITE_URL } from '../../data/links';

const DEFAULT_DESCRIPTION =
  'Exploring the AWS Cloud and modern technologies ~ one project, one workshop, one commit at a time, together.';

function upsertMeta(selector, attributes) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    document.head.appendChild(tag);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    tag.setAttribute(key, value);
  });
}

export function Seo({ title, description = DEFAULT_DESCRIPTION, path = '/' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} - AWS Student Builder Group at Jahangirnagar University`
      : 'AWS Student Builder Group - Jahangirnagar University';
    const canonicalUrl = `${SITE_URL.replace(/\/+$/, '')}${path}`;

    document.title = fullTitle;
    upsertMeta('meta[name="description"]', { name: 'description', content: description });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path]);

  return null;
}
