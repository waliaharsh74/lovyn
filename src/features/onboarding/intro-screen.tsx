import { Link } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@/src/components/ui/button';
import { Card } from '@/src/components/ui/card';
import { Screen } from '@/src/components/ui/screen';
import { AppHeading, AppText } from '@/src/components/ui/text';
import { spacing } from '@/src/lib/theme/tokens';

export const OnboardingIntroScreen = () => (
  <Screen contentContainerStyle={{ justifyContent: 'space-between' }}>
    <View style={{ gap: spacing.lg }}>
      <AppHeading>Set the tone before you meet anyone.</AppHeading>
      <AppText style={{ fontSize: 15, lineHeight: 24 }} tone="muted">
        The questionnaire captures expectations around privacy, family visibility, emotional steadiness,
        and the type of partnership you want to build.
      </AppText>
    </View>

    <Card style={{ gap: spacing.md }}>
      <AppText style={{ fontSize: 14, lineHeight: 22 }} tone="muted">
        These answers shape your profile and help discovery stay respectful and aligned.
      </AppText>
      <Link asChild href="/(onboarding)/questionnaire">
        <Button label="Start questionnaire" />
      </Link>
    </Card>
  </Screen>
);
