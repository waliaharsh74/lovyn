import { render } from '@testing-library/react-native';

import { ProfileCard } from '@/src/components/cards/profile-card';
import type { UserProfile } from '@/src/types/models';

jest.mock('@/src/hooks/use-photo-asset-url', () => ({
  usePhotoAssetUrl: () => ({ url: '', loading: false }),
}));

describe('ProfileCard', () => {
  it('renders profile details and actions', () => {
    const profile: UserProfile = {
      uid: 'user-2',
      displayName: 'Lavender Match',
      useInitialsOnly: true,
      initials: 'LM',
      age: 31,
      city: 'Delhi',
      bio: 'Bio',
      lookingFor: 'Intentional partnership',
      expectations: {
        emotional: 'Emotional expectation',
        lifestyle: 'Lifestyle expectation',
      },
      prompts: [
        {
          id: 'ideal-partnership',
          question: 'My ideal partnership looks like...',
          answer: 'A kind, practical, and emotionally clear arrangement built on respect.',
        },
      ],
      photoAssets: [
        {
          id: 'photo-1',
          originalPath: 'users/user-2/original/photo-1.jpg',
          blurredPath: 'users/user-2/blurred/photo-1.jpg',
          isPrimary: true,
        },
      ],
      profileComplete: true,
      visible: true,
      createdAt: null,
      updatedAt: null,
    };

    const { getByText } = render(
      <ProfileCard onOpen={jest.fn()} onSendInterest={jest.fn()} profile={profile} />
    );

    expect(getByText('LM')).toBeTruthy();
    expect(getByText('31 • Delhi')).toBeTruthy();
    expect(getByText('Send interest')).toBeTruthy();
  });
});
