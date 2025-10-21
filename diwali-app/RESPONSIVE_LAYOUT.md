# Responsive Layout Foundation

## Overview
The ResponsiveLayout component provides a mobile-first, responsive foundation for the Diwali web application. It implements viewport-based layout switching with progressive enhancement across different screen sizes.

## Features

### Mobile-First Approach
- Base styles optimized for mobile devices (320px+)
- Progressive enhancement for larger screens
- Touch-friendly spacing and interactions

### Responsive Breakpoints
- **Mobile**: < 640px (base styles)
- **Small**: 640px+ (sm:)
- **Medium**: 768px+ (md:)
- **Large**: 1024px+ (lg:)
- **Extra Large**: 1280px+ (xl:)

### Layout Features

#### Container Sizing
- Mobile: `max-w-sm` (384px)
- Small: `max-w-md` (448px)
- Medium: `max-w-2xl` (672px)
- Large: `max-w-4xl` (896px)
- Extra Large: `max-w-5xl` (1024px)

#### Responsive Spacing
- Mobile: `px-4 py-6` (16px horizontal, 24px vertical)
- Small: `px-6 py-8` (24px horizontal, 32px vertical)
- Medium: `px-8 py-12` (32px horizontal, 48px vertical)
- Large: `px-12 py-16` (48px horizontal, 64px vertical)

#### Content Spacing
- Mobile: `space-y-4` (16px vertical gaps)
- Small: `space-y-6` (24px vertical gaps)
- Medium: `space-y-8` (32px vertical gaps)
- Large: `space-y-12` (48px vertical gaps)

### Background System
- Multi-layer gradient background with depth
- Animated gradient shifting for visual interest
- Subtle pattern overlay for texture
- Responsive decorative floating elements

### Accessibility Features
- Proper semantic structure
- Focus management
- Reduced motion support
- High contrast mode compatibility
- Screen reader friendly

### Performance Optimizations
- Hardware acceleration for animations
- Efficient CSS transforms
- Modern viewport units (100dvh)
- Optimized background rendering

## Usage

```tsx
import ResponsiveLayout from '@/components/ResponsiveLayout';

export default function Page() {
  return (
    <ResponsiveLayout>
      <h1>Your content here</h1>
      <p>Content automatically adapts to screen size</p>
    </ResponsiveLayout>
  );
}
```

## Testing
The layout has been tested across:
- Mobile devices (375px - 767px)
- Tablets (768px - 1023px)
- Desktop screens (1024px+)
- Various browsers and devices

## Browser Support
- Modern browsers with CSS Grid and Flexbox support
- Graceful degradation for older browsers
- Progressive enhancement approach