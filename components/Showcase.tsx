import React from 'react';
import { ComparisonView } from './ComparisonView';
import { TiltCard } from './TiltCard';

export const Showcase: React.FC = () => {
  // Using a high-quality portrait from Unsplash
  const demoImage = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2864&auto=format&fit=crop";

  return (
    <section className="py-20 bg-gray-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            See the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-500">Difference</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Our AI automatically analyzes and restores details, fixing lighting and enhancing quality instantly.
          </p>
        </div>

        {/* 3D Container */}
        <div className="flex justify-center perspective-1200 px-4">
          <TiltCard className="w-full max-w-5xl" intensity={5}>
            <div className="relative aspect-[4/3] md:aspect-[2.35/1] rounded-3xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] border border-gray-800 bg-gray-900 group">
              {/* Decorative Glow inside the card */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-900/20 blur-[100px] pointer-events-none z-0 group-hover:bg-brand-900/30 transition-colors duration-500"></div>

              <div className="relative z-10 w-full h-full">
                <ComparisonView 
                  original={demoImage}
                  enhanced={demoImage}
                  originalClass="filter blur-[2px] sepia-[0.3] brightness-[0.9] contrast-[0.85]"
                  enhancedClass="filter contrast-[1.1] brightness-[1.05] saturate-[1.1]"
                  autoPlay={true}
                />
              </div>
              
              {/* Glossy Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none z-20"></div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
};