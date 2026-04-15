import { LinearGradient } from 'expo-linear-gradient';
import {
  ScrollView,
  View,
  type ScrollViewProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, spacing } from '@/src/lib/theme/tokens';

type ScreenProps = {
  children: React.ReactNode;
  scroll?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
} & Pick<ScrollViewProps, 'keyboardShouldPersistTaps'>;

export const Screen = ({
  children,
  scroll = false,
  contentContainerStyle,
  keyboardShouldPersistTaps = 'handled',
}: ScreenProps) => {
  const insets = useSafeAreaInsets();

  if (scroll) {
    return (
      <LinearGradient colors={[colors.background, colors.backgroundStrong]} style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={[
            {
              paddingTop: insets.top + spacing.md,
              paddingBottom: insets.bottom + spacing.xxl,
              paddingHorizontal: spacing.lg,
              gap: spacing.lg,
            },
            contentContainerStyle,
          ]}
          keyboardShouldPersistTaps={keyboardShouldPersistTaps}
          showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={[colors.background, colors.backgroundStrong]} style={{ flex: 1 }}>
      <View
        style={[
          {
            flex: 1,
            paddingTop: insets.top + spacing.md,
            paddingBottom: insets.bottom + spacing.md,
            paddingHorizontal: spacing.lg,
            gap: spacing.lg,
          },
          contentContainerStyle,
        ]}>
        {children}
      </View>
    </LinearGradient>
  );
};
