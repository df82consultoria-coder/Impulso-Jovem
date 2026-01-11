
import React, { useState, useEffect } from 'react';

interface TypewriterTooltipProps {
  text: string;
  children: React.ReactNode;
}

const TypewriterTooltip: React.FC<TypewriterTooltipProps> = ({ text, children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let interval: number;
    if (isVisible) {
      setDisplayedText("");
      let i = 0;
      interval = window.setInterval(() => {
        setDisplayedText(text.slice(0, i + 1));
        i++;
        if (i >= text.length) {
          clearInterval(interval);
        }
      }, 15);
    } else {
      setDisplayedText("");
    }
    return () => clearInterval(interval);
  }, [isVisible, text]);

  return (
    <div 
      className="relative inline-block w-full"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onClick={() => setIsVisible(!isVisible)}
    >
      {children}
      {isVisible && (
        <div className="absolute z-[1000] top-full left-1/2 -translate-x-1/2 mt-3 px-4 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-bold uppercase tracking-widest rounded-2xl border border-indigo-500/30 shadow-2xl pointer-events-none min-w-[160px] max-w-[240px] md:max-w-[280px] whitespace-normal leading-relaxed backdrop-blur-md animate-in fade-in slide-in-from-top-2">
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900 dark:bg-white border-t border-l border-indigo-500/30 rotate-45"></div>
          <span className="font-sans leading-tight block">{displayedText}</span>
          <span className="animate-pulse ml-0.5 opacity-50">_</span>
        </div>
      )}
    </div>
  );
};

export default TypewriterTooltip;
