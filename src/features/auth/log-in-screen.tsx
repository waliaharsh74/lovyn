import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { LogInForm } from '@/src/components/forms/log-in-form';
import { Card } from '@/src/components/ui/card';
import { Screen } from '@/src/components/ui/screen';
import { AppHeading, AppText } from '@/src/components/ui/text';
import { spacing } from '@/src/lib/theme/tokens';
import { mapFirebaseError } from '@/src/lib/utils/text';
import type { LogInValues } from '@/src/lib/validation/schemas';
import { logInWithEmail } from '@/src/services/auth-service';

export const LogInScreen = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (values: LogInValues) => {
    setLoading(true);
    setError('');

    try {
      await logInWithEmail(values.email, values.password);
      router.replace('/');
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen scroll>
      <View style={{ gap: spacing.sm }}>
        <AppHeading>Welcome back</AppHeading>
        <AppText style={{ fontSize: 15, lineHeight: 24 }} tone="muted">
          Log in to pick up your matches, chats, and privacy settings.
        </AppText>
      </View>

      <Card style={{ gap: spacing.md }}>
        {error ? (
          <AppText style={{ fontSize: 14 }} tone="danger">
            {error}
          </AppText>
        ) : null}
        <LogInForm loading={loading} onSubmit={handleSubmit} />
      </Card>

      <AppText style={{ fontSize: 14 }} tone="muted">
        Need a new account?{' '}
        <Link href="/(auth)/sign-up" style={{ color: '#6f4ca8', fontFamily: 'Manrope_700Bold' }}>
          Sign up
        </Link>
      </AppText>
    </Screen>
  );
};
