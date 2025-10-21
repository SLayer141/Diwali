import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "../styles/browserFallbacks.css";
import ClientOnly from "@/components/ClientOnly";
import BrowserCompatibilityProvider, { BrowserCompatibilityGate } from "@/components/BrowserCompatibilityProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap", // Optimize font loading
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap", // Optimize font loading
  preload: false, // Lazy load since it's not critical
});

export const metadata: Metadata = {
  title: "Happy Diwali - Festival of Lights",
  description: "A beautiful, responsive Diwali greeting with festive animations and cultural design elements",
  keywords: "Diwali, Festival of Lights, Happy Diwali, Indian Festival, Celebration",
  robots: "index, follow",
  openGraph: {
    title: "Happy Diwali - Festival of Lights",
    description: "A beautiful, responsive Diwali greeting with festive animations and cultural design elements",
    type: "website",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to external domains for better performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS prefetch for potential external resources */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        
        {/* Resource hints for critical resources */}
        <link rel="preload" href="/fonts" as="fetch" crossOrigin="anonymous" />
        
        {/* Accessibility meta tags */}
        <meta name="color-scheme" content="dark light" />
        <meta name="theme-color" content="#4C1D95" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#FFD700" media="(prefers-color-scheme: light)" />
        
        {/* Browser compatibility detection script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Add no-js class that will be removed when JS loads
              document.documentElement.classList.add('no-js');
              
              // Remove no-js class when JS is available
              document.addEventListener('DOMContentLoaded', function() {
                document.documentElement.classList.remove('no-js');
              });
              
              // Basic feature detection for critical CSS
              if (!CSS.supports('display', 'grid')) {
                document.documentElement.classList.add('no-grid');
              }
              if (!CSS.supports('display', 'flex')) {
                document.documentElement.classList.add('no-flexbox');
              }
              if (!CSS.supports('animation', 'test 1s')) {
                document.documentElement.classList.add('no-animations');
              }
              if (!CSS.supports('backdrop-filter', 'blur(10px)')) {
                document.documentElement.classList.add('no-backdrop-filter');
              }
              if (!CSS.supports('-webkit-background-clip', 'text')) {
                document.documentElement.classList.add('no-background-clip-text');
              }
              if (!CSS.supports('transform', 'translateZ(0)')) {
                document.documentElement.classList.add('no-3d-transforms');
              }
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Skip links for keyboard navigation */}
        <div className="skip-links">
          <a 
            href="#main-content" 
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-diwali-gold focus:text-black focus:px-4 focus:py-2 focus:rounded focus:outline-none focus:ring-2 focus:ring-white"
          >
            Skip to main content
          </a>
        </div>
        <main id="main-content" role="main">
          <ClientOnly>
            <BrowserCompatibilityProvider enableTesting={true} enableLogging={process.env.NODE_ENV === 'development'}>
              <BrowserCompatibilityGate>
                {children}
              </BrowserCompatibilityGate>
            </BrowserCompatibilityProvider>
          </ClientOnly>
        </main>
        
        {/* Accessibility live region for announcements */}
        <div 
          id="accessibility-announcements" 
          aria-live="polite" 
          aria-atomic="true" 
          className="sr-only"
        ></div>
        
        {/* Performance monitoring script - client-side only */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                // Check if we're in development mode
                const isDevelopment = window.location.hostname === 'localhost' || 
                                     window.location.hostname === '127.0.0.1' ||
                                     window.location.hostname.includes('dev');
                
                if (isDevelopment) {
                  // Simple performance monitoring
                  window.addEventListener('load', () => {
                    setTimeout(() => {
                      const perfData = performance.getEntriesByType('navigation')[0];
                      console.log('Performance Metrics:', {
                        loadTime: perfData.loadEventEnd - perfData.loadEventStart,
                        domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
                        totalTime: perfData.loadEventEnd - perfData.fetchStart
                      });
                    }, 0);
                  });
                  
                  // Accessibility audit in development
                  if (window.location.search.includes('a11y-audit')) {
                    import('/src/utils/accessibilityAudit.js').then(module => {
                      setTimeout(() => module.runAccessibilityAudit(), 2000);
                    }).catch(() => {
                      console.log('Accessibility audit module not available');
                    });
                  }
                }
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
