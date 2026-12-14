/**
 * Can I Pass? design tokens, for use in TypeScript.
 */

export const colorTokens = {
  brand: {
    highlandGreen: '#245B50',
    highlandGreenHover: '#1B473E',
    highlandGreenSoft: '#E4ECEA',
    earthAmber: '#E7A35B',
    earthAmberSoft: '#FDF4EA',
    warmLimestone: '#F5F1E8',
    warmLimestoneSoft: '#FAF8F3',
    volcanicCharcoal: '#303A36',
    volcanicCharcoalDark: '#252D2A',
    sageMist: '#A9BDAE',
    sageMistBorder: '#C7D2CA',
    terracotta: '#C76D50',
    terracottaHover: '#B25C40',
    terracottaSoft: '#FAECE7',
  },
  surface: {
    canvas: '#F5F1E8',
    card: '#FFFFFF',
    subtle: '#FAF8F3',
    muted: '#EDE7DA',
  },
  text: {
    primary: '#1F2623',
    secondary: '#303A36',
    muted: '#55635D',
    inverse: '#FFFFFF',
  },
  action: {
    primary: '#245B50',
    primaryHover: '#1B473E',
    primaryActive: '#14362F',
    primarySoft: '#E4ECEA',
  },
  status: {
    passable: {
      fg: '#14532D',
      bg: '#ECFDF3',
      border: '#86EFAC',
      solid: '#1E7A46',
    },
    caution: {
      fg: '#78350F',
      bg: '#FFF8EB',
      border: '#F5C372',
      solid: '#C2781A',
    },
    impassable: {
      fg: '#7F1D1D',
      bg: '#FEF2F2',
      border: '#FCA5A5',
      solid: '#B91C1C',
    },
    unknown: {
      fg: '#334155',
      bg: '#F1F5F9',
      border: '#CBD5E1',
      solid: '#64748B',
    },
  },
} as const;

export const typographyTokens = {
  fontFamily: {
    display: 'var(--font-display)',
    sans: 'var(--font-sans)',
    mono: 'var(--font-mono)',
  },
  scale: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
  },
} as const;

export const spacingTokens = {
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
} as const;

export const radiiTokens = {
  xs: '2px',
  sm: '4px',
  md: '6px',
  lg: '8px',
} as const;

export const shadowTokens = {
  xs: 'var(--shadow-xs)',
  sm: 'var(--shadow-sm)',
  md: 'var(--shadow-md)',
} as const;

export const breakpointTokens = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;
