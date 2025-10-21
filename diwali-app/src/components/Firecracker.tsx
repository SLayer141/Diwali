'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { throttle, prefersReducedMotion, isLowEndDevice } from '@/utils/performance';

interface FirecrackerProps {
  className?: string;
  onCelebrationStart?: () => void;
}

interface RocketLaunch {
  id: number;
  startX: number;
  startY: number;
  timestamp: number;
}

export default function Firecracker({ onCelebrationStart }: FirecrackerProps) {
  const [rockets, setRockets] = useState<RocketLaunch[]>([]);
  const [showPermanentMessage, setShowPermanentMessage] = useState(false);
  const [isOptimized, setIsOptimized] = useState(false);

  // Check device capabilities on mount
  useEffect(() => {
    const shouldOptimize = prefersReducedMotion() || isLowEndDevice();
    setIsOptimized(shouldOptimize);
  }, []);

  // Throttled rocket launch to prevent performance issues
  const launchRocket = useCallback(() => {
    const throttledLaunch = throttle(() => {
    // Always launch from center of screen for consistent positioning
    const centerX = window.innerWidth / 2;
    
    const newRocket: RocketLaunch = {
      id: Date.now(),
      startX: centerX,
      startY: window.innerHeight - 100,
      timestamp: Date.now(),
    };

    setRockets(prev => [...prev, newRocket]);

    // Show permanent message after first rocket launch
    if (!showPermanentMessage) {
      // Call the callback to hide main greeting immediately when rocket launches
      if (onCelebrationStart) {
        onCelebrationStart();
      }
      
      setTimeout(() => {
        setShowPermanentMessage(true);
      }, 2500); // Show message slightly after rocket explodes for better timing
    }

    // Remove rocket after animation completes (but keep message)
      setTimeout(() => {
        setRockets(prev => prev.filter(rocket => rocket.id !== newRocket.id));
      }, isOptimized ? 1500 : 3000); // Shorter animations on low-end devices
    }, 1000); // Throttle to max 1 launch per second
    
    throttledLaunch();
  }, [showPermanentMessage, isOptimized, onCelebrationStart]);

  return (
    <>
      {/* "Light Me Up" text positioned separately */}
      <div 
        className="fixed bottom-32 left-0 right-0 flex justify-center z-50 animate-bounce"
        style={{
          animationDuration: '3s'
        }}
      >
        <div 
          className="transition-all duration-300 ease-out hover:scale-105 hover:shadow-2xl hover:shadow-diwali-gold/40"
          style={{
            background: 'rgba(0, 0, 0, 0.9)',
            backdropFilter: 'blur(8px)',
            padding: '16px 32px',
            borderRadius: '9999px',
            border: '2px solid #FFD700',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            whiteSpace: 'nowrap'
          }}
        >
          <span 
            className="transition-all duration-300 hover:text-diwali-orange"
            style={{
              color: '#FFD700',
              fontSize: '1.5rem',
              fontWeight: 'bold',
              textShadow: '0 0 10px rgba(255, 215, 0, 0.5)',
              animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
            }}
          >
            🔥 Light Me Up! 🔥
          </span>
        </div>
        {/* Arrow pointing to rocket */}
        {/* Arrow pointing to rocket */}
        <div 
          className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 transition-all duration-300 hover:scale-110"
          style={{
            width: 0,
            height: 0,
            borderLeft: '12px solid transparent',
            borderRight: '12px solid transparent',
            borderTop: '12px solid #FFD700',
            animation: 'bounce 1s infinite',
            filter: 'drop-shadow(0 0 4px rgba(255, 215, 0, 0.6))'
          }}
        />
      </div>

      {/* Rocket Firecracker positioned at bottom center */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div 
          className="cursor-pointer group transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-2 focus-visible:scale-110 focus-visible:-translate-y-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diwali-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:scale-95 active:translate-y-0"
          onClick={launchRocket}
          role="button"
          tabIndex={0}
          aria-label="Click to launch the rocket firecracker and see fireworks"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              launchRocket();
            }
          }}
        >
          {/* Rocket Body */}
          <div style={{ position: 'relative' }}>
            {/* Main rocket cylinder */}
            <div 
              className="transition-all duration-300 ease-out group-hover:shadow-2xl group-hover:shadow-diwali-gold/30 group-focus-visible:shadow-2xl group-focus-visible:shadow-diwali-gold/30"
              style={{
                width: '48px',
                height: '80px',
                background: 'linear-gradient(to top, #DC143C, #FF6B35, #FFD700)',
                borderRadius: '24px 24px 0 0',
                border: '2px solid rgba(255, 215, 0, 0.7)',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s ease-out',
              }}
            >
              {/* Rocket tip */}
              <div 
                className="transition-all duration-300 ease-out group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-diwali-gold/50 group-focus-visible:scale-110 group-focus-visible:shadow-lg group-focus-visible:shadow-diwali-gold/50"
                style={{
                  position: 'absolute',
                  top: '-8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '20px',
                  height: '20px',
                  background: '#FFD700',
                  borderRadius: '50%',
                  border: '1px solid #FF6B35'
                }}
              />
              
              {/* Rocket fins */}
              <div 
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  left: '-4px',
                  width: '12px',
                  height: '20px',
                  background: '#DC143C',
                  transform: 'rotate(12deg)',
                  borderRadius: '0 0 4px 4px'
                }}
              />
              <div 
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  right: '-4px',
                  width: '12px',
                  height: '20px',
                  background: '#DC143C',
                  transform: 'rotate(-12deg)',
                  borderRadius: '0 0 4px 4px'
                }}
              />
              
              {/* Sparkle effect on rocket */}
              <div 
                className="group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, transparent, rgba(255, 255, 255, 0.3), transparent)',
                  animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                  opacity: 0.7
                }}
              />
            </div>
            
            {/* Fuse */}
            <div 
              className="group-hover:animate-pulse group-focus-visible:animate-pulse transition-all duration-300"
              style={{
                position: 'absolute',
                top: '-32px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '4px',
                height: '24px',
                background: '#FF6B35',
                borderRadius: '2px',
                animation: 'flicker 2s ease-in-out infinite alternate',
                boxShadow: '0 0 8px rgba(255, 107, 53, 0.6)'
              }}
            />
          </div>
        </div>
      </div>

      {/* Rocket Launch Animations */}
      {rockets.map((rocket) => (
        <div key={rocket.id} className="fixed inset-0 pointer-events-none z-30">
          {/* Flying Rocket */}
          <div
            className="absolute w-6 h-12"
            style={{
              left: `${rocket.startX}px`,
              bottom: '2rem',
              transform: 'translateX(-50%)',
              animation: 'rocketLaunch 1.5s ease-out forwards',
            }}
          >
            {/* Rocket body during flight */}
            <div className="w-full h-full bg-gradient-to-t from-diwali-red via-diwali-orange to-diwali-gold rounded-t-full border border-diwali-gold/50">
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-diwali-gold rounded-full"></div>
            </div>
            
            {/* Rocket trail */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-2 h-8 bg-gradient-to-b from-diwali-orange via-diwali-red to-transparent animate-flicker"></div>
            
            {/* Sparks trailing behind */}
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className="absolute top-full left-1/2 w-1 h-1 bg-diwali-gold rounded-full animate-pulse"
                style={{
                  transform: `translate(-50%, ${i * 8}px)`,
                  animationDelay: `${i * 0.1}s`,
                  opacity: 1 - (i * 0.15),
                }}
              />
            ))}
          </div>
          
          {/* Sky Explosion */}
          <div
            className="absolute"
            style={{
              left: `${rocket.startX}px`,
              top: '10%',
              transform: 'translate(-50%, -50%)',
              animation: 'skyExplosion 1.5s ease-out 1.5s forwards',
            }}
          >
            {/* Central flash */}
            <div className="absolute inset-0 w-16 h-16 bg-white rounded-full animate-ping opacity-75"></div>
            
            {/* Colorful firework bursts */}
            {Array.from({ length: 24 }, (_, i) => (
              <div
                key={i}
                className="absolute w-4 h-4 rounded-full"
                style={{
                  background: ['#FFD700', '#FF6B35', '#DC143C', '#FF4500', '#FFA500', '#FFFFFF'][i % 6],
                  left: '50%',
                  top: '50%',
                  transform: `translate(-50%, -50%) rotate(${i * 15}deg)`,
                  animation: `fireworkBurst 2s ease-out forwards`,
                  animationDelay: `${1.5 + (i * 0.02)}s`,
                }}
              />
            ))}
          </div>
        </div>
      ))}

      {/* Permanent Greeting Message (appears after first rocket and stays) */}
      {showPermanentMessage && (
        <div 
          style={{
            position: 'fixed',
            top: '8%', // Moved up slightly to accommodate larger text
            left: '50%',
            transform: 'translateX(-50%)',
            pointerEvents: 'none',
            zIndex: 40,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: '16px', // Reduced padding slightly for mobile
            maxWidth: '95vw', // Increased from 90vw to 95vw for more space
            width: '100%',
          }}
        >
          {/* Celebration message - appears first with slow fade-in */}
          <div 
            className="animate-greeting-main"
            style={{
              fontSize: 'clamp(3rem, 8vw, 5rem)',
              fontWeight: 'bold',
              marginBottom: '1rem',
              background: 'linear-gradient(45deg, #FFD700, #FF6B35, #DC143C, #FFD700)',
              backgroundSize: '300% 300%',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent',
              animation: 'greetingMainReveal 2s ease-out forwards, gradientShift 4s ease-in-out infinite 2s',
              textShadow: '0 0 40px rgba(255, 215, 0, 0.6)',
              filter: 'drop-shadow(0 0 25px rgba(255, 107, 53, 0.7))',
              opacity: 0,
              transform: 'translateY(30px) scale(0.8)',
            }}
          >
            🎆 Celebration! 🎆
          </div>
          
          {/* Light up the sky text - appears second with delay */}
          <div 
            className="animate-greeting-subtitle"
            style={{
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              fontWeight: '600',
              marginBottom: '1rem',
              background: 'linear-gradient(45deg, #FFD700, #FF6B35)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent',
              textShadow: '0 0 20px rgba(255, 215, 0, 0.4)',
              animation: 'greetingSubtitleReveal 1.5s ease-out 1s forwards',
              opacity: 0,
              transform: 'translateY(20px) scale(0.9)',
            }}
          >
            Light Up the Sky!
          </div>
          
          {/* From Kishan & Sonish - appears third with delay */}
          <div 
            className="animate-greeting-from"
            style={{
              fontSize: 'clamp(1.5rem, 4vw, 2rem)', // Increased from 1.25rem to 1.5rem for mobile
              fontWeight: '600',
              color: '#FFD700',
              marginBottom: '1rem',
              textShadow: '0 0 15px rgba(255, 215, 0, 0.5)',
              animation: 'greetingFromReveal 1.2s ease-out 2s forwards',
              opacity: 0,
              transform: 'translateY(15px)',
            }}
          >
            From Kishan & Sonish
          </div>
          
          {/* Celebration message - appears last with delay */}
          <div 
            className="animate-greeting-blessing"
            style={{
              fontSize: 'clamp(1.25rem, 3vw, 1.5rem)',
              fontWeight: '500',
              color: 'rgba(255, 255, 255, 0.95)',
              maxWidth: '600px',
              lineHeight: '1.6',
              animation: 'greetingBlessingReveal 1s ease-out 3s forwards',
              opacity: 0,
              transform: 'translateY(10px)',
            }}
          >
            🚀 Thanks for lighting up our Diwali celebration! 🎇
          </div>
        </div>
      )}
    </>
  );
}