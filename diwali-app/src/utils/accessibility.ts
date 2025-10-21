/**
 * Accessibility utilities for the Diwali app
 * Provides functions for ARIA management, focus handling, and screen reader support
 */

// Screen reader announcements
export const announceToScreenReader = (message: string, priority: 'polite' | 'assertive' = 'polite') => {
  if (typeof window === 'undefined') return;

  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', priority);
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;

  document.body.appendChild(announcement);

  // Remove after announcement
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
};

// Focus management utilities
export const trapFocus = (element: HTMLElement) => {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  
  const firstFocusable = focusableElements[0] as HTMLElement;
  const lastFocusable = focusableElements[focusableElements.length - 1] as HTMLElement;

  const handleTabKey = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;

    if (e.shiftKey) {
      if (document.activeElement === firstFocusable) {
        lastFocusable.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastFocusable) {
        firstFocusable.focus();
        e.preventDefault();
      }
    }
  };

  element.addEventListener('keydown', handleTabKey);
  
  return () => {
    element.removeEventListener('keydown', handleTabKey);
  };
};

// Keyboard navigation helpers
export const handleKeyboardNavigation = (
  event: React.KeyboardEvent,
  onActivate: () => void,
  onEscape?: () => void
) => {
  switch (event.key) {
    case 'Enter':
    case ' ':
      event.preventDefault();
      onActivate();
      break;
    case 'Escape':
      if (onEscape) {
        event.preventDefault();
        onEscape();
      }
      break;
  }
};

// Color contrast utilities
export const getContrastRatio = (color1: string, color2: string): number => {
  const getLuminance = (color: string): number => {
    // Convert hex to RGB
    const hex = color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16) / 255;
    const g = parseInt(hex.substring(2, 4), 16) / 255;
    const b = parseInt(hex.substring(4, 6), 16) / 255;

    // Calculate relative luminance
    const sRGB = [r, g, b].map(c => {
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * sRGB[0] + 0.7152 * sRGB[1] + 0.0722 * sRGB[2];
  };

  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);

  return (brightest + 0.05) / (darkest + 0.05);
};

// WCAG compliance checker
export const checkWCAGCompliance = (foreground: string, background: string) => {
  const ratio = getContrastRatio(foreground, background);
  
  return {
    ratio,
    AA: ratio >= 4.5,
    AAA: ratio >= 7,
    AALarge: ratio >= 3, // For large text (18pt+ or 14pt+ bold)
    AAALarge: ratio >= 4.5
  };
};

// Animation preferences
export const respectsReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// High contrast mode detection
export const prefersHighContrast = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-contrast: high)').matches;
};

// Screen reader detection (heuristic)
export const isScreenReaderActive = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  // Check for common screen reader indicators
  const hasScreenReaderClass = document.documentElement.classList.contains('sr-active');
  const hasAriaHidden = document.querySelector('[aria-hidden="true"]') !== null;
  const hasAriaLabel = document.querySelector('[aria-label]') !== null;
  
  return hasScreenReaderClass || (hasAriaHidden && hasAriaLabel);
};

// Focus visible polyfill for older browsers
export const addFocusVisiblePolyfill = () => {
  if (typeof window === 'undefined') return;

  let hadKeyboardEvent = true;

  const detectKeyboard = (e: KeyboardEvent) => {
    if (e.metaKey || e.altKey || e.ctrlKey) return;
    hadKeyboardEvent = true;
  };

  const detectPointer = () => {
    hadKeyboardEvent = false;
  };

  const onFocus = (e: FocusEvent) => {
    const target = e.target as HTMLElement;
    if (hadKeyboardEvent || target.matches(':focus-visible')) {
      target.classList.add('focus-visible');
    }
  };

  const onBlur = (e: FocusEvent) => {
    const target = e.target as HTMLElement;
    target.classList.remove('focus-visible');
  };

  document.addEventListener('keydown', detectKeyboard, true);
  document.addEventListener('mousedown', detectPointer, true);
  document.addEventListener('pointerdown', detectPointer, true);
  document.addEventListener('touchstart', detectPointer, true);
  document.addEventListener('focus', onFocus, true);
  document.addEventListener('blur', onBlur, true);
};

// Accessible animation utilities
export const createAccessibleAnimation = (
  element: HTMLElement,
  animation: Keyframe[] | PropertyIndexedKeyframes,
  options: KeyframeAnimationOptions
) => {
  if (respectsReducedMotion()) {
    // Provide instant transition for reduced motion
    if (Array.isArray(animation)) {
      return element.animate(
        [animation[animation.length - 1]],
        { duration: 1, fill: 'forwards' }
      );
    } else {
      // For PropertyIndexedKeyframes, create a simple end state
      return element.animate(
        [{}],
        { duration: 1, fill: 'forwards' }
      );
    }
  }
  
  return element.animate(animation, options);
};

// ARIA live region manager
class AriaLiveRegionManager {
  private regions: Map<string, HTMLElement> = new Map();

  createRegion(id: string, priority: 'polite' | 'assertive' = 'polite') {
    if (typeof window === 'undefined') return;

    const region = document.createElement('div');
    region.id = id;
    region.setAttribute('aria-live', priority);
    region.setAttribute('aria-atomic', 'true');
    region.className = 'sr-only';
    
    document.body.appendChild(region);
    this.regions.set(id, region);
    
    return region;
  }

  announce(regionId: string, message: string) {
    const region = this.regions.get(regionId);
    if (region) {
      region.textContent = message;
    }
  }

  cleanup() {
    this.regions.forEach(region => {
      if (region.parentNode) {
        region.parentNode.removeChild(region);
      }
    });
    this.regions.clear();
  }
}

export const ariaLiveManager = new AriaLiveRegionManager();

// Semantic HTML helpers
export const getSemanticRole = (elementType: string): string => {
  const roleMap: Record<string, string> = {
    'button': 'button',
    'link': 'link',
    'heading': 'heading',
    'navigation': 'navigation',
    'main': 'main',
    'banner': 'banner',
    'contentinfo': 'contentinfo',
    'complementary': 'complementary',
    'region': 'region'
  };
  
  return roleMap[elementType] || 'generic';
};

// Accessibility testing helpers
export const runAccessibilityAudit = async (element: HTMLElement) => {
  if (typeof window === 'undefined') return null;
  
  try {
    // Dynamic import to avoid SSR issues
    const axe = await import('axe-core');
    const results = await axe.default.run(element);
    return results;
  } catch (error) {
    console.warn('Accessibility audit failed:', error);
    return null;
  }
};