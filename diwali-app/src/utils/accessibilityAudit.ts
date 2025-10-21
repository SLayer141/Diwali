/**
 * Manual accessibility audit utilities
 * Run these functions in the browser console to test accessibility
 */

import { testAppColorContrasts, getRecommendedColorCombinations } from './colorContrast';
import { testKeyboardNavigation, checkFocusIndicators } from './keyboardNavigation';
import { respectsReducedMotion, prefersHighContrast, isScreenReaderActive } from './accessibility';

// Comprehensive accessibility audit
export const runAccessibilityAudit = () => {
  console.group('🔍 Diwali App Accessibility Audit');
  
  // Color contrast audit
  console.group('🎨 Color Contrast Analysis');
  const colorTests = testAppColorContrasts();
  console.table(colorTests.map(test => ({
    combination: test.name,
    ratio: test.compliance.ratio,
    'AA Normal': test.compliance.AA.normal ? '✅' : '❌',
    'AA Large': test.compliance.AA.large ? '✅' : '❌',
    'AAA Normal': test.compliance.AAA.normal ? '✅' : '❌',
    'AAA Large': test.compliance.AAA.large ? '✅' : '❌'
  })));
  
  const recommendations = getRecommendedColorCombinations();
  console.log('✅ AA Compliant combinations:', recommendations.AACompliant.length);
  console.log('🏆 AAA Compliant combinations:', recommendations.AAACompliant.length);
  console.groupEnd();

  // Keyboard navigation audit
  console.group('⌨️ Keyboard Navigation Analysis');
  const keyboardResults = testKeyboardNavigation();
  console.log('📊 Keyboard Navigation Summary:', {
    'Total focusable elements': keyboardResults.totalFocusableElements,
    'Visible focusable elements': keyboardResults.visibleFocusableElements,
    'Elements with tabindex': keyboardResults.elementsWithTabIndex,
    'Elements with aria-label': keyboardResults.elementsWithAriaLabel,
    'Elements with aria-labelledby': keyboardResults.elementsWithAriaLabelledBy
  });
  
  console.log('🎯 Interactive Elements:');
  console.table(keyboardResults.interactiveElements);
  console.groupEnd();

  // Focus indicators audit
  console.group('👁️ Focus Indicators Analysis');
  const focusResults = checkFocusIndicators();
  const elementsWithFocus = focusResults.filter(r => r.hasFocusStyles || r.hasCustomFocusStyles);
  const elementsWithoutFocus = focusResults.filter(r => !r.hasFocusStyles && !r.hasCustomFocusStyles);
  
  console.log(`✅ Elements with focus indicators: ${elementsWithFocus.length}`);
  console.log(`❌ Elements without focus indicators: ${elementsWithoutFocus.length}`);
  
  if (elementsWithoutFocus.length > 0) {
    console.warn('Elements missing focus indicators:', elementsWithoutFocus.map(r => r.element));
  }
  console.groupEnd();

  // User preferences audit
  console.group('👤 User Preferences');
  console.log('🎬 Reduced motion preference:', respectsReducedMotion() ? '✅ Enabled' : '❌ Disabled');
  console.log('🔆 High contrast preference:', prefersHighContrast() ? '✅ Enabled' : '❌ Disabled');
  console.log('📢 Screen reader detected:', isScreenReaderActive() ? '✅ Active' : '❌ Not detected');
  console.groupEnd();

  // ARIA and semantic HTML audit
  console.group('🏷️ ARIA and Semantic HTML');
  auditAriaAndSemantics();
  console.groupEnd();

  // Performance impact audit
  console.group('⚡ Performance Impact');
  auditPerformanceImpact();
  console.groupEnd();

  console.groupEnd();
  
  return {
    colorContrast: colorTests,
    keyboardNavigation: keyboardResults,
    focusIndicators: focusResults,
    userPreferences: {
      reducedMotion: respectsReducedMotion(),
      highContrast: prefersHighContrast(),
      screenReader: isScreenReaderActive()
    }
  };
};

