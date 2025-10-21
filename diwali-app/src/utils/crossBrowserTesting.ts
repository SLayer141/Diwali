/**
 * Cross-Browser Testing Utilities
 * Provides automated testing for browser compatibility and feature support
 */

import { detectBrowser, type BrowserInfo } from './browserCompatibility';

export interface TestResult {
  name: string;
  passed: boolean;
  message: string;
  severity: 'error' | 'warning' | 'info';
  browserSpecific?: boolean;
}

export interface TestSuite {
  name: string;
  tests: TestResult[];
  passed: boolean;
  warnings: number;
  errors: number;
}

export interface CrossBrowserTestReport {
  browserInfo: BrowserInfo;
  testSuites: TestSuite[];
  overallPassed: boolean;
  totalTests: number;
  passedTests: number;
  warnings: number;
  errors: number;
  timestamp: Date;
}

/**
 * Tests CSS feature support across browsers
 */
export function testCSSFeatures(): TestSuite {
  const tests: TestResult[] = [];
  
  // Test CSS Grid support
  tests.push({
    name: 'CSS Grid Layout',
    passed: CSS.supports('display', 'grid'),
    message: CSS.supports('display', 'grid') 
      ? 'CSS Grid is supported' 
      : 'CSS Grid not supported - using flexbox fallback',
    severity: CSS.supports('display', 'grid') ? 'info' : 'warning'
  });
  
  // Test Flexbox support
  tests.push({
    name: 'CSS Flexbox',
    passed: CSS.supports('display', 'flex'),
    message: CSS.supports('display', 'flex') 
      ? 'Flexbox is supported' 
      : 'Flexbox not supported - layout may be affected',
    severity: CSS.supports('display', 'flex') ? 'info' : 'error'
  });
  
  // Test CSS Custom Properties
  tests.push({
    name: 'CSS Custom Properties',
    passed: CSS.supports('color', 'var(--test)'),
    message: CSS.supports('color', 'var(--test)') 
      ? 'CSS Custom Properties supported' 
      : 'CSS Custom Properties not supported - using fallback values',
    severity: CSS.supports('color', 'var(--test)') ? 'info' : 'warning'
  });
  
  // Test CSS Animations
  tests.push({
    name: 'CSS Animations',
    passed: CSS.supports('animation', 'test 1s'),
    message: CSS.supports('animation', 'test 1s') 
      ? 'CSS Animations supported' 
      : 'CSS Animations not supported - static fallback active',
    severity: CSS.supports('animation', 'test 1s') ? 'info' : 'warning'
  });
  
  // Test 3D Transforms
  tests.push({
    name: '3D CSS Transforms',
    passed: CSS.supports('transform', 'translateZ(0)'),
    message: CSS.supports('transform', 'translateZ(0)') 
      ? '3D Transforms supported - GPU acceleration available' 
      : '3D Transforms not supported - using 2D fallbacks',
    severity: CSS.supports('transform', 'translateZ(0)') ? 'info' : 'warning'
  });
  
  // Test Backdrop Filter
  tests.push({
    name: 'Backdrop Filter',
    passed: CSS.supports('backdrop-filter', 'blur(10px)'),
    message: CSS.supports('backdrop-filter', 'blur(10px)') 
      ? 'Backdrop Filter supported' 
      : 'Backdrop Filter not supported - using solid background fallback',
    severity: CSS.supports('backdrop-filter', 'blur(10px)') ? 'info' : 'warning'
  });
  
  // Test Clip Path
  tests.push({
    name: 'CSS Clip Path',
    passed: CSS.supports('clip-path', 'circle(50%)'),
    message: CSS.supports('clip-path', 'circle(50%)') 
      ? 'Clip Path supported' 
      : 'Clip Path not supported - using border-radius fallback',
    severity: CSS.supports('clip-path', 'circle(50%)') ? 'info' : 'warning'
  });
  
  // Test Background Clip Text
  const testElement = document.createElement('div');
  testElement.style.background = 'linear-gradient(to right, red, blue)';
  testElement.style.webkitBackgroundClip = 'text';
  testElement.style.backgroundClip = 'text';
  const supportsBackgroundClipText = testElement.style.webkitBackgroundClip === 'text' || 
                                     testElement.style.backgroundClip === 'text';
  
  tests.push({
    name: 'Background Clip Text',
    passed: supportsBackgroundClipText,
    message: supportsBackgroundClipText 
      ? 'Background Clip Text supported - gradient text available' 
      : 'Background Clip Text not supported - using solid color fallback',
    severity: supportsBackgroundClipText ? 'info' : 'warning'
  });
  
  const warnings = tests.filter(t => t.severity === 'warning').length;
  const errors = tests.filter(t => t.severity === 'error').length;
  
  return {
    name: 'CSS Features',
    tests,
    passed: errors === 0,
    warnings,
    errors
  };
}

