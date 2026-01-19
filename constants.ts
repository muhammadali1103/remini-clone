
import { EnhancementMode, EnhancementOption, LandingPageConfig } from './types';

export const SYSTEM_INSTRUCTION = `
You are an advanced AI Image Enhancement engine.
Your job is to enhance the user’s image based on the selected mode.
Always preserve identity, realism, and the original composition.
Never hallucinate new objects.
Final Output Rules:
- Never distort or alter facial identity.
- Keep colors natural and realistic.
- Maintain composition and background.
- Export in high-quality PNG.
- Do not create new elements or hallucinate details outside the intended enhancement.
`;

export const MODE_PROMPTS: Record<EnhancementMode, string> = {
  [EnhancementMode.AUTO_AI]: `
    MODE: AUTO / AI ENHANCEMENT
    - Analyze the image intelligently to apply the best mix of improvements.
    - Balance noise reduction, sharpening, and color correction.
    - Enhance skin texture if people are present.
    - Improve overall clarity and dynamic range.
    - Output a polished, professional-looking photo.
  `,
  [EnhancementMode.PORTRAIT_HD]: `
    MODE: HD PORTRAIT
    - Focus strictly on creating a studio-quality portrait.
    - Enhance skin texture, making it smooth but retaining pores (no plastic look).
    - Brighten and sharpen eyes; enhance eyelashes and eyebrows.
    - Improve lighting on the face (soften harsh shadows).
    - Output a high-definition, magazine-quality portrait.
  `,
  [EnhancementMode.UNBLUR_SHARPEN]: `
    MODE: UNBLUR & SHARPENER
    - Aggressively remove motion blur, lens blur, and out-of-focus blur.
    - Sharpen edges and fine details (hair, textiles, leaves).
    - Enhance clarity and local contrast.
    - Output a crisp, razor-sharp image.
  `,
  [EnhancementMode.DENOISER]: `
    MODE: DENOISER
    - Remove ISO grain, sensor noise, and compression artifacts.
    - Smooth out flat surfaces (sky, skin, walls) while retaining texture.
    - Fix color noise/chromatic aberration.
    - Output a clean, smooth image.
  `,
  [EnhancementMode.OLD_PHOTO]: `
    MODE: OLD PHOTOS RESTORER
    - Repair scratches, tears, creases, and dust spots.
    - Reconstruct missing parts of the image based on context.
    - Correct sepia tones or fading if necessary (restore to B&W or original color).
    - Sharpen faded facial details.
    - Output a restored, clean historical photo.
  `,
  [EnhancementMode.UPSCALE_2X]: `
    MODE: UPSCALE 2X
    - Double the resolution of the image.
    - Sharpen details to prevent pixelation.
    - Maintain natural textures.
    - Output a larger, sharper version of the original.
  `,
  [EnhancementMode.ENLARGER]: `
    MODE: IMAGE ENLARGER (4×)
    - Upscale the image resolution by 4x.
    - Hallucinate and reconstruct high-frequency details.
    - Keep lines sharp and curves smooth (avoid pixelation).
    - Output a high-fidelity, large-format image suitable for printing.
  `,
  [EnhancementMode.COLOR_FIXER]: `
    MODE: COLOR FIXER
    - Correct white balance, exposure, and tint issues.
    - Enhance saturation and vibrancy naturally.
    - Fix washed-out colors or color casts.
    - Improve dynamic range (shadows and highlights).
    - Output a vibrant, perfectly color-graded image.
  `,
  [EnhancementMode.FACE_ENHANCER]: `
    MODE: FACE ENHANCER
    - General face improvement for group shots or selfies.
    - Fix low-resolution faces.
    - Restore natural skin tone and lighting.
    - Ensure 100% identity preservation.
    - Output a clear face.
  `,
  [EnhancementMode.BACKGROUND_ENHANCER]: `
    MODE: BACKGROUND ENHANCER
    - Enhance the clarity and detail of the background.
    - Reduce background noise/grain.
    - Fix depth-of-field rendering if it looks artificial.
    - Output an image with a clear, detailed environment.
  `,
  [EnhancementMode.LOW_QUALITY]: `
    MODE: LOW QUALITY ENHANCER
    - Restore images that are heavily compressed, pixelated, or small.
    - Remove JPEG blocking artifacts.
    - Reconstruct lost information in pixelated areas.
    - Output a usable, clearer version of the low-quality input.
  `,
  [EnhancementMode.NIGHT_MODE]: `
    MODE: NIGHT MODE ENHANCER
    - Dramatically reduce high-ISO noise and grain.
    - Recover details from dark shadows without washing them out.
    - Correct artificial light color casts.
    - Enhance brightness while keeping the "night" atmosphere.
    - Output a clear, balanced low-light photo.
  `
};

