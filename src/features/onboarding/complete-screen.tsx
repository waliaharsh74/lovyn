import { Link } from 'expo-router';

import { Button } from '@/src/components/ui/button';
import { Card } from '@/src/components/ui/card';
import { Screen } from '@/src/components/ui/screen';
import { AppHeading, AppText } from '@/src/components/ui/text';
import { spacing } from '@/src/lib/theme/tokens';

export const OnboardingCompleteScreen = () => (
  <Screen contentContainerStyle={{ justifyContent: 'space-between' }}>
    <Card style={{ gap: spacing.md }}>
      <AppHeading>Onboarding saved.</AppHeading>
      <AppText style={{ fontSize: 15, lineHeight: 24 }} tone="muted">
        Next, build your profile with prompts, a city, a short bio, and at least one photo. Discovery stays
        locked until that is complete.
      </AppText>
    </Card>

    <Link asChild href="/profile/edit">
      <Button label="Build my profile" />
    </Link>
  </Screen>
);
