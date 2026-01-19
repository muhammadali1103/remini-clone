import React from 'react';
import { 
  Wand2, UserRound, History, Maximize, Camera, Moon, Smartphone, 
  Upload, X, Download, AlertCircle, Sparkles, SlidersHorizontal, ArrowRight, Loader2, Menu,
  Home, ImagePlus, Check, ChevronDown, ChevronUp, FileUp, Cpu, ImageDown, ShieldCheck, Zap, HelpCircle,
  Eraser, Palette, Mountain, Gauge, Activity, Star,
  Lock, Settings, FileText, Plus, Trash2, Edit, LogOut, Save, LayoutDashboard, Globe,
  Bold, Italic, List, Type, Link, Image as ImageIcon
} from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({ name, className, size = 24 }) => {
  const icons: Record<string, React.ElementType> = {
    Wand2, UserRound, History, Maximize, Camera, Moon, Smartphone,
    Upload, X, Download, AlertCircle, Sparkles, SlidersHorizontal, ArrowRight, Loader2, Menu,
    Home, ImagePlus, Check, ChevronDown, ChevronUp, FileUp, Cpu, ImageDown, ShieldCheck, Zap, HelpCircle,
    Eraser, Palette, Mountain, Gauge, Activity, Star,
    Lock, Settings, FileText, Plus, Trash2, Edit, LogOut, Save, LayoutDashboard, Globe,
    Bold, Italic, List, Type, Link, Image: ImageIcon
  };

  const IconComponent = icons[name];
  
  if (!IconComponent) return null;
  return <IconComponent className={className} size={size} />;
};