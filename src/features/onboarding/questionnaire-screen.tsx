import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { OnboardingForm } from '@/src/components/forms/onboarding-form';
import { Card } from '@/src/components/ui/card';
import { Screen } from '@/src/components/ui/screen';
import { AppHeading, AppText } from '@/src/components/ui/text';
import { spacing } from '@/src/lib/theme/tokens';
import { mapFirebaseError } from '@/src/lib/utils/text';
import { saveOnboarding } from '@/src/services/profile-service';
import { useSessionStore } from '@/src/store/session-store';
import type { OnboardingValues } from '@/src/lib/validation/schemas';

export const OnboardingQuestionnaireScreen = () => {
  const router = useRouter();
  const uid = useSessionStore((state) => state.authUser?.uid);
  const profile = useSessionStore((state) => state.profile);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (values: OnboardingValues) => {
    if (!uid) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      await saveOnboarding(uid, values);
      router.replace('/(onboarding)/complete');
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen scroll>
      <View style={{ gap: spacing.sm }}>
        <AppHeading>Your expectations</AppHeading>
        <AppText style={{ fontSize: 15, lineHeight: 24 }} tone="muted">
          Keep this honest and practical. These answers become part of your profile.
        </AppText>
      </View>

      <Card style={{ gap: spacing.md }}>
        {error ? (
          <AppText style={{ fontSize: 14 }} tone="danger">
            {error}
          </AppText>
        ) : null}
        <OnboardingForm
          initialValues={{
            lookingFor: profile?.lookingFor ?? '',
            arrangementType: profile?.expectations.arrangementType ?? '',
            emotional: profile?.expectations.emotional ?? '',
            lifestyle: profile?.expectations.lifestyle ?? '',
            familyVisibility: profile?.expectations.familyVisibility ?? '',
            childrenPreference: profile?.expectations.childrenPreference ?? '',
            relocationPreference: profile?.expectations.relocationPreference ?? '',
            dealBreakers: profile?.expectations.dealBreakers?.join(', ') ?? '',
          }}
          loading={loading}
          onSubmit={handleSubmit}
        />
      </Card>
    </Screen>
  );
};
