
import React, { useState, useRef, useEffect } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ModeSelector } from './components/ModeSelector';
import { ComparisonView } from './components/ComparisonView';
import { ProcessingOverlay } from './components/ProcessingOverlay';
import { Icon } from './components/Icon';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Features } from './components/Features';
import { Showcase } from './components/Showcase';
import { SEOContent } from './components/SEOContent';
import { PrivacyPolicy, TermsOfService, Disclaimer, CookiePolicy, AboutUs, ContactUs } from './components/Pages';
import { FeatureLandingPage } from './components/FeatureLandingPage';
import { Blog } from './components/Blog';
import { AdminPanel } from './components/AdminPanel';
import { SEOHelper } from './components/SEOHelper';
import { SchemaMarkup } from './components/SchemaMarkup';
import { TiltCard } from './components/TiltCard';
import { EnhancementMode, ImageState, ProcessingState } from './types';
import { enhanceImage } from './services/gemini';
import { FEATURE_LANDING_PAGES } from './constants';

const App: React.FC = () => {
  const [imageState, setImageState] = useState<ImageState>({
    original: null,
    enhanced: null,
    mimeType: '',
  });

  const [processingState, setProcessingState] = useState<ProcessingState>({
    isProcessing: false,
    error: null,
    progressStep: 'Ready'
  });

  // Default mode set to AUTO_AI
  const [selectedMode, setSelectedMode] = useState<EnhancementMode>(EnhancementMode.AUTO_AI);
  
  // Routing State - Modified for URL support
  const [currentPage, setCurrentPage] = useState<string>(() => {
     // Simple client-side routing check
     try {
       const path = window.location.pathname.slice(1);
       // Decode URI to handle spaces or special chars if any, though usually slugs are clean.
       return decodeURIComponent(path) || 'home';
     } catch (e) {
       console.warn('Invalid URL path or environment, defaulting to home');
       return 'home';
     }
  });
  
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  
  // Hidden input for "Change Photo"
  const changePhotoInputRef = useRef<HTMLInputElement>(null);

  // --- HANDLERS ---

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      try {
        const path = window.location.pathname.slice(1);
        setCurrentPage(decodeURIComponent(path) || 'home');
      } catch (e) {
        setCurrentPage('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    const url = page === 'home' ? '/' : `/${page}`;
    try {
      window.history.pushState(null, '', url);
    } catch (e) {
      // Ignore pushState errors in sandboxed environments
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminUsername === 'admin' && adminPassword === 'admin') {
      setIsAdminLoggedIn(true);
    } else {
      alert('Invalid credentials');
    }
  };

  const handleImageSelected = (base64: string, mimeType: string) => {
    setImageState({
      original: base64,
      enhanced: null,
      mimeType
    });
    setProcessingState({ isProcessing: false, error: null, progressStep: 'Ready' });
    setCurrentPage('editor');
    try {
      window.history.pushState(null, '', '/editor');
    } catch (e) {
      // Ignore pushState errors in sandboxed environments
    }
  };

  const handleReset = () => {
    setImageState({ original: null, enhanced: null, mimeType: '' });
    setProcessingState({ isProcessing: false, error: null, progressStep: 'Ready' });
    handleNavigate('home');
  };

  const handleChangePhotoClick = () => {
    changePhotoInputRef.current?.click();
  };

  const handleChangePhotoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
       const reader = new FileReader();
       reader.onloadend = () => {
         handleImageSelected(reader.result as string, file.type);
       };
       reader.readAsDataURL(file);
    }
    e.target.value = '';
  };

  const handleEnhance = async () => {
    if (!imageState.original) return;

    setProcessingState({ isProcessing: true, error: null, progressStep: 'Uploading to AI...' });

    try {
      const enhancedBase64 = await enhanceImage(imageState.original, imageState.mimeType, selectedMode);
      
      setImageState(prev => ({ ...prev, enhanced: enhancedBase64 }));
      setProcessingState({ isProcessing: false, error: null, progressStep: 'Complete' });
    } catch (err: any) {
      setProcessingState({ 
        isProcessing: false, 
        error: err.message || "Failed to process image", 
        progressStep: 'Error' 
      });
    }
  };

  const handleDownload = () => {
    if (!imageState.enhanced) return;
    const link = document.createElement('a');
    link.href = imageState.enhanced;
    link.download = `remini-enhanced-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- ROUTER RENDERER ---
  
  const renderContent = () => {
    // --- ADMIN ROUTE ---
    if (currentPage === 'admin') {
      if (!isAdminLoggedIn) {
        return (
          <div className="h-screen bg-gray-950 flex items-center justify-center p-6">
            <SEOHelper title="Admin Login | Remini" />
            <form onSubmit={handleAdminLogin} className="w-full max-w-sm bg-gray-900 border border-gray-800 p-8 rounded-2xl shadow-2xl">
              <div className="flex justify-center mb-6 text-brand-500">
                <Icon name="Lock" size={40} />
              </div>
              <h2 className="text-2xl font-bold text-center text-white mb-6">Admin Access</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Username</label>
                  <input 
                    type="text" 
                    value={adminUsername}
                    onChange={e => setAdminUsername(e.target.value)}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 text-white focus:border-brand-500 outline-none"
                    placeholder="admin"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Password</label>
                  <input 
                    type="password" 
                    value={adminPassword}
                    onChange={e => setAdminPassword(e.target.value)}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 text-white focus:border-brand-500 outline-none"
                    placeholder="admin"
                  />
                </div>
                <button type="submit" className="w-full py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold transition-colors">
                  Login
                </button>
                <button type="button" onClick={() => handleNavigate('home')} className="w-full text-sm text-gray-500 hover:text-white">
                  Back to Home
                </button>
              </div>
            </form>
          </div>
        );
      }
      return (
        <>
          <SEOHelper title="Admin Dashboard | Remini" />
          <AdminPanel onLogout={() => { setIsAdminLoggedIn(false); setAdminUsername(''); setAdminPassword(''); handleNavigate('home'); }} />
        </>
      );
    }

    if (currentPage === 'editor') {
       return (
        <div className="h-[100dvh] bg-black flex flex-col relative overflow-hidden">
          <SEOHelper title="Photo Editor - Remini" />

          {/* TOP BAR - Floating */}
          <div className="absolute top-0 left-0 right-0 z-40 p-4 flex items-center justify-between pointer-events-none">
            <button 
              onClick={handleReset}
              className="pointer-events-auto p-3 rounded-full bg-gray-900/50 hover:bg-gray-800 text-white backdrop-blur-md border border-white/10 transition-all active:scale-95 shadow-lg group"
              title="Home"
            >
              <Icon name="Home" size={20} className="group-hover:text-brand-300 transition-colors" />
            </button>

            {imageState.enhanced && (
              <button 
                onClick={handleDownload}
                className="pointer-events-auto px-5 py-2.5 rounded-full bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white shadow-lg shadow-brand-900/30 flex items-center gap-2 font-semibold transition-all hover:scale-105 active:scale-95"
              >
                <Icon name="Download" size={18} />
                <span className="hidden sm:inline">Save</span>
              </button>
            )}
          </div>

          {/* MAIN CANVAS */}
          <div className="flex-1 relative w-full h-full flex items-center justify-center overflow-hidden bg-black/50 pb-[180px]"> 
            {processingState.isProcessing && <ProcessingOverlay />}

            <div className="relative w-full h-full max-w-5xl max-h-full p-4 md:p-8 flex items-center justify-center">
              {imageState.enhanced ? (
                <ComparisonView 
                  original={imageState.original!} 
                  enhanced={imageState.enhanced} 
                />
              ) : (
                <div className="relative flex flex-col items-center animate-in fade-in zoom-in duration-300">
                  <img 
                    src={imageState.original!} 
                    alt="Original" 
                    className="max-w-full max-h-[60vh] object-contain shadow-2xl rounded-lg"
                  />
                  {!processingState.isProcessing && (
                    <div className="absolute -bottom-16">
                        <button
                          onClick={handleEnhance}
                          className="px-8 py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-full shadow-lg shadow-brand-500/20 flex items-center gap-2 animate-bounce"
                        >
                          <Icon name="Sparkles" /> Start Enhancement
                        </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* BOTTOM CONTROL DOCK */}
          <div className="absolute bottom-0 left-0 right-0 z-40 bg-gradient-to-t from-black via-gray-900/90 to-transparent pt-12 pb-6 px-4 flex flex-col items-center">
            
            {imageState.enhanced && (
              <div className="w-full max-w-lg flex items-center justify-between mb-6 text-sm font-medium">
                <button 
                  onClick={handleChangePhotoClick}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-800/80 hover:bg-gray-700 text-white rounded-full border border-white/10 shadow-lg backdrop-blur-md transition-all active:scale-95 hover:border-brand-500/50 group"
                >
                  <Icon name="ImagePlus" size={16} className="text-brand-400 group-hover:text-brand-300" />
                  <span>New Photo</span>
                </button>

                <div className="flex items-center gap-3 text-xs md:text-sm font-medium text-gray-400 bg-black/20 px-3 py-1 rounded-full border border-white/5 backdrop-blur-sm">
                   <span className="opacity-70">Before</span>
                   <Icon name="ArrowRight" size={12} className="text-gray-600" />
                   <span className="text-brand-400">After</span>
                </div>
              </div>
            )}

            {!imageState.enhanced && !processingState.isProcessing && (
              <div className="mb-4">
                  <button 
                  onClick={handleChangePhotoClick}
                  className="text-gray-400 text-sm hover:text-white underline decoration-gray-600 underline-offset-4"
                >
                  Choose a different photo
                </button>
              </div>
            )}

            <div className="w-full max-w-4xl relative">
              <ModeSelector 
                selectedMode={selectedMode} 
                onSelectMode={(mode) => {
                  setSelectedMode(mode);
                  if (imageState.enhanced) {
                    handleEnhance();
                  }
                }}
                disabled={processingState.isProcessing}
              />
            </div>

            {processingState.error && (
                <div className="absolute bottom-full mb-4 px-4 py-2 bg-red-900/80 text-red-100 rounded-lg text-sm border border-red-500/30 backdrop-blur-md">
                  {processingState.error}
                </div>
            )}
          </div>
        </div>
      );
    }

    // CHECK FOR FEATURE LANDING PAGES (Case-insensitive check)
    const normalizedPage = currentPage.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(FEATURE_LANDING_PAGES, normalizedPage)) {
      const config = FEATURE_LANDING_PAGES[normalizedPage];
      return (
        <FeatureLandingPage 
          config={config} 
          onNavigate={handleNavigate}
          onStartEnhancing={handleChangePhotoClick}
        />
      );
    }

    // Static Pages Wrapper
    const PageWrapper = ({ children, title }: { children: React.ReactNode, title?: string }) => (
       <div id="page-container" className="h-full overflow-y-auto bg-gray-950 text-white scroll-smooth">
         <SEOHelper title={title} />
         <SchemaMarkup />
         <Header onNavigate={handleNavigate} />
         {children}
         <Footer onNavigate={handleNavigate} />
       </div>
    );

    if (currentPage === 'privacy') return <PageWrapper title="Privacy Policy"><PrivacyPolicy /></PageWrapper>;
    if (currentPage === 'terms') return <PageWrapper title="Terms of Service"><TermsOfService /></PageWrapper>;
    if (currentPage === 'disclaimer') return <PageWrapper title="Disclaimer"><Disclaimer /></PageWrapper>;
    if (currentPage === 'cookies') return <PageWrapper title="Cookie Policy"><CookiePolicy /></PageWrapper>;
    if (currentPage === 'about') return <PageWrapper title="About Remini"><AboutUs /></PageWrapper>;
    if (currentPage === 'contact') return <PageWrapper title="Contact Us"><ContactUs /></PageWrapper>;
    if (currentPage.startsWith('blog')) {
       const postId = currentPage.split('/')[1];
       // Blog component handles its own specific SEO if postId is present
       return (
         <div id="page-container" className="h-full overflow-y-auto bg-gray-950 text-white scroll-smooth">
           <SEOHelper postId={postId} title={!postId ? "Blog - Remini" : undefined} />
           <SchemaMarkup />
           <Header onNavigate={handleNavigate} />
           <Blog onNavigate={handleNavigate} currentPostId={postId} />
           <Footer onNavigate={handleNavigate} />
         </div>
       );
    }

    // Default: Home Landing Page
    return (
      <div 
        id="landing-page-container"
        className="h-full overflow-y-auto bg-gray-950 text-white selection:bg-brand-500/30 scroll-smooth perspective-1px overflow-x-hidden"
      >
        <SEOHelper />
        <SchemaMarkup />
        <Header onNavigate={handleNavigate} />
        
        {/* HERO SECTION */}
        <main className="relative pt-28 pb-20 md:pt-48 md:pb-32 px-6">
           {/* Animated 3D Background Elements */}
           <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-20">
              <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-brand-900/20 blur-[100px] rounded-full animate-float opacity-60"></div>
              <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-purple-900/20 blur-[120px] rounded-full animate-float-delayed opacity-50"></div>
           </div>
           
           <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>

           <div className="w-[90%] max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              
              {/* Left Column: Text */}
              <div className="text-center lg:text-left space-y-6 md:space-y-8 z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-900/50 border border-brand-500/30 text-brand-300 text-xs md:text-sm font-medium backdrop-blur-md shadow-[0_0_15px_rgba(139,92,246,0.2)] animate-fade-in-up">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                  </span>
                  New: Next-Gen AI Model
                </div>
                
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.05] drop-shadow-2xl">
                  Restore <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-purple-300 to-pink-400 animate-gradient-x">
                    Memories.
                  </span>
                </h1>
                
                <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed drop-shadow-sm">
                  Turn old, blurry, or low-quality photos into high-definition masterpieces. 
                  <span className="text-gray-200"> Professional grade restoration</span> powered by next-gen AI.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                   <div className="flex -space-x-4 hover:space-x-1 transition-all duration-300">
                     {[1,2,3,4].map(i => (
                       <div key={i} className="w-12 h-12 rounded-full border-4 border-gray-950 bg-gray-800 flex items-center justify-center text-xs text-gray-400 shadow-lg relative z-0 hover:z-10 hover:scale-110 transition-transform">
                         <Icon name="UserRound" size={16} />
                       </div>
                     ))}
                   </div>
                   <div className="text-sm text-gray-400 font-medium">
                     Trusted by <span className="text-white font-bold text-lg">10,000+</span> users
                   </div>
                </div>
              </div>

              {/* Right Column: 3D Uploader - Made Smaller and Centered */}
              <div className="relative mt-8 lg:mt-0 perspective-1000">
                {/* Floating Icons Behind */}
                <div className="absolute -top-12 -right-8 animate-float-slow z-0 text-brand-500/30 transform rotate-12">
                   <Icon name="Sparkles" size={80} />
                </div>
                <div className="absolute -bottom-10 -left-12 animate-float-delayed z-0 text-purple-500/30 transform -rotate-12">
                   <Icon name="Wand2" size={100} />
                </div>

                <div className="max-w-[350px] mx-auto">
                    <TiltCard className="z-10 relative">
                      <div className="relative bg-gray-900/40 backdrop-blur-xl border border-white/10 p-3 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                         <ImageUploader onImageSelected={handleImageSelected} />
                         
                         {/* Floating Badge on Uploader */}
                         <div className="absolute -right-4 top-10 bg-gradient-to-br from-green-500 to-emerald-700 text-white px-4 py-2 rounded-xl shadow-xl border border-white/20 transform rotate-6 translate-z-10 animate-pulse-slow flex items-center gap-2">
                            <Icon name="Check" size={16} /> 
                            <span className="font-bold text-sm">Free</span>
                         </div>
                      </div>
                    </TiltCard>
                </div>
              </div>
           </div>

           {/* Scroll Indicator */}
           <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
              <span className="text-xs uppercase tracking-widest">Scroll</span>
              <Icon name="ChevronDown" size={20} />
           </div>
        </main>

        <Showcase />
        <SEOContent />
        <Features />
        <Footer onNavigate={handleNavigate} />
        
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          @keyframes float-delayed {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }
          @keyframes float-slow {
             0%, 100% { transform: translateY(0px) rotate(12deg); }
             50% { transform: translateY(-30px) rotate(12deg); }
          }
          .animate-float { animation: float 6s ease-in-out infinite; }
          .animate-float-delayed { animation: float-delayed 8s ease-in-out infinite; }
          .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
          .animate-pulse-slow { animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        `}</style>
      </div>
    );
  };

  return (
    <>
      <input 
        type="file" 
        ref={changePhotoInputRef}
        onChange={handleChangePhotoFile}
        className="hidden"
        accept="image/png, image/jpeg, image/jpg, image/webp"
      />
      {renderContent()}
    </>
  );
};

export default App;
