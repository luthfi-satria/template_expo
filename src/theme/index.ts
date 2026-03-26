// Theme colors generated from: https://coolors.co/ba1200-031927-9dd1f1-508aa8-c8e0f4

// primary = background
// secondary = text
// tertiary = hightlight

const commonProperties = {
  fontSizes: {
    xsmall: 12,
    small: 14,
    regular: 16,
    medium: 18,
    large: 24,
    extralarge: 32,
  },
  spacing: {
    xsmall: 5,
    small: 10,
    medium: 20,
    large: 40,
    extralarge: 60,
  },
  borderRadius: {
    small: 5,
    medium: 10,
    large: 20,
  },
  fontWeights: {
    light: '300' as const,
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  headings: {
    h1: {
      fontSize: 32,
      fontWeight: '700' as const,
    },
    h2: {
      fontSize: 24,
      fontWeight: '700' as const,
    },
    h3: {
      fontSize: 18,
      fontWeight: '600' as const,
    },
    h4: {
      fontSize: 14,
      fontWeight: '600' as const,
    },
    h5: {
      fontSize: 12,
      fontWeight: '600' as const,
    },
    h6: {
      fontSize: 10,
      fontWeight: '600' as const,
    }
  },
  badgeColors: {
    success: '#28b557',
    warning: '#c29c3c',
    info: '#3c9cc2',
    highlight: '#5728b5',
    error: '#ba1200',
    default: '#808080',
  }
};

export const darkTheme = {
  isDark: true,
  colors: {
    primary: '#031927',
    secondary: '#9dd1f1',
    tertiary: '#508aa8',
    accent: '#ba1200',
    error: '#ba1200',
    shades: {
      black: '#000000',
      white: '#ffffff',
      neutral: '#808080',
    },
    loadingOverlay: 'rgba(80,80,80,0.8)',
    default: 'black',
    inverse: 'white',
  },
  ...commonProperties,
};

export const lightTheme = {
  isDark: false,
  colors: {
    primary: '#9dd1f1',
    secondary: '#031927',
    tertiary: '#508aa8',
    accent: '#ba1200',
    shades: {
      black: '#000000',
      white: '#ffffff',
      neutral: '#808080',
    },
    loadingOverlay: 'rgba(80,80,80,0.5)',
    default: 'white',
    inverse: 'black',
    error: '#ba1200',
  },
  ...commonProperties,
};

const appTheme = lightTheme; // set the light theme as the default.
export default appTheme;
export type ThemeType = typeof lightTheme; // This is the type definition for my theme object.
export const TABBAR_HEIGHT = 64;
