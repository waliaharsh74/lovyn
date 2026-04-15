import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';

import { AppText } from '@/src/components/ui/text';
import { colors, radii, spacing } from '@/src/lib/theme/tokens';

type ChatComposerProps = {
  onSend: (value: string) => Promise<void> | void;
  disabled?: boolean;
};

export const ChatComposer = ({ onSend, disabled }: ChatComposerProps) => {
  const [value, setValue] = useState('');
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    const trimmed = value.trim();

    if (!trimmed || disabled || sending) {
      return;
    }

    setSending(true);

    try {
      await onSend(trimmed);
      setValue('');
    } finally {
      setSending(false);
    }
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: spacing.sm,
        padding: spacing.sm,
        borderRadius: radii.lg,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
      }}>
      <TextInput
        multiline
        onChangeText={setValue}
        placeholder="Send a message..."
        placeholderTextColor={colors.textMuted}
        style={{
          flex: 1,
          minHeight: 44,
          maxHeight: 120,
          color: colors.text,
          fontFamily: 'Manrope_400Regular',
          paddingVertical: spacing.sm,
        }}
        value={value}
      />
      <Pressable
        accessibilityRole="button"
        disabled={disabled || !value.trim() || sending}
        onPress={handleSend}
        style={{
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
          borderRadius: radii.pill,
          backgroundColor: disabled || !value.trim() ? colors.backgroundStrong : colors.primaryStrong,
        }}>
        <AppText style={{ fontSize: 14 }} tone={disabled || !value.trim() ? 'muted' : 'inverse'} weight="bold">
          Send
        </AppText>
      </Pressable>
    </View>
  );
};
