import React, { useRef } from 'react';
import { Icon } from './Icon';

interface ImageUploaderProps {
  onImageSelected: (base64: string, mimeType: string) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      onImageSelected(result, file.type);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div 
      className="w-full max-w-sm md:max-w-md mx-auto aspect-square md:aspect-[4/5] max-h-[500px] border-2 border-dashed border-gray-700 rounded-3xl bg-gray-900/50 hover:bg-gray-900 transition-colors flex flex-col items-center justify-center cursor-pointer group relative overflow-hidden"
      onClick={() => fileInputRef.current?.click()}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
        accept="image/png, image/jpeg, image/jpg, image/webp"
      />
      
      <div className="relative z-10 flex flex-col items-center p-6 md:p-8 text-center space-y-4">
        <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-800 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ring-1 ring-gray-700 group-hover:ring-brand-500">
           <Icon name="Upload" className="text-gray-400 group-hover:text-brand-400" size={32} />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-semibold text-white mb-2">Upload a Photo</h3>
          <p className="text-gray-400 text-xs md:text-sm">Tap or drag & drop to enhance</p>
        </div>
        <div className="text-xs text-gray-600 mt-2 px-4 py-1 rounded-full bg-gray-800/50 border border-gray-700/50">
          JPG, PNG, WEBP
        </div>
      </div>

      {/* Decorative gradient blob */}
      <div className="absolute -bottom-20 -right-20 w-48 h-48 md:w-64 md:h-64 bg-brand-900/20 blur-3xl rounded-full pointer-events-none"></div>
    </div>
  );
};