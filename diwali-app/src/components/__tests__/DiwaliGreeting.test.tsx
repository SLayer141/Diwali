import { render, screen } from '@testing-library/react';
import DiwaliGreeting from '../DiwaliGreeting';
import { it } from 'node:test';
import { it } from 'node:test';
import { it } from 'node:test';
import { it } from 'node:test';
import { it } from 'node:test';
import { it } from 'node:test';
import { it } from 'node:test';
import { it } from 'node:test';
import { it } from 'node:test';
import { it } from 'node:test';
import { describe } from 'node:test';

// Mock CSS custom properties for testing
Object.defineProperty(window, 'getComputedStyle', {
  value: () => ({
    getPropertyValue: (prop: string) => {
      if (prop === '--text-4xl') return 'clamp(2.25rem, 1.8rem + 2.25vw, 3.75rem)';
      if (prop === '--text-8xl') return 'clamp(4rem, 2rem + 10vw, 8rem)';
      return '';
    },
  }),
});

describe('DiwaliGreeting Component', () => {
  it('renders the main Happy Diwali heading', () => {
    render(<DiwaliGreeting />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Happy Diwali');
  });

  it('renders the Festival of Lights subtitle', () => {
    render(<DiwaliGreeting />);
    
    const subtitle = screen.getByText('Festival of Lights');
    expect(subtitle).toBeInTheDocument();
  });

  it('has proper semantic HTML structure', () => {
    render(<DiwaliGreeting />);
    
    // Check for header element with banner role
    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();
    
    // Check for proper heading hierarchy
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
  });

  it('includes accessibility features', () => {
    render(<DiwaliGreeting />);
    
    // Check for ARIA labels
    const header = screen.getByLabelText('Diwali celebration greeting');
    expect(header).toBeInTheDocument();
    
    const heading = screen.getByLabelText('Happy Diwali - Festival of Lights celebration');
    expect(heading).toBeInTheDocument();
    
    // Check for screen reader description
    const description = screen.getByText(/Welcome to our Diwali celebration page/);
    expect(description).toBeInTheDocument();
    expect(description).toHaveClass('sr-only');
  });

  it('applies responsive typography classes', () => {
    render(<DiwaliGreeting />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveClass('text-4xl', 'md:text-8xl');
    
    const subtitle = screen.getByText('Festival of Lights');
    expect(subtitle).toHaveClass('text-lg', 'md:text-2xl');
  });

  it('applies gradient text effects via inline styles', () => {
    render(<DiwaliGreeting />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveStyle({
      background: 'linear-gradient(to right, #FFD700, #FF6B35, #DC143C)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    });
  });

  it('includes animation classes', () => {
    render(<DiwaliGreeting />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveClass('animate-text-reveal');
    
    const subtitle = screen.getByText('Festival of Lights');
    expect(subtitle).toHaveClass('animate-fade-in-delayed');
  });

  it('includes staggered animation for text elements', () => {
    render(<DiwaliGreeting />);
    
    const happySpan = screen.getByText('Happy');
    const diwaliSpan = screen.getByText('Diwali');
    
    expect(happySpan).toHaveClass('animate-slide-in-left');
    expect(diwaliSpan).toHaveClass('animate-slide-in-right');
    
    // Check for staggered animation delays
    expect(happySpan).toHaveStyle({ animationDelay: '0.1s' });
    expect(diwaliSpan).toHaveStyle({ animationDelay: '0.3s' });
  });

  it('accepts custom className prop', () => {
    const customClass = 'custom-test-class';
    render(<DiwaliGreeting className={customClass} />);
    
    const header = screen.getByRole('banner');
    expect(header).toHaveClass(customClass);
  });

  it('has proper inline styles for responsive typography', () => {
    render(<DiwaliGreeting />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveStyle({
      fontSize: 'clamp(2.25rem, 1.8rem + 2.25vw, 8rem)',
      lineHeight: '1.1'
    });
    
    const subtitle = screen.getByText('Festival of Lights');
    expect(subtitle).toHaveStyle({
      fontSize: 'clamp(1.125rem, 1rem + 0.625vw, 2rem)'
    });
  });
});