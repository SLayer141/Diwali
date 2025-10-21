import React from 'react';
import { respectsReducedMotion } from '@/utils/accessibility';
import { useIsClient } from '@/hooks/useIsClient';

interface ResponsiveLayoutProps {
  children: React.ReactNode;
}

export default function ResponsiveLayout({ children }: ResponsiveLayoutProps) {
  const isClient = useIsClient();
  const reducedMotion = isClient ? respectsReducedMotion() : false;
  return (
    <div 
      className={`min-h-screen min-h-[100dvh] bg-gradient-to-br from-diwali-deep-blue via-diwali-dark-purple to-diwali-deep-blue relative overflow-hidden ${reducedMotion ? '' : 'animate-gradient-shift'} bg-[length:400%_400%]`}
      role="main"
      aria-label="Diwali celebration main content area"
    >
      {/* Enhanced background layers for depth */}
      <div 
        className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" 
        aria-hidden="true"
        role="presentation"
      />
      <div 
        className="absolute inset-0 bg-gradient-to-r from-diwali-dark-purple/20 via-transparent to-diwali-deep-blue/20" 
        aria-hidden="true"
        role="presentation"
      />
      
      {/* Subtle pattern overlay for texture */}
      <div 
        className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.1)_0%,transparent_50%)] bg-[length:100px_100px]" 
        aria-hidden="true"
        role="presentation"
      />
      
      {/* Main content container with mobile-first responsive design */}
      <div 
        className="relative z-10 flex items-center justify-center min-h-screen min-h-[100dvh]"
        role="region"
        aria-label="Main content region"
      >
        {/* Mobile-first container with progressive enhancement */}
        <div className="w-full px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-12 lg:px-12 lg:py-16">
          {/* Responsive content wrapper */}
          <div className="w-full max-w-sm mx-auto sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-5xl">
            {/* Content area with responsive spacing */}
            <div 
              className="text-center space-y-4 sm:space-y-6 md:space-y-8 lg:space-y-12"
              role="region"
              aria-label="Diwali greeting content"
            >
              {children}
            </div>
          </div>
        </div>
      </div>
      
      {/* Responsive decorative elements */}
      <div 
        className={`absolute top-4 left-4 w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-diwali-gold rounded-full ${reducedMotion ? 'opacity-30' : 'opacity-60 animate-float-1'}`}
        aria-hidden="true"
        role="presentation"
        style={{
          animationPlayState: reducedMotion ? 'paused' : 'running'
        }}
      />
      <div 
        className={`absolute top-1/4 right-8 w-1 h-1 sm:w-2 sm:h-2 md:w-3 md:h-3 bg-diwali-orange rounded-full ${reducedMotion ? 'opacity-20' : 'opacity-40 animate-float-2'}`}
        aria-hidden="true"
        role="presentation"
        style={{
          animationPlayState: reducedMotion ? 'paused' : 'running'
        }}
      />
      <div 
        className={`absolute bottom-1/4 left-8 w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 md:w-3.5 md:h-3.5 bg-diwali-red rounded-full ${reducedMotion ? 'opacity-25' : 'opacity-50 animate-float-3'}`}
        aria-hidden="true"
        role="presentation"
        style={{
          animationPlayState: reducedMotion ? 'paused' : 'running'
        }}
      />
      <div 
        className={`absolute bottom-8 right-4 w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-diwali-gold rounded-full ${reducedMotion ? 'opacity-15' : 'opacity-30 animate-float-1'}`}
        style={{ 
          animationDelay: reducedMotion ? '0s' : '1s',
          animationPlayState: reducedMotion ? 'paused' : 'running'
        }}
        aria-hidden="true"
        role="presentation"
      />
    </div>
  );
}