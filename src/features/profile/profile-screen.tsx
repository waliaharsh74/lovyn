import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { PhotoGallery } from '@/src/components/cards/photo-gallery';
import { PromptBlock } from '@/src/components/cards/prompt-block';
import { Button } from '@/src/components/ui/button';
import { Card } from '@/src/components/ui/card';
import { EmptyState } from '@/src/components/ui/empty-state';
import { Screen } from '@/src/components/ui/screen';
import { SectionHeader } from '@/src/components/ui/section-header';
import { AppText } from '@/src/components/ui/text';
import { colors, spacing } from '@/src/lib/theme/tokens';
import { logOut } from '@/src/services/auth-service';
import { useSessionStore } from '@/src/store/session-store';

export const ProfileScreen = () => {
  const router = useRouter();
  const profile = useSessionStore((state) => state.profile);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      await logOut();
    } finally {
      setLoggingOut(false);
    }
  };

  if (!profile) {
    return (
      <Screen>
        <EmptyState description="Create your profile after onboarding." title="Profile not loaded yet" />
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <SectionHeader
        actionLabel="Edit"
        onActionPress={() => router.push('/profile/edit')}
        subtitle="Review what other people will see before and after matching."
        title="My profile"
      />

      <Card style={{ gap: spacing.sm }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ gap: spacing.xs }}>
            <AppText style={{ fontSize: 28, lineHeight: 32 }} weight="heading">
              {profile.useInitialsOnly ? profile.initials : profile.displayName}
            </AppText>
            <AppText style={{ fontSize: 14 }} tone="muted">
              {profile.age} • {profile.city}
            </AppText>
          </View>
          <View
            style={{
              paddingHorizontal: spacing.md,
              paddingVertical: spacing.sm,
              borderRadius: 999,
              backgroundColor: profile.profileComplete ? colors.accentSoft : colors.backgroundStrong,
            }}>
            <AppText style={{ fontSize: 12 }} weight="medium">
              {profile.profileComplete ? 'Profile live' : 'Needs completion'}
            </AppText>
          </View>
        </View>
        <AppText style={{ fontSize: 15, lineHeight: 24 }}>{profile.bio || 'Add a short bio to go live.'}</AppText>
      </Card>

      {profile.photoAssets.length ? (
        <Card style={{ gap: spacing.md }}>
          <AppText style={{ fontSize: 18 }} weight="medium">
            Photos
          </AppText>
          <PhotoGallery accessMode="owner" assets={profile.photoAssets} ownerUid={profile.uid} />
          <AppText style={{ fontSize: 13, lineHeight: 20 }} tone="muted">
            Original photos are visible to you. Discovery uses blurred versions until reveal is approved.
          </AppText>
        </Card>
      ) : (
        <EmptyState
          description="Upload at least one photo in Edit profile before discovery opens."
          title="No photos yet"
        />
      )}

      <Card style={{ gap: spacing.md }}>
        <AppText style={{ fontSize: 18 }} weight="medium">
          Prompts
        </AppText>
        {profile.prompts.filter((prompt) => prompt.answer.trim()).length ? (
          profile.prompts
            .filter((prompt) => prompt.answer.trim())
            .map((prompt) => <PromptBlock key={prompt.id} prompt={prompt} />)
        ) : (
          <AppText tone="muted">Add two thoughtful prompt answers to make your profile live.</AppText>
        )}
      </Card>

      <Card style={{ gap: spacing.md }}>
        <AppText style={{ fontSize: 18 }} weight="medium">
          Privacy defaults
        </AppText>
        <AppText style={{ fontSize: 14, lineHeight: 22 }} tone="muted">
          Initials mode: {profile.useInitialsOnly ? 'On' : 'Off'} · Discovery visibility:{' '}
          {profile.visible ? 'Visible' : 'Hidden'}
        </AppText>
        <Link asChild href="/profile/edit">
          <Button label="Edit profile" />
        </Link>
        <Link asChild href="/settings/privacy">
          <Button label="Privacy settings" variant="secondary" />
        </Link>
        <Button label="Log out" loading={loggingOut} onPress={handleLogout} variant="ghost" />
      </Card>
    </Screen>
  );
};
