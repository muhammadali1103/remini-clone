
import React from 'react';
import { Icon } from './Icon';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-gray-950 border-t border-gray-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-brand-400">
                <Icon name="Sparkles" size={18} />
              </div>
              <span className="text-xl font-bold text-white">Remini</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              The next generation of AI photo enhancement. Restore, upscale, and beautify your memories in seconds using advanced Gemini models.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'Github', 'Linkedin'].map((social) => (
                <a key={social} href="#" className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-brand-600 hover:text-white transition-all">
                  <div className="w-4 h-4 bg-current rounded-sm" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><button onClick={() => onNavigate('photo-enhancer')} className="hover:text-brand-400 transition-colors text-left">Photo Enhancer</button></li>
              <li><button onClick={() => onNavigate('face-enhancer')} className="hover:text-brand-400 transition-colors text-left">Face Enhancer</button></li>
              <li><button onClick={() => onNavigate('image-enlarger')} className="hover:text-brand-400 transition-colors text-left">Image Enlarger</button></li>
              <li><button onClick={() => onNavigate('old-photo-restoration')} className="hover:text-brand-400 transition-colors text-left">Old Photo Restorer</button></li>
              <li><button onClick={() => onNavigate('unblur-sharpener')} className="hover:text-brand-400 transition-colors text-left">Unblur & Sharpener</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Tools</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><button onClick={() => onNavigate('image-denoiser')} className="hover:text-brand-400 transition-colors text-left">Image Denoiser</button></li>
              <li><button onClick={() => onNavigate('color-fixer')} className="hover:text-brand-400 transition-colors text-left">Color Fixer</button></li>
              <li><button onClick={() => onNavigate('background-enhancer')} className="hover:text-brand-400 transition-colors text-left">Background Enhancer</button></li>
              <li><button onClick={() => onNavigate('low-quality-enhancer')} className="hover:text-brand-400 transition-colors text-left">Low Quality Enhancer</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><button onClick={() => onNavigate('about')} className="hover:text-brand-400 transition-colors text-left">About Us</button></li>
              <li><button onClick={() => onNavigate('blog')} className="hover:text-brand-400 transition-colors text-left">Blog</button></li>
              <li><button onClick={() => onNavigate('privacy')} className="hover:text-brand-400 transition-colors text-left">Privacy Policy</button></li>
              <li><button onClick={() => onNavigate('terms')} className="hover:text-brand-400 transition-colors text-left">Terms of Service</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2024 Remini AI. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div> Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
