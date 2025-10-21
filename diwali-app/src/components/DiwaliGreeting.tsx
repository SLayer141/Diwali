import React, { useEffect, useRef } from 'react';
import { announceToScreenReader, respectsReducedMotion } from '@/utils/accessibility';
import { useIsClient } from '@/hooks/useIsClient';

interface DiwaliGreetingProps {
  className?: string;
}

export default function DiwaliGreeting({ className = '' }: DiwaliGreetingProps) {
  const greetingRef = useRef<HTMLElement>(null);
  const isClient = useIsClient();
  const reducedMotion = isClient ? respectsReducedMotion() : false;

  useEffect(() => {
    // Announce the greeting to screen readers after animations complete
    const timer = setTimeout(() => {
      announceToScreenReader(
        'Happy Diwali! Welcome to our Festival of Lights celebration. This page contains animated decorative elements and an interactive firecracker.',
        'polite'
      );
    }, reducedMotion ? 100 : 2000);

    return () => clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <header 
      ref={greetingRef}
      className={`text-center relative ${className}`}
      role="banner"
      aria-label="Diwali celebration greeting"
    >
      <h1 
        className="text-5xl md:text-8xl font-bold mb-8 animate-text-reveal relative cursor-default hover:brightness-110 transition-all duration-500 ease-out focus:outline-none focus-visible:outline-4 focus-visible:outline-diwali-gold focus-visible:outline-offset-4"
        style={{
          fontSize: 'clamp(3rem, 5vw, 8rem)',
          lineHeight: '1.1',
          background: 'linear-gradient(135deg, #FFD700 0%, #FF6B35 25%, #DC143C 50%, #FFD700 75%, #FF6B35 100%)',
          backgroundSize: '300% 300%',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: 'transparent',
          animation: reducedMotion ? 'none' : 'gradientShift 4s ease-in-out infinite, textReveal 0.8s ease-out forwards',
          textShadow: '0 0 30px rgba(255, 215, 0, 0.3)',
          filter: 'drop-shadow(0 0 20px rgba(255, 107, 53, 0.4))',
          transformOrigin: 'center center'
        }}
        aria-label="Happy Diwali - Festival of Lights celebration"
        tabIndex={0}
      >
        <span 
          className="inline-block hover:scale-105 transition-all duration-300 ease-out" 
          style={{ 
            animationDelay: reducedMotion ? '0s' : '0.2s',
            transformOrigin: 'center center',
            transform: reducedMotion ? 'none' : undefined
          }}
          aria-hidden="false"
        >
          Happy
        </span>
        {' '}
        <span 
          className="inline-block hover:scale-105 transition-all duration-300 ease-out" 
          style={{ 
            animationDelay: reducedMotion ? '0s' : '0.4s',
            transformOrigin: 'center center',
            transform: reducedMotion ? 'none' : undefined
          }}
          aria-hidden="false"
        >
          Diwali
        </span>
      </h1>
      
      <div className="space-y-4">
        <p 
          className="text-lg md:text-2xl font-medium animate-fade-in-delayed cursor-default hover:brightness-110 transition-all duration-300 ease-out focus:outline-none focus-visible:outline-2 focus-visible:outline-diwali-gold focus-visible:outline-offset-2"
          style={{
            animationDelay: reducedMotion ? '0s' : '0.8s',
            fontSize: 'clamp(1.125rem, 2vw, 2rem)',
            background: 'linear-gradient(45deg, #FFD700, #FF6B35)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
            opacity: reducedMotion ? 1 : undefined,
            transform: reducedMotion ? 'none' : undefined
          }}
          role="text"
          aria-label="Festival of Lights - subtitle for Diwali celebration"
          tabIndex={0}
        >
          Festival of Lights
        </p>
        
        <p 
          className="text-base md:text-xl text-white/90 font-light animate-fade-in-delayed cursor-default hover:text-white hover:brightness-110 transition-all duration-300 ease-out focus:outline-none focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          style={{
            animationDelay: reducedMotion ? '0s' : '1.2s',
            fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
            opacity: reducedMotion ? 1 : undefined,
            transform: reducedMotion ? 'none' : undefined
          }}
          role="text"
          aria-label="Diwali blessing: May the lights bring joy, prosperity, and happiness"
          tabIndex={0}
        >
          May the lights bring joy, prosperity, and happiness
        </p>
        
        <p 
          className="text-sm md:text-lg text-diwali-gold/80 font-light animate-fade-in-delayed animate-pulse cursor-default hover:text-diwali-gold hover:brightness-110 transition-all duration-300 ease-out focus:outline-none focus-visible:outline-2 focus-visible:outline-diwali-gold focus-visible:outline-offset-2"
          style={{
            animationDelay: reducedMotion ? '0s' : '1.6s',
            fontSize: 'clamp(0.875rem, 1.2vw, 1.125rem)',
            opacity: reducedMotion ? 1 : undefined,
            transform: reducedMotion ? 'none' : undefined,
            animationPlayState: reducedMotion ? 'paused' : 'running'
          }}
          role="text"
          aria-label="Interactive instruction: Click the rocket below to launch fireworks"
          tabIndex={0}
        >
          <span aria-label="rocket emoji">🚀</span> Click the rocket below to launch fireworks! <span aria-label="fireworks emoji">🎆</span>
        </p>
      </div>
      
      {/* Decorative divider */}
      <div 
        className="flex justify-center items-center mt-8 space-x-6 animate-fade-in-delayed hover:brightness-110 transition-all duration-300 ease-out cursor-default" 
        style={{ 
          animationDelay: reducedMotion ? '0s' : '2s',
          opacity: reducedMotion ? 1 : undefined,
          transform: reducedMotion ? 'none' : undefined
        }}
        role="separator"
        aria-label="Decorative divider"
        aria-hidden="true"
      >
        <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-diwali-gold to-transparent hover:via-diwali-orange transition-colors duration-300" />
        <div 
          className="w-3 h-3 bg-diwali-gold rounded-full animate-pulse hover:bg-diwali-orange hover:shadow-lg hover:shadow-diwali-orange/50 transition-all duration-300 ease-out cursor-pointer focus:outline-none focus-visible:outline-2 focus-visible:outline-diwali-gold focus-visible:outline-offset-2"
          style={{
            animationPlayState: reducedMotion ? 'paused' : 'running'
          }}
          role="button"
          tabIndex={0}
          aria-label="Decorative center dot - interactive element"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              announceToScreenReader('Decorative element activated', 'polite');
            }
          }}
        />
        <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-diwali-gold to-transparent hover:via-diwali-orange transition-colors duration-300" />
      </div>
      
      {/* Screen reader content */}
      <div 
        id="diwali-description" 
        className="sr-only"
        aria-live="polite"
        role="region"
        aria-label="Diwali celebration description"
      >
        Welcome to our Diwali celebration page. Diwali, also known as the Festival of Lights, is one of the most important festivals in Hindu culture, celebrating the victory of light over darkness and good over evil. This page contains animated decorative elements including floating particles and gradient text effects. Click the rocket firecracker at the bottom to launch it into the sky and see a special Diwali message from Kishan and Sonish.
      </div>
      
      {/* Additional accessibility information */}
      <div 
        id="accessibility-info" 
        className="sr-only"
        role="region"
        aria-label="Accessibility information"
      >
        This page respects your motion preferences. {reducedMotion ? 'Animations are reduced based on your system settings.' : 'Full animations are enabled.'} All interactive elements can be accessed using keyboard navigation with Tab, Enter, and Space keys.
      </div>
    </header>
  );
}