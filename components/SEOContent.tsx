import React, { useState } from 'react';
import { Icon } from './Icon';
import { ComparisonView } from './ComparisonView';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-800 last:border-0">
      <button 
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-medium text-gray-200 group-hover:text-white transition-colors pr-8">{question}</span>
        <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''} text-gray-500 group-hover:text-brand-400`}>
          <Icon name="ChevronDown" size={20} />
        </div>
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-gray-400 leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
};

export const SEOContent: React.FC = () => {
  return (
    <div className="bg-black text-white border-t border-gray-900">
      
      {/* SECTION 1: DETAILED FEATURE SHOWCASE */}
      <section className="py-24 max-w-7xl mx-auto px-6 space-y-32">
        
        {/* Block 1: Old Photo Restoration */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 md:order-1 relative group perspective-1000 h-[400px]">
            <div className="absolute inset-0 bg-brand-600/20 blur-[100px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity"></div>
            
            <div className="relative z-10 w-full h-full rounded-2xl shadow-2xl border border-gray-800 overflow-hidden bg-gray-900">
              <ComparisonView 
                original="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop"
                enhanced="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop"
                originalClass="filter sepia-[0.8] contrast-[0.8] brightness-[0.9] blur-[1px] grayscale-[0.5]"
                enhancedClass="filter contrast-[1.1] saturate-[1.1]"
                autoPlay={true}
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 z-20 bg-gray-900 p-4 rounded-xl border border-gray-700 shadow-xl hidden md:block animate-bounce-slow pointer-events-none">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                   <Icon name="Check" size={20} />
                 </div>
                 <div>
                   <p className="text-xs text-gray-400">Scratches</p>
                   <p className="font-bold text-white">Removed</p>
                 </div>
               </div>
            </div>
          </div>
          
          <div className="order-1 md:order-2 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-900/30 border border-orange-500/30 text-orange-300 text-xs font-bold uppercase tracking-wider">
              <Icon name="History" size={14} />
              Photo Restoration
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Bring <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-200">Old Memories</span> Back to Life
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed">
              Don't let your precious family history fade away. Our <strong>AI Photo Restorer</strong> specializes in fixing scratches, tears, and faded colors in vintage photography. 
              Whether it's a century-old portrait or a damaged print, our algorithm reconstructs missing details to deliver a crisp, digital heirloom.
            </p>
            
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-5 h-5 rounded-full bg-brand-900/50 flex items-center justify-center text-brand-400 shrink-0">
                  <Icon name="Check" size={12} />
                </div>
                <span>Repair scratches, dust, and tear marks automatically.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-5 h-5 rounded-full bg-brand-900/50 flex items-center justify-center text-brand-400 shrink-0">
                  <Icon name="Check" size={12} />
                </div>
                <span>Sharpen blurred vintage faces instantly.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Block 2: Face Unblur / Enhancement */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wider">
              <Icon name="UserRound" size={14} />
              Face Enhancement
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Fix <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Blurry Faces</span> & Portraits
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed">
              Blurred selfies? Out-of-focus group shots? Our <strong>AI Face Enhancer</strong> uses deep learning to detect facial features and reconstruct them with stunning high-definition clarity. 
              Perfect for social media, professional headshots, and saving those "almost perfect" moments.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
               <div className="p-5 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-blue-500/30 transition-colors">
                  <div className="mb-3 text-blue-400"><Icon name="Camera" size={24} /></div>
                  <h4 className="font-bold text-white mb-1">Eye Detail</h4>
                  <p className="text-sm text-gray-400">Restores iris patterns and eyelash sharpness naturally.</p>
               </div>
               <div className="p-5 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-blue-500/30 transition-colors">
                  <div className="mb-3 text-blue-400"><Icon name="Sparkles" size={24} /></div>
                  <h4 className="font-bold text-white mb-1">Skin Texture</h4>
                  <p className="text-sm text-gray-400">Smoothens noise while preserving natural pores.</p>
               </div>
            </div>
          </div>
          
          <div className="relative group h-[400px]">
             <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity"></div>
             
             <div className="relative z-10 w-full h-full rounded-2xl shadow-2xl border border-gray-800 overflow-hidden bg-gray-900">
                <ComparisonView 
                  original="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
                  enhanced="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
                  originalClass="filter blur-[4px] contrast-[0.9]"
                  enhancedClass="filter contrast-[1.05] sharpen"
                  autoPlay={true}
                />
             </div>
          </div>
        </div>

        {/* Block 3: Night Mode (NEW) */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 md:order-1 relative group h-[400px]">
             <div className="absolute inset-0 bg-indigo-600/20 blur-[100px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity"></div>
             
             <div className="relative z-10 w-full h-full rounded-2xl shadow-2xl border border-gray-800 overflow-hidden bg-gray-900">
                <ComparisonView 
                  original="https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1000&auto=format&fit=crop"
                  enhanced="https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1000&auto=format&fit=crop"
                  originalClass="filter brightness-[0.5] contrast-[1.2] grayscale-[0.3] sepia-[0.2]"
                  enhancedClass="filter brightness-[1.1] contrast-[1.0] saturate-[1.2]"
                  autoPlay={true}
                />
             </div>
          </div>
          
          <div className="order-1 md:order-2 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900/30 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <Icon name="Moon" size={14} />
              Night Mode
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Brighten <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-300">Dark Photos</span> Instantly
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed">
              Don't let low light ruin a great moment. Our <strong>Night Mode Enhancer</strong> drastically reduces ISO noise and grain while recovering hidden details from the shadows.
              Perfect for concert photos, evening parties, and cityscapes.
            </p>
            
            <div className="flex gap-4">
              <div className="px-4 py-2 bg-gray-900 rounded-lg border border-gray-800 text-sm text-gray-300">
                Reduced Noise
              </div>
              <div className="px-4 py-2 bg-gray-900 rounded-lg border border-gray-800 text-sm text-gray-300">
                Natural Color
              </div>
              <div className="px-4 py-2 bg-gray-900 rounded-lg border border-gray-800 text-sm text-gray-300">
                Clear Details
              </div>
            </div>
          </div>
        </div>

        {/* Block 4: Color Correction (NEW) */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-900/30 border border-pink-500/30 text-pink-300 text-xs font-bold uppercase tracking-wider">
              <Icon name="Palette" size={14} />
              Color Fixer
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Vibrant <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-300">Colors</span> & Lighting
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed">
              Was your photo taken in bad lighting? Is it too yellow or washed out? Our <strong>AI Color Fixer</strong> automatically balances exposure, corrects white balance, and boosts vibrancy without making it look fake.
            </p>
          </div>
          
          <div className="relative group h-[400px]">
             <div className="absolute inset-0 bg-pink-600/20 blur-[100px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity"></div>
             
             <div className="relative z-10 w-full h-full rounded-2xl shadow-2xl border border-gray-800 overflow-hidden bg-gray-900">
                <ComparisonView 
                  original="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop"
                  enhanced="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop"
                  originalClass="filter saturate-[0.2] contrast-[0.8] brightness-[1.1] sepia-[0.3]"
                  enhancedClass="filter saturate-[1.2] contrast-[1.1]"
                  autoPlay={true}
                />
             </div>
          </div>
        </div>

        {/* Block 5: Upscaling */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 md:order-1 relative group h-[400px]">
             <div className="absolute inset-0 bg-purple-600/20 blur-[100px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity"></div>
             
             <div className="relative z-10 w-full h-full rounded-2xl shadow-2xl border border-gray-800 overflow-hidden bg-gray-900">
                <ComparisonView 
                  original="https://images.unsplash.com/photo-1633511090164-b43840ea1607?q=80&w=1000&auto=format&fit=crop"
                  enhanced="https://images.unsplash.com/photo-1633511090164-b43840ea1607?q=80&w=1000&auto=format&fit=crop"
                  originalClass="filter blur-[2px] brightness-[0.9]"
                  enhancedClass="filter contrast-[1.2] brightness-[1.1]"
                  autoPlay={true}
                />
             </div>
          </div>
          
          <div className="order-1 md:order-2 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wider">
              <Icon name="Maximize" size={14} />
              4K Upscaling
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Upscale Images to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300">4K Resolution</span>
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed">
              Need to print a small image or use it on a large screen? Our <strong>AI Image Upscaler</strong> increases resolution by up to 400% without pixelation. 
              Unlike traditional resizing, our AI generates new pixels based on context, resulting in crisp, clean, and print-ready images.
            </p>
            
            <blockquote className="border-l-4 border-purple-500/30 pl-4 py-1">
              <p className="text-gray-300 italic mb-2">
                "The best tool for enlarging low-res images from the web for presentation slides. The sharpness is incredible."
              </p>
              <footer className="text-sm text-gray-500 font-medium">— Sarah J., Graphic Designer</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* SECTION 2: HOW IT WORKS */}
      <section className="py-24 bg-gray-950 border-y border-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">How It <span className="text-brand-400">Works</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Three simple steps to transform your photos. No complex editing skills required.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gray-800 to-transparent z-0"></div>

            {/* Step 1 */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 rounded-2xl bg-gray-900 border-2 border-gray-800 flex items-center justify-center mb-8 shadow-xl relative group hover:border-brand-500/50 transition-colors">
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center font-bold border-4 border-gray-950">1</div>
                <Icon name="FileUp" size={40} className="text-brand-300 group-hover:scale-110 transition-transform" />
              </div>
              
              <h3 className="text-xl font-bold mb-3">Upload Photo</h3>
              <p className="text-center text-gray-400 leading-relaxed">
                Drag & drop your blurry, pixelated, or old damaged photo into the upload area.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 rounded-2xl bg-gray-900 border-2 border-gray-800 flex items-center justify-center mb-8 shadow-xl relative group hover:border-purple-500/50 transition-colors">
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center font-bold border-4 border-gray-950">2</div>
                <Icon name="Cpu" size={40} className="text-purple-300 group-hover:animate-pulse" />
              </div>

              <h3 className="text-xl font-bold mb-3">AI Processing</h3>
              <p className="text-center text-gray-400 leading-relaxed">
                Our Gemini 2.5 AI analyzes pixels, removes noise, and reconstructs details in seconds.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 rounded-2xl bg-gray-900 border-2 border-gray-800 flex items-center justify-center mb-8 shadow-xl relative group hover:border-green-500/50 transition-colors">
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-green-600 flex items-center justify-center font-bold border-4 border-gray-950">3</div>
                <Icon name="ImageDown" size={40} className="text-green-300 group-hover:translate-y-1 transition-transform" />
              </div>

              <h3 className="text-xl font-bold mb-3">Download HD</h3>
              <p className="text-center text-gray-400 leading-relaxed">
                Preview the before/after comparison and download your enhanced high-resolution image.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: REAL-TIME FAQ */}
      <section className="py-24 max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-800 border border-gray-700 text-gray-300 text-xs font-bold uppercase tracking-wider mb-4">
             <Icon name="HelpCircle" size={14} />
             Common Questions
          </div>
          <h2 className="text-3xl md:text-5xl font-bold">Frequently Asked <span className="text-brand-400">Questions</span></h2>
        </div>

        <div className="space-y-4">
          <FAQItem 
            question="Is this AI Photo Enhancer really free?" 
            answer="Yes! Remini-X offers a powerful free tier that allows you to enhance photos, unblur faces, and restore old memories using our advanced AI models. We aim to make professional photo restoration accessible to everyone." 
          />
          <FAQItem 
            question="How do I unblur a photo online?" 
            answer="Simply upload your blurry image to Remini-X, select the 'Universal Enhancement' or 'Face Restoration' mode, and let our AI handle the rest. The process takes just a few seconds and results in a sharp, clear image." 
          />
          <FAQItem 
            question="Can I restore extremely damaged old photos?" 
            answer="Absolutely. Our 'Old Photo Restoration' mode is specifically trained to identify and repair scratches, tears, dust spots, and sepia fading. It reconstructs missing facial features to preserve the identity of your ancestors." 
          />
          <FAQItem 
            question="Does it work on low-light or night photos?" 
            answer="Yes, our 'Night Mode Enhancement' is designed to reduce ISO grain and noise common in low-light photography while recovering shadow details and balancing exposure naturally." 
          />
          <FAQItem 
            question="Is my uploaded photo private?" 
            answer="Privacy is our top priority. Your images are processed securely in real-time and are not permanently stored in our database. Once you close the session or download your result, the data is flushed from memory." 
          />
        </div>
      </section>

      {/* SECTION 4: KEYWORD DENSE SEO BLOCK */}
      <section className="py-16 bg-gray-950 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 text-sm text-gray-500">
          <div>
            <h4 className="text-white font-bold mb-4 flex items-center gap-2"><Icon name="Zap" size={16} className="text-yellow-500"/> Best AI Picture Quality Enhancer</h4>
            <p className="mb-4">
              Searching for the <strong>best AI photo enhancer</strong> to fix grainy photos? Remini-X leverages the latest Gemini 2.5 generative models to upscale images, remove artifacts, and improve resolution up to 4K. Unlike basic filters, our tool understands the content of your image to regenerate lost details authentically.
            </p>
            <p>
              Whether you need to <strong>sharpen blurry images</strong>, fix pixelated screenshots, or enhance product photos for e-commerce, our universal enhancement engine adapts to every scenario.
            </p>
          </div>
          <div>
             <h4 className="text-white font-bold mb-4 flex items-center gap-2"><Icon name="ShieldCheck" size={16} className="text-green-500"/> Professional Restoration Tool</h4>
             <p className="mb-4">
               Our <strong>old photo restoration service</strong> helps you digitize and repair family albums. Automatically remove scratches, fix tear marks, and colorize black and white photos (coming soon) with a single click.
             </p>
             <p>
               Don't settle for low-quality memories. Use Remini-X to <strong>unblur faces</strong> and create print-ready HD portraits today. No software installation required—enhance images directly in your browser.
             </p>
          </div>
        </div>
      </section>

    </div>
  );
};