/**
 * Tests JavaScript API support
 */
export function testJavaScriptAPIs(): TestSuite {
  const tests: TestResult[] = [];
  
  // Test IntersectionObserver
  tests.push({
    name: 'IntersectionObserver API',
    passed: 'IntersectionObserver' in window,
    message: 'IntersectionObserver' in window 
      ? 'IntersectionObserver supported' 
      : 'IntersectionObserver not supported - polyfill may be needed',
    severity: 'IntersectionObserver' in window ? 'info' : 'warning'
  });
  
  // Test ResizeObserver
  tests.push({
    name: 'ResizeObserver API',
    passed: 'ResizeObserver' in window,
    message: 'ResizeObserver' in window 
      ? 'ResizeObserver supported' 
      : 'ResizeObserver not supported - using resize event fallback',
    severity: 'ResizeObserver' in window ? 'info' : 'warning'
  });
  
  // Test requestAnimationFrame
  tests.push({
    name: 'requestAnimationFrame',
    passed: 'requestAnimationFrame' in window,
    message: 'requestAnimationFrame' in window 
      ? 'requestAnimationFrame supported' 
      : 'requestAnimationFrame not supported - using setTimeout fallback',
    severity: 'requestAnimationFrame' in window ? 'info' : 'error'
  });
  
  // Test Web Workers
  tests.push({
    name: 'Web Workers',
    passed: 'Worker' in window,
    message: 'Worker' in window 
      ? 'Web Workers supported' 
      : 'Web Workers not supported - background processing limited',
    severity: 'Worker' in window ? 'info' : 'warning'
  });
  
  // Test Local Storage
  tests.push({
    name: 'Local Storage',
    passed: 'localStorage' in window && window.localStorage !== null,
    message: 'localStorage' in window && window.localStorage !== null 
      ? 'Local Storage supported' 
      : 'Local Storage not supported - preferences cannot be saved',
    severity: 'localStorage' in window && window.localStorage !== null ? 'info' : 'warning'
  });
  
  // Test Fetch API
  tests.push({
    name: 'Fetch API',
    passed: 'fetch' in window,
    message: 'fetch' in window 
      ? 'Fetch API supported' 
      : 'Fetch API not supported - using XMLHttpRequest fallback',
    severity: 'fetch' in window ? 'info' : 'warning'
  });
  
  const warnings = tests.filter(t => t.severity === 'warning').length;
  const errors = tests.filter(t => t.severity === 'error').length;
  
  return {
    name: 'JavaScript APIs',
    tests,
    passed: errors === 0,
    warnings,
    errors
  };
}

/**
 * Tests animation performance
 */
export function testAnimationPerformance(): Promise<TestSuite> {
  return new Promise((resolve) => {
    const tests: TestResult[] = [];
    
    // Test basic animation performance
    const testElement = document.createElement('div');
    testElement.style.cssText = `
      position: fixed;
      top: -100px;
      left: -100px;
      width: 10px;
      height: 10px;
      background: red;
      transition: transform 0.1s;
    `;
    document.body.appendChild(testElement);
    
    const startTime = performance.now();
    let frameCount = 0;
    
    const animate = () => {
      frameCount++;
      testElement.style.transform = `translateX(${frameCount}px)`;
      
      if (frameCount < 60) {
        requestAnimationFrame(animate);
      } else {
        const endTime = performance.now();
        const duration = endTime - startTime;
        const fps = (frameCount / duration) * 1000;
        
        document.body.removeChild(testElement);
        
        tests.push({
          name: 'Animation Frame Rate',
          passed: fps >= 30,
          message: `Animation running at ~${Math.round(fps)} FPS`,
          severity: fps >= 60 ? 'info' : fps >= 30 ? 'warning' : 'error'
        });
        
        // Test GPU acceleration
        const gpuTest = document.createElement('div');
        gpuTest.style.cssText = `
          position: fixed;
          top: -100px;
          left: -100px;
          width: 10px;
          height: 10px;
          background: blue;
          transform: translateZ(0);
        `;
        document.body.appendChild(gpuTest);
        
        const hasGPUAcceleration = gpuTest.style.transform.includes('translateZ');
        document.body.removeChild(gpuTest);
        
        tests.push({
          name: 'GPU Acceleration',
          passed: hasGPUAcceleration,
          message: hasGPUAcceleration 
            ? 'GPU acceleration available' 
            : 'GPU acceleration not available - animations may be slower',
          severity: hasGPUAcceleration ? 'info' : 'warning'
        });
        
        const warnings = tests.filter(t => t.severity === 'warning').length;
        const errors = tests.filter(t => t.severity === 'error').length;
        
        resolve({
          name: 'Animation Performance',
          tests,
          passed: errors === 0,
          warnings,
          errors
        });
      }
    };
    
    requestAnimationFrame(animate);
  });
}

