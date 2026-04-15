import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors, radii, spacing } from '@/src/lib/theme/tokens';
import { AppText } from '@/src/components/ui/text';

type ButtonProps = PressableProps & {
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

const backgroundMap = {
  primary: colors.primaryStrong,
  secondary: colors.surface,
  ghost: 'transparent',
  danger: colors.danger,
} as const;

const textMap = {
  primary: colors.surface,
  secondary: colors.text,
  ghost: colors.primaryStrong,
  danger: colors.surface,
} as const;

export const Button = ({
  label,
  variant = 'primary',
  loading,
  disabled,
  style,
  ...props
}: ButtonProps) => (
  <Pressable
    accessibilityRole="button"
    disabled={disabled || loading}
    style={({ pressed }) => [
      {
        backgroundColor: backgroundMap[variant],
        borderRadius: radii.pill,
        minHeight: 52,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: spacing.lg,
        opacity: disabled ? 0.5 : pressed ? 0.92 : 1,
        borderWidth: variant === 'secondary' ? 1 : 0,
        borderColor: colors.border,
      },
      style,
    ]}
    {...props}>
    {loading ? (
      <ActivityIndicator color={textMap[variant]} />
    ) : (
      <AppText style={{ fontSize: 15 }} tone={variant === 'secondary' ? 'default' : 'inverse'} weight="bold">
        {label}
      </AppText>
    )}
  </Pressable>
);
