'use client';

import React, { lazy, Suspense, useState, useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';

// Lazy load the ParticleEffect component
const ParticleEffect = lazy(() => import('./ParticleEffect'));

interface LazyParticleEffectProps {
  particleCount?: number;
  className?: string;
  delay?: number; // Delay before loading particles
}

export default function LazyParticleEffect({ 
  particleCount = 20, 
  className = '',
  delay = 1000 // Default 1 second delay
}: LazyParticleEffectProps) {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    // Delay loading of particles to prioritize main content
    const timer = setTimeout(() => {
      setShouldLoad(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  // Don't render anything if not ready to load
  if (!shouldLoad) {
    return null;
  }

  return (
    <Suspense 
      fallback={
        <div className="absolute inset-0 flex items-center justify-center">
          <LoadingSpinner size="sm" className="opacity-30" />
        </div>
      }
    >
      <ParticleEffect particleCount={particleCount} className={className} />
    </Suspense>
  );
}