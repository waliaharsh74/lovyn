import { View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';

import { colors, radii, shadows, spacing } from '@/src/lib/theme/tokens';

type CardProps = ViewProps & {
  style?: StyleProp<ViewStyle>;
};

export const Card = ({ style, ...props }: CardProps) => (
  <View
    {...props}
    style={[
      {
        backgroundColor: colors.surface,
        borderRadius: radii.lg,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.card,
      },
      style,
    ]}
  />
);
