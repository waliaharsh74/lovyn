import { TextInput, View, type TextInputProps } from 'react-native';

import { colors, radii, spacing } from '@/src/lib/theme/tokens';
import { AppText } from '@/src/components/ui/text';

type TextFieldProps = TextInputProps & {
  label: string;
  error?: string;
  helperText?: string;
};

export const TextField = ({ label, error, helperText, style, multiline, ...props }: TextFieldProps) => (
  <View style={{ gap: spacing.xs }}>
    <AppText style={{ fontSize: 14 }} weight="medium">
      {label}
    </AppText>
    <TextInput
      placeholderTextColor={colors.textMuted}
      multiline={multiline}
      style={[
        {
          minHeight: multiline ? 120 : 54,
          borderRadius: radii.md,
          borderWidth: 1,
          borderColor: error ? colors.danger : colors.border,
          backgroundColor: colors.surface,
          color: colors.text,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.md,
          fontFamily: 'Manrope_400Regular',
          textAlignVertical: multiline ? 'top' : 'center',
        },
        style,
      ]}
      {...props}
    />
    {error ? (
      <AppText style={{ fontSize: 13 }} tone="danger">
        {error}
      </AppText>
    ) : helperText ? (
      <AppText style={{ fontSize: 13 }} tone="muted">
        {helperText}
      </AppText>
    ) : null}
  </View>
);
