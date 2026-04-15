import { Pressable, View } from 'react-native';

import { Card } from '@/src/components/ui/card';
import { AppText } from '@/src/components/ui/text';
import { colors, radii, spacing } from '@/src/lib/theme/tokens';
import type { ProfilePrompt } from '@/src/types/models';

type PromptBlockProps = {
  prompt: ProfilePrompt;
  onLike?: () => void;
  onComment?: () => void;
  liked?: boolean;
  compact?: boolean;
};

export const PromptBlock = ({
  prompt,
  onLike,
  onComment,
  liked,
  compact = false,
}: PromptBlockProps) => (
  <Card style={{ gap: spacing.sm, padding: compact ? spacing.md : spacing.lg }}>
    <AppText style={{ fontSize: 13, letterSpacing: 0.5 }} tone="muted" weight="medium">
      {prompt.question}
    </AppText>
    <AppText style={{ fontSize: 15, lineHeight: 24 }}>{prompt.answer}</AppText>
    {onLike || onComment ? (
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        {onLike ? (
          <Pressable
            onPress={onLike}
            style={{
              borderRadius: radii.pill,
              backgroundColor: liked ? colors.accentSoft : colors.surfaceMuted,
              paddingHorizontal: spacing.md,
              paddingVertical: spacing.sm,
            }}>
            <AppText style={{ fontSize: 13 }} weight="medium">
              {liked ? 'Prompt liked' : 'Like prompt'}
            </AppText>
          </Pressable>
        ) : null}
        {onComment ? (
          <Pressable
            onPress={onComment}
            style={{
              borderRadius: radii.pill,
              backgroundColor: colors.surfaceMuted,
              paddingHorizontal: spacing.md,
              paddingVertical: spacing.sm,
            }}>
            <AppText style={{ fontSize: 13 }} weight="medium">
              Comment
            </AppText>
          </Pressable>
        ) : null}
      </View>
    ) : null}
  </Card>
);