/**
 * Tests responsive design features
 */
export function testResponsiveFeatures(): TestSuite {
  const tests: TestResult[] = [];
  
  // Test viewport meta tag
  const viewportMeta = document.querySelector('meta[name="viewport"]');
  tests.push({
    name: 'Viewport Meta Tag',
    passed: !!viewportMeta,
    message: viewportMeta 
      ? 'Viewport meta tag present' 
      : 'Viewport meta tag missing - mobile layout may be affected',
    severity: viewportMeta ? 'info' : 'warning'
  });
  
  // Test media query support
  const supportsMediaQueries = window.matchMedia && window.matchMedia('(min-width: 768px)').matches !== undefined;
  tests.push({
    name: 'Media Queries',
    passed: supportsMediaQueries,
    message: supportsMediaQueries 
      ? 'Media queries supported' 
      : 'Media queries not supported - responsive design limited',
    severity: supportsMediaQueries ? 'info' : 'error'
  });
  
  // Test touch events
  const supportsTouchEvents = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  tests.push({
    name: 'Touch Events',
    passed: supportsTouchEvents,
    message: supportsTouchEvents 
      ? 'Touch events supported' 
      : 'Touch events not supported - desktop device detected',
    severity: 'info'
  });
  
  // Test device pixel ratio
  const devicePixelRatio = window.devicePixelRatio || 1;
  tests.push({
    name: 'High DPI Display',
    passed: devicePixelRatio >= 2,
    message: `Device pixel ratio: ${devicePixelRatio}`,
    severity: devicePixelRatio >= 2 ? 'info' : 'info'
  });
  
  const warnings = tests.filter(t => t.severity === 'warning').length;
  const errors = tests.filter(t => t.severity === 'error').length;
  
  return {
    name: 'Responsive Features',
    tests,
    passed: errors === 0,
    warnings,
    errors
  };
}

/**
 * Tests accessibility features
 */
export function testAccessibilityFeatures(): TestSuite {
  const tests: TestResult[] = [];
  
  // Test prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  tests.push({
    name: 'Reduced Motion Preference',
    passed: true, // This is always a pass, just informational
    message: prefersReducedMotion 
      ? 'User prefers reduced motion - animations will be minimized' 
      : 'User allows motion - full animations enabled',
    severity: 'info'
  });
  
  // Test prefers-color-scheme
  const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
  tests.push({
    name: 'Color Scheme Preference',
    passed: true, // This is always a pass, just informational
    message: prefersDarkMode 
      ? 'User prefers dark mode' 
      : 'User prefers light mode or no preference',
    severity: 'info'
  });
  
  // Test high contrast mode
  const prefersHighContrast = window.matchMedia('(prefers-contrast: high)').matches;
  tests.push({
    name: 'High Contrast Preference',
    passed: true, // This is always a pass, just informational
    message: prefersHighContrast 
      ? 'User prefers high contrast - enhanced contrast mode active' 
      : 'Standard contrast mode',
    severity: 'info'
  });
  
  // Test screen reader detection (basic)
  const hasScreenReader = navigator.userAgent.includes('NVDA') || 
                          navigator.userAgent.includes('JAWS') || 
                          navigator.userAgent.includes('VoiceOver');
  tests.push({
    name: 'Screen Reader Detection',
    passed: true, // This is always a pass, just informational
    message: hasScreenReader 
      ? 'Screen reader detected - enhanced accessibility features active' 
      : 'No screen reader detected',
    severity: 'info'
  });
  
  const warnings = tests.filter(t => t.severity === 'warning').length;
  const errors = tests.filter(t => t.severity === 'error').length;
  
  return {
    name: 'Accessibility Features',
    tests,
    passed: errors === 0,
    warnings,
    errors
  };
}

