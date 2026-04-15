import { View } from 'react-native';

import { Button } from '@/src/components/ui/button';
import { AppHeading, AppText } from '@/src/components/ui/text';
import { spacing } from '@/src/lib/theme/tokens';

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

export const SectionHeader = ({
  title,
  subtitle,
  actionLabel,
  onActionPress,
}: SectionHeaderProps) => (
  <View style={{ gap: spacing.xs }}>
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: spacing.md,
      }}>
      <AppHeading style={{ fontSize: 30, lineHeight: 32 }}>{title}</AppHeading>
      {actionLabel && onActionPress ? (
        <Button label={actionLabel} onPress={onActionPress} style={{ minWidth: 110 }} variant="secondary" />
      ) : null}
    </View>
    {subtitle ? (
      <AppText style={{ fontSize: 14, lineHeight: 22 }} tone="muted">
        {subtitle}
      </AppText>
    ) : null}
  </View>
);
