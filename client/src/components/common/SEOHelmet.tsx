import React, { useEffect } from 'react';

// Interface defining props for SEO component
interface SEOHelmetProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string; // Open Graph title for social media
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
  canonical?: string; // Canonical URL to prevent duplicate content issues
}

// Component to dynamically update page meta tags for SEO
const SEOHelmet: React.FC<SEOHelmetProps> = ({
  title = 'Blog Platform - Share Your Thoughts with the World',
  description = 'Discover and share amazing blog posts. Write, read, and explore stories from talented authors. Join our blogging community today!',
  keywords = 'blog, blogging, stories, articles, writing, community',
  ogTitle,
  ogDescription,
  ogImage = 'https://blog-platform.com/logo512.png',
  ogUrl = 'https://blog-platform.com',
  canonical = 'https://blog-platform.com'
}) => {
  // useEffect runs when component mounts or when dependencies change
  useEffect(() => {
    // Update page title (shown in browser tab)
    document.title = title;

    // Find and update meta description tag
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }

    // Update keywords meta tag (for SEO)
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords);
    }

    // Helper function to update or create Open Graph meta tags
    // Open Graph tags are used when sharing on social media
    const updateMetaTag = (property: string, content: string) => {
      let meta = document.querySelector(`meta[property="${property}"]`);
      if (!meta) {
        // Create tag if it doesn't exist
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Update all Open Graph tags
    updateMetaTag('og:title', ogTitle || title);
    updateMetaTag('og:description', ogDescription || description);
    updateMetaTag('og:image', ogImage);
    updateMetaTag('og:url', ogUrl);

    // Helper function for Twitter Card meta tags
    const updateTwitterTag = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    updateTwitterTag('twitter:title', ogTitle || title);
    updateTwitterTag('twitter:description', ogDescription || description);
    updateTwitterTag('twitter:image', ogImage);

    // Update canonical link (tells search engines the preferred URL)
    let canonical_link = document.querySelector('link[rel="canonical"]');
    if (canonical_link) {
      canonical_link.setAttribute('href', canonical);
    }
  }, [title, description, keywords, ogTitle, ogDescription, ogImage, ogUrl, canonical]);

  // This component doesn't render anything visible
  return null;
};

export default SEOHelmet;
