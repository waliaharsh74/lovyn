import { z } from 'zod';

export const signUpSchema = z
  .object({
    email: z.string().trim().email('Enter a valid email address.'),
    password: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string().min(8, 'Confirm your password.'),
  })
  .superRefine((values, context) => {
    if (values.password !== values.confirmPassword) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Passwords must match.',
        path: ['confirmPassword'],
      });
    }
  });

export const logInSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

export const onboardingSchema = z.object({
  lookingFor: z.string().trim().min(2, 'Choose what you are looking for.'),
  arrangementType: z.string().trim().min(2, 'Choose an arrangement preference.'),
  emotional: z.string().trim().min(20, 'Tell people what emotional support matters to you.'),
  lifestyle: z.string().trim().min(20, 'Share a bit about the life you want to build.'),
  familyVisibility: z.string().trim().min(2, 'Choose a privacy preference.'),
  childrenPreference: z.string().trim(),
  relocationPreference: z.string().trim(),
  dealBreakers: z.string().trim(),
});

export const profileSchema = z
  .object({
    displayName: z.string().trim().min(2, 'Enter a display name or initials.').max(40),
    useInitialsOnly: z.boolean(),
    age: z
      .string()
      .trim()
      .refine((value) => {
        const parsed = Number(value);
        return Number.isInteger(parsed) && parsed >= 18 && parsed <= 99;
      }, 'You must be at least 18.')
      .transform((value) => Number(value)),
    city: z.string().trim().min(2, 'Enter a city.').max(80),
    bio: z.string().trim().min(40, 'Write at least a couple of sentences.').max(400),
    promptIdeal: z.string().trim().max(280),
    promptNeeds: z.string().trim().max(280),
    promptFuture: z.string().trim().max(280),
    promptImportant: z.string().trim().max(280),
  })
  .superRefine((values, context) => {
    const answered = [
      values.promptIdeal,
      values.promptNeeds,
      values.promptFuture,
      values.promptImportant,
    ].filter((answer) => answer.trim().length >= 20).length;

    if (answered < 2) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Answer at least two prompts with 20+ characters each.',
        path: ['promptIdeal'],
      });
    }
  });

export const privacySettingsSchema = z.object({
  useInitialsOnly: z.boolean(),
  visible: z.boolean(),
});

export const messageSchema = z.object({
  text: z.string().trim().min(1, 'Message cannot be empty.').max(1000),
});

export const promptCommentSchema = z.object({
  promptId: z.string().trim().min(1),
  commentText: z.string().trim().min(3, 'Comment must be at least 3 characters.').max(280),
});

export type SignUpValues = z.infer<typeof signUpSchema>;
export type LogInValues = z.infer<typeof logInSchema>;
export type OnboardingValues = z.infer<typeof onboardingSchema>;
export type OnboardingFormValues = z.input<typeof onboardingSchema>;
export type ProfileFormValues = z.input<typeof profileSchema>;
export type ProfileValues = z.infer<typeof profileSchema>;
export type PrivacySettingsValues = z.infer<typeof privacySettingsSchema>;
export type MessageValues = z.infer<typeof messageSchema>;
export type PromptCommentValues = z.infer<typeof promptCommentSchema>;
