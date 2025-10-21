'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { 
  initializeBrowserCompatibility, 
  detectBrowser, 
  getCompatibilityConfig,
  type BrowserInfo,
  type CompatibilityConfig 
} from '@/utils/browserCompatibility';
import { 
  runCrossBrowserTests, 
  logTestResults, 
  saveTestResults,
  type CrossBrowserTestReport 
} from '@/utils/crossBrowserTesting';

interface BrowserCompatibilityContextType {
  browserInfo: BrowserInfo | null;
  compatibilityConfig: CompatibilityConfig | null;
  testReport: CrossBrowserTestReport | null;
  isInitialized: boolean;
  runTests: () => Promise<void>;
}

const BrowserCompatibilityContext = createContext<BrowserCompatibilityContextType>({
  browserInfo: null,
  compatibilityConfig: null,
  testReport: null,
  isInitialized: false,
  runTests: async () => {}
});

export const useBrowserCompatibility = () => {
  const context = useContext(BrowserCompatibilityContext);
  if (!context) {
    throw new Error('useBrowserCompatibility must be used within a BrowserCompatibilityProvider');
  }
  return context;
};

interface BrowserCompatibilityProviderProps {
  children: ReactNode;
  enableTesting?: boolean;
  enableLogging?: boolean;
}

export default function BrowserCompatibilityProvider({ 
  children, 
  enableTesting = true,
  enableLogging = process.env.NODE_ENV === 'development'
}: BrowserCompatibilityProviderProps) {
  const [browserInfo, setBrowserInfo] = useState<BrowserInfo | null>(null);
  const [compatibilityConfig, setCompatibilityConfig] = useState<CompatibilityConfig | null>(null);
  const [testReport, setTestReport] = useState<CrossBrowserTestReport | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const runTests = React.useCallback(async () => {
    if (!enableTesting) return;
    
    try {
      const report = await runCrossBrowserTests();
      setTestReport(report);
      
      if (enableLogging) {
        logTestResults(report);
      }
      
      // Save results for debugging
      saveTestResults(report);
      
      // Apply any additional compatibility fixes based on test results
      applyTestBasedFixes(report);
      
    } catch (error) {
      console.error('Failed to run cross-browser tests:', error);
    }
  }, [enableTesting, enableLogging]);

  const applyTestBasedFixes = (report: CrossBrowserTestReport) => {
    const documentElement = document.documentElement;
    
    // Apply classes based on test results
    report.testSuites.forEach(suite => {
      suite.tests.forEach(test => {
        if (!test.passed) {
          const className = `no-${test.name.toLowerCase().replace(/\s+/g, '-')}`;
          documentElement.classList.add(className);
        }
      });
    });
    
    // Apply performance-based optimizations
    if (report.browserInfo.performanceLevel === 'low') {
      documentElement.classList.add('performance-optimized');
      
      // Disable expensive animations
      const style = document.createElement('style');
      style.textContent = `
        .performance-optimized * {
          animation-duration: 0.1s !important;
          transition-duration: 0.1s !important;
        }
        .performance-optimized .animate-spin,
        .performance-optimized .animate-pulse,
        .performance-optimized .animate-bounce {
          animation: none !important;
        }
        .performance-optimized [class*="animate-float"] {
          animation: none !important;
          opacity: 0.3 !important;
        }
      `;
      document.head.appendChild(style);
    }
    
    // Apply browser-specific fixes
    if (report.browserInfo.name === 'safari' && report.browserInfo.version < 14) {
      const safariStyle = document.createElement('style');
      safariStyle.textContent = `
        .gradient-text {
          color: #FFD700 !important;
          -webkit-text-fill-color: #FFD700 !important;
          background: none !important;
        }
      `;
      document.head.appendChild(safariStyle);
    }
    
    if (report.browserInfo.name === 'firefox' && report.browserInfo.version < 88) {
      const firefoxStyle = document.createElement('style');
      firefoxStyle.textContent = `
        .backdrop-blur {
          background-color: rgba(0, 0, 0, 0.7) !important;
          backdrop-filter: none !important;
        }
      `;
      document.head.appendChild(firefoxStyle);
    }
  };

  useEffect(() => {
    // Only run on client side to prevent hydration issues
    if (typeof window === 'undefined') return;
    
    const initialize = async () => {
      try {
        // Initialize browser compatibility features
        initializeBrowserCompatibility();
        
        // Detect browser and get configuration
        const browser = detectBrowser();
        const config = getCompatibilityConfig(browser);
        
        setBrowserInfo(browser);
        setCompatibilityConfig(config);
        
        // Run tests if enabled
        if (enableTesting) {
          await runTests();
        }
        
        setIsInitialized(true);
        
        if (enableLogging) {
          console.log('🚀 Browser compatibility initialized:', {
            browser: `${browser.name} ${browser.version}`,
            performance: browser.performanceLevel,
            mobile: browser.isMobile
          });
        }
        
      } catch (error) {
        console.error('Failed to initialize browser compatibility:', error);
        setIsInitialized(true); // Still mark as initialized to prevent blocking
      }
    };

    initialize();
  }, [enableTesting, enableLogging, runTests]);

  // Add browser info to document for CSS targeting
  useEffect(() => {
    if (browserInfo) {
      const classes = [
        `browser-${browserInfo.name}`,
        `browser-version-${browserInfo.version}`,
        `engine-${browserInfo.engine}`,
        `performance-${browserInfo.performanceLevel}`,
        browserInfo.isMobile ? 'is-mobile' : 'is-desktop'
      ];
      
      document.documentElement.classList.add(...classes);
      
      // Cleanup function
      return () => {
        document.documentElement.classList.remove(...classes);
      };
    }
  }, [browserInfo]);

  const contextValue: BrowserCompatibilityContextType = {
    browserInfo,
    compatibilityConfig,
    testReport,
    isInitialized,
    runTests
  };

  return (
    <BrowserCompatibilityContext.Provider value={contextValue}>
      {children}
    </BrowserCompatibilityContext.Provider>
  );
}

