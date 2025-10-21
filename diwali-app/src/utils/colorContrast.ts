/**
 * Color contrast utilities for WCAG compliance testing
 */

// Diwali color palette for testing
export const DIWALI_COLORS = {
  gold: '#FFD700',
  orange: '#FF6B35', 
  red: '#DC143C',
  deepBlue: '#1E3A8A',
  darkPurple: '#4C1D95',
  white: '#FFFFFF',
  black: '#000000'
} as const;

// Convert hex to RGB
export const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
};

// Calculate relative luminance
export const getRelativeLuminance = (color: string): number => {
  const { r, g, b } = hexToRgb(color);
  
  const sRGB = [r, g, b].map(c => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * sRGB[0] + 0.7152 * sRGB[1] + 0.0722 * sRGB[2];
};

// Calculate contrast ratio
export const getContrastRatio = (color1: string, color2: string): number => {
  const lum1 = getRelativeLuminance(color1);
  const lum2 = getRelativeLuminance(color2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);

  return (brightest + 0.05) / (darkest + 0.05);
};

// WCAG compliance levels
export const WCAG_LEVELS = {
  AA_NORMAL: 4.5,
  AA_LARGE: 3.0,
  AAA_NORMAL: 7.0,
  AAA_LARGE: 4.5
} as const;

// Check WCAG compliance
export const checkWCAGCompliance = (foreground: string, background: string) => {
  const ratio = getContrastRatio(foreground, background);
  
  return {
    ratio: Math.round(ratio * 100) / 100,
    AA: {
      normal: ratio >= WCAG_LEVELS.AA_NORMAL,
      large: ratio >= WCAG_LEVELS.AA_LARGE
    },
    AAA: {
      normal: ratio >= WCAG_LEVELS.AAA_NORMAL,
      large: ratio >= WCAG_LEVELS.AAA_LARGE
    }
  };
};

// Test all Diwali color combinations
export const testDiwaliColorContrasts = () => {
  const results: Array<{
    foreground: string;
    background: string;
    compliance: ReturnType<typeof checkWCAGCompliance>;
  }> = [];

  const colorEntries = Object.entries(DIWALI_COLORS);
  
  for (const [fgName, fgColor] of colorEntries) {
    for (const [bgName, bgColor] of colorEntries) {
      if (fgName !== bgName) {
        results.push({
          foreground: `${fgName} (${fgColor})`,
          background: `${bgName} (${bgColor})`,
          compliance: checkWCAGCompliance(fgColor, bgColor)
        });
      }
    }
  }

  return results;
};

// Get recommended color combinations
export const getRecommendedColorCombinations = () => {
  const allCombinations = testDiwaliColorContrasts();
  
  return {
    AACompliant: allCombinations.filter(combo => combo.compliance.AA.normal),
    AAACompliant: allCombinations.filter(combo => combo.compliance.AAA.normal),
    largeTextAA: allCombinations.filter(combo => combo.compliance.AA.large),
    largeTextAAA: allCombinations.filter(combo => combo.compliance.AAA.large)
  };
};

// Specific combinations used in the app
export const APP_COLOR_COMBINATIONS = [
  {
    name: 'Main heading on dark background',
    foreground: DIWALI_COLORS.gold,
    background: DIWALI_COLORS.darkPurple
  },
  {
    name: 'Subtitle on dark background', 
    foreground: DIWALI_COLORS.orange,
    background: DIWALI_COLORS.deepBlue
  },
  {
    name: 'Body text on dark background',
    foreground: DIWALI_COLORS.white,
    background: DIWALI_COLORS.darkPurple
  },
  {
    name: 'Interactive elements',
    foreground: DIWALI_COLORS.gold,
    background: DIWALI_COLORS.deepBlue
  }
];

// Test app-specific color combinations
export const testAppColorContrasts = () => {
  return APP_COLOR_COMBINATIONS.map(combo => ({
    ...combo,
    compliance: checkWCAGCompliance(combo.foreground, combo.background)
  }));
};