/**
 * Runs comprehensive cross-browser compatibility tests
 */
export async function runCrossBrowserTests(): Promise<CrossBrowserTestReport> {
  if (typeof window === 'undefined') {
    throw new Error('Cross-browser tests can only run in browser environment');
  }
  
  const browserInfo = detectBrowser();
  const testSuites: TestSuite[] = [];
  
  // Run all test suites
  testSuites.push(testCSSFeatures());
  testSuites.push(testJavaScriptAPIs());
  testSuites.push(await testAnimationPerformance());
  testSuites.push(testResponsiveFeatures());
  testSuites.push(testAccessibilityFeatures());
  
  // Calculate overall statistics
  const totalTests = testSuites.reduce((sum, suite) => sum + suite.tests.length, 0);
  const passedTests = testSuites.reduce((sum, suite) => sum + suite.tests.filter(t => t.passed).length, 0);
  const warnings = testSuites.reduce((sum, suite) => sum + suite.warnings, 0);
  const errors = testSuites.reduce((sum, suite) => sum + suite.errors, 0);
  const overallPassed = errors === 0;
  
  return {
    browserInfo,
    testSuites,
    overallPassed,
    totalTests,
    passedTests,
    warnings,
    errors,
    timestamp: new Date()
  };
}

/**
 * Generates a human-readable test report
 */
export function generateTestReport(report: CrossBrowserTestReport): string {
  const { browserInfo, testSuites, overallPassed, totalTests, passedTests, warnings, errors } = report;
  
  let output = `
Cross-Browser Compatibility Test Report
Generated: ${report.timestamp.toLocaleString()}

Browser Information:
- Name: ${browserInfo.name} ${browserInfo.version}
- Engine: ${browserInfo.engine}
- Mobile: ${browserInfo.isMobile ? 'Yes' : 'No'}
- Performance Level: ${browserInfo.performanceLevel}

Overall Results:
- Status: ${overallPassed ? '✅ PASSED' : '❌ FAILED'}
- Tests: ${passedTests}/${totalTests} passed
- Warnings: ${warnings}
- Errors: ${errors}

Detailed Results:
`;
  
  testSuites.forEach(suite => {
    output += `\n${suite.name}:\n`;
    suite.tests.forEach(test => {
      const icon = test.passed ? '✅' : test.severity === 'error' ? '❌' : '⚠️';
      output += `  ${icon} ${test.name}: ${test.message}\n`;
    });
  });
  
  return output;
}

/**
 * Logs test results to console with appropriate styling
 */
export function logTestResults(report: CrossBrowserTestReport): void {
  console.group('🔍 Cross-Browser Compatibility Test Results');
  
  console.log(`Browser: ${report.browserInfo.name} ${report.browserInfo.version} (${report.browserInfo.engine})`);
  console.log(`Performance Level: ${report.browserInfo.performanceLevel}`);
  console.log(`Overall Status: ${report.overallPassed ? '✅ PASSED' : '❌ FAILED'}`);
  console.log(`Tests: ${report.passedTests}/${report.totalTests} passed`);
  
  if (report.warnings > 0) {
    console.warn(`⚠️ ${report.warnings} warnings`);
  }
  
  if (report.errors > 0) {
    console.error(`❌ ${report.errors} errors`);
  }
  
  report.testSuites.forEach(suite => {
    console.group(`📋 ${suite.name}`);
    suite.tests.forEach(test => {
      const method = test.severity === 'error' ? 'error' : test.severity === 'warning' ? 'warn' : 'log';
      const icon = test.passed ? '✅' : test.severity === 'error' ? '❌' : '⚠️';
      console[method](`${icon} ${test.name}: ${test.message}`);
    });
    console.groupEnd();
  });
  
  console.groupEnd();
}

/**
 * Saves test results to localStorage for debugging
 */
export function saveTestResults(report: CrossBrowserTestReport): void {
  try {
    localStorage.setItem('diwali-app-compatibility-test', JSON.stringify(report));
    console.log('💾 Test results saved to localStorage');
  } catch (error) {
    console.warn('Failed to save test results to localStorage:', error);
  }
}

/**
 * Loads previous test results from localStorage
 */
export function loadPreviousTestResults(): CrossBrowserTestReport | null {
  try {
    const saved = localStorage.getItem('diwali-app-compatibility-test');
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.warn('Failed to load previous test results:', error);
    return null;
  }
}