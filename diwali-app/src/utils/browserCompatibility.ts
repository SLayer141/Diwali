/**
 * Browser Compatibility Utilities
 * Detects browser capabilities and provides fallbacks for unsupported features
 */

export interface BrowserInfo {
  name: string;
  version: number;
  engine: string;
  isMobile: boolean;
  supportsModernCSS: boolean;
  supportsWebGL: boolean;
  supportsIntersectionObserver: boolean;
  supportsCustomProperties: boolean;
  supportsBackdropFilter: boolean;
  supportsClipPath: boolean;
  supportsGridLayout: boolean;
  supportsFlexbox: boolean;
  supportsAnimations: boolean;
  supportsTransforms3D: boolean;
  supportsWebP: boolean;
  supportsAVIF: boolean;
  performanceLevel: 'high' | 'medium' | 'low';
}

export interface CompatibilityConfig {
  useModernAnimations: boolean;
  useComplexGradients: boolean;
  useParticleEffects: boolean;
  useAdvancedFilters: boolean;
  particleCount: number;
  animationDuration: number;
  enableGPUAcceleration: boolean;
}

/**
 * Detects current browser and its capabilities
 */
export function detectBrowser(): BrowserInfo {
  // Return default values on server side
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {
      name: 'unknown',
      version: 0,
      engine: 'unknown',
      isMobile: false,
      supportsModernCSS: false,
      supportsWebGL: false,
      supportsIntersectionObserver: false,
      supportsCustomProperties: false,
      supportsBackdropFilter: false,
      supportsClipPath: false,
      supportsGridLayout: false,
      supportsFlexbox: false,
      supportsAnimations: false,
      supportsTransforms3D: false,
      supportsWebP: false,
      supportsAVIF: false,
      performanceLevel: 'medium'
    };
  }
  
  const userAgent = navigator.userAgent;
  // const vendor = navigator.vendor || ''; // Reserved for future use
  
  // Browser detection
  let name = 'unknown';
  let version = 0;
  let engine = 'unknown';
  
  if (userAgent.includes('Chrome') && !userAgent.includes('Edg')) {
    name = 'chrome';
    const match = userAgent.match(/Chrome\/(\d+)/);
    version = match ? parseInt(match[1]) : 0;
    engine = 'blink';
  } else if (userAgent.includes('Firefox')) {
    name = 'firefox';
    const match = userAgent.match(/Firefox\/(\d+)/);
    version = match ? parseInt(match[1]) : 0;
    engine = 'gecko';
  } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
    name = 'safari';
    const match = userAgent.match(/Version\/(\d+)/);
    version = match ? parseInt(match[1]) : 0;
    engine = 'webkit';
  } else if (userAgent.includes('Edg')) {
    name = 'edge';
    const match = userAgent.match(/Edg\/(\d+)/);
    version = match ? parseInt(match[1]) : 0;
    engine = 'blink';
  }
  
  // Mobile detection
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
  
  // Feature detection
  const supportsModernCSS = CSS.supports('display', 'grid') && CSS.supports('backdrop-filter', 'blur(10px)');
  const supportsWebGL = !!document.createElement('canvas').getContext('webgl');
  const supportsIntersectionObserver = 'IntersectionObserver' in window;
  const supportsCustomProperties = CSS.supports('color', 'var(--test)');
  const supportsBackdropFilter = CSS.supports('backdrop-filter', 'blur(10px)');
  const supportsClipPath = CSS.supports('clip-path', 'circle(50%)');
  const supportsGridLayout = CSS.supports('display', 'grid');
  const supportsFlexbox = CSS.supports('display', 'flex');
  const supportsAnimations = CSS.supports('animation', 'test 1s');
  const supportsTransforms3D = CSS.supports('transform', 'translateZ(0)');
  
  // Image format support detection
  const supportsWebP = checkImageFormatSupport('webp');
  const supportsAVIF = checkImageFormatSupport('avif');
  
  // Performance level estimation
  let performanceLevel: 'high' | 'medium' | 'low' = 'medium';
  
  if (isMobile) {
    performanceLevel = 'low';
  } else if (name === 'chrome' && version >= 90) {
    performanceLevel = 'high';
  } else if (name === 'firefox' && version >= 88) {
    performanceLevel = 'high';
  } else if (name === 'safari' && version >= 14) {
    performanceLevel = 'high';
  } else if (name === 'edge' && version >= 90) {
    performanceLevel = 'high';
  }
  
  return {
    name,
    version,
    engine,
    isMobile,
    supportsModernCSS,
    supportsWebGL,
    supportsIntersectionObserver,
    supportsCustomProperties,
    supportsBackdropFilter,
    supportsClipPath,
    supportsGridLayout,
    supportsFlexbox,
    supportsAnimations,
    supportsTransforms3D,
    supportsWebP,
    supportsAVIF,
    performanceLevel
  };
}

