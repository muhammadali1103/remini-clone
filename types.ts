
export enum EnhancementMode {
  AUTO_AI = 'Auto / AI',
  PORTRAIT_HD = 'HD Portrait',
  UNBLUR_SHARPEN = 'Unblur & Sharpener',
  DENOISER = 'Denoiser',
  OLD_PHOTO = 'Old Photos Restorer',
  UPSCALE_2X = 'Upscale 2x',
  ENLARGER = 'Upscale 4x',
  COLOR_FIXER = 'Color Fixer',
  FACE_ENHANCER = 'Face Enhancer',
  BACKGROUND_ENHANCER = 'Background Enhancer',
  LOW_QUALITY = 'Low Quality Enhancer',
  NIGHT_MODE = 'Night Mode'
}

export interface EnhancementOption {
  id: string;
  mode: EnhancementMode;
  icon: string; // Lucide icon name
  description: string;
}

export interface ProcessingState {
  isProcessing: boolean;
  error: string | null;
  progressStep: string; // For UI feedback
}

export interface ImageState {
  original: string | null; // Base64
  enhanced: string | null; // Base64
  mimeType: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  content: string; // HTML Content
  
  // Advanced SEO
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  canonicalUrl?: string; // To prevent duplicate content issues
  schemaType?: 'Article' | 'TechArticle' | 'HowTo'; // For Rich Snippets
}

export interface SEOSettings {
  siteTitle: string;
  siteDescription: string;
  siteKeywords: string;
  ogImage: string;
  googleSiteVerification?: string;
}

export interface LandingPageConfig {
  slug: string;
  title: string;
  description: string;
  keywords: string;
  heroTitle: string;
  heroSubtitle: string;
  imageOriginal: string;
  imageEnhanced: string; // Same URL usually, distinct class
  originalClass: string;
  enhancedClass: string;
  features: { icon: string; title: string; desc: string }[];
  howToSteps: { step: string; description: string }[];
  faq: { question: string; answer: string }[];
  articleContent: string; // New field for long-form HTML content
}
