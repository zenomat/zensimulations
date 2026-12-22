import { useEffect } from 'react';

const SITE = 'ZenSimulations';

function setMeta(selector: string, attr: 'content', value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}

// Updates title and description for client-side navigation.
// The build also writes per-route static HTML (scripts/postbuild.mjs) so crawlers see the same values.
export function Seo({ title, description }: { title?: string; description?: string }) {
  useEffect(() => {
    const full = title ? `${title} | ${SITE}` : `${SITE}: Engineering the Virtual. Understanding the Real.`;
    document.title = full;
    if (description) {
      setMeta('meta[name="description"]', 'content', description);
      setMeta('meta[property="og:description"]', 'content', description);
    }
    setMeta('meta[property="og:title"]', 'content', full);
  }, [title, description]);
  return null;
}
