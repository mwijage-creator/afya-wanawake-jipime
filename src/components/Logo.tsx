import React from 'react';

export const Logo: React.FC<{ className?: string, onClick?: () => void }> = ({ className = "", onClick }) => {
  return (
    <div className={`flex flex-col leading-none ${className}`} onClick={onClick}>
      <span className="text-2xl md:text-3xl font-black text-[#E91E63] tracking-tighter">
        AFYAPINK
      </span>
      <span className="text-[10px] md:text-xs font-bold text-[#222222] tracking-widest uppercase opacity-70 mt-0.5">
        Afya Ya Mwanamke Kamili
      </span>
    </div>
  );
};