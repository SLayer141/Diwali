import { render, screen } from '@testing-library/react';
import ResponsiveLayout from '../ResponsiveLayout';

// Mock Next.js dynamic viewport units
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

describe('ResponsiveLayout', () => {
  it('renders children correctly', () => {
    render(
      <ResponsiveLayout>
        <div data-testid="test-content">Test Content</div>
      </ResponsiveLayout>
    );
    
    expect(screen.getByTestId('test-content')).toBeInTheDocument();
  });

  it('applies correct responsive classes', () => {
    const { container } = render(
      <ResponsiveLayout>
        <div>Test Content</div>
      </ResponsiveLayout>
    );
    
    const layoutContainer = container.firstChild as HTMLElement;
    
    // Check for responsive layout classes
    expect(layoutContainer).toHaveClass('min-h-screen');
    expect(layoutContainer).toHaveClass('min-h-[100dvh]');
    expect(layoutContainer).toHaveClass('bg-gradient-to-br');
    expect(layoutContainer).toHaveClass('from-diwali-deep-blue');
    expect(layoutContainer).toHaveClass('via-diwali-dark-purple');
    expect(layoutContainer).toHaveClass('to-diwali-deep-blue');
  });

  it('includes decorative elements', () => {
    const { container } = render(
      <ResponsiveLayout>
        <div>Test Content</div>
      </ResponsiveLayout>
    );
    
    // Check for floating decorative elements
    const decorativeElements = container.querySelectorAll('[class*="animate-float"]');
    expect(decorativeElements.length).toBeGreaterThan(0);
  });

  it('has proper responsive container structure', () => {
    const { container } = render(
      <ResponsiveLayout>
        <div>Test Content</div>
      </ResponsiveLayout>
    );
    
    // Check for responsive container classes
    const responsiveContainer = container.querySelector('.w-full.px-4');
    expect(responsiveContainer).toBeInTheDocument();
    
    // Check for progressive enhancement classes
    expect(responsiveContainer).toHaveClass('sm:px-6');
    expect(responsiveContainer).toHaveClass('md:px-8');
    expect(responsiveContainer).toHaveClass('lg:px-12');
  });
});