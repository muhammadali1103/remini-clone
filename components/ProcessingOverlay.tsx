import React from 'react';
import { Icon } from './Icon';

interface ProcessingOverlayProps {
  text?: string;
}

export const ProcessingOverlay: React.FC<ProcessingOverlayProps> = ({ text = "Enhancing..." }) => {
  return (
    <div className="absolute inset-0 z-50 bg-gray-950/80 backdrop-blur-sm flex flex-col items-center justify-center">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-brand-900 rounded-full"></div>
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-t-brand-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-brand-200">
           <Icon name="Sparkles" size={20} className="animate-pulse" />
        </div>
      </div>
      <p className="mt-4 text-brand-100 font-medium animate-pulse">{text}</p>
    </div>
  );
};