export const ENHANCEMENT_OPTIONS: EnhancementOption[] = [
  {
    id: 'auto_ai',
    mode: EnhancementMode.AUTO_AI,
    icon: 'Wand2',
    description: 'Smart one-tap improvement for any photo.'
  },
  {
    id: 'portrait_hd',
    mode: EnhancementMode.PORTRAIT_HD,
    icon: 'Star',
    description: 'Studio quality skin, eyes, and lighting.'
  },
  {
    id: 'unblur',
    mode: EnhancementMode.UNBLUR_SHARPEN,
    icon: 'Activity',
    description: 'Fix motion blur and sharpen details.'
  },
  {
    id: 'old_photo',
    mode: EnhancementMode.OLD_PHOTO,
    icon: 'History',
    description: 'Repair scratches and restore vintage photos.'
  },
  {
    id: 'upscale_2x',
    mode: EnhancementMode.UPSCALE_2X,
    icon: 'Zap',
    description: 'Double resolution (2x) for screens.'
  },
  {
    id: 'upscale_4x',
    mode: EnhancementMode.ENLARGER,
    icon: 'Maximize',
    description: 'Quadruple resolution (4x) for printing.'
  },
  {
    id: 'night_mode',
    mode: EnhancementMode.NIGHT_MODE,
    icon: 'Moon',
    description: 'Fix grainy low-light and night photos.'
  },
  {
    id: 'denoiser',
    mode: EnhancementMode.DENOISER,
    icon: 'Eraser',
    description: 'Remove grain and digital noise.'
  },
  {
    id: 'color',
    mode: EnhancementMode.COLOR_FIXER,
    icon: 'Palette',
    description: 'Correct colors, exposure, and lighting.'
  },
  {
    id: 'background',
    mode: EnhancementMode.BACKGROUND_ENHANCER,
    icon: 'Mountain',
    description: 'Enhance background details.'
  },
  {
    id: 'low_quality',
    mode: EnhancementMode.LOW_QUALITY,
    icon: 'Gauge',
    description: 'Fix pixelated or compressed images.'
  }
];

