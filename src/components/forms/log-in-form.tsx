import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';

import { Button } from '@/src/components/ui/button';
import { TextField } from '@/src/components/ui/text-field';
import { spacing } from '@/src/lib/theme/tokens';
import { logInSchema, type LogInValues } from '@/src/lib/validation/schemas';

type LogInFormProps = {
  onSubmit: (values: LogInValues) => Promise<void> | void;
  loading?: boolean;
};

export const LogInForm = ({ onSubmit, loading }: LogInFormProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LogInValues>({
    resolver: zodResolver(logInSchema),
    defaultValues: {
      email: '',
      password: '',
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
            secureTextEntry
            value={value}
          />
        )}
      />
      <Button label="Log in" loading={loading} onPress={handleSubmit(async (values) => onSubmit(values))} />
    </View>
  );
};
