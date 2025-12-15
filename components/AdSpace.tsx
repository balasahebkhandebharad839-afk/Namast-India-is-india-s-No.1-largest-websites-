import React from 'react';

interface AdSpaceProps {
  className?: string;
  label?: string;
  format?: 'horizontal' | 'rectangle' | 'vertical';
}

/**
 * AdSpace Component
 * 
 * To use your actual ads:
 * 1. Remove the placeholder div below.
 * 2. Paste your <ins> tag (for AdSense) or script/iframe (for Adsterra) inside the return.
 * 3. For AdSense, you may need to use a useEffect to trigger (window.adsbygoogle = window.adsbygoogle || []).push({});
 */
export const AdSpace: React.FC<AdSpaceProps> = ({ className = '', label = 'Advertisement', format = 'horizontal' }) => {
  
  // Helper to determine size for placeholder
  const getSizeClass = () => {
    switch(format) {
      case 'vertical': return 'w-[300px] h-[600px]';
      case 'rectangle': return 'w-[300px] h-[250px]';
      case 'horizontal': default: return 'w-full max-w-[728px] h-[90px]';
    }
  };

  return (
    <div className={`w-full my-12 flex flex-col items-center justify-center ${className}`}>
        {/* START: PASTE YOUR AD CODE HERE */}
        
        {/* Placeholder for visualization */}
        <div className={`bg-stone-100 border-2 border-dashed border-stone-300 rounded-lg p-4 flex items-center justify-center text-stone-400 text-sm font-medium ${getSizeClass()}`}>
            <div className="text-center">
                <span className="block uppercase tracking-widest text-[10px] mb-1 text-stone-500">Ad Space</span>
                <span className="text-stone-400 font-semibold">{label}</span>
            </div>
        </div>

        {/* END: PASTE YOUR AD CODE HERE */}
    </div>
  );
};