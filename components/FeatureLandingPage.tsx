
import React from 'react';
import { LandingPageConfig } from '../types';
import { SEOHelper } from './SEOHelper';
import { ComparisonView } from './ComparisonView';
import { TiltCard } from './TiltCard';
import { Icon } from './Icon';
import { Header } from './Header';
import { Footer } from './Footer';

interface FeatureLandingPageProps {
  config: LandingPageConfig;
  onNavigate: (page: string) => void;
  onStartEnhancing: () => void;
}

export const FeatureLandingPage: React.FC<FeatureLandingPageProps> = ({ config, onNavigate, onStartEnhancing }) => {
  
  // Dynamic Schema for Rich Snippets (Article + HowTo + Breadcrumbs + FAQ)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://remini-x.web.app/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": config.heroTitle,
            "item": `https://remini-x.web.app/${config.slug}`
          }
        ]
      },
      {
        "@type": "SoftwareApplication",
        "name": config.heroTitle.includes('Remini') ? config.heroTitle : `Remini ${config.heroTitle}`,
        "applicationCategory": "PhotographyApplication",
        "operatingSystem": "Web",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "description": config.description
      },
      {
        "@type": "HowTo",
        "name": `How to use ${config.heroTitle}`,
        "step": config.howToSteps.map((step, index) => ({
          "@type": "HowToStep",
          "position": index + 1,
          "name": step.step,
          "text": step.description
        }))
      },
      {
        "@type": "FAQPage",
        "mainEntity": config.faq.map(item => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer
          }
        }))
      },
      {
        "@type": "Article",
        "headline": config.heroTitle,
        "description": config.heroSubtitle,
        "image": config.imageEnhanced,
        "author": {
           "@type": "Organization",
           "name": "Remini"
        },
        "publisher": {
           "@type": "Organization",
           "name": "Remini",
           "logo": {
             "@type": "ImageObject",
             "url": "https://remini-x.web.app/logo.png"
           }
        }
      }
    ]
  };

  return (
    <div 
      id="landing-page-container"
      className="h-full overflow-y-auto bg-gray-950 text-white scroll-smooth relative selection:bg-brand-500/30"
    >
      <SEOHelper 
        title={config.title} 
        description={config.description} 
        keywords={config.keywords}
        image={config.imageOriginal}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <Header onNavigate={onNavigate} />

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
            <div className="absolute top-[-10%] right-[10%] w-[500px] h-[500px] bg-brand-900/10 blur-[100px] rounded-full"></div>
            <div className="absolute bottom-[20%] left-[5%] w-[300px] h-[300px] bg-purple-900/10 blur-[80px] rounded-full"></div>
         </div>

         <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in slide-in-from-left duration-700 fade-in">
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-900/80 border border-gray-700 text-gray-300 text-xs font-bold uppercase tracking-wider backdrop-blur-sm shadow-sm">
                  <Icon name="Sparkles" size={14} className="text-brand-400" />
                  Free Online Tool
               </div>
               <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight">
                 <span className="text-white drop-shadow-lg">
                   {config.heroTitle}
                 </span>
               </h1>
               <p className="text-xl text-gray-400 leading-relaxed max-w-xl">
                 {config.heroSubtitle}
               </p>
               <button 
                 onClick={onStartEnhancing}
                 className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white text-lg font-bold rounded-full shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:scale-105 transition-all flex items-center gap-3 group"
               >
                 <Icon name="Upload" /> Upload Image
                 <Icon name="ArrowRight" size={18} className="group-hover:translate-x-1 transition-transform" />
               </button>
            </div>

            <div className="perspective-1000 animate-in zoom-in duration-700 delay-200">
               <TiltCard intensity={5}>
                 <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-gray-800 bg-gray-900">
                    <ComparisonView 
                      original={config.imageOriginal}
                      enhanced={config.imageEnhanced}
                      originalClass={config.originalClass}
                      enhancedClass={config.enhancedClass}
                      autoPlay={true}
                      priority={true}
                    />
                    <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
                       <span className="bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white/80 border border-white/10 shadow-lg">Interactive Preview</span>
                    </div>
                 </div>
               </TiltCard>
            </div>
         </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-20 bg-gray-900/50 border-y border-gray-900">
        <div className="max-w-7xl mx-auto px-6">
           <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Why use <span className="text-brand-400">{config.heroTitle}</span>?</h2>
           </div>
           <div className="grid md:grid-cols-3 gap-8">
             {config.features.map((feature, idx) => (
               <div key={idx} className="p-8 bg-gray-950 border border-gray-800 rounded-2xl hover:border-brand-500/30 transition-colors group">
                  <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center text-brand-400 mb-6 group-hover:scale-110 transition-transform shadow-inner border border-gray-800">
                    <Icon name={feature.icon} size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-100">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* HOW IT WORKS (INSTRUCTIONS) */}
      <section className="py-20 px-6 bg-gray-950">
         <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">How It Works</h2>
              <p className="text-gray-400">Follow these simple steps to enhance your photos.</p>
            </div>

            <div className="space-y-8">
               {config.howToSteps.map((step, idx) => (
                 <div key={idx} className="flex gap-6 items-start group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center font-bold text-lg text-brand-500 group-hover:bg-brand-600 group-hover:text-white transition-colors shadow-lg">
                       {idx + 1}
                    </div>
                    <div className="pt-2">
                       <h3 className="text-xl font-bold text-white mb-2">{step.step}</h3>
                       <p className="text-gray-400 leading-relaxed">{step.description}</p>
                    </div>
                 </div>
               ))}
            </div>

            <div className="mt-12 text-center">
               <button 
                 onClick={onStartEnhancing}
                 className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors inline-flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
               >
                 Try it Now <Icon name="ArrowRight" size={16} />
               </button>
            </div>
         </div>
      </section>

      {/* DETAILED CONTENT - PROSE STYLED */}
      <section className="py-24 px-6 border-t border-gray-900 bg-black/20">
         <div className="max-w-3xl mx-auto">
             <div 
               className="
                 prose prose-invert prose-lg max-w-none
                 prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight
                 prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-6 prose-h2:text-brand-100
                 prose-h3:text-2xl prose-h3:text-white prose-h3:mt-10
                 prose-p:text-gray-300 prose-p:leading-8 prose-p:mb-6
                 prose-strong:text-brand-400 prose-strong:font-bold
                 prose-ul:my-6 prose-ul:list-disc prose-ul:pl-6 prose-ul:text-gray-300
                 prose-li:mb-2 prose-li:marker:text-brand-500
                 prose-img:rounded-2xl prose-img:shadow-2xl prose-img:border prose-img:border-gray-800 prose-img:my-10
                 prose-a:text-brand-400 prose-a:no-underline hover:prose-a:underline
               "
               dangerouslySetInnerHTML={{ __html: config.articleContent }}
             />
         </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-gray-900/30">
         <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Common Questions</h2>
            <div className="grid gap-6">
              {config.faq.map((item, idx) => (
                <div key={idx} className="border border-gray-800 rounded-xl p-6 bg-gray-950 hover:border-gray-700 transition-colors">
                   <h3 className="font-bold text-lg mb-3 text-white flex items-center gap-3">
                     <Icon name="HelpCircle" size={18} className="text-brand-500 flex-shrink-0" />
                     {item.question}
                   </h3>
                   <p className="text-gray-400 leading-relaxed pl-8">{item.answer}</p>
                </div>
              ))}
            </div>
         </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};
