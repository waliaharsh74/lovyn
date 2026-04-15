import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Switch, View } from 'react-native';

import { Button } from '@/src/components/ui/button';
import { TextField } from '@/src/components/ui/text-field';
import { AppText } from '@/src/components/ui/text';
import { colors, spacing } from '@/src/lib/theme/tokens';
import {
  profileSchema,
  type ProfileFormValues,
  type ProfileValues,
} from '@/src/lib/validation/schemas';

type ProfileFormProps = {
  initialValues: ProfileFormValues;
  onSubmit: (values: ProfileValues) => Promise<void> | void;
  loading?: boolean;
};

export const ProfileForm = ({ initialValues, onSubmit, loading }: ProfileFormProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues, unknown, ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: initialValues,
  });

  return (
    <View style={{ gap: spacing.lg }}>
      <Controller
        control={control}
        name="displayName"
        render={({ field: { onChange, value } }) => (
          <TextField
            error={errors.displayName?.message}
            label="Display name"
            onChangeText={onChange}
            placeholder="Full name or initials"
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="useInitialsOnly"
        render={({ field: { onChange, value } }) => (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: spacing.xs,
            }}>
            <View style={{ flex: 1, gap: spacing.xs }}>
              <AppText style={{ fontSize: 14 }} weight="medium">
                Use initials in discovery
              </AppText>
              <AppText style={{ fontSize: 13 }} tone="muted">
                Keep your full name hidden until you feel safe.
              </AppText>
            </View>
            <Switch onValueChange={onChange} thumbColor={colors.surface} trackColor={{ true: colors.primaryStrong }} value={value} />
          </View>
        )}
      />
      <Controller
        control={control}
        name="age"
        render={({ field: { onChange, value } }) => (
          <TextField
            error={errors.age?.message}
            keyboardType="number-pad"
            label="Age"
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="city"
        render={({ field: { onChange, value } }) => (
          <TextField error={errors.city?.message} label="City" onChangeText={onChange} value={value} />
        )}
      />
      <Controller
        control={control}
        name="bio"
        render={({ field: { onChange, value } }) => (
          <TextField
            error={errors.bio?.message}
            label="Short bio"
            multiline
            onChangeText={onChange}
            placeholder="What would help someone understand your pace, values, and presence?"
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="promptIdeal"
        render={({ field: { onChange, value } }) => (
          <TextField
            error={errors.promptIdeal?.message}
            label="My ideal partnership looks like..."
            multiline
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="promptNeeds"
        render={({ field: { onChange, value } }) => (
          <TextField
            error={errors.promptNeeds?.message}
            label="What I need from this arrangement..."
            multiline
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="promptFuture"
        render={({ field: { onChange, value } }) => (
          <TextField
            error={errors.promptFuture?.message}
            label="What kind of life I want to build..."
            multiline
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="promptImportant"
        render={({ field: { onChange, value } }) => (
          <TextField
            error={errors.promptImportant?.message}
            label="Something important people should know about me..."
            multiline
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      <Button label="Save profile" loading={loading} onPress={handleSubmit(async (values) => onSubmit(values))} />
    </View>
  );
};
