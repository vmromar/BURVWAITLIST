
import React from 'react';

const TopTicker: React.FC = () => {
  const text = "Nothing stops Us ★ Nothing stops Us ★ Nothing stops Us ★ Nothing stops Us ★ Nothing stops Us ★ ";
  
  return (
    <div className="bg-white text-black h-10 flex items-center overflow-hidden sticky top-0 z-50">
      <div className="ticker-animate flex whitespace-nowrap">
        <span className="font-black text-xs tracking-[0.6em] uppercase py-2">
          {text}{text}{text}{text}
        </span>
      </div>
    </div>
  );
};

export default TopTicker;
