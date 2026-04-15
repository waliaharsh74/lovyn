import { Card } from '@/src/components/ui/card';
import { AppHeading, AppText } from '@/src/components/ui/text';
import { spacing } from '@/src/lib/theme/tokens';

export const FirebaseConfigNotice = () => (
  <Card style={{ gap: spacing.sm }}>
    <AppHeading style={{ fontSize: 28, lineHeight: 30 }}>Firebase config missing</AppHeading>
    <AppText style={{ fontSize: 14, lineHeight: 22 }} tone="muted">
      Add the `EXPO_PUBLIC_FIREBASE_*` values from `.env.example` before testing auth, storage, chat,
      and matching.
    </AppText>
  </Card>
);
