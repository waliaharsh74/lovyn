import {
  logInSchema,
  messageSchema,
  onboardingSchema,
  profileSchema,
  signUpSchema,
} from '@/src/lib/validation/schemas';

describe('validation schemas', () => {
  it('validates sign up payloads', () => {
    expect(
      signUpSchema.safeParse({
        email: 'hello@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      }).success
    ).toBe(true);

    expect(
      signUpSchema.safeParse({
        email: 'hello@example.com',
        password: 'password123',
        confirmPassword: 'different123',
      }).success
    ).toBe(false);
  });

  it('validates log in payloads', () => {
    expect(logInSchema.safeParse({ email: 'hello@example.com', password: 'password123' }).success).toBe(true);
    expect(logInSchema.safeParse({ email: 'bad-email', password: 'short' }).success).toBe(false);
  });

  it('validates onboarding payloads', () => {
    expect(
      onboardingSchema.safeParse({
        lookingFor: 'Intentional partnership',
        arrangementType: 'Private long-term partnership',
        emotional: 'I need steadiness, directness, and emotional patience from a long-term partner.',
        lifestyle: 'A calm home base, privacy, and mutual independence matter to me.',
        familyVisibility: 'Very private',
        childrenPreference: '',
        relocationPreference: '',
        dealBreakers: '',
      }).success
    ).toBe(true);
  });

  it('validates profile payloads', () => {
    expect(
      profileSchema.safeParse({
        displayName: 'Lavender Match',
        useInitialsOnly: true,
        age: '30',
        city: 'Delhi',
        bio: 'A thoughtful person looking for a gentle, practical, and private long-term partnership.',
        promptIdeal: 'A respectful, calm partnership with warmth, honesty, and space for both people.',
        promptNeeds: 'Practical support, emotional steadiness, and agreement on the purpose of the partnership.',
        promptFuture: '',
        promptImportant: '',
      }).success
    ).toBe(true);
  });

  it('rejects blank messages', () => {
    expect(messageSchema.safeParse({ text: '   ' }).success).toBe(false);
  });
});
