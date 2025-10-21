import React from 'react';
import { respectsReducedMotion } from '@/utils/accessibility';
import { useIsClient } from '@/hooks/useIsClient';

interface DiwaliDecorationsProps {
  className?: string;
  enableAnimations?: boolean;
}

export default function DiwaliDecorations({ 
  className = '', 
  enableAnimations = true 
}: DiwaliDecorationsProps) {
  const isClient = useIsClient();
  const reducedMotion = isClient ? respectsReducedMotion() : false;
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`} aria-hidden="true">
      {/* Animated background gradient overlay */}
      <div 
        className="absolute inset-0 opacity-70"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255, 215, 0, 0.1) 0%, rgba(255, 107, 53, 0.08) 25%, rgba(220, 20, 60, 0.06) 50%, transparent 70%)',
        }}
      />
      
      {/* Core decorative spinning elements */}
      <div 
        className={`absolute top-1/4 left-1/4 w-32 h-32 border border-diwali-gold/20 rounded-full opacity-30 hover:opacity-60 hover:border-diwali-gold/40 hover:scale-110 transition-all duration-500 ease-out cursor-pointer ${
          enableAnimations && !reducedMotion ? 'animate-spin' : ''
        }`}
        style={{ 
          animationDuration: enableAnimations && !reducedMotion ? '20s' : 'none',
          animationPlayState: reducedMotion ? 'paused' : 'running'
        }} 
      />
      <div 
        className={`absolute bottom-1/4 right-1/4 w-24 h-24 border border-diwali-orange/20 rounded-full opacity-25 hover:opacity-50 hover:border-diwali-orange/40 hover:scale-110 transition-all duration-500 ease-out cursor-pointer ${
          enableAnimations && !reducedMotion ? 'animate-spin' : ''
        }`}
        style={{ 
          animationDuration: enableAnimations && !reducedMotion ? '25s' : 'none',
          animationDirection: enableAnimations && !reducedMotion ? 'reverse' : 'normal',
          animationPlayState: reducedMotion ? 'paused' : 'running'
        }} 
      />
      
      {/* Corner decorative elements */}
      <div className="absolute top-6 left-6 w-6 h-6 border-l-2 border-t-2 border-diwali-gold/40 hover:border-diwali-gold/80 hover:scale-125 hover:rotate-12 transition-all duration-300 ease-out cursor-pointer" />
      <div className="absolute top-6 right-6 w-6 h-6 border-r-2 border-t-2 border-diwali-gold/40 hover:border-diwali-gold/80 hover:scale-125 hover:-rotate-12 transition-all duration-300 ease-out cursor-pointer" />
      <div className="absolute bottom-6 left-6 w-6 h-6 border-l-2 border-b-2 border-diwali-gold/40 hover:border-diwali-gold/80 hover:scale-125 hover:-rotate-12 transition-all duration-300 ease-out cursor-pointer" />
      <div className="absolute bottom-6 right-6 w-6 h-6 border-r-2 border-b-2 border-diwali-gold/40 hover:border-diwali-gold/80 hover:scale-125 hover:rotate-12 transition-all duration-300 ease-out cursor-pointer" />
      
      {/* Traditional cultural elements */}
      {/* Lotus petals floating */}
      <div className="absolute top-1/4 left-1/6 w-4 h-4 opacity-20">
        <div className={`w-full h-full bg-gradient-to-br from-diwali-gold to-diwali-orange rounded-full ${enableAnimations && !reducedMotion ? 'animate-float-1' : ''}`} 
             style={{ 
               clipPath: 'ellipse(70% 100% at 50% 100%)',
               animationPlayState: reducedMotion ? 'paused' : 'running'
             }} />
      </div>
      
      <div className="absolute top-3/4 right-1/6 w-3 h-3 opacity-25">
        <div className={`w-full h-full bg-gradient-to-br from-diwali-red to-diwali-orange rounded-full ${enableAnimations && !reducedMotion ? 'animate-float-2' : ''}`} 
             style={{ 
               clipPath: 'ellipse(70% 100% at 50% 100%)',
               animationPlayState: reducedMotion ? 'paused' : 'running'
             }} />
      </div>
      
      {/* Geometric rangoli elements */}
      <div className="absolute top-1/2 left-1/8 w-8 h-8 opacity-10">
        <div className={`relative w-full h-full ${enableAnimations && !reducedMotion ? 'animate-rotate' : ''}`}
             style={{ animationPlayState: reducedMotion ? 'paused' : 'running' }}>
          <div className="absolute inset-0 border-2 border-diwali-gold" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
          <div className="absolute inset-2 border border-diwali-orange" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
        </div>
      </div>
      
      <div className="absolute top-1/2 right-1/8 w-8 h-8 opacity-10">
        <div className={`relative w-full h-full ${enableAnimations && !reducedMotion ? 'animate-rotate' : ''}`} 
             style={{ 
               animationDirection: 'reverse', 
               animationDuration: '25s',
               animationPlayState: reducedMotion ? 'paused' : 'running'
             }}>
          <div className="absolute inset-0 border-2 border-diwali-red" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
          <div className="absolute inset-2 border border-diwali-gold" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
        </div>
      </div>
      
      {/* Subtle Om symbols */}
      <div className={`hidden lg:block absolute top-1/6 right-1/4 text-2xl text-diwali-gold opacity-10 font-bold ${enableAnimations && !reducedMotion ? 'animate-pulse' : ''}`}
           style={{ animationPlayState: reducedMotion ? 'paused' : 'running' }}>
        ॐ
      </div>
      
      <div className={`hidden lg:block absolute bottom-1/6 left-1/4 text-2xl text-diwali-orange opacity-10 font-bold ${enableAnimations && !reducedMotion ? 'animate-pulse' : ''}`}
           style={{ 
             animationDelay: '1s',
             animationPlayState: reducedMotion ? 'paused' : 'running'
           }}>
        ॐ
      </div>
    </div>
  );
}