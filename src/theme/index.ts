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
};

export const darkTheme = {
  isDark: true,
  colors: {
    primary: '#031927',
    secondary: '#9dd1f1',
    tertiary: '#508aa8',
    accent: '#ba1200',
    error: '#ba1200',
    success: '#28b557',
    warning: '#c29c3c',
    info: '#3c9cc2',
    highlight: '#5728b5',
    outline: '#9dd1f1',
    ghost: 'transparent',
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
    error: '#ba1200',
    success: '#28b557',
    warning: '#c29c3c',
    info: '#3c9cc2',
    highlight: '#5728b5',
    outline: '#9dd1f1',
    ghost: 'transparent',
    shades: {
      black: '#000000',
      white: '#ffffff',
      neutral: '#808080',
    },
    loadingOverlay: 'rgba(80,80,80,0.5)',
    default: 'white',
    inverse: 'black',
  },
  ...commonProperties,
};

export const buttonStyle = {
  base : {
    borderRadius: commonProperties.borderRadius.medium,
    paddingVertical: commonProperties.spacing.small,
    paddingHorizontal: commonProperties.spacing.medium,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    fontSize: commonProperties.fontSizes.medium,
    fontWeight: commonProperties.fontWeights.medium,
    textAlign: 'center' as const,
  },
  small: {
    height: 40,
  },
  medium: {
    height: 52,
  },
  large: {
    height: 64,
  },
  primary: {
    backgroundColor: lightTheme.colors.primary,
    color: lightTheme.colors.secondary,
  },
  secondary: {
    backgroundColor: lightTheme.colors.tertiary,
    color: lightTheme.colors.secondary,
  },
  tertiary: {
    backgroundColor: lightTheme.colors.accent,
    color: lightTheme.colors.shades.white,
  },
  ghost: {
    backgroundColor: 'transparent',
    color: lightTheme.colors.primary,
    borderColor: lightTheme.colors.primary,
  },
  outline: {
    backgroundColor: 'transparent',
    color: lightTheme.colors.primary,
    borderWidth: 1,
    borderColor: lightTheme.colors.primary,
  },
  disabled: {
    backgroundColor: lightTheme.colors.shades.neutral,
    color: lightTheme.colors.shades.white,
    borderWidth: 0,
  }
};

const appTheme = lightTheme; // set the light theme as the default.
export default appTheme;
export type ThemeType = typeof lightTheme; // This is the type definition for my theme object.
export const TABBAR_HEIGHT = 64;