/**
 * Hook to get browser-specific animation settings
 */
export function useBrowserAnimationSettings() {
  const { compatibilityConfig, browserInfo } = useBrowserCompatibility();
  
  if (!compatibilityConfig || !browserInfo) {
    return {
      duration: 1000,
      easing: 'ease-out',
      useTransform3D: false,
      particleCount: 5,
      enableComplexAnimations: false
    };
  }
  
  return {
    duration: compatibilityConfig.animationDuration,
    easing: browserInfo.supportsModernCSS ? 'cubic-bezier(0.4, 0, 0.2, 1)' : 'ease-out',
    useTransform3D: compatibilityConfig.enableGPUAcceleration,
    particleCount: compatibilityConfig.particleCount,
    enableComplexAnimations: compatibilityConfig.useModernAnimations
  };
}

/**
 * Hook to check if a specific feature is supported
 */
export function useFeatureSupport(feature: keyof BrowserInfo) {
  const { browserInfo } = useBrowserCompatibility();
  return browserInfo ? browserInfo[feature] : false;
}

/**
 * Hook to get performance level
 */
export function usePerformanceLevel() {
  const { browserInfo } = useBrowserCompatibility();
  return browserInfo?.performanceLevel || 'medium';
}

/**
 * Component that renders children only when browser compatibility is initialized
 */
export function BrowserCompatibilityGate({ children }: { children: ReactNode }) {
  const { isInitialized } = useBrowserCompatibility();
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);
  
  // Prevent hydration mismatch by not rendering loading state on server
  if (!isMounted) {
    return <>{children}</>;
  }
  
  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-diwali-gold mx-auto mb-4"></div>
          <p className="text-white text-lg">Initializing compatibility features...</p>
        </div>
      </div>
    );
  }
  
  return <>{children}</>;
}