import { Platform, TextStyle } from 'react-native';

// Colours used across the whole app
export const colors = {
  bg: '#ececec',
  card: '#FFFDFB',
  ink: '#14120F',
  muted: '#6B665F',
  accent: '#FBBF05',
  accentSoft: '#e0e0e0',
  chip: '#EFEAE4',
  line: '#E4DDD4',
  danger: '#D91E1E',
  dangerSoft: '#FAD1D1',
  white: '#FFFFFF',
  overlay: 'rgba(20,18,15,0.55)',
};

// Geist font names. On React Native every weight is a separate font file,
// so we pick a font name instead of using fontWeight.
export const fonts = {
  regular: 'Geist_400Regular',
  medium: 'Geist_500Medium',
  semibold: 'Geist_600SemiBold',
  bold: 'Geist_700Bold',
  extrabold: 'Geist_800ExtraBold',
};

// Corner radius sizes
export const radius = { small: 10, medium: 16, large: 22, pill: 999 };

// Soft card shadow (web and native need different style props)
export const shadow = Platform.select({
  web: { boxShadow: '0px 2px 10px rgba(60,40,10,0.08)' },
  default: {
    shadowColor: '#3C280A',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
});

// Removes the browser's default outline on text inputs (web only).
// It is cast through unknown because some React Native versions do not list "none" as a valid outlineStyle.
export const noOutline = Platform.select({
  web: { outlineStyle: 'none' },
  default: {},
}) as unknown as TextStyle;