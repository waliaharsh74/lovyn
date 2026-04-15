import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Switch, View } from 'react-native';

import { Button } from '@/src/components/ui/button';
import { Card } from '@/src/components/ui/card';
import { Screen } from '@/src/components/ui/screen';
import { AppHeading, AppText } from '@/src/components/ui/text';
import { colors, spacing } from '@/src/lib/theme/tokens';
import { mapFirebaseError } from '@/src/lib/utils/text';
import { savePrivacySettings } from '@/src/services/profile-service';
import { useSessionStore } from '@/src/store/session-store';

export const PrivacySettingsScreen = () => {
  const router = useRouter();
  const uid = useSessionStore((state) => state.authUser?.uid);
  const profile = useSessionStore((state) => state.profile);
  const [useInitialsOnly, setUseInitialsOnly] = useState(profile?.useInitialsOnly ?? true);
  const [visible, setVisible] = useState(profile?.visible ?? true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  if (!uid || !profile) {
    return (
      <Screen>
        <AppText tone="muted">Loading privacy settings...</AppText>
      </Screen>
    );
  }

  const handleSave = async () => {
    setSaving(true);
    setError('');

    try {
      await savePrivacySettings(uid, { useInitialsOnly, visible }, profile);
      router.replace('/(tabs)/profile');
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen scroll>
      <View style={{ gap: spacing.sm }}>
        <AppHeading>Privacy settings</AppHeading>
        <AppText style={{ fontSize: 15, lineHeight: 24 }} tone="muted">
          Discovery always starts blurred. These controls let you decide how discoverable you feel before a
          match.
        </AppText>
      </View>

      <Card style={{ gap: spacing.md }}>
        <View style={{ gap: spacing.sm }}>
          <AppText style={{ fontSize: 16 }} weight="medium">
            Initials only
          </AppText>
          <AppText style={{ fontSize: 14, lineHeight: 22 }} tone="muted">
            Show initials instead of your display name in discovery and profile previews.
          </AppText>
        </View>
        <Switch
          onValueChange={setUseInitialsOnly}
          thumbColor={colors.surface}
          trackColor={{ true: colors.primaryStrong }}
          value={useInitialsOnly}
        />
      </Card>

      <Card style={{ gap: spacing.md }}>
        <View style={{ gap: spacing.sm }}>
          <AppText style={{ fontSize: 16 }} weight="medium">
            Visible in discovery
          </AppText>
          <AppText style={{ fontSize: 14, lineHeight: 22 }} tone="muted">
            Turn this off if you want to pause your profile without deleting anything.
          </AppText>
        </View>
        <Switch
          onValueChange={setVisible}
          thumbColor={colors.surface}
          trackColor={{ true: colors.primaryStrong }}
          value={visible}
        />
      </Card>

      <Card style={{ gap: spacing.md }}>
        {error ? (
          <AppText style={{ fontSize: 14 }} tone="danger">
            {error}
          </AppText>
        ) : null}
        <Button label="Save privacy settings" loading={saving} onPress={handleSave} />
      </Card>
    </Screen>
  );
};
