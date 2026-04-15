import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';

import { Button } from '@/src/components/ui/button';
import { TextField } from '@/src/components/ui/text-field';
import { spacing } from '@/src/lib/theme/tokens';
import { signUpSchema, type SignUpValues } from '@/src/lib/validation/schemas';

type SignUpFormProps = {
  onSubmit: (values: SignUpValues) => Promise<void> | void;
  loading?: boolean;
};

export const SignUpForm = ({ onSubmit, loading }: SignUpFormProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  return (
    <View style={{ gap: spacing.md }}>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextField
            autoCapitalize="none"
            autoCorrect={false}
            error={errors.email?.message}
            keyboardType="email-address"
            label="Email"
            onChangeText={onChange}
            placeholder="name@example.com"
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <TextField
            error={errors.password?.message}
            label="Password"
            onChangeText={onChange}
            placeholder="At least 8 characters"
            secureTextEntry
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, value } }) => (
          <TextField
            error={errors.confirmPassword?.message}
            label="Confirm password"
            onChangeText={onChange}
            secureTextEntry
            value={value}
          />
        )}
      />
      <Button label="Create account" loading={loading} onPress={handleSubmit(async (values) => onSubmit(values))} />
    </View>
  );
};
