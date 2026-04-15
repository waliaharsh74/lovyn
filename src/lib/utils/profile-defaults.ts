import { DEFAULT_PROMPTS } from '@/src/lib/constants/profile';
import { getInitials } from '@/src/lib/utils/text';
import type { AppUser, UserProfile } from '@/src/types/models';

export const createEmptyUser = (uid: string, email: string): AppUser => ({
  uid,
  email,
  createdAt: null,
  lastSeenAt: null,
  onboardingComplete: false,
  status: 'active',
});

export const createEmptyProfile = (uid: string): UserProfile => ({
  uid,
  displayName: '',
  useInitialsOnly: true,
  initials: getInitials(''),
  age: 18,
  city: '',
  bio: '',
  lookingFor: '',
  expectations: {
    emotional: '',
    lifestyle: '',
  },
  prompts: DEFAULT_PROMPTS.map((prompt) => ({
    id: prompt.id,
    question: prompt.question,
    answer: '',
  })),
  photoAssets: [],
  profileComplete: false,
  visible: true,
  createdAt: null,
  updatedAt: null,
});
