export const colors = {
  background: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  primary: '#007AFF',
  danger: '#EF4444',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

export const typography = {
  title: 28,
  heading: 24,
  body: 16,
  caption: 12,
  weightBold: '700' as const,
  weightSemi: '600' as const,
  weightRegular: '400' as const,
};

export const radii = {
  sm: 6,
  md: 8,
  lg: 12,
};

export const theme = {
  colors,
  spacing,
  typography,
  radii,
};

export type Theme = typeof theme;

