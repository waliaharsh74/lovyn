import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { SignUpForm } from '@/src/components/forms/sign-up-form';
import { Card } from '@/src/components/ui/card';
import { Screen } from '@/src/components/ui/screen';
import { AppHeading, AppText } from '@/src/components/ui/text';
import { spacing } from '@/src/lib/theme/tokens';
import { mapFirebaseError } from '@/src/lib/utils/text';
import type { SignUpValues } from '@/src/lib/validation/schemas';
import { signUpWithEmail } from '@/src/services/auth-service';

export const SignUpScreen = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (values: SignUpValues) => {
    setLoading(true);
    setError('');

    try {
      await signUpWithEmail(values.email, values.password);
      router.replace('/(onboarding)/intro');
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen scroll>
      <View style={{ gap: spacing.sm }}>
        <AppHeading>Create your account</AppHeading>
        <AppText style={{ fontSize: 15, lineHeight: 24 }} tone="muted">
          Start with a private profile, then move into onboarding and profile setup.
        </AppText>
      </View>

      <Card style={{ gap: spacing.md }}>
        {error ? (
          <AppText style={{ fontSize: 14 }} tone="danger">
            {error}
          </AppText>
        ) : null}
        <SignUpForm loading={loading} onSubmit={handleSubmit} />
      </Card>

      <AppText style={{ fontSize: 14 }} tone="muted">
        Already have an account?{' '}
        <Link href="/(auth)/log-in" style={{ color: '#6f4ca8', fontFamily: 'Manrope_700Bold' }}>
          Log in
        </Link>
      </AppText>
    </Screen>
  );
};
