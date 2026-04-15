import { Pressable, View } from 'react-native';

import { AppText } from '@/src/components/ui/text';
import { colors, radii, spacing } from '@/src/lib/theme/tokens';

type ChoiceGroupProps = {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

export const ChoiceGroup = ({ label, options, value, onChange, error }: ChoiceGroupProps) => (
  <View style={{ gap: spacing.xs }}>
    <AppText style={{ fontSize: 14 }} weight="medium">
      {label}
    </AppText>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
      {options.map((option) => {
        const active = option === value;

        return (
          <Pressable
            key={option}
            onPress={() => onChange(option)}
            style={{
              borderRadius: radii.pill,
              backgroundColor: active ? colors.primaryStrong : colors.surface,
              borderWidth: 1,
              borderColor: active ? colors.primaryStrong : colors.border,
              paddingHorizontal: spacing.md,
              paddingVertical: spacing.sm,
            }}>
            <AppText style={{ fontSize: 13 }} tone={active ? 'inverse' : 'default'} weight="medium">
              {option}
            </AppText>
          </Pressable>
        );
      })}
    </View>
    {error ? (
      <AppText style={{ fontSize: 13 }} tone="danger">
        {error}
      </AppText>
    ) : null}
  </View>
);
