import { ColorShade } from '@/types';

// Color palette with 20 color families, each with 4 intensity levels
export const colorPalette: Record<string, ColorShade> = {
  // Blues
  blue: {
    light: '#dbeafe',      // blue-100
    medium: '#60a5fa',     // blue-400
    strong: '#2563eb',     // blue-600
    veryStrong: '#1d4ed8'  // blue-700
  },
  sky: {
    light: '#e0f2fe',      // sky-100
    medium: '#38bdf8',     // sky-400
    strong: '#0284c7',     // sky-600
    veryStrong: '#0369a1'  // sky-700
  },
  indigo: {
    light: '#e0e7ff',      // indigo-100
    medium: '#818cf8',     // indigo-400
    strong: '#4f46e5',     // indigo-600
    veryStrong: '#4338ca'  // indigo-700
  },

  // Greens
  green: {
    light: '#dcfce7',      // green-100
    medium: '#4ade80',     // green-400
    strong: '#16a34a',     // green-600
    veryStrong: '#15803d'  // green-700
  },
  emerald: {
    light: '#d1fae5',      // emerald-100
    medium: '#34d399',     // emerald-400
    strong: '#059669',     // emerald-600
    veryStrong: '#047857'  // emerald-700
  },
  teal: {
    light: '#ccfbf1',      // teal-100
    medium: '#2dd4bf',     // teal-400
    strong: '#0d9488',     // teal-600
    veryStrong: '#0f766e'  // teal-700
  },

  // Purples
  purple: {
    light: '#f3e8ff',      // purple-100
    medium: '#a78bfa',     // purple-400
    strong: '#9333ea',     // purple-600
    veryStrong: '#7c3aed'  // purple-700
  },
  violet: {
    light: '#ede9fe',      // violet-100
    medium: '#c4b5fd',     // violet-400
    strong: '#7c3aed',     // violet-600
    veryStrong: '#6d28d9'  // violet-700
  },
  magenta: {
    light: '#fce7f3',      // pink-100
    medium: '#f472b6',     // pink-400
    strong: '#db2777',     // pink-600
    veryStrong: '#be185d'  // pink-700
  },

  // Pinks
  pink: {
    light: '#fce7f3',      // pink-100
    medium: '#f472b6',     // pink-400
    strong: '#db2777',     // pink-600
    veryStrong: '#be185d'  // pink-700
  },
  rose: {
    light: '#ffe4e6',      // rose-100
    medium: '#fb7185',     // rose-400
    strong: '#e11d48',     // rose-600
    veryStrong: '#be123c'  // rose-700
  },
  hotPink: {
    light: '#fdf2f8',      // pink-50
    medium: '#f472b6',     // pink-400
    strong: '#ec4899',     // pink-500
    veryStrong: '#db2777'  // pink-600
  },

  // Reds
  red: {
    light: '#fee2e2',      // red-100
    medium: '#f87171',     // red-400
    strong: '#dc2626',     // red-600
    veryStrong: '#b91c1c'  // red-700
  },
  orange: {
    light: '#fed7aa',      // orange-200
    medium: '#fb923c',     // orange-400
    strong: '#ea580c',     // orange-600
    veryStrong: '#c2410c'  // orange-700
  },

  // Yellows
  yellow: {
    light: '#fef3c7',      // yellow-100
    medium: '#fbbf24',     // yellow-400
    strong: '#d97706',     // yellow-600
    veryStrong: '#b45309'  // yellow-700
  },
  amber: {
    light: '#fef3c7',      // amber-100
    medium: '#f59e0b',     // amber-500
    strong: '#d97706',     // amber-600
    veryStrong: '#b45309'  // amber-700
  },

  // Grays
  gray: {
    light: '#f3f4f6',      // gray-100
    medium: '#9ca3af',     // gray-400
    strong: '#4b5563',     // gray-600
    veryStrong: '#374151'  // gray-700
  },
  slate: {
    light: '#f1f5f9',      // slate-100
    medium: '#64748b',     // slate-500
    strong: '#334155',     // slate-700
    veryStrong: '#1e293b'  // slate-800
  },

  // Others
  cyan: {
    light: '#cffafe',      // cyan-100
    medium: '#22d3ee',     // cyan-400
    strong: '#0891b2',     // cyan-600
    veryStrong: '#0e7490'  // cyan-700
  },
  lime: {
    light: '#ecfccb',      // lime-100
    medium: '#a3e635',     // lime-400
    strong: '#65a30d',     // lime-600
    veryStrong: '#4d7c0f'  // lime-700
  }
};

/**
 * Get a specific color shade by color name and intensity level
 * @param colorName - The name of the color from the palette
 * @param intensity - The intensity level (1-4)
 * @returns The hex color code
 */
export const getColorShade = (colorName: string, intensity: number): string => {
  const color = colorPalette[colorName];
  if (!color) return '#e5e7eb'; // Default gray if color not found

  switch (intensity) {
    case 1:
      return color.light;
    case 2:
      return color.medium;
    case 3:
      return color.strong;
    case 4:
      return color.veryStrong;
    default:
      return '#e5e7eb'; // Default gray for intensity 0 or invalid
  }
};

/**
 * Get the intensity key based on the intensity number
 * @param intensity - The intensity level (1-4)
 * @returns The intensity key string
 */
export const getIntensityKey = (intensity: number): string => {
  switch (intensity) {
    case 1:
      return 'light';
    case 2:
      return 'medium';
    case 3:
      return 'strong';
    case 4:
      return 'veryStrong';
    default:
      return 'light';
  }
};

/**
 * Get all available color names
 * @returns Array of color names
 */
export const getAvailableColors = (): string[] => {
  return Object.keys(colorPalette);
};

/**
 * Get the background color for a task based on its color and intensity
 * @param colorName - The name of the color
 * @param intensity - The intensity level (0-4)
 * @returns The background color hex code
 */
export const getTaskBackgroundColor = (colorName: string, intensity: number): string => {
  if (intensity === 0) return 'transparent';
  
  // For better visual distinction, we'll use different opacity levels
  const baseColor = getColorShade(colorName, intensity);
  
  // Add some opacity variation based on intensity
  switch (intensity) {
    case 1:
      return baseColor + '80'; // 50% opacity
    case 2:
      return baseColor + 'A0'; // 63% opacity
    case 3:
      return baseColor + 'C0'; // 75% opacity
    case 4:
      return baseColor; // Full opacity
    default:
      return baseColor;
  }
};

/**
 * Get the border color for a task based on its color and intensity
 * @param colorName - The name of the color
 * @param intensity - The intensity level (0-4)
 * @returns The border color hex code
 */
export const getTaskBorderColor = (colorName: string, intensity: number): string => {
  if (intensity === 0) return '#e5e7eb'; // Light gray for empty cells
  return getColorShade(colorName, intensity);
};

/**
 * Get a random color from the palette
 * @returns A random color name
 */
export const getRandomColor = (): string => {
  const colors = getAvailableColors();
  return colors[Math.floor(Math.random() * colors.length)];
};
