import { httpsCallable } from 'firebase/functions';

import { functions } from '@/src/lib/firebase/client';

const getRequiredFunctions = () => {
  if (!functions) {
    throw new Error('Firebase is not configured. Add your EXPO_PUBLIC_FIREBASE_* values first.');
  }

  return functions;
};

export const requestReveal = async (matchId: string) => {
  const callable = httpsCallable<{ matchId: string }, { requestId: string }>(
    getRequiredFunctions(),
    'requestRevealAccess'
  );

  const response = await callable({ matchId });
  return response.data.requestId;
};

export const respondToRevealRequest = async (
  requestId: string,
  decision: 'approved' | 'declined'
) => {
  const callable = httpsCallable<
    { requestId: string; decision: 'approved' | 'declined' },
    { ok: true }
  >(getRequiredFunctions(), 'respondToRevealRequest');

  await callable({ requestId, decision });
};

export const getOriginalPhotoUrl = async (ownerUid: string, photoPath: string) => {
  const callable = httpsCallable<{ ownerUid: string; photoPath: string }, { url: string }>(
    getRequiredFunctions(),
    'getAuthorizedPhotoUrl'
  );

  const response = await callable({ ownerUid, photoPath });
  return response.data.url;
};
