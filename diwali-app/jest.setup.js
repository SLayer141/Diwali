import '@testing-library/jest-dom'

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
}

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
}

// Mock matchMedia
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
})

// Mock performance.now
global.performance.now = jest.fn(() => Date.now())

// Mock window.getComputedStyle
global.getComputedStyle = jest.fn((element, pseudoElement) => {
  const baseStyles = {
    getPropertyValue: jest.fn(() => ''),
    animation: 'none',
    outline: 'none',
    boxShadow: 'none',
    border: 'none',
    display: 'block',
    visibility: 'visible',
    opacity: '1'
  };
  
  // Mock focus styles for elements with focus classes
  if (pseudoElement === ':focus' || pseudoElement === ':focus-visible') {
    if (element.className && element.className.includes('focus-visible:outline')) {
      return {
        ...baseStyles,
        outline: '2px solid #FFD700',
        boxShadow: '0 0 0 2px rgba(255, 215, 0, 0.2)'
      };
    }
  }
  
  return baseStyles;
})

// Suppress console warnings for tests
const originalWarn = console.warn
beforeAll(() => {
  console.warn = (...args) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('Warning: ReactDOM.render is no longer supported')
    ) {
      return
    }
    originalWarn.call(console, ...args)
  }
})

afterAll(() => {
  console.warn = originalWarn
})