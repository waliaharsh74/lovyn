import type { Theme } from '@react-navigation/native';

import { colors } from '@/src/lib/theme/tokens';

export const navigationTheme: Theme = {
  dark: false,
  colors: {
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.accent,
  },
  fonts: {
    regular: {
      fontFamily: 'Manrope_400Regular',
      fontWeight: '400',
    },
    medium: {
      fontFamily: 'Manrope_600SemiBold',
      fontWeight: '600',
    },
    bold: {
      fontFamily: 'Manrope_700Bold',
      fontWeight: '700',
    },
    heavy: {
      fontFamily: 'CormorantGaramond_600SemiBold',
      fontWeight: '600',
    },
  },
};
