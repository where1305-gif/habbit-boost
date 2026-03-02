export const colors = {
  brand: {
    50: '#F0FDFA',
    100: '#CCFBF1',
    200: '#99F6E4',
    300: '#5EEAD4',
    400: '#2DD4BF',
    500: '#14B8A6',
    600: '#0D9488',
    700: '#0F766E',
    800: '#115E59',
    900: '#134E4A',
  },
  accent: {
    amber: '#F59E0B',
    rose: '#F43F5E',
    violet: '#8B5CF6',
    sky: '#0EA5E9',
  },
  semantic: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
} as const

export const typography = {
  fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
  sizes: {
    display: { size: '2.25rem', weight: '700', tracking: '-0.02em', leading: '1.2' },
    h1: { size: '1.5rem', weight: '600', tracking: '-0.01em', leading: '1.3' },
    h2: { size: '1.25rem', weight: '600', tracking: '0', leading: '1.4' },
    body: { size: '1rem', weight: '400', tracking: '0', leading: '1.5' },
    bodySmall: { size: '0.875rem', weight: '400', tracking: '0', leading: '1.5' },
    caption: { size: '0.75rem', weight: '500', tracking: '0.01em', leading: '1.4' },
    overline: { size: '0.6875rem', weight: '600', tracking: '0.05em', leading: '1.4' },
  },
} as const

export const spacing = {
  0: '0',
  0.5: '0.125rem',
  1: '0.25rem',
  1.5: '0.375rem',
  2: '0.5rem',
  2.5: '0.625rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
} as const

export const radii = {
  sm: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.75rem',
  full: '9999px',
} as const

export const shadows = {
  xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  sm: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  glow: {
    brand: '0 0 20px rgb(13 148 136 / 0.3)',
    amber: '0 0 20px rgb(245 158 11 / 0.3)',
  },
} as const

export const motion = {
  spring: { type: 'spring' as const, stiffness: 300, damping: 24 },
  springBouncy: { type: 'spring' as const, stiffness: 400, damping: 17 },
  ease: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] as const },
  slow: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
  stagger: { staggerChildren: 0.05 },
} as const
