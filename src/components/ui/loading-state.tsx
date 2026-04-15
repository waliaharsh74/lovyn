import { ActivityIndicator, View } from 'react-native';

import { AppText } from '@/src/components/ui/text';
import { colors, spacing } from '@/src/lib/theme/tokens';

type LoadingStateProps = {
  message?: string;
};

export const LoadingState = ({ message = 'Loading...' }: LoadingStateProps) => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md }}>
    <ActivityIndicator color={colors.primaryStrong} size="large" />
    <AppText tone="muted">{message}</AppText>
  </View>
);
