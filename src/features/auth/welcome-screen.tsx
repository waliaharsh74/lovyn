import { Link } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@/src/components/ui/button';
import { Card } from '@/src/components/ui/card';
import { FirebaseConfigNotice } from '@/src/components/ui/firebase-config-notice';
import { Screen } from '@/src/components/ui/screen';
import { AppHeading, AppText } from '@/src/components/ui/text';
import { isFirebaseConfigured } from '@/src/lib/firebase/env';
import { colors, spacing } from '@/src/lib/theme/tokens';

export const WelcomeScreen = () => (
  <Screen contentContainerStyle={{ justifyContent: 'space-between' }}>
    <View style={{ gap: spacing.lg }}>
      <View
        style={{
          gap: spacing.md,
          backgroundColor: colors.surface,
          borderRadius: 28,
          padding: spacing.xl,
          borderWidth: 1,
          borderColor: colors.border,
        }}>
        <AppText style={{ fontSize: 13, letterSpacing: 1.4 }} tone="accent" weight="medium">
          PRIVACY-FIRST MATCHMAKING
        </AppText>
        <AppHeading>Intentional partnerships, handled gently.</AppHeading>
        <AppText style={{ fontSize: 15, lineHeight: 25 }} tone="muted">
          Lovyn is built for lavender marriages and partnership-minded matches where clarity, privacy, and
          respectful conversation come first.
        </AppText>
      </View>
      {isFirebaseConfigured ? null : <FirebaseConfigNotice />}
    </View>

    <Card style={{ gap: spacing.md }}>
      <Link asChild href="/(auth)/sign-up">
        <Button label="Create account" />
      </Link>
      <Link asChild href="/(auth)/log-in">
        <Button label="Log in" variant="secondary" />
      </Link>
      <AppText style={{ fontSize: 13, lineHeight: 20 }} tone="muted">
        Email + password is the MVP login path so you can test two users quickly on the emulator or a device.
      </AppText>
    </Card>
  </Screen>
);
