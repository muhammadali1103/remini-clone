import React from 'react';
import { ENHANCEMENT_OPTIONS } from '../constants';
import { Icon } from './Icon';

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Professional Grade <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-500">Enhancement</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Our AI models are trained on millions of images to understand and restore details that other tools miss. Choose the perfect mode for your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          {ENHANCEMENT_OPTIONS.map((option) => (
            <div 
              key={option.id} 
              className="group relative p-8 rounded-3xl bg-gray-950 border border-gray-800 transition-all duration-500 ease-out hover:transform hover:translate-y-[-10px] hover:shadow-[0_20px_40px_-10px_rgba(124,58,237,0.2)] hover:border-brand-500/50"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gray-900 text-brand-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-900/30 transition-all duration-300 shadow-inner">
                <Icon name={option.icon} size={28} />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-300 transition-colors">{option.mode}</h3>
              <p className="text-gray-400 leading-relaxed text-base">
                {option.description}
              </p>
              
              <div className="mt-8 flex items-center text-sm font-bold text-brand-500 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                Try this mode <Icon name="ArrowRight" size={16} className="ml-2" />
              </div>

              {/* Card Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};