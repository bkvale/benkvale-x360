import React from 'react';
import { clsx } from 'clsx';

interface RetroPanelProps {
  children: React.ReactNode;
  title?: string;
  accent?: 'blue' | 'pink' | 'green';
  className?: string;
}

export default function RetroPanel({ children, title, accent = 'blue', className }: RetroPanelProps) {
  const borderColors = {
    blue: 'border-neon-blue/30',
    pink: 'border-neon-pink/30',
    green: 'border-neon-green/30',
  };

  const textColors = {
    blue: 'text-neon-blue',
    pink: 'text-neon-pink',
    green: 'text-neon-green',
  };

  return (
    <div className={clsx(
      "relative bg-asphalt-light/80 backdrop-blur-sm border rounded-xl overflow-hidden group transition-all duration-300 hover:border-opacity-60",
      borderColors[accent],
      className
    )}>
      <div className={clsx("absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 rounded-tl-md z-10", borderColors[accent].replace('/30', ''))} />
      
      <div className={clsx("absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 rounded-br-md z-10", borderColors[accent].replace('/30', ''))} />

      {title && (
        <div className="absolute top-0 right-0 px-4 py-1 bg-asphalt border-b border-l border-white/10 rounded-bl-xl z-20">
          <span className={clsx("font-tech text-xs uppercase tracking-widest font-bold", textColors[accent])}>
            {title} // SYS_READY
          </span>
        </div>
      )}

      <div className="p-6 md:p-8 relative z-0">
        {children}
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />
    </div>
  );
}
