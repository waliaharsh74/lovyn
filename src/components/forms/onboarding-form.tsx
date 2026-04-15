import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';

import {
  ARRANGEMENT_OPTIONS,
  CHILDREN_OPTIONS,
  FAMILY_VISIBILITY_OPTIONS,
  LOOKING_FOR_OPTIONS,
  RELOCATION_OPTIONS,
} from '@/src/lib/constants/profile';
import { spacing } from '@/src/lib/theme/tokens';
import {
  onboardingSchema,
  type OnboardingFormValues,
  type OnboardingValues,
} from '@/src/lib/validation/schemas';
import { ChoiceGroup } from '@/src/components/forms/choice-group';
import { Button } from '@/src/components/ui/button';
import { TextField } from '@/src/components/ui/text-field';

type OnboardingFormProps = {
  initialValues?: Partial<OnboardingValues>;
  onSubmit: (values: OnboardingValues) => Promise<void> | void;
  loading?: boolean;
};

export const OnboardingForm = ({ initialValues, onSubmit, loading }: OnboardingFormProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<OnboardingFormValues, unknown, OnboardingValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      lookingFor: initialValues?.lookingFor ?? '',
      arrangementType: initialValues?.arrangementType ?? '',
      emotional: initialValues?.emotional ?? '',
      lifestyle: initialValues?.lifestyle ?? '',
      familyVisibility: initialValues?.familyVisibility ?? '',
      childrenPreference: initialValues?.childrenPreference ?? '',
      relocationPreference: initialValues?.relocationPreference ?? '',
      dealBreakers: initialValues?.dealBreakers ?? '',
    },
  });

  return (
    <View style={{ gap: spacing.lg }}>
      <Controller
        control={control}
        name="lookingFor"
        render={({ field: { onChange, value } }) => (
          <ChoiceGroup
            error={errors.lookingFor?.message}
            label="What are you looking for?"
            onChange={onChange}
            options={LOOKING_FOR_OPTIONS}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="arrangementType"
        render={({ field: { onChange, value } }) => (
          <ChoiceGroup
            error={errors.arrangementType?.message}
            label="What arrangement feels right?"
            onChange={onChange}
            options={ARRANGEMENT_OPTIONS}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="emotional"
        render={({ field: { onChange, value } }) => (
          <TextField
            error={errors.emotional?.message}
            label="Emotional expectations"
            multiline
            onChangeText={onChange}
            placeholder="Describe the emotional steadiness, openness, and care you hope to build."
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="lifestyle"
        render={({ field: { onChange, value } }) => (
          <TextField
            error={errors.lifestyle?.message}
            label="Lifestyle expectations"
            multiline
            onChangeText={onChange}
            placeholder="Describe pace of life, routines, independence, and shared expectations."
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="familyVisibility"
        render={({ field: { onChange, value } }) => (
          <ChoiceGroup
            error={errors.familyVisibility?.message}
            label="Family visibility preference"
            onChange={onChange}
            options={FAMILY_VISIBILITY_OPTIONS}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="childrenPreference"
        render={({ field: { onChange, value } }) => (
          <ChoiceGroup
            label="Children preference"
            onChange={onChange}
            options={CHILDREN_OPTIONS}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="relocationPreference"
        render={({ field: { onChange, value } }) => (
          <ChoiceGroup
            label="Relocation openness"
            onChange={onChange}
            options={RELOCATION_OPTIONS}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="dealBreakers"
        render={({ field: { onChange, value } }) => (
          <TextField
            helperText="Separate with commas or new lines."
            label="Deal breakers"
            multiline
            onChangeText={onChange}
            placeholder="e.g. secrecy from family, relocation pressure, children mismatch"
            value={value}
          />
        )}
      />
      <Button
        label="Save onboarding"
        loading={loading}
        onPress={handleSubmit(async (values) => onSubmit(values))}
      />
    </View>
  );
};
