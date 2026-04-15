import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Avatar } from '@/src/components/ui/avatar';
import { Card } from '@/src/components/ui/card';
import { EmptyState } from '@/src/components/ui/empty-state';
import { Screen } from '@/src/components/ui/screen';
import { SectionHeader } from '@/src/components/ui/section-header';
import { AppText } from '@/src/components/ui/text';
import { useMatches } from '@/src/hooks/use-matches';
import { usePhotoAssetUrl } from '@/src/hooks/use-photo-asset-url';
import { useProfileDocument } from '@/src/hooks/use-profile-document';
import { getOtherUserId, getPrimaryPhoto, toDateValue } from '@/src/lib/utils/text';
import { spacing } from '@/src/lib/theme/tokens';
import { useSessionStore } from '@/src/store/session-store';
import type { MatchRecord } from '@/src/types/models';

const MatchListItem = ({
  currentUid,
  match,
  onPress,
}: {
  currentUid: string;
  match: MatchRecord;
  onPress: () => void;
}) => {
  const otherUid = getOtherUserId(match, currentUid);
  const { profile } = useProfileDocument(otherUid);
  const primaryPhoto = getPrimaryPhoto(profile?.photoAssets ?? []);
  const { url } = usePhotoAssetUrl({
    accessMode: 'blurred',
    asset: primaryPhoto,
    ownerUid: otherUid,
  });

  return (
    <Pressable onPress={onPress}>
      <Card
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.md,
        }}>
        {url ? (
          <Image
            contentFit="cover"
            source={{ uri: url }}
            style={{ width: 64, height: 64, borderRadius: 20 }}
          />
        ) : (
          <Avatar initials={profile?.initials ?? 'LV'} size={64} />
        )}
        <View style={{ flex: 1, gap: spacing.xs }}>
          <AppText style={{ fontSize: 18 }} weight="medium">
            {profile ? (profile.useInitialsOnly ? profile.initials : profile.displayName) : 'Match'}
          </AppText>
          <AppText numberOfLines={2} style={{ fontSize: 14, lineHeight: 22 }} tone="muted">
            {match.lastMessagePreview || 'Your chat is ready. Say hello when you are.'}
          </AppText>
        </View>
        <AppText style={{ fontSize: 12 }} tone="muted">
          {toDateValue(match.updatedAt)?.toLocaleDateString() ?? ''}
        </AppText>
      </Card>
    </Pressable>
  );
};

export const MatchesScreen = () => {
  const router = useRouter();
  const currentUid = useSessionStore((state) => state.authUser?.uid);
  const { matches, loading } = useMatches(currentUid);

  return (
    <Screen scroll>
      <SectionHeader
        subtitle="Mutual interest creates one match and a chat thread immediately."
        title="Matches"
      />

      {!currentUid || loading ? (
        <AppText tone="muted">Loading matches...</AppText>
      ) : matches.length ? (
        <View style={{ gap: spacing.md }}>
          {matches.map((match) => (
            <MatchListItem
              currentUid={currentUid}
              key={match.id}
              match={match}
              onPress={() =>
                router.push({
                  pathname: '/matches/[matchId]',
                  params: { matchId: match.id },
                })
              }
            />
          ))}
        </View>
      ) : (
        <EmptyState
          description="When two users send interest to each other, the match appears here with chat ready."
          title="No matches yet"
        />
      )}
    </Screen>
  );
};
