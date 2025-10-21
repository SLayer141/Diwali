'use client';

import React from 'react';
import Link from 'next/link';
import CrossBrowserTestComponent from '@/components/CrossBrowserTestComponent';
import DiwaliGreeting from '@/components/DiwaliGreeting';
import ParticleEffect from '@/components/ParticleEffect';

export default function TestCompatibilityPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background particle effects */}
      <ParticleEffect particleCount={15} className="opacity-60" />
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">
            Cross-Browser Compatibility Test
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            This page demonstrates the cross-browser compatibility features and testing utilities 
            implemented for the Diwali web application.
          </p>
        </div>

        {/* Sample Diwali Greeting for visual testing */}
        <div className="mb-12">
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <h2 className="text-2xl font-semibold text-white mb-4 text-center">Sample Greeting Component</h2>
            <DiwaliGreeting className="scale-75 transform-origin-center" />
          </div>
        </div>

        {/* Cross-browser test component */}
        <CrossBrowserTestComponent 
          showTestResults={true} 
          enableInteractiveTests={true} 
        />

        {/* Additional test elements */}
        <div className="mt-12 space-y-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">Visual Compatibility Tests</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Gradient Text Test */}
              <div className="text-center">
                <h4 className="text-lg font-bold gradient-text mb-2">Gradient Text</h4>
                <p className="text-sm text-white/70">Tests background-clip: text support</p>
              </div>

              {/* Backdrop Filter Test */}
              <div className="relative">
                <div className="w-full h-20 bg-gradient-to-r from-diwali-gold to-diwali-orange rounded-lg"></div>
                <div className="absolute inset-2 bg-white/20 backdrop-blur-md rounded border border-white/30 flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">Backdrop Filter</span>
                </div>
              </div>

              {/* CSS Grid Test */}
              <div className="grid grid-cols-2 gap-2 h-20">
                <div className="bg-diwali-gold/30 rounded flex items-center justify-center text-xs text-white">1</div>
                <div className="bg-diwali-orange/30 rounded flex items-center justify-center text-xs text-white">2</div>
                <div className="bg-diwali-red/30 rounded flex items-center justify-center text-xs text-white">3</div>
                <div className="bg-diwali-gold/30 rounded flex items-center justify-center text-xs text-white">4</div>
              </div>

              {/* 3D Transform Test */}
              <div className="flex items-center justify-center h-20">
                <div 
                  className="w-12 h-12 bg-diwali-gold rounded-lg"
                  style={{
                    transform: 'rotateY(45deg) rotateX(15deg) translateZ(20px)',
                    transformStyle: 'preserve-3d'
                  }}
                ></div>
              </div>
            </div>
          </div>

          {/* Animation Performance Test */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">Animation Performance Test</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 bg-diwali-gold/20 rounded-full flex items-center justify-center">
                  <div className="w-8 h-8 bg-diwali-gold rounded-full animate-spin"></div>
                </div>
                <p className="text-sm text-white/70">Spin Animation</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 bg-diwali-orange/20 rounded-lg flex items-center justify-center">
                  <div className="w-8 h-8 bg-diwali-orange rounded animate-pulse"></div>
                </div>
                <p className="text-sm text-white/70">Pulse Animation</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 bg-diwali-red/20 rounded-lg flex items-center justify-center">
                  <div className="w-8 h-8 bg-diwali-red rounded animate-bounce"></div>
                </div>
                <p className="text-sm text-white/70">Bounce Animation</p>
              </div>
            </div>
          </div>

          {/* Responsive Design Test */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">Responsive Design Test</h3>
            
            <div className="space-y-4">
              <div className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-white">
                Responsive Text: This text changes size based on screen width
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <div className="bg-diwali-gold/20 p-4 rounded text-center text-white">Mobile+</div>
                <div className="bg-diwali-orange/20 p-4 rounded text-center text-white hidden sm:block">Tablet+</div>
                <div className="bg-diwali-red/20 p-4 rounded text-center text-white hidden md:block">Desktop+</div>
                <div className="bg-diwali-gold/20 p-4 rounded text-center text-white hidden lg:block">Large+</div>
              </div>
            </div>
          </div>

          {/* Accessibility Test */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">Accessibility Features Test</h3>
            
            <div className="space-y-4">
              <button className="px-4 py-2 bg-diwali-gold text-black rounded-lg font-semibold hover:bg-diwali-orange focus:outline-none focus:ring-2 focus:ring-diwali-gold focus:ring-offset-2 focus:ring-offset-purple-900 transition-colors">
                Focusable Button
              </button>
              
              <div className="text-white">
                <p className="mb-2">Screen reader announcement test:</p>
                <div 
                  role="status" 
                  aria-live="polite" 
                  className="bg-black/20 p-3 rounded border border-white/20"
                >
                  This content will be announced to screen readers when it changes.
                </div>
              </div>
              
              <div className="text-white">
                <p className="mb-2">High contrast mode support:</p>
                <div className="p-3 border border-diwali-gold rounded">
                  This content adapts to high contrast mode preferences.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back to main page */}
        <div className="text-center mt-12">
          <Link 
            href="/" 
            className="inline-block px-6 py-3 bg-diwali-gold text-black rounded-lg font-semibold hover:bg-diwali-orange transition-colors focus:outline-none focus:ring-2 focus:ring-diwali-gold focus:ring-offset-2 focus:ring-offset-purple-900"
          >
            Back to Diwali Celebration
          </Link>
        </div>
      </div>
    </div>
  );
}