/**
 * Checks if browser supports specific image format
 */
function checkImageFormatSupport(format: string): boolean {
  if (typeof document === 'undefined') return false;
  
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  
  try {
    const dataURL = canvas.toDataURL(`image/${format}`);
    return dataURL.indexOf(`data:image/${format}`) === 0;
  } catch {
    return false;
  }
}

/**
 * Gets compatibility configuration based on browser capabilities
 */
export function getCompatibilityConfig(browserInfo?: BrowserInfo): CompatibilityConfig {
  const browser = browserInfo || detectBrowser();
  
  const config: CompatibilityConfig = {
    useModernAnimations: true,
    useComplexGradients: true,
    useParticleEffects: true,
    useAdvancedFilters: true,
    particleCount: 20,
    animationDuration: 1000,
    enableGPUAcceleration: true
  };
  
  // Adjust based on browser capabilities
  if (!browser.supportsAnimations) {
    config.useModernAnimations = false;
    config.useParticleEffects = false;
  }
  
  if (!browser.supportsTransforms3D) {
    config.enableGPUAcceleration = false;
  }
  
  if (!browser.supportsBackdropFilter) {
    config.useAdvancedFilters = false;
  }
  
  // Performance-based adjustments
  switch (browser.performanceLevel) {
    case 'low':
      config.particleCount = 5;
      config.animationDuration = 500;
      config.useComplexGradients = false;
      config.useAdvancedFilters = false;
      break;
    case 'medium':
      config.particleCount = 12;
      config.animationDuration = 800;
      break;
    case 'high':
      // Use default high-performance settings
      break;
  }
  
  // Browser-specific adjustments
  if (browser.name === 'safari' && browser.version < 14) {
    config.useAdvancedFilters = false;
    config.useComplexGradients = false;
  }
  
  if (browser.name === 'firefox' && browser.version < 88) {
    config.useAdvancedFilters = false;
  }
  
  if (browser.isMobile) {
    config.particleCount = Math.min(config.particleCount, 8);
    config.useAdvancedFilters = false;
  }
  
  return config;
}

/**
 * Applies browser-specific CSS classes to document
 */
export function applyBrowserClasses(): void {
  if (typeof document === 'undefined') return;
  
  const browser = detectBrowser();
  const classes = [
    `browser-${browser.name}`,
    `browser-${browser.name}-${browser.version}`,
    `engine-${browser.engine}`,
    `performance-${browser.performanceLevel}`,
    browser.isMobile ? 'is-mobile' : 'is-desktop'
  ];
  
  // Add feature support classes
  if (!browser.supportsModernCSS) classes.push('no-modern-css');
  if (!browser.supportsAnimations) classes.push('no-animations');
  if (!browser.supportsTransforms3D) classes.push('no-3d-transforms');
  if (!browser.supportsBackdropFilter) classes.push('no-backdrop-filter');
  if (!browser.supportsClipPath) classes.push('no-clip-path');
  if (!browser.supportsGridLayout) classes.push('no-grid');
  if (!browser.supportsFlexbox) classes.push('no-flexbox');
  if (!browser.supportsWebP) classes.push('no-webp');
  if (!browser.supportsAVIF) classes.push('no-avif');
  
  document.documentElement.classList.add(...classes);
}

