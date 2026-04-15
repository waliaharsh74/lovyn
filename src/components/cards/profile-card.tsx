import { Image } from 'expo-image';
import { Pressable, View } from 'react-native';

import { PromptBlock } from '@/src/components/cards/prompt-block';
import { Button } from '@/src/components/ui/button';
import { Card } from '@/src/components/ui/card';
import { AppText } from '@/src/components/ui/text';
import { usePhotoAssetUrl } from '@/src/hooks/use-photo-asset-url';
import { getPrimaryPhoto } from '@/src/lib/utils/text';
import { colors, radii, spacing } from '@/src/lib/theme/tokens';
import type { UserProfile } from '@/src/types/models';

type ProfileCardProps = {
  profile: UserProfile;
  hasSentInterest?: boolean;
  likedPromptIds?: string[];
  onOpen: () => void;
  onSendInterest: () => void;
  onLikePrompt?: (promptId: string) => void;
};

export const ProfileCard = ({
  profile,
  hasSentInterest,
  likedPromptIds = [],
  onOpen,
  onSendInterest,
  onLikePrompt,
}: ProfileCardProps) => {
  const primaryPhoto = getPrimaryPhoto(profile.photoAssets);
  const { url } = usePhotoAssetUrl({ accessMode: 'blurred', asset: primaryPhoto, ownerUid: profile.uid });
  const previewPrompts = profile.prompts.filter((prompt) => prompt.answer.trim()).slice(0, 2);

  return (
    <Card style={{ gap: spacing.lg }}>
      <Pressable onPress={onOpen} style={{ gap: spacing.lg }}>
        <View
          style={{
            height: 260,
            overflow: 'hidden',
            borderRadius: radii.lg,
            backgroundColor: colors.surfaceMuted,
          }}>
          {url ? (
            <Image contentFit="cover" source={{ uri: url }} style={{ width: '100%', height: '100%' }} />
          ) : null}
        </View>

        <View style={{ gap: spacing.xs }}>
          <AppText style={{ fontSize: 24, lineHeight: 28 }} weight="heading">
            {profile.useInitialsOnly ? profile.initials : profile.displayName}
          </AppText>
          <AppText style={{ fontSize: 14 }} tone="muted">
            {profile.age} • {profile.city}
          </AppText>
        </View>

        <View style={{ gap: spacing.md }}>
          {previewPrompts.map((prompt) => (
            <PromptBlock
              compact
              key={prompt.id}
              liked={likedPromptIds.includes(prompt.id)}
              onLike={onLikePrompt ? () => onLikePrompt(prompt.id) : undefined}
              prompt={prompt}
            />
          ))}
        </View>
      </Pressable>

      <Button
        disabled={hasSentInterest}
        label={hasSentInterest ? 'Interest sent' : 'Send interest'}
        onPress={onSendInterest}
      />
    </Card>
  );
};
