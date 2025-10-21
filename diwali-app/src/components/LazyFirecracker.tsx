'use client';

import React, { lazy, Suspense, useState, useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';

// Lazy load the Firecracker component
const Firecracker = lazy(() => import('./Firecracker'));

interface LazyFirecrackerProps {
  className?: string;
  delay?: number; // Delay before loading firecracker
  onCelebrationStart?: () => void; // Callback when celebration starts
}

export default function LazyFirecracker({ 
  className = '',
  delay = 2000, // Default 2 second delay for interactive element
  onCelebrationStart
}: LazyFirecrackerProps) {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    // Delay loading of interactive firecracker to prioritize main content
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
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <LoadingSpinner size="md" className="opacity-50" />
        </div>
      }
    >
      <Firecracker className={className} onCelebrationStart={onCelebrationStart} />
    </Suspense>
  );
}