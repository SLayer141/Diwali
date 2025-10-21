// Performance monitoring utilities

export interface PerformanceMetrics {
  loadTime: number;
  renderTime: number;
  interactionTime: number;
}

export class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: Partial<PerformanceMetrics> = {};

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  // Measure page load time
  measureLoadTime(): void {
    if (typeof window !== 'undefined' && 'performance' in window) {
      window.addEventListener('load', () => {
        const loadTime = performance.now();
        this.metrics.loadTime = loadTime;
        console.log(`Page load time: ${loadTime.toFixed(2)}ms`);
      });
    }
  }

  // Measure first contentful paint
  measureFCP(): void {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry) => {
            if (entry.name === 'first-contentful-paint') {
              console.log(`First Contentful Paint: ${entry.startTime.toFixed(2)}ms`);
            }
          });
        });
        observer.observe({ entryTypes: ['paint'] });
      } catch {
        console.warn('Performance Observer not supported');
      }
    }
  }

  // Measure largest contentful paint
  measureLCP(): void {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          console.log(`Largest Contentful Paint: ${lastEntry.startTime.toFixed(2)}ms`);
        });
        observer.observe({ entryTypes: ['largest-contentful-paint'] });
      } catch {
        console.warn('LCP measurement not supported');
      }
    }
  }

  // Measure cumulative layout shift
  measureCLS(): void {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      try {
        let clsValue = 0;
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry) => {
            const layoutShiftEntry = entry as PerformanceEntry & {
              hadRecentInput?: boolean;
              value?: number;
            };
            if (!layoutShiftEntry.hadRecentInput && layoutShiftEntry.value) {
              clsValue += layoutShiftEntry.value;
            }
          });
          console.log(`Cumulative Layout Shift: ${clsValue.toFixed(4)}`);
        });
        observer.observe({ entryTypes: ['layout-shift'] });
      } catch {
        console.warn('CLS measurement not supported');
      }
    }
  }

  // Measure first input delay
  measureFID(): void {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry) => {
            const fidEntry = entry as PerformanceEntry & {
              processingStart?: number;
            };
            if (fidEntry.processingStart && entry.startTime) {
              console.log(`First Input Delay: ${fidEntry.processingStart - entry.startTime}ms`);
            }
          });
        });
        observer.observe({ entryTypes: ['first-input'] });
      } catch {
        console.warn('FID measurement not supported');
      }
    }
  }

  // Initialize all performance measurements
  initializeMonitoring(): void {
    // Only run in browser environment and check for development mode safely
    if (typeof window !== 'undefined') {
      const isDevelopment = window.location.hostname === 'localhost' || 
                           window.location.hostname === '127.0.0.1' ||
                           window.location.hostname.includes('dev');
      
      if (isDevelopment) {
        this.measureLoadTime();
        this.measureFCP();
        this.measureLCP();
        this.measureCLS();
        this.measureFID();
      }
    }
  }

  // Get current metrics
  getMetrics(): Partial<PerformanceMetrics> {
    return { ...this.metrics };
  }
}

// Utility function to debounce expensive operations
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Utility function to throttle expensive operations
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Check if device has reduced motion preference
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Check if device is low-end based on hardware concurrency
export function isLowEndDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return navigator.hardwareConcurrency <= 2;
}

// Optimize animations based on device capabilities
export function getOptimizedAnimationConfig() {
  const isLowEnd = isLowEndDevice();
  const reducedMotion = prefersReducedMotion();

  return {
    particleCount: reducedMotion ? 0 : isLowEnd ? 10 : 20,
    animationDuration: isLowEnd ? 'slow' : 'normal',
    enableComplexAnimations: !reducedMotion && !isLowEnd,
  };
}