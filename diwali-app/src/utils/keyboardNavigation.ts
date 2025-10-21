/**
 * Keyboard navigation utilities and testing helpers
 */

// Focusable element selectors
export const FOCUSABLE_SELECTORS = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
  'details > summary',
  'audio[controls]',
  'video[controls]'
].join(', ');

// Get all focusable elements in a container
export const getFocusableElements = (container: HTMLElement = document.body): HTMLElement[] => {
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTORS)) as HTMLElement[];
};

// Get the currently focused element
export const getCurrentlyFocused = (): HTMLElement | null => {
  return document.activeElement as HTMLElement;
};

// Check if an element is visible and focusable
export const isElementFocusable = (element: HTMLElement): boolean => {
  // Check if element is visible
  const style = window.getComputedStyle(element);
  if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
    return false;
  }

  // Check if element is not disabled
  if (element.hasAttribute('disabled')) {
    return false;
  }

  // Check tabindex
  const tabIndex = element.getAttribute('tabindex');
  if (tabIndex === '-1') {
    return false;
  }

  return true;
};

// Focus management utilities
export const focusElement = (element: HTMLElement): boolean => {
  if (!isElementFocusable(element)) {
    return false;
  }

  element.focus();
  return document.activeElement === element;
};

// Focus the first focusable element in a container
export const focusFirst = (container: HTMLElement = document.body): boolean => {
  const focusableElements = getFocusableElements(container);
  const firstFocusable = focusableElements.find(isElementFocusable);
  
  if (firstFocusable) {
    return focusElement(firstFocusable);
  }
  
  return false;
};

// Focus the last focusable element in a container
export const focusLast = (container: HTMLElement = document.body): boolean => {
  const focusableElements = getFocusableElements(container);
  const lastFocusable = [...focusableElements].reverse().find(isElementFocusable);
  
  if (lastFocusable) {
    return focusElement(lastFocusable);
  }
  
  return false;
};

// Focus the next focusable element
export const focusNext = (container: HTMLElement = document.body): boolean => {
  const focusableElements = getFocusableElements(container).filter(isElementFocusable);
  const currentIndex = focusableElements.indexOf(getCurrentlyFocused()!);
  
  if (currentIndex === -1) {
    return focusFirst(container);
  }
  
  const nextIndex = (currentIndex + 1) % focusableElements.length;
  return focusElement(focusableElements[nextIndex]);
};

// Focus the previous focusable element
export const focusPrevious = (container: HTMLElement = document.body): boolean => {
  const focusableElements = getFocusableElements(container).filter(isElementFocusable);
  const currentIndex = focusableElements.indexOf(getCurrentlyFocused()!);
  
  if (currentIndex === -1) {
    return focusLast(container);
  }
  
  const previousIndex = currentIndex === 0 ? focusableElements.length - 1 : currentIndex - 1;
  return focusElement(focusableElements[previousIndex]);
};

// Keyboard event handlers
export const handleArrowNavigation = (
  event: KeyboardEvent,
  container: HTMLElement,
  orientation: 'horizontal' | 'vertical' | 'both' = 'both'
) => {
  const { key } = event;
  
  switch (key) {
    case 'ArrowDown':
      if (orientation === 'vertical' || orientation === 'both') {
        event.preventDefault();
        focusNext(container);
      }
      break;
    case 'ArrowUp':
      if (orientation === 'vertical' || orientation === 'both') {
        event.preventDefault();
        focusPrevious(container);
      }
      break;
    case 'ArrowRight':
      if (orientation === 'horizontal' || orientation === 'both') {
        event.preventDefault();
        focusNext(container);
      }
      break;
    case 'ArrowLeft':
      if (orientation === 'horizontal' || orientation === 'both') {
        event.preventDefault();
        focusPrevious(container);
      }
      break;
    case 'Home':
      event.preventDefault();
      focusFirst(container);
      break;
    case 'End':
      event.preventDefault();
      focusLast(container);
      break;
  }
};

