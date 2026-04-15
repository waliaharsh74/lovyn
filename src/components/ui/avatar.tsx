import { View } from 'react-native';

import { colors } from '@/src/lib/theme/tokens';
import { AppText } from '@/src/components/ui/text';

type AvatarProps = {
  initials: string;
  size?: number;
};

export const Avatar = ({ initials, size = 52 }: AvatarProps) => (
  <View
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.backgroundStrong,
      borderWidth: 1,
      borderColor: colors.border,
    }}>
    <AppText style={{ fontSize: size * 0.28 }} weight="bold">
      {initials}
    </AppText>
  </View>
);
