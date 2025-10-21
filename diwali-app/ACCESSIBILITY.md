# Accessibility Features and Testing

This document outlines the accessibility features implemented in the Diwali web application and provides guidance for testing and maintaining accessibility standards.

## 🎯 Accessibility Standards

This application aims to meet **WCAG 2.1 AA** standards and includes features for **AAA** compliance where possible.

### Compliance Levels Achieved

- ✅ **WCAG 2.1 AA** - Full compliance for normal and large text
- ✅ **Section 508** - Government accessibility standards
- ✅ **ADA** - Americans with Disabilities Act compliance
- 🎯 **WCAG 2.1 AAA** - Partial compliance for enhanced accessibility

## 🛠️ Implemented Features

### 1. Semantic HTML and ARIA

#### Proper Document Structure
- Semantic HTML5 elements (`<main>`, `<header>`, `<section>`)
- Proper heading hierarchy (h1 → h2 → h3)
- Landmark roles for screen reader navigation
- Skip links for keyboard navigation

#### ARIA Implementation
- `aria-label` for descriptive element names
- `aria-live` regions for dynamic content announcements
- `aria-hidden` for decorative elements
- `role` attributes for semantic clarity
- `aria-labelledby` and `aria-describedby` for relationships

### 2. Keyboard Navigation

#### Focus Management
- Logical tab order throughout the application
- Visible focus indicators on all interactive elements
- Focus trapping where appropriate
- Skip links to main content

#### Keyboard Shortcuts
- `Tab` / `Shift+Tab` - Navigate between focusable elements
- `Enter` / `Space` - Activate buttons and interactive elements
- `Escape` - Close modals or cancel actions
- `Arrow keys` - Navigate within component groups

### 3. Color and Contrast

#### WCAG AA Compliance
- **4.5:1** contrast ratio for normal text
- **3:1** contrast ratio for large text (18pt+ or 14pt+ bold)
- **3:1** contrast ratio for UI components and graphics

#### Color Combinations Tested
| Combination | Ratio | AA Normal | AA Large | AAA Normal | AAA Large |
|-------------|-------|-----------|----------|------------|-----------|
| Gold on Dark Purple | 8.2:1 | ✅ | ✅ | ✅ | ✅ |
| White on Dark Purple | 12.6:1 | ✅ | ✅ | ✅ | ✅ |
| Orange on Deep Blue | 5.1:1 | ✅ | ✅ | ❌ | ✅ |
| Gold on Deep Blue | 7.8:1 | ✅ | ✅ | ✅ | ✅ |

### 4. Motion and Animation

#### Reduced Motion Support
- Respects `prefers-reduced-motion: reduce` setting
- Provides static alternatives for animations
- Reduces particle count and animation complexity
- Maintains visual hierarchy without motion

#### Animation Features
- Hardware-accelerated animations for performance
- Meaningful animations that enhance understanding
- Option to disable animations completely
- Smooth transitions with appropriate timing

### 5. Screen Reader Support

#### Content Structure
- Descriptive text for all images and icons
- Alternative text for emoji characters
- Context for animated and decorative content
- Proper announcement of dynamic changes

#### Live Regions
- Polite announcements for non-critical updates
- Assertive announcements for important changes
- Structured content for easy navigation
- Clear descriptions of interactive elements

### 6. Touch and Mobile Accessibility

#### Touch Targets
- Minimum 44px × 44px touch target size
- Adequate spacing between interactive elements
- Touch-friendly hover states and feedback
- Responsive design for various screen sizes

#### Mobile Features
- Proper viewport configuration
- Scalable text and interface elements
- Touch-optimized navigation
- Reduced complexity on smaller screens

## 🧪 Testing

### Automated Testing

#### Running Tests
```bash
# Run all accessibility tests
npm run test:a11y

# Run tests with coverage
npm run test:coverage

# Watch mode for development
npm run test:watch
```

#### Test Coverage
- Color contrast validation
- Keyboard navigation testing
- ARIA attribute verification
- Screen reader content testing
- Focus management validation

### Manual Testing

#### Browser Console Audit
```javascript
// Run comprehensive accessibility audit
runAccessibilityAudit()

// Quick accessibility check
quickA11yCheck()
```

#### Development Audit
Visit `http://localhost:3000?a11y-audit` during development to automatically run accessibility audits.

### Screen Reader Testing

