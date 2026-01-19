
import React, { useState, useEffect } from 'react';
import { Icon } from './Icon';
import { FEATURE_LANDING_PAGES } from '../constants';

interface HeaderProps {
  onNavigate: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enhanceMobileOpen, setEnhanceMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const container = document.getElementById('landing-page-container');
      if (container) {
        setScrolled(container.scrollTop > 20);
      } else {
        setScrolled(window.scrollY > 20);
      }
    };
    
    window.addEventListener('scroll', handleScroll, true);
    // Also attach to the specific container if it exists currently
    const container = document.getElementById('landing-page-container');
    if(container) container.addEventListener('scroll', handleScroll);

    return () => {
       window.removeEventListener('scroll', handleScroll, true);
       if(container) container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setEnhanceMobileOpen(false);
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled || mobileMenuOpen
            ? 'bg-gray-950/80 backdrop-blur-md border-gray-800 py-3' 
            : 'bg-transparent border-transparent py-5'
        }`}
      >
        <div className="w-[90%] max-w-[1600px] mx-auto flex items-center justify-between relative">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer z-50 shrink-0" onClick={() => handleNavClick('home')}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-brand-500/20">
              <Icon name="Sparkles" size={18} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              Remini
            </span>
          </div>

          {/* Desktop Nav - Centered Absolutely */}
          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <button onClick={() => handleNavClick('home')} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Home</button>
            
            {/* Enhance Dropdown */}
            <div className="relative group">
               <button className="flex items-center gap-1 text-sm font-medium text-gray-400 group-hover:text-white transition-colors py-2">
                 Enhance <Icon name="ChevronDown" size={14} className="group-hover:rotate-180 transition-transform duration-300"/>
               </button>
               
               {/* Dropdown Menu - List Style */}
               <div className="absolute top-full left-1/2 -translate-x-1/2 w-64 bg-gray-950 border border-gray-800 rounded-2xl shadow-2xl opacity-0 translate-y-4 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-300 ease-out p-2 flex flex-col gap-1 z-50 ring-1 ring-white/10 max-h-[80vh] overflow-y-auto custom-scrollbar">
                  {Object.values(FEATURE_LANDING_PAGES).map((page) => (
                    <button 
                      key={page.slug}
                      onClick={() => handleNavClick(page.slug)}
                      className="text-left px-4 py-2.5 rounded-xl hover:bg-gray-900 transition-all flex items-center gap-3 group/item"
                    >
                       <div className="shrink-0 w-8 h-8 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center text-brand-400 group-hover/item:border-brand-500/30 group-hover/item:bg-brand-500/10 transition-colors">
                          <Icon name="Sparkles" size={14} />
                       </div>
                       <div className="min-w-0">
                         <div className="font-bold text-gray-200 text-sm group-hover/item:text-brand-300 truncate">{page.heroTitle.replace('Remini ', '')}</div>
                       </div>
                    </button>
                  ))}
               </div>
            </div>

            <button onClick={() => handleNavClick('blog')} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Blog</button>
          </nav>

          {/* Right Side: CTA Button */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
             <button 
               onClick={() => handleNavClick('home')}
               className="px-8 py-3 rounded-full bg-gradient-to-r from-brand-600 via-purple-600 to-indigo-600 text-white text-base font-bold hover:from-brand-500 hover:via-purple-500 hover:to-indigo-500 transition-all shadow-[0_0_25px_rgba(124,58,237,0.4)] hover:shadow-[0_0_35px_rgba(124,58,237,0.6)] transform hover:scale-105 active:scale-95 ring-1 ring-white/20"
             >
               Try Free
             </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50 p-2 text-gray-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Icon name={mobileMenuOpen ? "X" : "Menu"} size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-gray-950 transition-all duration-300 md:hidden flex flex-col pt-24 px-6 overflow-y-auto ${
        mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
      }`}>
        <nav className="flex flex-col gap-6 text-lg font-medium pb-20">
          <button onClick={() => handleNavClick('home')} className="text-gray-300 hover:text-white border-b border-gray-800 pb-4 text-left">Home</button>
          
          {/* Mobile Enhance Sub-menu */}
          <div className="border-b border-gray-800 pb-4">
             <button 
               onClick={() => setEnhanceMobileOpen(!enhanceMobileOpen)} 
               className="flex items-center justify-between w-full text-gray-300 hover:text-white"
             >
               Enhance <Icon name="ChevronDown" size={20} className={`transition-transform duration-300 ${enhanceMobileOpen ? 'rotate-180' : ''}`} />
             </button>
             
             <div className={`space-y-3 mt-4 pl-4 border-l-2 border-gray-800 transition-all duration-300 overflow-hidden ${enhanceMobileOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                {Object.values(FEATURE_LANDING_PAGES).map((page) => (
                  <button 
                    key={page.slug}
                    onClick={() => handleNavClick(page.slug)}
                    className="block text-base text-gray-400 hover:text-brand-400 text-left w-full py-1"
                  >
                    {page.heroTitle}
                  </button>
                ))}
             </div>
          </div>

          <button onClick={() => handleNavClick('blog')} className="text-gray-300 hover:text-white border-b border-gray-800 pb-4 text-left">Blog</button>
          
          <div className="pt-4">
             <button 
               onClick={() => handleNavClick('home')}
               className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 text-white font-bold hover:opacity-90 transition-opacity text-center shadow-lg"
             >
               Try Free
             </button>
          </div>
        </nav>
      </div>
    </>
  );
};
