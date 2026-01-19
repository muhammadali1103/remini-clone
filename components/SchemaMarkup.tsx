
import React from 'react';
import { FEATURE_LANDING_PAGES } from '../constants';

export const SchemaMarkup: React.FC = () => {
  const siteNavigation = Object.values(FEATURE_LANDING_PAGES).map(page => ({
    "@type": "SiteNavigationElement",
    "name": page.heroTitle,
    "url": `https://remini-x.web.app/${page.slug}`
  }));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Remini",
      "applicationCategory": "MultimediaApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "description": "Free AI Photo Enhancer tool. Restore old photos, unblur faces, and upscale images to 4K resolution using artificial intelligence.",
      "softwareVersion": "1.0.0",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "ratingCount": "1024"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Remini AI Enhancer",
      "url": "https://remini-x.web.app",
      "description": "Professional AI Photo Enhancer. Unblur images, restore old photos, and upscale to 4K instantly with Remini.",
      "applicationCategory": "PhotographyApplication",
      "operatingSystem": "All",
      "browserRequirements": "Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.",
      "featureList": [
        "Old Photo Restoration",
        "Face Unblur",
        "4K Upscaling",
        "Night Mode Enhancement",
        "Generative AI Fill"
      ],
      "hasPart": siteNavigation
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://remini-x.web.app/"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Remini AI",
      "url": "https://remini-x.web.app",
      "logo": "https://remini-x.web.app/logo.png",
      "sameAs": [
        "https://twitter.com/remini",
        "https://github.com/remini"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is this AI Photo Enhancer free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, Remini offers free AI photo enhancement features including face restoration and upscaling."
          }
        },
        {
          "@type": "Question",
          "name": "How do I fix blurry photos?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Upload your photo to Remini, select the Universal or Face Restoration mode, and our AI will automatically unblur and sharpen the image in seconds."
          }
        }
      ]
    }
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
};
