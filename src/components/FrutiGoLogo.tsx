import React from "react";

interface FrutiGoLogoProps {
  className?: string;
  customUrl?: string | null;
}

export const FrutiGoLogo: React.FC<FrutiGoLogoProps> = ({ 
  className = "w-12 h-12", 
  customUrl 
}) => {
  return (
    <img 
      src={customUrl || "/logo.png"} 
      alt="Fruti Go - Logo Oficial" 
      className={`select-none shrink-0 object-contain drop-shadow-sm transition-transform hover:scale-105 ${className}`} 
    />
  );
};

export default FrutiGoLogo;
