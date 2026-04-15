import { DEFAULT_PROMPTS } from '@/src/lib/constants/profile';
import { createMatchId, getInitials, isProfileComplete } from '@/src/lib/utils/text';

describe('profile helpers', () => {
  it('generates initials from a display name', () => {
    expect(getInitials('Lavender Match')).toBe('LM');
    expect(getInitials('  ')).toBe('LV');
  });

  it('creates deterministic match ids', () => {
    expect(createMatchId('userB', 'userA')).toBe('userA_userB');
    expect(createMatchId('userA', 'userB')).toBe('userA_userB');
  });

  it('detects when a profile is complete', () => {
    expect(
      isProfileComplete({
        displayName: 'L M',
        city: 'Delhi',
        bio: 'A grounded, practical person looking for a gentle intentional partnership.',
        lookingFor: 'Intentional partnership',
        age: 29,
        expectations: {
          emotional: 'Open communication and calm consistency matter a lot to me.',
          lifestyle: 'I want a private, steady home life with room for personal independence.',
        },
        prompts: [
          {
            id: DEFAULT_PROMPTS[0].id,
            question: DEFAULT_PROMPTS[0].question,
            answer: 'A calm and respectful partnership with practical expectations and warmth.',
          },
          {
            id: DEFAULT_PROMPTS[1].id,
            question: DEFAULT_PROMPTS[1].question,
            answer: 'Mutual care, privacy, and honesty without pressure to perform a script.',
          },
        ],
        photoAssets: [
          {
            id: 'photo-1',
            originalPath: 'users/test/original/photo-1.jpg',
            blurredPath: 'users/test/blurred/photo-1.jpg',
            isPrimary: true,
          },
        ],
      })
    ).toBe(true);

    expect(
      isProfileComplete({
        displayName: 'L M',
        city: 'Delhi',
        bio: 'Too short',
        lookingFor: 'Intentional partnership',
        age: 29,
        expectations: {
          emotional: 'Short',
          lifestyle: 'Also short',
        },
        prompts: [],
        photoAssets: [],
      })
    ).toBe(false);
  });
});
