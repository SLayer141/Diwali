'use client';

import React, { useState } from 'react';
import { 
  useBrowserCompatibility, 
  useBrowserAnimationSettings, 
  useFeatureSupport,
  usePerformanceLevel 
} from './BrowserCompatibilityProvider';
import { runCrossBrowserTests, generateTestReport, type CrossBrowserTestReport } from '@/utils/crossBrowserTesting';

interface TestComponentProps {
  showTestResults?: boolean;
  enableInteractiveTests?: boolean;
}

export default function CrossBrowserTestComponent({ 
  showTestResults = false,
  enableInteractiveTests = false 
}: TestComponentProps) {
  const { browserInfo, testReport } = useBrowserCompatibility();
  const animationSettings = useBrowserAnimationSettings();
  const supportsModernCSS = useFeatureSupport('supportsModernCSS');
  const supportsAnimations = useFeatureSupport('supportsAnimations');
  const supportsTransforms3D = useFeatureSupport('supportsTransforms3D');
  const performanceLevel = usePerformanceLevel();
  
  const [interactiveTestResults, setInteractiveTestResults] = useState<CrossBrowserTestReport | null>(null);
  const [isRunningTests, setIsRunningTests] = useState(false);

  const runInteractiveTests = async () => {
    setIsRunningTests(true);
    try {
      const results = await runCrossBrowserTests();
      setInteractiveTestResults(results);
    } catch (error) {
      console.error('Failed to run interactive tests:', error);
    } finally {
      setIsRunningTests(false);
    }
  };

  // Test different CSS features with visual feedback
  const testFeatures = [
    {
      name: 'CSS Grid',
      supported: useFeatureSupport('supportsGridLayout'),
      testElement: (
        <div className="grid grid-cols-2 gap-2 w-16 h-16 bg-diwali-gold/20 rounded">
          <div className="bg-diwali-gold/50 rounded-sm"></div>
          <div className="bg-diwali-orange/50 rounded-sm"></div>
          <div className="bg-diwali-red/50 rounded-sm"></div>
          <div className="bg-diwali-gold/50 rounded-sm"></div>
        </div>
      )
    },
    {
      name: 'CSS Flexbox',
      supported: useFeatureSupport('supportsFlexbox'),
      testElement: (
        <div className="flex items-center justify-center w-16 h-16 bg-diwali-orange/20 rounded">
          <div className="w-8 h-8 bg-diwali-orange/70 rounded-full"></div>
        </div>
      )
    },
    {
      name: 'CSS Animations',
      supported: supportsAnimations,
      testElement: (
        <div className="w-16 h-16 bg-diwali-red/20 rounded flex items-center justify-center">
          <div className={`w-8 h-8 bg-diwali-red/70 rounded-full ${supportsAnimations ? 'animate-pulse' : ''}`}></div>
        </div>
      )
    },
    {
      name: '3D Transforms',
      supported: supportsTransforms3D,
      testElement: (
        <div className="w-16 h-16 bg-diwali-gold/20 rounded flex items-center justify-center">
          <div 
            className="w-8 h-8 bg-diwali-gold/70 rounded"
            style={{
              transform: supportsTransforms3D ? 'rotateY(45deg) translateZ(10px)' : 'rotate(45deg)'
            }}
          ></div>
        </div>
      )
    },
    {
      name: 'Backdrop Filter',
      supported: useFeatureSupport('supportsBackdropFilter'),
      testElement: (
        <div className="relative w-16 h-16 bg-gradient-to-br from-diwali-gold to-diwali-orange rounded overflow-hidden">
          <div className="absolute inset-2 bg-white/20 backdrop-blur-sm rounded border border-white/30"></div>
        </div>
      )
    },
    {
      name: 'Gradient Text',
      supported: supportsModernCSS,
      testElement: (
        <div className="w-16 h-16 bg-gray-900 rounded flex items-center justify-center">
          <span className="text-2xl font-bold gradient-text">A</span>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Browser Information Display */}
      {browserInfo && (
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-3">Browser Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-diwali-gold">Browser:</span> {browserInfo.name} {browserInfo.version}
            </div>
            <div>
              <span className="text-diwali-gold">Engine:</span> {browserInfo.engine}
            </div>
            <div>
              <span className="text-diwali-gold">Device:</span> {browserInfo.isMobile ? 'Mobile' : 'Desktop'}
            </div>
            <div>
              <span className="text-diwali-gold">Performance:</span> {performanceLevel}
            </div>
          </div>
        </div>
      )}

      {/* Animation Settings Display */}
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
        <h3 className="text-lg font-semibold text-white mb-3">Animation Configuration</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-diwali-gold">Duration:</span> {animationSettings.duration}ms
          </div>
          <div>
            <span className="text-diwali-gold">Easing:</span> {animationSettings.easing}
          </div>
          <div>
            <span className="text-diwali-gold">GPU Acceleration:</span> {animationSettings.useTransform3D ? 'Enabled' : 'Disabled'}
          </div>
          <div>
            <span className="text-diwali-gold">Particle Count:</span> {animationSettings.particleCount}
          </div>
        </div>
      </div>

      {/* Feature Support Visual Tests */}
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
        <h3 className="text-lg font-semibold text-white mb-4">Feature Support Tests</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {testFeatures.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="mb-2 flex justify-center">
                {feature.testElement}
              </div>
              <div className="text-xs text-white/80 mb-1">{feature.name}</div>
              <div className={`text-xs font-semibold ${feature.supported ? 'text-green-400' : 'text-red-400'}`}>
                {feature.supported ? '✅ Supported' : '❌ Not Supported'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Test Runner */}
      {enableInteractiveTests && (
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">Interactive Compatibility Tests</h3>
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={runInteractiveTests}
              disabled={isRunningTests}
              className="px-4 py-2 bg-diwali-gold text-black rounded-lg font-semibold hover:bg-diwali-orange transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isRunningTests ? 'Running Tests...' : 'Run Compatibility Tests'}
            </button>
            {interactiveTestResults && (
              <div className="text-sm text-white/80">
                Last run: {interactiveTestResults.timestamp.toLocaleTimeString()}
              </div>
            )}
          </div>
          
          {interactiveTestResults && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-sm">
                <div className={`font-semibold ${interactiveTestResults.overallPassed ? 'text-green-400' : 'text-red-400'}`}>
                  Status: {interactiveTestResults.overallPassed ? '✅ PASSED' : '❌ FAILED'}
                </div>
                <div className="text-white/80">
                  Tests: {interactiveTestResults.passedTests}/{interactiveTestResults.totalTests}
                </div>
                {interactiveTestResults.warnings > 0 && (
                  <div className="text-yellow-400">
                    ⚠️ {interactiveTestResults.warnings} warnings
                  </div>
                )}
                {interactiveTestResults.errors > 0 && (
                  <div className="text-red-400">
                    ❌ {interactiveTestResults.errors} errors
                  </div>
                )}
              </div>
              
              <div className="space-y-3">
                {interactiveTestResults.testSuites.map((suite, index) => (
                  <details key={index} className="bg-black/20 rounded-lg">
                    <summary className="p-3 cursor-pointer hover:bg-black/30 rounded-lg transition-colors">
                      <span className="font-semibold text-white">{suite.name}</span>
                      <span className="ml-2 text-sm text-white/60">
                        ({suite.tests.filter(t => t.passed).length}/{suite.tests.length} passed)
                      </span>
                    </summary>
                    <div className="p-3 pt-0 space-y-2">
                      {suite.tests.map((test, testIndex) => (
                        <div key={testIndex} className="flex items-start gap-2 text-sm">
                          <span className={`${test.passed ? 'text-green-400' : test.severity === 'error' ? 'text-red-400' : 'text-yellow-400'}`}>
                            {test.passed ? '✅' : test.severity === 'error' ? '❌' : '⚠️'}
                          </span>
                          <div>
                            <div className="text-white font-medium">{test.name}</div>
                            <div className="text-white/70">{test.message}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Test Report Display */}
      {showTestResults && testReport && (
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">Compatibility Test Report</h3>
          <pre className="text-xs text-white/80 bg-black/30 p-4 rounded-lg overflow-auto max-h-96">
            {generateTestReport(testReport)}
          </pre>
        </div>
      )}

      {/* Performance Demonstration */}
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
        <h3 className="text-lg font-semibold text-white mb-4">Performance Demonstration</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-2 bg-diwali-gold/20 rounded-full flex items-center justify-center">
              <div 
                className={`w-8 h-8 bg-diwali-gold rounded-full ${performanceLevel === 'high' ? 'animate-spin' : ''}`}
                style={{ 
                  animationDuration: performanceLevel === 'high' ? '2s' : performanceLevel === 'medium' ? '4s' : 'none'
                }}
              ></div>
            </div>
            <div className="text-sm text-white/80">Rotation Speed</div>
            <div className="text-xs text-diwali-gold">{performanceLevel} performance</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-2 bg-diwali-orange/20 rounded-lg flex items-center justify-center">
              <div 
                className={`w-8 h-8 bg-diwali-orange rounded ${animationSettings.enableComplexAnimations ? 'animate-pulse' : ''}`}
              ></div>
            </div>
            <div className="text-sm text-white/80">Pulse Effect</div>
            <div className="text-xs text-diwali-gold">
              {animationSettings.enableComplexAnimations ? 'Enabled' : 'Disabled'}
            </div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-2 bg-diwali-red/20 rounded-lg flex items-center justify-center relative overflow-hidden">
              {Array.from({ length: Math.min(animationSettings.particleCount, 8) }, (_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-diwali-red rounded-full opacity-60"
                  style={{
                    left: `${20 + (i * 8)}%`,
                    top: `${30 + (i % 3) * 20}%`,
                    animationDelay: `${i * 0.2}s`,
                    animation: animationSettings.enableComplexAnimations ? 'float 3s ease-in-out infinite' : 'none'
                  }}
                />
              ))}
            </div>
            <div className="text-sm text-white/80">Particle Count</div>
            <div className="text-xs text-diwali-gold">{animationSettings.particleCount} particles</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Add the float animation keyframes
const floatKeyframes = `
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-10px) rotate(120deg); }
    66% { transform: translateY(5px) rotate(240deg); }
  }
`;

// Inject the keyframes
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = floatKeyframes;
  document.head.appendChild(style);
}