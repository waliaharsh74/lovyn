import { View } from 'react-native';

import { AppText } from '@/src/components/ui/text';
import { colors, radii, spacing } from '@/src/lib/theme/tokens';
import { formatTimeAgo, toDateValue } from '@/src/lib/utils/text';
import type { ChatMessage } from '@/src/types/models';

type ChatBubbleProps = {
  message: ChatMessage;
  isOwnMessage: boolean;
};

export const ChatBubble = ({ message, isOwnMessage }: ChatBubbleProps) => (
  <View
    style={{
      alignSelf: isOwnMessage ? 'flex-end' : 'flex-start',
      maxWidth: '84%',
      gap: spacing.xs,
    }}>
    <View
      style={{
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: radii.md,
        backgroundColor: isOwnMessage ? colors.primaryStrong : colors.surface,
        borderWidth: isOwnMessage ? 0 : 1,
        borderColor: colors.border,
      }}>
      <AppText style={{ fontSize: 15, lineHeight: 22 }} tone={isOwnMessage ? 'inverse' : 'default'}>
        {message.text}
      </AppText>
    </View>
    <AppText
      style={{ fontSize: 11, alignSelf: isOwnMessage ? 'flex-end' : 'flex-start' }}
      tone="muted">
      {formatTimeAgo(toDateValue(message.createdAt))}
    </AppText>
  </View>
);