export const FEATURE_LANDING_PAGES: Record<string, LandingPageConfig> = {
  'photo-enhancer': {
    slug: 'photo-enhancer',
    title: 'Free AI Photo Enhancer | Improve Image Quality Online',
    description: 'Best free online photo enhancer. Improve resolution, lighting, and detail with one click using Remini AI technology.',
    keywords: 'ai photo enhancer, enhance image quality, photo quality improver, best free photo enhancer, fix lighting',
    heroTitle: 'Remini AI Photo Enhancer',
    heroSubtitle: 'Instantly improve the quality of your photos. Our AI analyzes your image to correct lighting, sharpen details, and enhance colors automatically.',
    imageOriginal: 'https://images.unsplash.com/photo-1544376798-89aa6b82c6cd?q=80&w=1000&auto=format&fit=crop',
    imageEnhanced: 'https://images.unsplash.com/photo-1544376798-89aa6b82c6cd?q=80&w=1000&auto=format&fit=crop',
    originalClass: 'filter contrast-[0.8] brightness-[0.9] blur-[1px]',
    enhancedClass: 'filter contrast-[1.1] saturate-[1.1]',
    features: [
      { icon: 'Zap', title: 'One-Click Fix', desc: 'Instantly analyzes and improves your photo.' },
      { icon: 'Sun', title: 'Lighting Correction', desc: 'Balances exposure in dark or bright areas.' },
      { icon: 'Sparkles', title: 'HD Details', desc: 'Recovers lost textures and fine details.' }
    ],
    howToSteps: [
      { step: 'Upload Image', description: 'Drag and drop your photo into the AI Enhancer tool.' },
      { step: 'Select Auto Mode', description: 'Choose "Auto / AI" to let the model decide the best improvements.' },
      { step: 'Download', description: 'Save your enhanced HD photo instantly.' }
    ],
    faq: [
      { question: 'Is this photo enhancer free?', answer: 'Yes, Remini is completely free to use online.' },
      { question: 'What formats are supported?', answer: 'We support JPG, PNG, and WebP images.' }
    ],
    articleContent: `
      <h2>The Best Free AI Photo Enhancer Online</h2>
      <p>In the digital age, photos are our memories. But sometimes, those memories are captured in less-than-perfect conditions. Low light, camera shake, or low-resolution sensors can result in grainy, blurry, or dull images. That's where <strong>Remini</strong> comes in.</p>
      
      <h3>Why Choose AI Over Manual Editing?</h3>
      <p>Traditional photo editing tools like Photoshop require a steep learning curve. You need to understand curves, levels, masking, and frequency separation to get a good result. Remini automates all of this.</p>
      <p>Our <strong>Gemini 2.5 powered AI</strong> doesn't just adjust brightness and contrast. It "sees" the image. It recognizes a face, a tree, or a building, and it knows what those things are supposed to look like in high definition. It then reconstructs the image pixel by pixel to deliver professional results in seconds.</p>

      <h3>Key Features of Our Photo Enhancer</h3>
      <ul>
        <li><strong>Auto-Correction:</strong> Detects and fixes exposure, color balance, and sharpness simultaneously.</li>
        <li><strong>Noise Reduction:</strong> Removes digital grain without smoothing out essential details.</li>
        <li><strong>Face Recovery:</strong> Automatically detects faces and enhances eyes, skin, and hair.</li>
        <li><strong>Upscaling:</strong> Improves resolution for a crisp finish on large screens.</li>
      </ul>
      
      <h3>How to Get the Best Results</h3>
      <p>For the best enhancement, ensure your source image is at least recognizable. While our AI is powerful, it works best when there is some detail to recover. Upload your photo, select "Auto / AI" mode, and watch the magic happen.</p>
      
      <h3>Why Image Quality Matters</h3>
      <p>High-quality images are crucial for engagement. Whether you are an e-commerce seller looking to present products clearly, a real estate agent showcasing a property, or simply sharing personal moments on social media, clarity translates to professionalism. Remini ensures your visual content always makes the best impression.</p>
    `
  },
  'face-enhancer': {
    slug: 'face-enhancer',
    title: 'Face Enhancer | Free AI Face Restoration Online',
    description: 'Best free AI Face Enhancer. Restore facial details, fix blurry portraits, and beautify selfies instantly using Remini.',
    keywords: 'face enhancer, unblur face, fix blurry portraits, ai face restoration, clear face online',
    heroTitle: 'Remini AI Face Enhancer',
    heroSubtitle: 'Recover incredible facial details from blurry or low-resolution photos. Our AI analyzes facial features to reconstruct eyes, skin texture, and hair with stunning accuracy.',
    imageOriginal: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
    imageEnhanced: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
    originalClass: 'filter blur-[3px] contrast-[0.9]',
    enhancedClass: 'filter contrast-[1.1] sharpen',
    features: [
      { icon: 'Camera', title: 'Recover Details', desc: 'Restores eyes, eyebrows, and lips sharpness.' },
      { icon: 'Sparkles', title: 'Skin Texture', desc: 'Smoothens skin while keeping natural pores.' },
      { icon: 'Zap', title: 'Instant Fix', desc: 'Unblur faces in less than 5 seconds.' }
    ],
    howToSteps: [
      { step: 'Upload Portrait', description: 'Select a photo containing faces you want to fix.' },
      { step: 'AI Processing', description: 'Our Face Enhancer model detects and reconstructs facial features.' },
      { step: 'Save Result', description: 'Download the high-definition portrait.' }
    ],
    faq: [
      { question: 'How to fix blurry faces?', answer: 'Upload your photo to Remini and select Face Enhancer mode.' },
      { question: 'Is it free?', answer: 'Yes, our face enhancement tool is free to use.' }
    ],
    articleContent: `
      <h2>Fix Blurry Faces with AI Face Enhancement</h2>
      <p>There is nothing worse than taking a great group photo, only to zoom in and realize everyone's faces are slightly out of focus. Motion blur, low light, or simply a dirty lens can ruin a perfect portrait. Remini's <strong>Face Enhancer</strong> is designed to solve this specific problem.</p>

      <h3>How Does AI Face Restoration Work?</h3>
      <p>Our technology uses a specialized Generative Adversarial Network (GAN) trained on millions of high-resolution portraits. When you upload a blurry face, the AI maps the facial landmarks—eyes, nose, mouth, and jawline.</p>
      <p>It then references its training data to hallucinate (in a controlled way) the missing high-frequency details. It knows what a human iris looks like; it knows the texture of skin pores. It synthesizes these details onto your blurry image, resulting in a face that looks like it was shot in a studio.</p>

      <h3>Perfect for Social Media & Printing</h3>
      <p>Social media platforms compress images, often destroying facial details. Use our Face Enhancer before posting to ensure your selfies look crisp on Instagram, TikTok, and LinkedIn. It is also essential for printing—what looks okay on a phone screen might look blurry on a 4x6 print. Upscaling with face enhancement ensures your physical memories are sharp.</p>

      <h3>Identity Preservation</h3>
      <p>A common issue with AI tools is that they sometimes change the person's identity. Remini prioritizes <strong>identity preservation</strong>. We enhance the existing features rather than replacing them, ensuring the person in the photo still looks like you.</p>
      
      <h3>Group Photo Restoration</h3>
      <p>It's notoriously difficult to get everyone in focus in a large group shot. Our tool can detect multiple faces in a single frame and enhance each one individually. This is perfect for wedding photos, graduation pictures, and family reunions where clarity matters for every person.</p>
    `
  },
  'unblur-sharpener': {
    slug: 'unblur-sharpener',
    title: 'Unblur & Sharpener | Fix Blurry Images Online',
    description: 'Turn blurry photos into crisp images. Remini instantly removes motion blur and focus issues from your photography.',
    keywords: 'unblur image, sharpen photo, fix motion blur, clear blurry picture, ai image sharpener',
    heroTitle: 'Unblur & Sharpener',
    heroSubtitle: 'Turn blurry photos into crisp images. Whether it is motion blur or camera shake, our AI sharpener restores the clarity you missed.',
    imageOriginal: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop',
    imageEnhanced: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop',
    originalClass: 'filter blur-[4px]',
    enhancedClass: 'filter sharpen contrast-[1.1]',
    features: [
      { icon: 'Activity', title: 'Motion Deblur', desc: 'Fixes streaks caused by moving subjects.' },
      { icon: 'Maximize', title: 'Edge Clarity', desc: 'Enhances the definition of edges and lines.' },
      { icon: 'Cpu', title: 'AI Powered', desc: 'Understands context to unblur intelligently.' }
    ],
    howToSteps: [
      { step: 'Upload Blurry Photo', description: 'Upload the image that suffers from motion or lens blur.' },
      { step: 'Apply Sharpener', description: 'The AI identifies the type of blur and corrects it.' },
      { step: 'Compare & Save', description: 'Use the slider to see the difference, then download.' }
    ],
    faq: [
      { question: 'Can I unblur text?', answer: 'Yes, our sharpener works great on document scans and text.' }
    ],
    articleContent: `
      <h2>Instantly Unblur Photos Online</h2>
      <p>Blurry photos are usually caused by two things: <strong>motion blur</strong> (the subject or camera moved) or <strong>focus blur</strong> (the lens focused on the wrong spot). Traditional sharpening tools just increase the contrast of edges, which often creates a halo effect and digital noise. Remini uses intelligent deconvolution to reverse the blur.</p>

      <h3>Deblurring Motion and Shakes</h3>
      <p>If you took a photo of a moving car, a running pet, or while walking, you likely have motion streaks. Our AI analyzes the direction of the blur trajectory and mathematically realigns the pixels to freeze the motion, restoring the sharpness that should have been there.</p>

      <h3>Recovering Out-of-Focus Shots</h3>
      <p>Missed focus is heartbreaking, especially in macro photography or portraits. Our Image Sharpener can simulate a focus pull, effectively bringing the background or foreground subject back into clarity. It's like having a second chance to take the shot.</p>

      <h3>Sharpen Text and Documents</h3>
      <p>This tool isn't just for photography. If you have a blurry screenshot, a scanned document, or a photo of a whiteboard from a meeting, Remini can make the text legible again. It sharpens the character edges, making it easier to read or run through OCR software.</p>
      
      <h3>How Deconvolution Works</h3>
      <p>In image processing terms, blur is a "convolution" of the original sharp image with a blur kernel. Our AI attempts "blind deconvolution"—guessing the shape of the blur kernel based on image analysis and reversing it. This complex math is handled instantly by our Gemini 2.5 backend, providing results that were previously impossible.</p>
    `
  },
  'image-denoiser': {
    slug: 'image-denoiser',
    title: 'AI Image Denoiser | Remove Grain & Noise Online',
    description: 'Remove digital noise and grain from photos instantly. Best free AI Denoise tool for high ISO photography.',
    keywords: 'image denoiser, remove grain, fix noisy photo, reduce noise online, iso grain remover',
    heroTitle: 'AI Image Denoiser',
    heroSubtitle: 'Clean up grainy photos instantly. Perfect for low-light photography and high ISO shots, our denoiser removes digital noise while preserving important details.',
    imageOriginal: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1000&auto=format&fit=crop',
    imageEnhanced: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1000&auto=format&fit=crop',
    originalClass: 'filter contrast-[1.5] brightness-[0.8] sepia-[0.4] grayscale-[0.2]',
    enhancedClass: 'filter contrast-[1.0] brightness-[1.1] saturate-[1.1]',
    features: [
      { icon: 'Eraser', title: 'Remove Grain', desc: 'Eliminates ISO noise and film grain.' },
      { icon: 'Moon', title: 'Low Light Fix', desc: 'Makes night photos look clean and professional.' },
      { icon: 'ShieldCheck', title: 'Detail Safe', desc: 'Removes noise without blurring the image.' }
    ],
    howToSteps: [
      { step: 'Upload Grainy Photo', description: 'Select your noisy or low-light image.' },
      { step: 'Select Denoiser', description: 'Choose the "Denoiser" mode in the editor.' },
      { step: 'Clean Image', description: 'Download the smooth, noise-free result.' }
    ],
    faq: [
      { question: 'Will it blur my photo?', answer: 'No, our intelligent AI distinguishes between noise and detail.' }
    ],
    articleContent: `
      <h2>Remove Grain and Digital Noise with AI</h2>
      <p>Shooting in low light requires a high ISO setting, which introduces unsightly digital noise—that speckled, grainy look that ruins smooth surfaces like skin or the sky. The <strong>Remini Image Denoiser</strong> is the solution for clean, professional-looking night photography.</p>

      <h3>How AI Denoising is Different</h3>
      <p>Standard noise reduction works by blurring the image slightly to hide the grain. This comes at a cost: you lose fine details like hair texture or fabric patterns. Remini is different. It uses deep learning to distinguish between "noise" (random pixel variations) and "detail" (actual image data).</p>
      <p>It selectively removes the noise while reinforcing the structural edges of the subject. The result is a buttery smooth background and a sharp, crisp subject.</p>

      <h3>Perfect for Smartphone Photos</h3>
      <p>Smartphone sensors are small and struggle in dim lighting, often producing noisy images indoors. Before sharing your dinner photos or night-out selfies, run them through our Denoiser. It upgrades mobile photography to look like it was taken with a DSLR.</p>
      
      <h3>Luma vs Chroma Noise</h3>
      <p>There are two types of noise: luminance (grainy brightness variations) and chrominance (color splotches). Our AI targets both. It evens out the grain and neutralizes the purple/green color splotches often seen in dark shadows, resulting in a cleaner, more usable image.</p>
    `
  },
  'old-photo-restoration': {
    slug: 'old-photo-restoration',
    title: 'Old Photo Restoration | Repair Vintage Photos',
    description: 'Restore old photos to HD. Fix scratches, tears, and sepia fading with our AI Vintage Photo Restorer.',
    keywords: 'restore old photos, fix scratches, vintage photo repair, colorize old photos, ai restoration',
    heroTitle: 'Old Photo Restoration',
    heroSubtitle: 'Bring your family history back to life. Automatically repair scratches, remove dust, and restore faded details in vintage photographs.',
    imageOriginal: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop',
    imageEnhanced: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop',
    originalClass: 'filter sepia-[0.8] blur-[1px] brightness-[0.9]',
    enhancedClass: 'filter contrast-[1.1]',
    features: [
      { icon: 'History', title: 'Scratch Removal', desc: 'Fills in cracks and tears automatically.' },
      { icon: 'UserRound', title: 'Face Recovery', desc: 'Reconstructs faded ancestral faces.' },
      { icon: 'Palette', title: 'Color Correction', desc: 'Fixes yellowing and fading.' }
    ],
    howToSteps: [
      { step: 'Scan Your Photo', description: 'Use a scanner or a scanning app to digitize your old photo.' },
      { step: 'Upload to Remini', description: 'Upload the digital file to our restoration tool.' },
      { step: 'Restore', description: 'Watch as scratches vanish and faces become clear.' }
    ],
    faq: [
      { question: 'Does it work on black and white?', answer: 'Yes, it sharpens B&W photos perfectly.' }
    ],
    articleContent: `
      <h2>Restore Vintage Memories with AI</h2>
      <p>Old photographs are tangible links to our past, but they are fragile. Over decades, they suffer from scratches, tears, silvering, and fading. <strong>Remini Old Photo Restoration</strong> uses state-of-the-art AI to digitally repair this damage, preserving your family history for future generations.</p>

      <h3>Scratch and Tear Repair</h3>
      <p>Physical damage is the hardest thing to fix manually. Our AI identifies cracks in the emulsion and tears in the paper. It then uses "inpainting" technology to analyze the surrounding pixels and generate new content to fill the gaps seamlessly. It's like digital magic.</p>

      <h3>Enhancing Faded Faces</h3>
      <p>Ancestral photos often have soft focus or have faded to the point where faces are hard to recognize. Our Face Recovery module specializes in vintage portraits. It reconstructs facial geometry, sharpening eyes and mouths so you can see your great-grandparents as they really looked.</p>

      <h3>From Sepia to Sharp</h3>
      <p>Whether your photo is black and white, sepia, or early color print, our tool balances the contrast and removes the "fog" of age. While we currently focus on restoration and sharpening, the clarity provided makes these images perfect candidates for colorization tools later on.</p>
      
      <h3>Digitize Before It's Too Late</h3>
      <p>Photos degrade over time due to chemical reactions. Digitizing and restoring them now stops the clock. Once restored, you can share these memories digitally with family members around the world or print new copies for a family tree.</p>
    `
  },
  'image-enlarger': {
    slug: 'image-enlarger',
    title: 'AI Image Enlarger | Upscale Photos 4x Online',
    description: 'Upscale low resolution images to 4K. Increase photo size by 400% without losing quality using Generative AI.',
    keywords: 'ai upscaler, 4k image upscaler, enlarge photo, increase resolution, pixel fix, image enlarger',
    heroTitle: 'AI Image Enlarger',
    heroSubtitle: 'Infinite photos for endless possibilities. Upscale small images to 4K resolution for printing or large screens without pixelation.',
    imageOriginal: 'https://images.unsplash.com/photo-1633511090164-b43840ea1607?q=80&w=1000&auto=format&fit=crop',
    imageEnhanced: 'https://images.unsplash.com/photo-1633511090164-b43840ea1607?q=80&w=1000&auto=format&fit=crop',
    originalClass: 'filter blur-[2px]',
    enhancedClass: 'filter contrast-[1.2] brightness-[1.1]',
    features: [
      { icon: 'Maximize', title: '400% Upscale', desc: 'Quadruple your image dimensions.' },
      { icon: 'ShieldCheck', title: 'Print Ready', desc: '300 DPI quality output for printing.' },
      { icon: 'Zap', title: 'No Noise', desc: 'Prevents artifacts during enlargement.' }
    ],
    howToSteps: [
      { step: 'Upload Small Image', description: 'Choose a low-resolution image you want to enlarge.' },
      { step: 'Choose Scale', description: 'Our system automatically upscales by 2x or 4x.' },
      { step: 'Download 4K', description: 'Get your large, high-quality image.' }
    ],
    faq: [
      { question: 'What is the max resolution?', answer: 'We support upscaling output up to 4K.' }
    ],
    articleContent: `
      <h2>Upscale Images to 4K Without Quality Loss</h2>
      <p>Have you ever tried to resize a small image to make it bigger, only to end up with a blurry, pixelated mess? That's because standard resizing just stretches the existing pixels. <strong>Remini AI Image Enlarger</strong> creates new pixels.</p>

      <h3>Generative Upscaling Explained</h3>
      <p>Our AI doesn't guess; it understands. If it sees a low-resolution curve of a car wheel, it knows it should be a smooth circle, not a jagged ladder of pixels. It generates the missing data to create smooth lines and sharp textures at 2x or 4x the original size.</p>

      <h3>Print Your Digital Memories</h3>
      <p>Most photos from social media or old phones are too small to print. They might look okay on a screen, but they will look blocky on a canvas. By upscaling your image to 4K resolution (approx 3840x2160 pixels), you reach the 300 DPI standard required for high-quality printing on posters, canvases, or photo books.</p>

      <h3>E-Commerce and Web Design</h3>
      <p>For professionals, a low-res product photo can mean a lost sale. Use our Enlarger to upscale product assets, ensuring your online store looks crisp and professional on high-density Retina displays. It is also excellent for upscaling anime or cartoon artwork where clean lines are essential.</p>
    `
  },
  'color-fixer': {
    slug: 'color-fixer',
    title: 'AI Color Fixer | Auto Color Correction Online',
    description: 'Fix white balance, exposure, and colors automatically. AI Photo Color Correction tool for dull or washed out images.',
    keywords: 'color fixer, photo color correction, fix white balance, auto color adjust, enhance photo colors',
    heroTitle: 'AI Color Fixer',
    heroSubtitle: 'Correct washed-out colors and poor lighting instantly. Our AI balances exposure, saturation, and temperature for a professional look.',
    imageOriginal: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop',
    imageEnhanced: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop',
    originalClass: 'filter saturate-[0.2] contrast-[0.8] brightness-[1.1] sepia-[0.3]',
    enhancedClass: 'filter saturate-[1.2] contrast-[1.1]',
    features: [
      { icon: 'Palette', title: 'Vibrant Colors', desc: 'Boosts saturation naturally.' },
      { icon: 'Sun', title: 'White Balance', desc: 'Fixes yellow or blue color casts.' },
      { icon: 'SlidersHorizontal', title: 'Smart Exposure', desc: 'Reveals details in shadows.' }
    ],
    howToSteps: [
      { step: 'Upload Photo', description: 'Select an image with dull colors or bad lighting.' },
      { step: 'Apply Color Fix', description: 'The AI analyzes the histogram and corrects the balance.' },
      { step: 'Download', description: 'Save your vibrantly corrected photo.' }
    ],
    faq: [
      { question: 'Does it change the mood?', answer: 'It aims for natural realism, enhancing what is already there.' }
    ],
    articleContent: `
      <h2>Automatic AI Color Correction</h2>
      <p>Color grading is an art form that usually takes years to master. Getting the white balance right, ensuring skin tones look natural while making the scenery pop—it's a delicate balance. <strong>Remini Color Fixer</strong> puts a professional colorist in your browser.</p>

      <h3>Fixing White Balance and Casts</h3>
      <p>Indoor lighting often makes photos look overly yellow (tungsten) or green (fluorescent). Our AI analyzes the neutral tones in the image to automatically correct the white balance, making whites look white and colors look true to life.</p>

      <h3>Smart Exposure Balancing</h3>
      <p>We've all taken photos where the sky is bright but the subject is in dark shadow (backlit). Our tool applies smart tone mapping. It recovers details from the shadows without blowing out the highlights, effectively increasing the dynamic range of your JPEG images similar to how HDR works.</p>

      <h3>Vibrancy vs. Saturation</h3>
      <p>Simply cranking up saturation makes people look like oranges. Our AI uses "vibrancy" logic—it boosts the muted colors in the image while protecting skin tones and already saturated colors from clipping. The result is a photo that pops but remains realistic.</p>
    `
  },
  'background-enhancer': {
    slug: 'background-enhancer',
    title: 'Background Enhancer | AI Background Cleaner',
    description: 'Enhance photo backgrounds, remove noise, and improve depth. Make your subject pop with AI background restoration.',
    keywords: 'background enhancer, fix background, clear background noise, photo background cleaner, depth enhancement',
    heroTitle: 'Background Enhancer',
    heroSubtitle: 'Don’t let a messy or blurry background ruin a great shot. Enhance background clarity or fix depth-of-field artifacts to make your subject stand out.',
    imageOriginal: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1000&auto=format&fit=crop',
    imageEnhanced: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1000&auto=format&fit=crop',
    originalClass: 'filter blur-[3px]',
    enhancedClass: 'filter contrast-[1.1]',
    features: [
      { icon: 'Mountain', title: 'Clear Scenery', desc: 'Sharpen landscapes and environments.' },
      { icon: 'Cpu', title: 'Subject Focus', desc: 'Intelligently separates foreground and background.' },
      { icon: 'Eraser', title: 'Noise Removal', desc: 'Cleans up grain in background shadows.' }
    ],
    howToSteps: [
      { step: 'Upload Photo', description: 'Choose a photo where the background needs work.' },
      { step: 'Enhance', description: 'Select "Background Enhancer" to target the environment.' },
      { step: 'Save', description: 'Download the balanced image.' }
    ],
    faq: [
      { question: 'Can it blur the background?', answer: 'This tool focuses on enhancing quality, but clearer backgrounds often improve depth perception.' }
    ],
    articleContent: `
      <h2>Enhance Photo Backgrounds with AI</h2>
      <p>In portrait photography, we often focus so much on the face that we ignore the rest of the image. But a grainy, pixelated, or distracting background can cheapen the entire photo. The <strong>Background Enhancer</strong> is designed to treat the environment with the same care as the subject.</p>

      <h3>Semantic Segmentation</h3>
      <p>The core technology here is segmentation. The AI identifies "Subject" vs "Background". It masks the person and applies specific enhancement algorithms to the scenery. This means we can aggressively denoise a dark background without smoothing the texture of the person's hair or skin.</p>

      <h3>Travel and Landscape Photography</h3>
      <p>If you have travel photos where you are in focus but the beautiful landmark behind you is slightly soft or noisy, this tool is perfect. It sharpens the architecture and landscape elements, making the entire scene look high-definition, not just the selfie part.</p>

      <h3>Fixing Compression Artifacts</h3>
      <p>Backgrounds often contain gradients (like the sky or a wall). JPEG compression hates gradients—it turns them into ugly bands of color. Our enhancer smooths out these artifacts, restoring the creamy, smooth look of a high-quality camera sensor.</p>
    `
  },
  'low-quality-enhancer': {
    slug: 'low-quality-enhancer',
    title: 'Low Quality Image Enhancer | Fix Pixelated Photos',
    description: 'Convert low quality images to HD. Fix compression artifacts, pixelation, and blur in seconds.',
    keywords: 'low quality enhancer, fix pixelated image, improve image quality, jpeg artifact remover, make photo hd',
    heroTitle: 'Low Quality Enhancer',
    heroSubtitle: 'Fix pixelated, compressed, or low-resolution images. Our AI reconstructs missing information to turn "potato quality" photos into HD images.',
    imageOriginal: 'https://images.unsplash.com/photo-1562564055-71e051d33c19?q=80&w=1000&auto=format&fit=crop',
    imageEnhanced: 'https://images.unsplash.com/photo-1562564055-71e051d33c19?q=80&w=1000&auto=format&fit=crop',
    originalClass: 'filter blur-[5px] contrast-[1.5]',
    enhancedClass: 'filter contrast-[1.1]',
    features: [
      { icon: 'Gauge', title: 'De-Pixelate', desc: 'Smoothens jagged edges and blocks.' },
      { icon: 'Zap', title: 'Artifact Removal', desc: 'Cleans up JPEG compression noise.' },
      { icon: 'Maximize', title: 'HD Convert', desc: 'Upscales small images to high definition.' }
    ],
    howToSteps: [
      { step: 'Upload Low Res', description: 'Select your small or pixelated image.' },
      { step: 'AI Reconstruct', description: 'The AI hallucinates missing details based on context.' },
      { step: 'Get HD', description: 'Download the crystal clear version.' }
    ],
    faq: [
      { question: 'Can it fix screenshots?', answer: 'Yes, it works perfectly for improving screenshot quality.' }
    ],
    articleContent: `
      <h2>Turn Low Quality Photos into HD</h2>
      <p>We've all encountered "potato quality" images—memes saved thousands of times, old phone photos, or thumbnails that are too small to use. The <strong>Low Quality Image Enhancer</strong> is a general-purpose rescue tool for your worst-looking files.</p>

      <h3>Removing JPEG Artifacts</h3>
      <p>When an image is compressed, it's divided into 8x8 blocks. Highly compressed images show visible "blocking" and "ringing" artifacts around edges. Our AI is trained to recognize these compression errors and reverse them, smoothing out the blocks into natural curves and gradients.</p>

      <h3>Reconstructing Lost Data</h3>
      <p>You can't create information from nothing... or can you? Generative AI works by prediction. It predicts what the low-quality blob was likely supposed to be—a button, an eyelash, a leaf—and draws it in with high-resolution pixels. It's not just filtering; it's reconstructing.</p>

      <h3>Best for Web Assets</h3>
      <p>If you're a web designer or content creator, you often get assets from clients that are low resolution logos or screenshots. Instead of asking for a new file that doesn't exist, use Remini to upscale and clean the asset instantly, making it ready for production.</p>
    `
  }
};
