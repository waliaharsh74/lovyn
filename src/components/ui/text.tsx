import { Text, type StyleProp, type TextProps, type TextStyle } from 'react-native';

import { colors, typography } from '@/src/lib/theme/tokens';

type AppTextProps = TextProps & {
  tone?: 'default' | 'muted' | 'accent' | 'danger' | 'inverse';
  weight?: 'regular' | 'medium' | 'bold' | 'heading';
  style?: StyleProp<TextStyle>;
};

const fontFamilyMap = {
  regular: typography.body,
  medium: typography.bodyMedium,
  bold: typography.bodySemiBold,
  heading: typography.heading,
} as const;

const colorMap = {
  default: colors.text,
  muted: colors.textMuted,
  accent: colors.primaryStrong,
  danger: colors.danger,
  inverse: colors.surface,
} as const;

export const AppText = ({ tone = 'default', weight = 'regular', style, ...props }: AppTextProps) => (
  <Text
    {...props}
    style={[
      {
        color: colorMap[tone],
        fontFamily: fontFamilyMap[weight],
      },
      style,
    ]}
  />
);

export const AppHeading = ({ style, ...props }: Omit<AppTextProps, 'weight'>) => (
  <AppText {...props} style={[{ fontSize: 34, lineHeight: 38 }, style]} weight="heading" />
);
