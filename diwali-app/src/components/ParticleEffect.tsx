import React, { useMemo, useEffect, useRef } from 'react';
import { respectsReducedMotion } from '@/utils/accessibility';
import { useIsClient } from '@/hooks/useIsClient';

interface ParticleEffectProps {
  particleCount?: number;
  className?: string;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  animationType: number;
  delay: number;
  duration: number;
}

export default function ParticleEffect({ 
  particleCount = 20, 
  className = '' 
}: ParticleEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isClient = useIsClient();
  const reducedMotion = isClient ? respectsReducedMotion() : false;
  
  // Reduce particle count for reduced motion preference
  const effectiveParticleCount = reducedMotion ? Math.min(particleCount, 5) : particleCount;

  // Generate particles with random properties - memoized for performance
  const particles = useMemo<Particle[]>(() => {
    const colors = ['#FFD700', '#FF6B35', '#DC143C'];
    
    return Array.from({ length: effectiveParticleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1, // 1-4px
      color: colors[Math.floor(Math.random() * colors.length)],
      animationType: (i % 3) + 1,
      delay: reducedMotion ? 0 : Math.random() * 4,
      duration: reducedMotion ? 0.1 : 4 + Math.random() * 3, // 4-7 seconds or instant
    }));
  }, [effectiveParticleCount, reducedMotion]);

  // Optimize performance by setting will-change only when needed
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Set will-change for initial animation
    container.style.willChange = 'transform, opacity';

    // Remove will-change after animations settle
    const timer = setTimeout(() => {
      if (container) {
        container.style.willChange = 'auto';
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden pointer-events-none hover:brightness-110 transition-all duration-500 ${className}`}
      role="img"
      aria-label={`Decorative floating particles for Diwali celebration. ${effectiveParticleCount} golden and orange particles floating across the screen.`}
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute rounded-full ${reducedMotion ? 'opacity-40' : `animate-float-${particle.animationType} opacity-60`} hover:opacity-90 hover:scale-150 transition-all duration-300 pointer-events-auto cursor-pointer focus:outline-none focus-visible:outline-2 focus-visible:outline-diwali-gold focus-visible:outline-offset-2`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}40`,
            animationPlayState: reducedMotion ? 'paused' : 'running',
          }}
          aria-hidden="true"
          role="presentation"
          tabIndex={-1}
        />
      ))}
      
      {/* Additional sparkle effects */}
      {!reducedMotion && Array.from({ length: 8 }, (_, i) => (
        <div
          key={`sparkle-${i}`}
          className="absolute animate-pulse opacity-40"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
          aria-hidden="true"
          role="presentation"
        >
          <div className="relative w-2 h-2">
            <div className="absolute inset-0 bg-diwali-gold rounded-full" />
            <div className="absolute top-1/2 left-1/2 w-4 h-0.5 bg-diwali-gold transform -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute top-1/2 left-1/2 w-0.5 h-4 bg-diwali-gold transform -translate-x-1/2 -translate-y-1/2" />
          </div>
        </div>
      ))}
      
      {/* Static sparkles for reduced motion */}
      {reducedMotion && Array.from({ length: 4 }, (_, i) => (
        <div
          key={`static-sparkle-${i}`}
          className="absolute opacity-30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          aria-hidden="true"
          role="presentation"
        >
          <div className="relative w-1 h-1">
            <div className="absolute inset-0 bg-diwali-gold rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}