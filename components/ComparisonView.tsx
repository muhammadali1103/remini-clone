
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Icon } from './Icon';

interface ComparisonViewProps {
  original: string;
  enhanced: string;
  originalClass?: string;
  enhancedClass?: string;
  autoPlay?: boolean; // New prop to toggle auto-sweep animation
  priority?: boolean; // LCP Optimization: fetchPriority='high' and loading='eager'
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ 
  original, 
  enhanced,
  originalClass = '',
  enhancedClass = '',
  autoPlay = false,
  priority = false
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isResizing, setIsResizing] = useState(false);

  // Manual Interaction Logic
  const handleMove = useCallback((clientX: number) => {
    if (autoPlay || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const width = rect.width;
    const newPos = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPosition(newPos);
  }, [autoPlay]);

  const onMouseDown = () => !autoPlay && setIsResizing(true);
  const onTouchStart = () => !autoPlay && setIsResizing(true);

  const onMouseUp = () => setIsResizing(false);
  const onTouchEnd = () => setIsResizing(false);

  const onMouseMove = (e: React.MouseEvent) => {
    if (isResizing) handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (isResizing) {
       handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    if (!autoPlay) {
      document.addEventListener('mouseup', onMouseUp);
      document.addEventListener('touchend', onTouchEnd);
      return () => {
        document.removeEventListener('mouseup', onMouseUp);
        document.removeEventListener('touchend', onTouchEnd);
      };
    }
  }, [autoPlay]);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-full flex items-center justify-center overflow-hidden rounded-xl bg-gray-900 ${
        autoPlay ? 'cursor-default pointer-events-none' : 'cursor-ew-resize select-none touch-pan-y'
      }`}
      onMouseMove={autoPlay ? undefined : onMouseMove}
      onTouchMove={autoPlay ? undefined : onTouchMove}
      onMouseDown={(e) => {
        if (!autoPlay) {
          handleMove(e.clientX);
          setIsResizing(true);
        }
      }}
      onTouchStart={(e) => {
        if (!autoPlay) {
          handleMove(e.touches[0].clientX);
          setIsResizing(true);
        }
      }}
    >
      <style>{`
        @keyframes autoSweep {
          0%, 100% { --pos: 0%; }
          50% { --pos: 100%; }
        }
        .animate-sweep {
          animation: autoSweep 4s ease-in-out infinite;
        }
        @keyframes clipSweep {
          0%, 100% { clip-path: inset(0 0 0 0); } 
          
          0% { clip-path: inset(0 100% 0 0); } 
          50% { clip-path: inset(0 0 0 0); }
          100% { clip-path: inset(0 100% 0 0); }
        }
        @keyframes handleSweep {
          0% { left: 0%; } 
          50% { left: 100%; }
          100% { left: 0%; }
        }
      `}</style>

      {/* Background (Enhanced - revealed by slider) */}
      <img 
        src={enhanced} 
        alt="Enhanced" 
        className={`absolute inset-0 w-full h-full object-cover md:object-contain pointer-events-none select-none ${enhancedClass}`}
        draggable={false}
        loading={priority ? "eager" : "lazy"}
        // @ts-ignore
        fetchPriority={priority ? "high" : "auto"}
      />

      {/* Foreground (Original - clipped) */}
      <img 
        src={original} 
        alt="Original" 
        className={`absolute inset-0 w-full h-full object-cover md:object-contain pointer-events-none select-none ${originalClass}`}
        style={{ 
          clipPath: autoPlay ? undefined : `inset(0 ${100 - sliderPosition}% 0 0)`,
          animation: autoPlay ? 'clipSweep 5s ease-in-out infinite' : 'none'
        }}
        draggable={false}
        loading={priority ? "eager" : "lazy"}
        // @ts-ignore
        fetchPriority={priority ? "high" : "auto"}
      />

      {/* Labels */}
      <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white/90 text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-full border border-white/10 pointer-events-none shadow-lg z-20">
        Before
      </div>
      <div className="absolute top-4 right-4 bg-brand-600/80 backdrop-blur-md text-white text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-full border border-white/10 pointer-events-none shadow-lg z-20">
        After
      </div>

      {/* Slider Handle / Line */}
      <div 
        className={`absolute top-0 bottom-0 w-0.5 bg-white/80 z-10 shadow-[0_0_15px_rgba(0,0,0,0.5)] ${autoPlay ? '' : 'cursor-ew-resize'}`}
        style={{ 
          left: autoPlay ? undefined : `${sliderPosition}%`,
          animation: autoPlay ? 'handleSweep 5s ease-in-out infinite' : 'none'
        }}
      >
        {!autoPlay && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg text-brand-600 border-4 border-black/10">
             <Icon name="SlidersHorizontal" size={18} />
          </div>
        )}
      </div>
      
    </div>
  );
};