// ARIA and semantic HTML audit
const auditAriaAndSemantics = () => {
  const results = {
    headings: document.querySelectorAll('h1, h2, h3, h4, h5, h6').length,
    landmarks: document.querySelectorAll('[role="main"], [role="banner"], [role="navigation"], [role="contentinfo"], main, header, nav, footer').length,
    ariaLabels: document.querySelectorAll('[aria-label]').length,
    ariaLabelledBy: document.querySelectorAll('[aria-labelledby]').length,
    ariaDescribedBy: document.querySelectorAll('[aria-describedby]').length,
    ariaLive: document.querySelectorAll('[aria-live]').length,
    ariaHidden: document.querySelectorAll('[aria-hidden="true"]').length,
    altText: document.querySelectorAll('img[alt]').length,
    missingAltText: document.querySelectorAll('img:not([alt])').length
  };

  console.log('📋 Semantic HTML Summary:', results);

  // Check heading hierarchy
  const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'));
  const headingLevels = headings.map(h => parseInt(h.tagName.charAt(1)));
  console.log('📑 Heading hierarchy:', headingLevels);

  // Check for proper landmark structure
  const landmarks = {
    main: document.querySelectorAll('main, [role="main"]').length,
    banner: document.querySelectorAll('header, [role="banner"]').length,
    navigation: document.querySelectorAll('nav, [role="navigation"]').length,
    contentinfo: document.querySelectorAll('footer, [role="contentinfo"]').length
  };
  console.log('🏛️ Landmark elements:', landmarks);

  // Check for interactive elements without proper labels
  const interactiveElements = document.querySelectorAll('button, a, input, select, textarea');
  const unlabeledInteractive = Array.from(interactiveElements).filter(el => {
    return !el.getAttribute('aria-label') && 
           !el.getAttribute('aria-labelledby') && 
           !el.textContent?.trim() &&
           !el.getAttribute('title');
  });

  if (unlabeledInteractive.length > 0) {
    console.warn('⚠️ Interactive elements without labels:', unlabeledInteractive);
  } else {
    console.log('✅ All interactive elements have proper labels');
  }
};

// Performance impact audit
const auditPerformanceImpact = () => {
  const startTime = performance.now();
  
  // Count animated elements
  const animatedElements = document.querySelectorAll('[class*="animate-"], [style*="animation"]').length;
  const transformElements = document.querySelectorAll('[style*="transform"]').length;
  const transitionElements = document.querySelectorAll('[style*="transition"]').length;

  console.log('🎭 Animation Summary:', {
    'Animated elements': animatedElements,
    'Transform elements': transformElements,
    'Transition elements': transitionElements
  });

  // Check for will-change usage
  const willChangeElements = Array.from(document.querySelectorAll('*')).filter(el => {
    return window.getComputedStyle(el).willChange !== 'auto';
  });

  console.log('🔧 Performance optimizations:', {
    'Elements with will-change': willChangeElements.length
  });

  const endTime = performance.now();
  console.log(`⏱️ Audit completed in ${(endTime - startTime).toFixed(2)}ms`);
};

// Quick accessibility check (for development)
export const quickA11yCheck = () => {
  console.group('⚡ Quick Accessibility Check');
  
  const issues: string[] = [];
  
  // Check for missing alt text
  const imagesWithoutAlt = document.querySelectorAll('img:not([alt])');
  if (imagesWithoutAlt.length > 0) {
    issues.push(`${imagesWithoutAlt.length} images missing alt text`);
  }

  // Check for missing form labels
  const inputsWithoutLabels = document.querySelectorAll('input:not([aria-label]):not([aria-labelledby])');
  if (inputsWithoutLabels.length > 0) {
    issues.push(`${inputsWithoutLabels.length} inputs missing labels`);
  }

  // Check for missing heading structure
  const h1Count = document.querySelectorAll('h1').length;
  if (h1Count === 0) {
    issues.push('No h1 heading found');
  } else if (h1Count > 1) {
    issues.push(`Multiple h1 headings found (${h1Count})`);
  }

  // Check for missing main landmark
  const mainLandmarks = document.querySelectorAll('main, [role="main"]').length;
  if (mainLandmarks === 0) {
    issues.push('No main landmark found');
  }

  // Check color contrast (simplified)
  const colorTests = testAppColorContrasts();
  const failedContrasts = colorTests.filter(test => !test.compliance.AA.normal && !test.compliance.AA.large);
  if (failedContrasts.length > 0) {
    issues.push(`${failedContrasts.length} color combinations fail WCAG AA`);
  }

  if (issues.length === 0) {
    console.log('✅ No major accessibility issues found!');
  } else {
    console.warn('⚠️ Accessibility issues found:');
    issues.forEach(issue => console.warn(`  • ${issue}`));
  }

  console.groupEnd();
  return issues;
};

// Export for browser console usage
if (typeof window !== 'undefined') {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).runAccessibilityAudit = runAccessibilityAudit;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).quickA11yCheck = quickA11yCheck;
}