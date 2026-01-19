
import { BlogPost, SEOSettings } from '../types';

const BLOG_STORAGE_KEY = 'remini_x_blog_posts';
const SEO_STORAGE_KEY = 'remini_x_seo_settings';

const DEFAULT_POSTS: BlogPost[] = [
  {
    id: 'best-remini-alternative-free-online',
    title: '5 Best Free Remini Alternatives for 2024 (No Watermark)',
    excerpt: 'Looking for a free AI photo enhancer? Discover the best Remini alternatives to unblur images, restore old photos, and upscale resolution without a subscription.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop',
    date: 'Oct 28, 2024',
    readTime: '8 min read',
    content: `
      <p class="lead text-xl text-gray-300 mb-6">Everyone loves the magic of AI photo enhancement, but not everyone wants to pay for a monthly subscription. If you're looking for a <strong>Remini alternative</strong> that is free, powerful, and easy to use, you've come to the right place.</p>

      <h2>Why Look for an Alternative?</h2>
      <p>While popular apps offer great features, they often come with limitations:</p>
      <ul class="list-disc pl-6 mb-6 space-y-2">
        <li>Daily credit limits (often just 5 photos/day).</li>
        <li>Intrusive full-screen advertisements.</li>
        <li>Expensive weekly subscriptions.</li>
        <li>Watermarks on downloaded images.</li>
      </ul>

      <h2>1. Remini Web (Top Choice)</h2>
      <p><strong>Remini</strong> is a browser-based tool powered by Google's Gemini 2.5 Flash model. It's designed to be the ultimate free alternative.</p>
      <h3>Key Features:</h3>
      <ul class="list-disc pl-6 mb-6 space-y-2">
        <li><strong>Zero Cost:</strong> Completely free to use.</li>
        <li><strong>No Installation:</strong> Works directly in Chrome/Safari.</li>
        <li><strong>Privacy First:</strong> Images are processed in RAM and not stored.</li>
        <li><strong>4K Upscaling:</strong> Upscale small images up to 4x resolution.</li>
      </ul>

      <h2>2. Upscale.media</h2>
      <p>A solid choice for basic upscaling, though it lacks the specific "Face Restoration" features found in generative AI models.</p>

      <h2>3. PicWish</h2>
      <p>Good for background removal, but their enhancement tools often require credits for high-resolution downloads.</p>

      <h2>Comparison Table</h2>
      <div class="overflow-x-auto my-8">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-gray-700">
              <th class="p-3">Tool</th>
              <th class="p-3">Face Restoration</th>
              <th class="p-3">Cost</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-gray-800">
              <td class="p-3">Remini</td>
              <td class="p-3">✅ Excellent</td>
              <td class="p-3">Free</td>
            </tr>
             <tr class="border-b border-gray-800">
              <td class="p-3">Original App</td>
              <td class="p-3">✅ Excellent</td>
              <td class="p-3">$9.99/week</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Conclusion</h2>
      <p>You don't need to break the bank to restore your memories. <strong>Remini</strong> offers professional-grade unblurring and restoration capabilities directly in your browser. Try it today!</p>
    `,
    seoTitle: 'Best Remini Alternative Free Online 2024 | AI Photo Enhancer',
    seoDescription: 'Discover the top free Remini alternatives to unblur photos online. Fix blurry pictures, restore old photos, and upscale images without watermarks.',
    seoKeywords: 'remini alternative, free ai photo enhancer, unblur image online, fix blurry photos, ai image upscaler free',
    schemaType: 'TechArticle'
  },
  {
    id: 'how-to-restore-old-photos-ai',
    title: 'How to Restore Old Photos with AI: A Step-by-Step Guide',
    excerpt: 'Bring your damaged vintage family photos back to life. Learn how AI removes scratches, tears, and sepia tones in seconds.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop',
    date: 'Nov 02, 2024',
    readTime: '6 min read',
    content: `
      <p>Old photographs are precious windows into our past, but time is their enemy. Sunlight, moisture, and folding cause scratches, fading, and tears. Traditionally, fixing these required hours of Photoshop work. Today, <strong>AI Photo Restoration</strong> solves this in seconds.</p>

      <h2>Common Issues with Vintage Photos</h2>
      <p>Before enhancing, identify what needs fixing:</p>
      <ul class="list-disc pl-6 mb-6 space-y-2">
        <li><strong>Physical Damage:</strong> Scratches, creases, and torn corners.</li>
        <li><strong>Fading:</strong> Loss of contrast, turning images yellow or sepia.</li>
        <li><strong>Noise/Grain:</strong> Old film often has high grain textures.</li>
        <li><strong>Blur:</strong> Early cameras had slow shutter speeds, causing motion blur.</li>
      </ul>

      <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop" alt="Old photo restoration example" class="w-full rounded-xl my-6" loading="lazy" />

      <h2>Step 1: Digitize Your Photo</h2>
      <p>Use a flatbed scanner for the best results (scan at 600 DPI). If you don't have one, use Google PhotoScan on your phone to capture a glare-free digital copy.</p>

      <h2>Step 2: Upload to Remini</h2>
      <p>Navigate to our home page and drag your scanned image into the uploader.</p>

      <h2>Step 3: Select "Old Photo Restorer" Mode</h2>
      <p>Our specialized model detects cracks and fills them with contextually aware pixels. It also sharpens facial features that have faded over time.</p>

      <h2>Step 4: Download and Print</h2>
      <p>Once processed, download the high-definition PNG. You can now print it at 4x6 or even 8x10 size without pixelation, thanks to the integrated upscaling.</p>

      <h2>The Tech Behind It</h2>
      <p>We utilize Generative Adversarial Networks (GANs). One neural network tries to create a restored face, while another judges it against a database of high-quality modern photos. This competition results in lifelike restoration that keeps the original identity.</p>
    `,
    seoTitle: 'How to Restore Old Photos Online Free | AI Photo Restoration',
    seoDescription: 'Learn how to restore old family photos using free AI tools. Remove scratches, fix tears, and unblur vintage pictures instantly.',
    seoKeywords: 'restore old photos, fix scratched photos, ai photo restoration, vintage photo enhancer, digitize old photos',
    schemaType: 'HowTo'
  },
  {
    id: 'stop-posting-blurry-photos',
    title: 'Stop Posting Blurry Photos: How to Unblur Images instantly',
    excerpt: 'Saved a low-quality image from social media? Here is how to unblur it and increase the resolution to HD quality.',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop',
    date: 'Nov 05, 2024',
    readTime: '5 min read',
    content: `
      <p>We've all been there: you took a great selfie in a dark club, or you saved a meme from 2012, and it looks like a pixelated mess. Posting low-quality content hurts your engagement on Instagram and TikTok. Here is the fix.</p>

      <h2>Why Do Photos Get Blurry?</h2>
      <h3>1. Motion Blur</h3>
      <p>The subject moved or your hand shook while taking the photo. This creates streaks.</p>

      <h3>2. Missed Focus</h3>
      <p>The camera focused on the background instead of your face.</p>

      <h3>3. Compression (JPEG Artifacts)</h3>
      <p>Every time a photo is shared on WhatsApp or Messenger, it gets compressed. Do this enough times, and you get "blocky" artifacts.</p>

      <h2>The Solution: Generative AI Unblurring</h2>
      <p>Traditional "Sharpen" filters just increase contrast at the edges, which looks bad. <strong>Generative AI</strong> actually understands what a face looks like. It reconstructs the eye, the texture of the skin, and the strands of hair.</p>

      <h2>How to Fix It</h2>
      <ol class="list-decimal pl-6 mb-6 space-y-2">
        <li>Go to <strong>Remini Editor</strong>.</li>
        <li>Upload your blurry image.</li>
        <li>Select <strong>"Face Enhancer"</strong> mode.</li>
        <li>Wait 5 seconds.</li>
        <li>Slide the compare tool to see the magic!</li>
      </ol>

      <p>Don't settle for mediocrity. Make every post HD.</p>
    `,
    seoTitle: 'Unblur Images Online Free | Fix Blurry Photos Instantly',
    seoDescription: 'Easily unblur images online for free. Fix motion blur, sharpen out-of-focus pictures, and upscale low quality photos to HD.',
    seoKeywords: 'unblur image, fix blurry photo, sharpen image online, clear blurred picture, hd photo converter',
    schemaType: 'Article'
  }
];

