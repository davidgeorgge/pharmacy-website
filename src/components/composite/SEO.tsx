import React, { useEffect } from 'react';
import { PageId } from '../../types';
import { getSEOMetadata, getFullCanonicalUrl, getFullStructuredDataGraph } from '../../content/seo';

interface SEOProps {
  currentPage: PageId;
  serviceSlug?: string;
  customTitle?: string;
  customDescription?: string;
}

export const SEO: React.FC<SEOProps> = ({
  currentPage,
  serviceSlug,
  customTitle,
  customDescription,
}) => {
  const metadata = getSEOMetadata(currentPage, serviceSlug);
  const title = customTitle || metadata.title;
  const description = customDescription || metadata.description;
  const canonicalUrl = getFullCanonicalUrl(metadata.canonicalPath);
  const ogImage = metadata.ogImage || 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=1200';
  const robots = metadata.robots || 'index, follow';
  const keywords = metadata.keywords ? metadata.keywords.join(', ') : '';

  useEffect(() => {
    // 1. Update Document Title
    document.title = title;

    // Helper to set or create meta tag
    const setMetaTag = (selector: string, attrName: string, attrVal: string, content: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper to set or create link tag
    const setLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };

    // 2. Standard Meta Tags
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="robots"]', 'name', 'robots', robots);
    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    }

    // 3. Canonical URL
    setLinkTag('canonical', canonicalUrl);

    // 4. Open Graph Tags
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', metadata.ogType || 'website');
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);
    setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', 'ar_EG');
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', 'صيدلية د. مينريت فائق رزق الله');

    // 5. Twitter Card Tags
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    // 6. JSON-LD Structured Data (Schema.org Graph)
    const schemaId = 'seo-json-ld-pharmacy';
    let scriptElement = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = schemaId;
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    scriptElement.text = JSON.stringify(getFullStructuredDataGraph(currentPage, serviceSlug));
  }, [title, description, canonicalUrl, ogImage, robots, keywords, metadata.ogType, currentPage, serviceSlug]);

  return null; // Side-effect only component
};