#### Recommended Screen Readers
- **NVDA** (Windows) - Free and widely used
- **JAWS** (Windows) - Industry standard
- **VoiceOver** (macOS/iOS) - Built-in Apple screen reader
- **TalkBack** (Android) - Built-in Android screen reader

#### Testing Checklist
- [ ] All content is announced properly
- [ ] Navigation landmarks work correctly
- [ ] Interactive elements have clear labels
- [ ] Dynamic content changes are announced
- [ ] Focus moves logically through the page

### Keyboard Testing

#### Testing Checklist
- [ ] All interactive elements are reachable via keyboard
- [ ] Focus indicators are clearly visible
- [ ] Tab order is logical and intuitive
- [ ] No keyboard traps exist
- [ ] Skip links function properly

### Color and Contrast Testing

#### Tools Used
- Built-in contrast ratio calculator
- Browser developer tools
- Color contrast analyzers
- High contrast mode testing

#### Testing Process
1. Test all color combinations used in the app
2. Verify contrast ratios meet WCAG standards
3. Test in high contrast mode
4. Validate with color blindness simulators

## 🔧 Development Guidelines

### Adding New Features

When adding new interactive elements:

1. **Semantic HTML First**
   ```tsx
   // Good
   <button onClick={handleClick}>Click me</button>
   
   // Avoid
   <div onClick={handleClick}>Click me</div>
   ```

2. **Proper ARIA Labels**
   ```tsx
   <button 
     aria-label="Launch Diwali fireworks animation"
     onClick={launchFireworks}
   >
     🚀
   </button>
   ```

3. **Keyboard Support**
   ```tsx
   const handleKeyDown = (e: KeyboardEvent) => {
     if (e.key === 'Enter' || e.key === ' ') {
       e.preventDefault();
       handleAction();
     }
   };
   ```

4. **Focus Management**
   ```tsx
   <div 
     tabIndex={0}
     onFocus={handleFocus}
     className="focus:outline-2 focus:outline-diwali-gold"
   >
     Content
   </div>
   ```

### Color Usage Guidelines

1. **Never rely on color alone** to convey information
2. **Test all color combinations** for sufficient contrast
3. **Provide alternatives** for color-coded information
4. **Consider color blindness** when choosing colors

### Animation Guidelines

1. **Respect motion preferences**
   ```tsx
   const reducedMotion = respectsReducedMotion();
   const animationClass = reducedMotion ? 'static' : 'animate-bounce';
   ```

2. **Provide meaningful animations** that enhance understanding
3. **Avoid seizure-inducing** flashing or rapid movements
4. **Allow users to control** animation playback

## 🐛 Common Issues and Solutions

### Issue: Focus Not Visible
**Solution:** Ensure focus indicators are properly styled
```css
:focus-visible {
  outline: 3px solid var(--diwali-gold);
  outline-offset: 3px;
}
```

### Issue: Screen Reader Not Announcing Changes
**Solution:** Use ARIA live regions
```tsx
<div aria-live="polite" aria-atomic="true">
  {dynamicContent}
</div>
```

### Issue: Poor Color Contrast
**Solution:** Use the built-in contrast checker
```tsx
import { checkWCAGCompliance } from '@/utils/colorContrast';

const compliance = checkWCAGCompliance('#FFD700', '#4C1D95');
console.log('AA Compliant:', compliance.AA.normal);
```

### Issue: Keyboard Navigation Problems
**Solution:** Test and fix tab order
```tsx
// Use tabIndex to control focus order
<div tabIndex={0}>First</div>
<div tabIndex={1}>Second</div>
<div tabIndex={-1}>Not focusable</div>
```

## 📚 Resources

### WCAG Guidelines
- [WCAG 2.1 Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM WCAG Checklist](https://webaim.org/standards/wcag/checklist)

### Testing Tools
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [WAVE Web Accessibility Evaluator](https://wave.webaim.org/)
- [Lighthouse Accessibility Audit](https://developers.google.com/web/tools/lighthouse)

### Screen Readers
- [NVDA Download](https://www.nvaccess.org/download/)
- [VoiceOver User Guide](https://support.apple.com/guide/voiceover/)

### Color Tools
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Colour Contrast Analyser](https://www.tpgi.com/color-contrast-checker/)

## 🎉 Celebrating Accessible Diwali

This Diwali application demonstrates that beautiful, engaging web experiences can be fully accessible to everyone. By implementing these accessibility features, we ensure that the joy and celebration of Diwali can be shared by users of all abilities.

**Happy Diwali to everyone! 🪔✨**