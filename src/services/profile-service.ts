import { doc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes } from 'firebase/storage';

import { db, storage } from '@/src/lib/firebase/client';
import { DEFAULT_PROMPTS } from '@/src/lib/constants/profile';
import type {
  OnboardingValues,
  PrivacySettingsValues,
  ProfileValues,
} from '@/src/lib/validation/schemas';
import { getInitials, isProfileComplete, normalizeDealBreakers } from '@/src/lib/utils/text';
import type { PhotoAsset, UserProfile } from '@/src/types/models';

const getRequiredClients = () => {
  if (!db || !storage) {
    throw new Error('Firebase is not configured. Add your EXPO_PUBLIC_FIREBASE_* values first.');
  }

  return { db, storage };
};

const createPhotoId = () => `photo_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

const buildPromptPayload = (values: ProfileValues) =>
  [
    values.promptIdeal,
    values.promptNeeds,
    values.promptFuture,
    values.promptImportant,
  ].map((answer, index) => ({
    id: DEFAULT_PROMPTS[index].id,
    question: DEFAULT_PROMPTS[index].question,
    answer: answer.trim(),
  }));

export const saveOnboarding = async (uid: string, values: OnboardingValues) => {
  const { db } = getRequiredClients();

  await Promise.all([
    setDoc(
      doc(db, 'profiles', uid),
      {
        lookingFor: values.lookingFor.trim(),
        expectations: {
          emotional: values.emotional.trim(),
          lifestyle: values.lifestyle.trim(),
          arrangementType: values.arrangementType.trim(),
          familyVisibility: values.familyVisibility.trim(),
          childrenPreference: values.childrenPreference.trim(),
          relocationPreference: values.relocationPreference.trim(),
          dealBreakers: normalizeDealBreakers(values.dealBreakers),
        },
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    ),
    setDoc(
      doc(db, 'users', uid),
      {
        onboardingComplete: true,
        lastSeenAt: serverTimestamp(),
      },
      { merge: true }
    ),
  ]);
};

export const saveProfile = async (
  uid: string,
  currentProfile: UserProfile,
  values: ProfileValues
) => {
  const { db } = getRequiredClients();
  const prompts = buildPromptPayload(values);

  const nextProfile: UserProfile = {
    ...currentProfile,
    displayName: values.displayName.trim(),
    useInitialsOnly: values.useInitialsOnly,
    initials: getInitials(values.displayName),
    age: values.age,
    city: values.city.trim(),
    bio: values.bio.trim(),
    prompts,
    profileComplete: false,
  };

  nextProfile.profileComplete = isProfileComplete(nextProfile);

  await setDoc(
    doc(db, 'profiles', uid),
    {
      displayName: nextProfile.displayName,
      useInitialsOnly: nextProfile.useInitialsOnly,
      initials: nextProfile.initials,
      age: nextProfile.age,
      city: nextProfile.city,
      bio: nextProfile.bio,
      prompts: nextProfile.prompts,
      profileComplete: nextProfile.profileComplete,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
};

export const savePrivacySettings = async (
  uid: string,
  values: PrivacySettingsValues,
  currentProfile: UserProfile
) => {
  const { db } = getRequiredClients();
  const nextProfile = {
    ...currentProfile,
    useInitialsOnly: values.useInitialsOnly,
    visible: values.visible,
  };

  await setDoc(
    doc(db, 'profiles', uid),
    {
      useInitialsOnly: values.useInitialsOnly,
      visible: values.visible,
      initials: getInitials(currentProfile.displayName),
      profileComplete: isProfileComplete(nextProfile),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
};

export const uploadProfilePhoto = async (uid: string, profile: UserProfile, fileUri: string) => {
  const { db, storage } = getRequiredClients();
  const photoId = createPhotoId();
  const originalPath = `users/${uid}/original/${photoId}.jpg`;
  const fileRef = ref(storage, originalPath);
  const response = await fetch(fileUri);
  const blob = await response.blob();

  await uploadBytes(fileRef, blob, {
    contentType: 'image/jpeg',
    customMetadata: { uid, photoId },
  });

  const nextAsset: PhotoAsset = {
    id: photoId,
    originalPath,
    blurredPath: '',
    isPrimary: profile.photoAssets.length === 0,
  };

  const nextAssets = [
    ...profile.photoAssets.map((asset) => ({
      ...asset,
      isPrimary: nextAsset.isPrimary ? false : asset.isPrimary,
    })),
    nextAsset,
  ];

  await updateDoc(doc(db, 'profiles', uid), {
    photoAssets: nextAssets,
    profileComplete: isProfileComplete({ ...profile, photoAssets: nextAssets }),
    updatedAt: serverTimestamp(),
  });

  return nextAsset;
};
