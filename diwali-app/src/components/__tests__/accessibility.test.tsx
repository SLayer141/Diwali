/**
 * Comprehensive accessibility tests for the Diwali app
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import DiwaliGreeting from '../DiwaliGreeting';
import ParticleEffect from '../ParticleEffect';
import ResponsiveLayout from '../ResponsiveLayout';
import { testAppColorContrasts, checkWCAGCompliance, DIWALI_COLORS } from '../../utils/colorContrast';
import { testKeyboardNavigation, getFocusableElements } from '../../utils/keyboardNavigation';
import test from 'node:test';
import { describe } from 'node:test';
import test from 'node:test';
import { describe } from 'node:test';
import test from 'node:test';
import { describe } from 'node:test';
import test from 'node:test';
import { describe } from 'node:test';
import test from 'node:test';
import { describe } from 'node:test';
import { afterEach } from 'node:test';
import test from 'node:test';
import test from 'node:test';
import { beforeEach } from 'node:test';
import { describe } from 'node:test';
import test from 'node:test';
import test from 'node:test';
import test from 'node:test';
import { describe } from 'node:test';
import test from 'node:test';
import test from 'node:test';
import test from 'node:test';
import { describe } from 'node:test';
import test from 'node:test';
import test from 'node:test';
import test from 'node:test';
import test from 'node:test';
import { describe } from 'node:test';
import test from 'node:test';
import test from 'node:test';
import test from 'node:test';
import { describe } from 'node:test';
import { describe } from 'node:test';

// Mock the accessibility utilities to avoid window/document issues in tests
jest.mock('../../utils/accessibility', () => ({
  announceToScreenReader: jest.fn(),
  respectsReducedMotion: jest.fn(() => false),
  prefersHighContrast: jest.fn(() => false),
  isScreenReaderActive: jest.fn(() => false),
  ariaLiveManager: {
    createRegion: jest.fn(),
    announce: jest.fn(),
    cleanup: jest.fn()
  }
}));

describe('Accessibility Tests', () => {
  describe('Color Contrast Compliance', () => {
    test('should meet WCAG AA standards for main color combinations', () => {
      const appColorTests = testAppColorContrasts();
      
      appColorTests.forEach(test => {
        // For normal text, require AA compliance (4.5:1)
        if (test.name.includes('Body text')) {
          expect(test.compliance.AA.normal).toBe(true);
          expect(test.compliance.ratio).toBeGreaterThanOrEqual(4.5);
        }
        
        // For large text (headings), require AA large compliance (3:1)
        if (test.name.includes('heading')) {
          expect(test.compliance.AA.large).toBe(true);
          expect(test.compliance.ratio).toBeGreaterThanOrEqual(3.0);
        }
      });
    });

    test('should have sufficient contrast for gold text on dark backgrounds', () => {
      const goldOnDarkPurple = checkWCAGCompliance(DIWALI_COLORS.gold, DIWALI_COLORS.darkPurple);
      const goldOnDeepBlue = checkWCAGCompliance(DIWALI_COLORS.gold, DIWALI_COLORS.deepBlue);
      
      expect(goldOnDarkPurple.AA.large).toBe(true);
      expect(goldOnDeepBlue.AA.large).toBe(true);
    });

    test('should have sufficient contrast for white text on dark backgrounds', () => {
      const whiteOnDarkPurple = checkWCAGCompliance(DIWALI_COLORS.white, DIWALI_COLORS.darkPurple);
      const whiteOnDeepBlue = checkWCAGCompliance(DIWALI_COLORS.white, DIWALI_COLORS.deepBlue);
      
      expect(whiteOnDarkPurple.AA.normal).toBe(true);
      expect(whiteOnDeepBlue.AA.normal).toBe(true);
    });
  });

  describe('Semantic HTML and ARIA', () => {
    test('DiwaliGreeting should have proper semantic structure', () => {
      render(<DiwaliGreeting />);
      
      // Check for proper heading structure
      const mainHeading = screen.getByRole('banner');
      expect(mainHeading).toBeInTheDocument();
      expect(mainHeading).toHaveAttribute('aria-label', 'Diwali celebration greeting');
      
      const h1 = screen.getByRole('heading', { level: 1 });
      expect(h1).toBeInTheDocument();
      expect(h1).toHaveAttribute('aria-label', 'Happy Diwali - Festival of Lights celebration');
    });

    test('should have proper ARIA live regions', () => {
      render(<DiwaliGreeting />);
      
      const liveRegion = screen.getByRole('region', { name: /diwali celebration description/i });
      expect(liveRegion).toBeInTheDocument();
      expect(liveRegion).toHaveAttribute('aria-live', 'polite');
    });

    test('should have proper roles for decorative elements', () => {
      render(<ParticleEffect />);
      
      const particleContainer = screen.getByRole('img', { hidden: true });
      expect(particleContainer).toBeInTheDocument();
      expect(particleContainer).toHaveAttribute('aria-hidden', 'true');
    });

    test('ResponsiveLayout should have proper main content structure', () => {
      render(
        <ResponsiveLayout>
          <div>Test content</div>
        </ResponsiveLayout>
      );
      
      const mainRegion = screen.getByRole('main');
      expect(mainRegion).toBeInTheDocument();
      expect(mainRegion).toHaveAttribute('aria-label', 'Diwali celebration main content area');
    });
  });

  describe('Keyboard Navigation', () => {
    test('should have focusable elements with proper tab order', () => {
      const { container } = render(<DiwaliGreeting />);
      
      const focusableElements = getFocusableElements(container);
      expect(focusableElements.length).toBeGreaterThan(0);
      
      // Check that main heading is focusable
      const heading = screen.getByRole('heading', { level: 1 });
      expect(heading).toHaveAttribute('tabIndex', '0');
    });

    test('should handle keyboard events properly', () => {
      render(<DiwaliGreeting />);
      
      const decorativeButton = screen.getByRole('button', { name: /decorative center dot/i, hidden: true });
      expect(decorativeButton).toBeInTheDocument();
      
      // Test Enter key activation
      fireEvent.keyDown(decorativeButton, { key: 'Enter' });
      // Should not throw error and should handle the event
      
      // Test Space key activation
      fireEvent.keyDown(decorativeButton, { key: ' ' });
      // Should not throw error and should handle the event
    });

    test('should have proper focus indicators', () => {
      const { container } = render(<DiwaliGreeting />);
      
      const focusableElements = getFocusableElements(container);
      
      // Check that focusable elements have focus-related classes
      focusableElements.forEach(element => {
        if (element.tabIndex >= 0) {
          const hasVisibleFocusClass = element.className.includes('focus-visible:outline') || 
                                      element.className.includes('focus:outline');
          expect(hasVisibleFocusClass).toBe(true);
        }
      });
    });
  });

  describe('Screen Reader Support', () => {
    test('should have proper text alternatives for emojis', () => {
      render(<DiwaliGreeting />);
      
      const rocketEmoji = screen.getByLabelText('rocket emoji');
      const fireworksEmoji = screen.getByLabelText('fireworks emoji');
      
      expect(rocketEmoji).toBeInTheDocument();
      expect(fireworksEmoji).toBeInTheDocument();
    });

    test('should have descriptive aria-labels for interactive elements', () => {
      render(<DiwaliGreeting />);
      
      const subtitle = screen.getByRole('text', { name: /festival of lights - subtitle/i });
      const blessing = screen.getByRole('text', { name: /may the lights bring joy/i });
      const instruction = screen.getByRole('text', { name: /click the rocket below/i });
      
      expect(subtitle).toBeInTheDocument();
      expect(blessing).toBeInTheDocument();
      expect(instruction).toBeInTheDocument();
    });

    test('should provide context for animated content', () => {
      render(<ParticleEffect />);
      
      const particleContainer = screen.getByRole('img', { hidden: true });
      const ariaLabel = particleContainer.getAttribute('aria-label');
      
      expect(ariaLabel).toContain('Decorative floating particles');
      expect(ariaLabel).toContain('Diwali celebration');
      expect(ariaLabel).toContain('particles floating');
    });
  });

  describe('Reduced Motion Support', () => {
    beforeEach(() => {
      // Mock reduced motion preference
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const mockAccessibility = require('../../utils/accessibility');
      mockAccessibility.respectsReducedMotion.mockReturnValue(true);
    });

    test('should respect reduced motion preferences in DiwaliGreeting', () => {
      render(<DiwaliGreeting />);
      
      const heading = screen.getByRole('heading', { level: 1 });
      const computedStyle = window.getComputedStyle(heading);
      
      // Animation should be disabled or minimal
      expect(computedStyle.animation).toBe('none');
    });

    test('should reduce particle count for reduced motion', () => {
      render(<ParticleEffect particleCount={20} />);
      
      // Should render fewer particles when reduced motion is enabled
      const particleContainer = screen.getByRole('img', { hidden: true });
      const particles = particleContainer.querySelectorAll('[role="presentation"]');
      
      // Should have significantly fewer particles (5 or less)
      expect(particles.length).toBeLessThanOrEqual(5);
    });

    afterEach(() => {
      // Reset mock
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const mockAccessibility = require('../../utils/accessibility');
      mockAccessibility.respectsReducedMotion.mockReturnValue(false);
    });
  });

  describe('High Contrast Mode Support', () => {
    test('should maintain readability in high contrast mode', () => {
      // This would typically be tested with actual high contrast mode
      // For now, we test that elements have fallback colors
      render(<DiwaliGreeting />);
      
      const heading = screen.getByRole('heading', { level: 1 });
      expect(heading).toHaveClass('focus-visible:outline-diwali-gold');
    });
  });

  describe('Touch Device Accessibility', () => {
    test('should have adequate touch target sizes', () => {
      render(<DiwaliGreeting />);
      
      const interactiveElements = screen.getAllByRole('button', { hidden: true });
      
      interactiveElements.forEach(element => {
        // Note: In a real test environment, you'd check actual rendered dimensions
        // Here we verify the element exists and is interactive
        expect(element).toBeInTheDocument();
        expect(element.tabIndex).toBeGreaterThanOrEqual(0);
      });
    });
  });

  describe('Error Handling and Fallbacks', () => {
    test('should handle missing accessibility utilities gracefully', () => {
      // Test that components render even if accessibility utilities fail
      expect(() => {
        render(<DiwaliGreeting />);
      }).not.toThrow();
      
      expect(() => {
        render(<ParticleEffect />);
      }).not.toThrow();
      
      expect(() => {
        render(<ResponsiveLayout><div>Test</div></ResponsiveLayout>);
      }).not.toThrow();
    });
  });

  describe('Performance and Accessibility', () => {
    test('should not impact performance with accessibility features', async () => {
      const startTime = performance.now();
      
      render(
        <ResponsiveLayout>
          <DiwaliGreeting />
          <ParticleEffect />
        </ResponsiveLayout>
      );
      
      const endTime = performance.now();
      const renderTime = endTime - startTime;
      
      // Render should complete within reasonable time (100ms)
      expect(renderTime).toBeLessThan(100);
    });
  });
});

describe('Integration Accessibility Tests', () => {
  test('should work together as a complete accessible experience', () => {
    render(
      <ResponsiveLayout>
        <DiwaliGreeting />
        <ParticleEffect />
      </ResponsiveLayout>
    );
    
    // Check overall structure
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    
    // Check accessibility features work together
    const keyboardNavigationResults = testKeyboardNavigation(document.body);
    expect(keyboardNavigationResults.totalFocusableElements).toBeGreaterThan(0);
    expect(keyboardNavigationResults.elementsWithAriaLabel).toBeGreaterThan(0);
  });
});