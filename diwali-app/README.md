# 🪔 Diwali Web Application

A beautiful, responsive Next.js web application celebrating Diwali (Festival of Lights) with animated greetings, interactive elements, and festive visual effects.

![Diwali App](https://img.shields.io/badge/Festival-Diwali%202024-gold?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15.5.6-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- **🎨 Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **🌟 Animated Greetings**: Beautiful "Happy Diwali" message with gradient text effects
- **🚀 Interactive Elements**: Clickable firecracker with explosion animations and special messages
- **✨ Particle Effects**: Floating particles and sparkles for festive atmosphere
- **🕉️ Cultural Elements**: Traditional Diwali colors, patterns, and symbols
- **♿ Accessibility**: Full keyboard navigation and screen reader support
- **⚡ Performance Optimized**: Lazy loading, efficient animations, and 60fps performance
- **🌙 Reduced Motion**: Respects user accessibility preferences

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.6 with App Router
- **Styling**: Tailwind CSS with custom animations
- **Animations**: CSS keyframes and hardware acceleration
- **Typography**: Google Fonts (Poppins)
- **Language**: TypeScript
- **Testing**: Vitest and React Testing Library
- **Performance**: Lazy loading and progressive enhancement

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/SLayer141/diwali.git
cd diwali/diwali-app
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production  
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests with Vitest
- `npm run test:watch` - Run tests in watch mode

## 📁 Project Structure

```
diwali-app/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── globals.css        # Global styles and animations
│   │   ├── layout.tsx         # Root layout with metadata
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   │   ├── DiwaliGreeting.tsx # Main greeting component
│   │   ├── ParticleEffect.tsx # Floating particles
│   │   ├── Firecracker.tsx    # Interactive firecracker
│   │   ├── ResponsiveLayout.tsx # Layout wrapper
│   │   ├── DiwaliDecorations.tsx # Background decorations
│   │   └── PerformanceOptimizedHome.tsx # Main container
│   └── utils/                 # Utility functions
│       ├── accessibility.ts   # Accessibility helpers
│       ├── performance.ts     # Performance monitoring
│       └── browserCompatibility.ts # Cross-browser support
├── public/                    # Static assets
├── .kiro/                     # Kiro IDE specifications
└── verification docs/         # Task completion documentation
```

## 🎯 Features in Detail

### 📱 Responsive Design
- Mobile-first approach with Tailwind CSS
- Fluid typography using `clamp()` functions
- Optimized layouts for all screen sizes (3