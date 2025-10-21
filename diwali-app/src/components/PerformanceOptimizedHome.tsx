'use client';

import React, { useEffect, useState } from 'react';
import { getOptimizedAnimationConfig, PerformanceMonitor } from '@/utils/performance';
import { useIsClient } from '@/hooks/useIsClient';
import ResponsiveLayout from './ResponsiveLayout';
import DiwaliGreeting from './DiwaliGreeting';
import LazyParticleEffect from './LazyParticleEffect';
import LazyFirecracker from './LazyFirecracker';
import DiwaliDecorations from './DiwaliDecorations';

export default function PerformanceOptimizedHome() {
  const isClient = useIsClient();
  const [animationConfig, setAnimationConfig] = useState({
    particleCount: 15,
    animationDuration: 'normal',
    enableComplexAnimations: true,
  });
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    if (!isClient) return;

    // Initialize performance monitoring
    const monitor = PerformanceMonitor.getInstance();
    monitor.initializeMonitoring();

    // Get optimized configuration based on device capabilities
    const config = getOptimizedAnimationConfig();
    setAnimationConfig(config);

    // Cleanup function
    return () => {
      // Any cleanup if needed
    };
  }, [isClient]);

  return (
    <ResponsiveLayout>
      {/* Main Diwali greeting - only show when celebration is not active */}
      {!showCelebration && (
        <DiwaliGreeting className="relative z-20" />
      )}

      {/* Conditionally render particle effects based on device capabilities */}
      {animationConfig.particleCount > 0 && (
        <LazyParticleEffect
          particleCount={animationConfig.particleCount}
          delay={animationConfig.enableComplexAnimations ? 800 : 1500}
          className="z-10"
        />
      )}

      {/* Diwali decorations - loaded immediately for visual structure */}
      <DiwaliDecorations
        enableAnimations={animationConfig.enableComplexAnimations}
        className="z-5"
      />

      {/* Lazy-loaded interactive firecracker - delayed for progressive enhancement */}
      <LazyFirecracker
        delay={animationConfig.enableComplexAnimations ? 1500 : 3000}
        className="z-30"
        onCelebrationStart={() => setShowCelebration(true)}
      />
    </ResponsiveLayout>
  );
}