/**
 * Provides fallback styles for unsupported features
 */
export function injectCompatibilityStyles(): void {
  if (typeof document === 'undefined') return;
  
  const browser = detectBrowser();
  const styles: string[] = [];
  
  // Fallback for gradient text
  if (!browser.supportsModernCSS || browser.name === 'firefox' && browser.version < 88) {
    styles.push(`
      .gradient-text {
        color: #FFD700 !important;
        -webkit-text-fill-color: #FFD700 !important;
        background: none !important;
        text-shadow: 0 0 20px rgba(255, 215, 0, 0.5) !important;
      }
    `);
  }
  
  // Fallback for backdrop filters
  if (!browser.supportsBackdropFilter) {
    styles.push(`
      .backdrop-blur {
        background-color: rgba(0, 0, 0, 0.5) !important;
        backdrop-filter: none !important;
      }
    `);
  }
  
  // Fallback for clip-path
  if (!browser.supportsClipPath) {
    styles.push(`
      .clip-path-circle {
        border-radius: 50% !important;
        clip-path: none !important;
      }
    `);
  }
  
  // Fallback for grid layout
  if (!browser.supportsGridLayout) {
    styles.push(`
      .grid {
        display: flex !important;
        flex-wrap: wrap !important;
      }
      .grid > * {
        flex: 1 1 auto !important;
      }
    `);
  }
  
  // Performance optimizations for older browsers
  if (browser.performanceLevel === 'low') {
    styles.push(`
      * {
        animation-duration: 0.1s !important;
        transition-duration: 0.1s !important;
      }
      .animate-spin,
      .animate-pulse,
      .animate-bounce {
        animation: none !important;
      }
    `);
  }
  
  // Safari-specific fixes
  if (browser.name === 'safari') {
    styles.push(`
      .transform-gpu {
        -webkit-transform: translateZ(0);
        transform: translateZ(0);
      }
    `);
  }
  
  // Firefox-specific fixes
  if (browser.name === 'firefox') {
    styles.push(`
      .gradient-text {
        background-attachment: fixed;
      }
    `);
  }
  
  // Inject styles if any
  if (styles.length > 0) {
    const styleElement = document.createElement('style');
    styleElement.textContent = styles.join('\n');
    document.head.appendChild(styleElement);
  }
}

/**
 * Tests if a CSS feature is supported
 */
export function testCSSFeature(property: string, value: string): boolean {
  try {
    return CSS.supports(property, value);
  } catch {
    return false;
  }
}

/**
 * Gets optimal animation settings for current browser
 */
export function getOptimalAnimationSettings() {
  const browser = detectBrowser();
  const config = getCompatibilityConfig(browser);
  
  return {
    duration: config.animationDuration,
    easing: browser.supportsModernCSS ? 'cubic-bezier(0.4, 0, 0.2, 1)' : 'ease-out',
    useTransform3D: config.enableGPUAcceleration,
    particleCount: config.particleCount,
    enableComplexAnimations: config.useModernAnimations
  };
}

/**
 * Polyfill for IntersectionObserver if not supported
 */
export function polyfillIntersectionObserver(): Promise<void> {
  if ('IntersectionObserver' in window) {
    return Promise.resolve();
  }
  
  // For browsers without IntersectionObserver, we'll just resolve
  // The application will work without intersection observer functionality
  console.warn('IntersectionObserver not supported - some features may be limited');
  return Promise.resolve();
}

/**
 * Initialize browser compatibility features
 */
export function initializeBrowserCompatibility(): void {
  if (typeof window === 'undefined') return;
  
  // Apply browser classes
  applyBrowserClasses();
  
  // Inject compatibility styles
  injectCompatibilityStyles();
  
  // Load polyfills if needed
  polyfillIntersectionObserver();
  
  // Log browser info for debugging
  if (process.env.NODE_ENV === 'development') {
    console.log('Browser compatibility initialized:', detectBrowser());
  }
}