import React, { useRef, useEffect } from 'react';
import { ENHANCEMENT_OPTIONS } from '../constants';
import { EnhancementMode } from '../types';
import { Icon } from './Icon';

interface ModeSelectorProps {
  selectedMode: EnhancementMode;
  onSelectMode: (mode: EnhancementMode) => void;
  disabled?: boolean;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ selectedMode, onSelectMode, disabled }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to active item
  useEffect(() => {
    if (scrollContainerRef.current) {
      const activeEl = scrollContainerRef.current.querySelector('[data-active="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [selectedMode]);

  return (
    <div className="w-full relative group">
      {/* Gradient Fade Masks */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

      <div 
        ref={scrollContainerRef}
        className="flex overflow-x-auto gap-3 px-4 py-2 scrollbar-hide snap-x"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {ENHANCEMENT_OPTIONS.map((option) => {
          const isSelected = selectedMode === option.mode;
          return (
            <button
              key={option.id}
              data-active={isSelected}
              onClick={() => onSelectMode(option.mode)}
              disabled={disabled}
              className={`
                snap-center shrink-0 flex flex-col items-center justify-center p-2 rounded-2xl border transition-all duration-300
                w-24 h-24
                ${isSelected 
                  ? 'bg-brand-600 border-brand-500 shadow-[0_0_20px_rgba(124,58,237,0.3)] scale-105' 
                  : 'bg-gray-900/60 border-gray-800 hover:bg-gray-800 hover:border-gray-600'}
                ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              <div className={`
                p-2 rounded-full mb-1 transition-colors
                ${isSelected ? 'bg-white/20 text-white' : 'bg-gray-800 text-gray-400 group-hover:text-white'}
              `}>
                <Icon name={option.icon} size={20} />
              </div>
              
              <div className="text-center w-full">
                <div className={`text-[10px] font-bold leading-tight px-1 line-clamp-2 ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                  {option.mode}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};