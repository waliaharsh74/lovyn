import { Card } from '@/src/components/ui/card';
import { AppHeading, AppText } from '@/src/components/ui/text';
import { spacing } from '@/src/lib/theme/tokens';

type EmptyStateProps = {
  title: string;
  description: string;
};

export const EmptyState = ({ title, description }: EmptyStateProps) => (
  <Card style={{ alignItems: 'center', gap: spacing.sm }}>
    <AppHeading style={{ fontSize: 28, lineHeight: 30, textAlign: 'center' }}>{title}</AppHeading>
    <AppText style={{ fontSize: 14, lineHeight: 22, textAlign: 'center' }} tone="muted">
      {description}
    </AppText>
  </Card>
);
