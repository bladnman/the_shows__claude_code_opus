export const tokens = {
  colors: {
    accent: '#FF2600',
    primary: {
      50: 'hsl(210 40% 98%)',
      100: 'hsl(210 40% 96%)',
      200: 'hsl(210 40% 90%)',
      300: 'hsl(210 40% 80%)',
      400: 'hsl(210 40% 60%)',
      500: 'hsl(210 40% 40%)',
      600: 'hsl(210 40% 30%)',
      700: 'hsl(210 40% 20%)',
      800: 'hsl(210 40% 10%)',
      900: 'hsl(210 40% 5%)',
      DEFAULT: 'hsl(210 40% 40%)',
    },
    secondary: {
      50: 'hsl(280 40% 98%)',
      100: 'hsl(280 40% 96%)',
      200: 'hsl(280 40% 90%)',
      300: 'hsl(280 40% 80%)',
      400: 'hsl(280 40% 60%)',
      500: 'hsl(280 40% 40%)',
      600: 'hsl(280 40% 30%)',
      700: 'hsl(280 40% 20%)',
      800: 'hsl(280 40% 10%)',
      900: 'hsl(280 40% 5%)',
      DEFAULT: 'hsl(280 40% 40%)',
    },
    background: {
      DEFAULT: '#FFFFFF',
      dark: 'hsl(224 71% 4%)',
      light: '#F5F5F5',
    },
    foreground: {
      DEFAULT: '#000000',
      dark: 'hsl(213 31% 91%)',
    },
    muted: {
      DEFAULT: 'hsl(210 40% 96%)',
      foreground: 'hsl(215.4 16.3% 46.9%)',
    },
    card: {
      DEFAULT: 'hsl(0 0% 100%)',
      foreground: 'hsl(224 71% 4%)',
    },
    popover: {
      DEFAULT: 'hsl(0 0% 100%)',
      foreground: 'hsl(224 71% 4%)',
    },
    border: 'hsl(214.3 31.8% 91.4%)',
    input: 'hsl(214.3 31.8% 91.4%)',
    ring: 'hsl(215 20.2% 65.1%)',
    destructive: {
      DEFAULT: 'hsl(0 84.2% 60.2%)',
      foreground: 'hsl(210 40% 98%)',
    },
    success: {
      DEFAULT: 'hsl(142 76% 36%)',
      foreground: 'hsl(0 0% 100%)',
    },
    warning: {
      DEFAULT: 'hsl(45 93% 47%)',
      foreground: 'hsl(224 71% 4%)',
    },
    info: {
      DEFAULT: 'hsl(199 89% 48%)',
      foreground: 'hsl(0 0% 100%)',
    },
  },
  spacing: {
    0: '0',
    1: '0.25rem',  // 4px
    2: '0.5rem',   // 8px
    3: '0.75rem',  // 12px
    4: '1rem',     // 16px
    5: '1.25rem',  // 20px
    6: '1.5rem',   // 24px
    8: '2rem',     // 32px
    10: '2.5rem',  // 40px
    12: '3rem',    // 48px
    16: '4rem',    // 64px
    20: '5rem',    // 80px
    24: '6rem',    // 96px
    32: '8rem',    // 128px
    40: '10rem',   // 160px
    48: '12rem',   // 192px
    56: '14rem',   // 224px
    64: '16rem',   // 256px
  },
  typography: {
    fontFamily: {
      sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      mono: ['Fira Code', 'Monaco', 'Consolas', 'monospace'],
    },
    fontSize: {
      xs: ['0.75rem', { lineHeight: '1rem' }],      // 12px
      sm: ['0.875rem', { lineHeight: '1.25rem' }],  // 14px
      base: ['1rem', { lineHeight: '1.5rem' }],     // 16px
      lg: ['1.125rem', { lineHeight: '1.75rem' }],  // 18px
      xl: ['1.25rem', { lineHeight: '1.75rem' }],   // 20px
      '2xl': ['1.5rem', { lineHeight: '2rem' }],    // 24px
      '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
      '4xl': ['2.25rem', { lineHeight: '2.5rem' }],  // 36px
      '5xl': ['3rem', { lineHeight: '1' }],          // 48px
      '6xl': ['3.75rem', { lineHeight: '1' }],       // 60px
      '7xl': ['4.5rem', { lineHeight: '1' }],        // 72px
      '8xl': ['6rem', { lineHeight: '1' }],          // 96px
      '9xl': ['8rem', { lineHeight: '1' }],          // 128px
    },
    fontWeight: {
      thin: '100',
      extralight: '200',
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
      black: '900',
    },
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  borderRadius: {
    none: '0',
    sm: '0.125rem',  // 2px
    DEFAULT: '0.25rem', // 4px
    md: '0.375rem',  // 6px
    lg: '0.5rem',    // 8px
    xl: '0.75rem',   // 12px
    '2xl': '1rem',   // 16px
    '3xl': '1.5rem', // 24px
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
    inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
    none: 'none',
  },
  animation: {
    duration: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms',
    },
    easing: {
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
  },
} as const

export type Tokens = typeof tokens