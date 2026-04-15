import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { ProfileCard } from '@/src/components/cards/profile-card';
import { Card } from '@/src/components/ui/card';
import { EmptyState } from '@/src/components/ui/empty-state';
import { Screen } from '@/src/components/ui/screen';
import { SectionHeader } from '@/src/components/ui/section-header';
import { AppText } from '@/src/components/ui/text';
import { useDiscoverFeed } from '@/src/hooks/use-discover-feed';
import { useMatches } from '@/src/hooks/use-matches';
import { useOutgoingInterests } from '@/src/hooks/use-outgoing-interests';
import { getOtherUserId, mapFirebaseError } from '@/src/lib/utils/text';
import { sendInterest, sendPromptLike } from '@/src/services/interest-service';
import { useSessionStore } from '@/src/store/session-store';
import { spacing } from '@/src/lib/theme/tokens';

export const DiscoverScreen = () => {
  const router = useRouter();
  const currentUid = useSessionStore((state) => state.authUser?.uid);
  const { matches } = useMatches(currentUid);
  const outgoingInterests = useOutgoingInterests(currentUid);
  const excludedUserIds = currentUid ? matches.map((match) => getOtherUserId(match, currentUid)) : [];
  const { profiles, loading } = useDiscoverFeed(currentUid, excludedUserIds);
  const [error, setError] = useState('');

  const handleInterest = async (targetUid: string) => {
    if (!currentUid) {
      return;
    }

    setError('');

    try {
      await sendInterest(currentUid, targetUid);
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    }
  };

  const handlePromptLike = async (targetUid: string, promptId: string) => {
    if (!currentUid) {
      return;
    }

    setError('');

    try {
      await sendPromptLike(currentUid, targetUid, promptId);
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    }
  };

  return (
    <Screen scroll>
      <SectionHeader
        subtitle="Browse intentionally. Photos stay blurred and matching only happens on mutual interest."
        title="Discover"
      />

      {error ? (
        <Card>
          <AppText tone="danger">{error}</AppText>
        </Card>
      ) : null}

      {loading ? (
        <AppText tone="muted">Loading profiles...</AppText>
      ) : profiles.length ? (
        <View style={{ gap: spacing.lg }}>
          {profiles.map((profile) => {
            const promptLikes = outgoingInterests
              .filter((item) => item.toUid === profile.uid && item.type === 'prompt_like')
              .map((item) => item.promptId ?? '');
            const hasSentInterest = outgoingInterests.some(
              (item) => item.toUid === profile.uid && item.type === 'interest'
            );

            return (
              <ProfileCard
                hasSentInterest={hasSentInterest}
                key={profile.uid}
                likedPromptIds={promptLikes}
                onLikePrompt={(promptId) => handlePromptLike(profile.uid, promptId)}
                onOpen={() =>
                  router.push({
                    pathname: '/discover/[uid]',
                    params: { uid: profile.uid },
                  })
                }
                onSendInterest={() => handleInterest(profile.uid)}
                profile={profile}
              />
            );
          })}
        </View>
      ) : (
        <EmptyState
          description="Once two demo users finish onboarding and upload photos, they will appear here."
          title="No profiles available yet"
        />
      )}
    </Screen>
  );
};
