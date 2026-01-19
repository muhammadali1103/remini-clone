
import React, { useEffect } from 'react';
import { getSEOSettings, getBlogPostById } from '../services/storage';

interface SEOHelperProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  type?: 'website' | 'article';
  postId?: string; // If provided, try to fetch specific post SEO
}

export const SEOHelper: React.FC<SEOHelperProps> = ({ 
  title, description, keywords, image, type = 'website', postId 
}) => {
  
  useEffect(() => {
    // 1. Get Global Settings
    const globalSettings = getSEOSettings();
    
    // 2. Get Post Settings if applicable
    const post = postId ? getBlogPostById(postId) : null;

    // 3. Resolve Final Values
    // Priority: Prop > Post Specific > Global Default
    const finalTitle = title || post?.seoTitle || post?.title || globalSettings.siteTitle;
    const finalDesc = description || post?.seoDescription || post?.excerpt || globalSettings.siteDescription;
    const finalKeywords = keywords || post?.seoKeywords || globalSettings.siteKeywords;
    const finalImage = image || post?.image || globalSettings.ogImage;
    const currentUrl = window.location.href;

    // 4. Update Document Title
    document.title = finalTitle;
    
    // Update Meta Tags Helper
    const setMeta = (selector: string, content: string, attributeName: string = 'name') => {
      let element = document.querySelector(`meta[${attributeName}="${selector}"]`);

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, selector);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMeta('description', finalDesc);
    setMeta('keywords', finalKeywords);

    // OG Tags
    setMeta('og:title', finalTitle, 'property');
    setMeta('og:description', finalDesc, 'property');
    setMeta('og:image', finalImage, 'property');
    setMeta('og:type', type, 'property');
    setMeta('og:url', currentUrl, 'property');

    // Twitter Tags
    setMeta('twitter:title', finalTitle, 'property');
    setMeta('twitter:description', finalDesc, 'property');
    setMeta('twitter:image', finalImage, 'property');
    setMeta('twitter:card', 'summary_large_image', 'property');

    // Canonical Link
    let canonical = document.querySelector("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

  }, [title, description, keywords, image, type, postId]);

  return null;
};