const DEFAULT_SEO: SEOSettings = {
  siteTitle: 'Remini | Free AI Photo Enhancer & Upscaler',
  siteDescription: 'Professional AI Photo Enhancer. Unblur images, restore old photos, and upscale to 4K instantly with Remini. Free, secure, and high-quality results.',
  siteKeywords: 'AI photo enhancer, restore old photos, unblur image, face enhancement, 4k upscaler, fix blurry photos, image cleaner, free online photo enhancer',
  ogImage: 'https://images.unsplash.com/photo-1633511090164-b43840ea1607?q=80&w=1200&auto=format&fit=crop'
};

// --- BLOG SERVICE ---

export const getBlogPosts = (): BlogPost[] => {
  try {
    const stored = localStorage.getItem(BLOG_STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(DEFAULT_POSTS));
      return DEFAULT_POSTS;
    }
    return JSON.parse(stored);
  } catch (e) {
    console.error("Failed to parse blog posts from storage", e);
    // Reset storage if corrupt
    localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(DEFAULT_POSTS));
    return DEFAULT_POSTS;
  }
};

export const getBlogPostById = (id: string): BlogPost | undefined => {
  const posts = getBlogPosts();
  return posts.find(p => p.id === id);
};

export const saveBlogPost = (post: BlogPost): void => {
  try {
    const posts = getBlogPosts();
    const index = posts.findIndex(p => p.id === post.id);
    
    if (index >= 0) {
      posts[index] = post;
    } else {
      posts.unshift(post); // Add to top
    }
    
    localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(posts));
  } catch (e) {
    console.error("Failed to save blog post", e);
  }
};

export const deleteBlogPost = (id: string): void => {
  try {
    const posts = getBlogPosts();
    const filtered = posts.filter(p => p.id !== id);
    localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(filtered));
  } catch (e) {
    console.error("Failed to delete blog post", e);
  }
};

// --- SEO SERVICE ---

export const getSEOSettings = (): SEOSettings => {
  try {
    const stored = localStorage.getItem(SEO_STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(SEO_STORAGE_KEY, JSON.stringify(DEFAULT_SEO));
      return DEFAULT_SEO;
    }
    return JSON.parse(stored);
  } catch (e) {
    console.error("Failed to parse SEO settings", e);
    localStorage.setItem(SEO_STORAGE_KEY, JSON.stringify(DEFAULT_SEO));
    return DEFAULT_SEO;
  }
};

export const saveSEOSettings = (settings: SEOSettings): void => {
  try {
    localStorage.setItem(SEO_STORAGE_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error("Failed to save SEO settings", e);
  }
};