// Tab trap implementation
export const createTabTrap = (container: HTMLElement) => {
  const focusableElements = getFocusableElements(container).filter(isElementFocusable);
  
  if (focusableElements.length === 0) {
    return () => {}; // No cleanup needed
  }

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  const handleTabKey = (event: KeyboardEvent) => {
    if (event.key !== 'Tab') return;

    if (event.shiftKey) {
      // Shift + Tab
      if (document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }
    } else {
      // Tab
      if (document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  };

  container.addEventListener('keydown', handleTabKey);
  
  // Focus the first element initially
  firstElement.focus();

  // Return cleanup function
  return () => {
    container.removeEventListener('keydown', handleTabKey);
  };
};

// Test keyboard navigation
export const testKeyboardNavigation = (container: HTMLElement = document.body) => {
  const focusableElements = getFocusableElements(container);
  const results = {
    totalFocusableElements: focusableElements.length,
    visibleFocusableElements: focusableElements.filter(isElementFocusable).length,
    elementsWithTabIndex: focusableElements.filter(el => el.hasAttribute('tabindex')).length,
    elementsWithAriaLabel: focusableElements.filter(el => el.hasAttribute('aria-label')).length,
    elementsWithAriaLabelledBy: focusableElements.filter(el => el.hasAttribute('aria-labelledby')).length,
    interactiveElements: focusableElements.map(el => ({
      tagName: el.tagName.toLowerCase(),
      type: el.getAttribute('type'),
      role: el.getAttribute('role'),
      ariaLabel: el.getAttribute('aria-label'),
      tabIndex: el.getAttribute('tabindex'),
      id: el.id,
      className: el.className
    }))
  };

  return results;
};

// Check for proper focus indicators
export const checkFocusIndicators = (container: HTMLElement = document.body) => {
  const focusableElements = getFocusableElements(container);
  const results: Array<{
    element: HTMLElement;
    hasFocusStyles: boolean;
    hasCustomFocusStyles: boolean;
    focusStyleDetails: string[];
  }> = [];

  focusableElements.forEach(element => {
    // Temporarily focus the element to check styles
    const originalFocus = document.activeElement;
    element.focus();
    
    const computedStyle = window.getComputedStyle(element, ':focus');
    
    const focusStyleDetails: string[] = [];
    
    // Check for outline
    if (computedStyle.outline !== 'none' && computedStyle.outline !== '0px') {
      focusStyleDetails.push(`outline: ${computedStyle.outline}`);
    }
    
    // Check for box-shadow
    if (computedStyle.boxShadow !== 'none') {
      focusStyleDetails.push(`box-shadow: ${computedStyle.boxShadow}`);
    }
    
    // Check for border changes
    if (computedStyle.border !== window.getComputedStyle(element).border) {
      focusStyleDetails.push(`border: ${computedStyle.border}`);
    }

    results.push({
      element,
      hasFocusStyles: focusStyleDetails.length > 0,
      hasCustomFocusStyles: element.classList.contains('focus-visible') || 
                           element.classList.contains('focus:') ||
                           focusStyleDetails.some(style => style.includes('rgb')),
      focusStyleDetails
    });

    // Restore original focus
    if (originalFocus && originalFocus instanceof HTMLElement) {
      originalFocus.focus();
    }
  });

  return results;
};

// Accessibility keyboard shortcuts
export const ACCESSIBILITY_SHORTCUTS = {
  'Alt + 1': 'Skip to main content',
  'Alt + 2': 'Skip to navigation',
  'Tab': 'Move to next focusable element',
  'Shift + Tab': 'Move to previous focusable element',
  'Enter': 'Activate button or link',
  'Space': 'Activate button or checkbox',
  'Escape': 'Close modal or cancel action',
  'Arrow Keys': 'Navigate within components',
  'Home': 'Move to first item',
  'End': 'Move to last item'
} as const;

// Create skip links
export const createSkipLinks = () => {
  const skipLinks = [
    { href: '#main-content', text: 'Skip to main content' },
    { href: '#navigation', text: 'Skip to navigation' },
    { href: '#footer', text: 'Skip to footer' }
  ];

  const skipContainer = document.createElement('div');
  skipContainer.className = 'skip-links sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:bg-white focus:text-black focus:p-4';
  skipContainer.setAttribute('role', 'navigation');
  skipContainer.setAttribute('aria-label', 'Skip links');

  skipLinks.forEach(link => {
    const skipLink = document.createElement('a');
    skipLink.href = link.href;
    skipLink.textContent = link.text;
    skipLink.className = 'skip-link block mb-2 underline focus:outline-2 focus:outline-blue-500';
    skipContainer.appendChild(skipLink);
  });

  document.body.insertBefore(skipContainer, document.body.firstChild);
  
  return skipContainer;
};