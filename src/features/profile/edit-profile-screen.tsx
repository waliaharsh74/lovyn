import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { PhotoGallery } from '@/src/components/cards/photo-gallery';
import { ProfileForm } from '@/src/components/forms/profile-form';
import { Button } from '@/src/components/ui/button';
import { Card } from '@/src/components/ui/card';
import { Screen } from '@/src/components/ui/screen';
import { AppHeading, AppText } from '@/src/components/ui/text';
import { spacing } from '@/src/lib/theme/tokens';
import { mapFirebaseError } from '@/src/lib/utils/text';
import { saveProfile, uploadProfilePhoto } from '@/src/services/profile-service';
import { useSessionStore } from '@/src/store/session-store';
import type { ProfileFormValues, ProfileValues } from '@/src/lib/validation/schemas';

const getPromptAnswer = (questionId: string, prompts: { id: string; answer: string }[]) =>
  prompts.find((prompt) => prompt.id === questionId)?.answer ?? '';

export const EditProfileScreen = () => {
  const router = useRouter();
  const uid = useSessionStore((state) => state.authUser?.uid);
  const profile = useSessionStore((state) => state.profile);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  if (!uid || !profile) {
    return (
      <Screen>
        <AppText tone="muted">Loading your profile draft...</AppText>
      </Screen>
    );
  }

  const initialValues: ProfileFormValues = {
    displayName: profile.displayName,
    useInitialsOnly: profile.useInitialsOnly,
    age: String(profile.age),
    city: profile.city,
    bio: profile.bio,
    promptIdeal: getPromptAnswer('ideal-partnership', profile.prompts),
    promptNeeds: getPromptAnswer('arrangement-needs', profile.prompts),
    promptFuture: getPromptAnswer('future-life', profile.prompts),
    promptImportant: getPromptAnswer('important-note', profile.prompts),
  };

  const handleSubmit = async (values: ProfileValues) => {
    setSaving(true);
    setError('');

    try {
      await saveProfile(uid, profile, values);
      router.replace('/(tabs)/profile');
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    } finally {
      setSaving(false);
    }
  };

  const handleUploadPhoto = async () => {
    setUploading(true);
    setError('');

    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        throw new Error('Media access is required to upload photos.');
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        allowsMultipleSelection: false,
        mediaTypes: ['images'],
        quality: 0.85,
      });

      if (!result.canceled) {
        await uploadProfilePhoto(uid, profile, result.assets[0].uri);
      }
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    } finally {
      setUploading(false);
    }
  };

  return (
    <Screen scroll>
      <View style={{ gap: spacing.sm }}>
        <AppHeading>Edit profile</AppHeading>
        <AppText style={{ fontSize: 15, lineHeight: 24 }} tone="muted">
          At least two prompt answers and one uploaded photo are required before discovery opens.
        </AppText>
      </View>

      <Card style={{ gap: spacing.md }}>
        <AppText style={{ fontSize: 18 }} weight="medium">
          Photos
        </AppText>
        {profile.photoAssets.length ? (
          <PhotoGallery accessMode="owner" assets={profile.photoAssets} ownerUid={profile.uid} />
        ) : (
          <AppText tone="muted">No photos yet. Upload one to complete your profile.</AppText>
        )}
        <Button label="Upload photo" loading={uploading} onPress={handleUploadPhoto} variant="secondary" />
        <AppText style={{ fontSize: 13, lineHeight: 20 }} tone="muted">
          Original photos upload to protected storage. A blurred version is generated for discovery after upload.
        </AppText>
      </Card>

      <Card style={{ gap: spacing.md }}>
        {error ? (
          <AppText style={{ fontSize: 14 }} tone="danger">
            {error}
          </AppText>
        ) : null}
        <ProfileForm initialValues={initialValues} loading={saving} onSubmit={handleSubmit} />
      </Card>
    </Screen>
  );
};
