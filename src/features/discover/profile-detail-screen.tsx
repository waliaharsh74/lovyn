import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { PhotoGallery } from '@/src/components/cards/photo-gallery';
import { PromptBlock } from '@/src/components/cards/prompt-block';
import { Button } from '@/src/components/ui/button';
import { Card } from '@/src/components/ui/card';
import { EmptyState } from '@/src/components/ui/empty-state';
import { Screen } from '@/src/components/ui/screen';
import { TextField } from '@/src/components/ui/text-field';
import { AppHeading, AppText } from '@/src/components/ui/text';
import { useMatches } from '@/src/hooks/use-matches';
import { useOutgoingInterests } from '@/src/hooks/use-outgoing-interests';
import { useProfileDocument } from '@/src/hooks/use-profile-document';
import { mapFirebaseError } from '@/src/lib/utils/text';
import { promptCommentSchema } from '@/src/lib/validation/schemas';
import { sendInterest, sendPromptComment, sendPromptLike } from '@/src/services/interest-service';
import { useSessionStore } from '@/src/store/session-store';
import { spacing } from '@/src/lib/theme/tokens';

export const DiscoverProfileDetailScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams<{ uid?: string | string[] }>();
  const profileUid = Array.isArray(params.uid) ? params.uid[0] : params.uid;
  const currentUid = useSessionStore((state) => state.authUser?.uid);
  const { profile, loading } = useProfileDocument(profileUid);
  const outgoingInterests = useOutgoingInterests(currentUid);
  const { matches } = useMatches(currentUid);
  const [selectedPromptId, setSelectedPromptId] = useState('');
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const activeMatch = matches.find((match) => match.userIds.includes(profileUid ?? ''));

  if (loading) {
    return (
      <Screen>
        <AppText tone="muted">Loading profile...</AppText>
      </Screen>
    );
  }

  if (!profile) {
    return (
      <Screen>
        <EmptyState description="This profile is not available right now." title="Profile unavailable" />
      </Screen>
    );
  }

  const hasSentInterest = outgoingInterests.some(
    (item) => item.toUid === profile.uid && item.type === 'interest'
  );
  const likedPromptIds = outgoingInterests
    .filter((item) => item.toUid === profile.uid && item.type === 'prompt_like')
    .map((item) => item.promptId ?? '');

  const handleSendInterest = async () => {
    if (!currentUid) {
      return;
    }

    setError('');

    try {
      await sendInterest(currentUid, profile.uid);
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    }
  };

  const handleLikePrompt = async (promptId: string) => {
    if (!currentUid) {
      return;
    }

    setError('');

    try {
      await sendPromptLike(currentUid, profile.uid, promptId);
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    }
  };

  const handleComment = async () => {
    if (!currentUid || !selectedPromptId) {
      return;
    }

    const parsed = promptCommentSchema.safeParse({
      promptId: selectedPromptId,
      commentText,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Comment is required.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await sendPromptComment(currentUid, profile.uid, selectedPromptId, commentText);
      setCommentText('');
      setSelectedPromptId('');
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen scroll>
      <View style={{ gap: spacing.sm }}>
        <AppHeading>{profile.useInitialsOnly ? profile.initials : profile.displayName}</AppHeading>
        <AppText style={{ fontSize: 14 }} tone="muted">
          {profile.age} • {profile.city}
        </AppText>
      </View>

      <Card style={{ gap: spacing.md }}>
        <PhotoGallery accessMode="blurred" assets={profile.photoAssets} ownerUid={profile.uid} />
        <AppText style={{ fontSize: 15, lineHeight: 24 }}>{profile.bio}</AppText>
      </Card>

      {error ? (
        <Card>
          <AppText tone="danger">{error}</AppText>
        </Card>
      ) : null}

      {activeMatch ? (
        <Card style={{ gap: spacing.md }}>
          <AppText style={{ fontSize: 16 }} weight="medium">
            You already matched with this profile.
          </AppText>
          <Button
            label="Open chat"
            onPress={() =>
              router.push({
                pathname: '/matches/[matchId]',
                params: { matchId: activeMatch.id },
              })
            }
          />
        </Card>
      ) : (
        <Button
          disabled={hasSentInterest}
          label={hasSentInterest ? 'Interest sent' : 'Send interest'}
          onPress={handleSendInterest}
        />
      )}

      <View style={{ gap: spacing.md }}>
        {profile.prompts
          .filter((prompt) => prompt.answer.trim())
          .map((prompt) => (
            <PromptBlock
              key={prompt.id}
              liked={likedPromptIds.includes(prompt.id)}
              onComment={() => setSelectedPromptId(prompt.id)}
              onLike={() => handleLikePrompt(prompt.id)}
              prompt={prompt}
            />
          ))}
      </View>

      <Card style={{ gap: spacing.md }}>
        <AppText style={{ fontSize: 16 }} weight="medium">
          Comment on a prompt
        </AppText>
        <AppText style={{ fontSize: 13, lineHeight: 20 }} tone="muted">
          {selectedPromptId
            ? `Commenting on: ${
                profile.prompts.find((prompt) => prompt.id === selectedPromptId)?.question ?? 'selected prompt'
              }`
            : 'Tap Comment on any prompt above to select one.'}
        </AppText>
        <TextField
          label="Comment"
          multiline
          onChangeText={setCommentText}
          placeholder="Say something respectful and specific."
          value={commentText}
        />
        <Button
          disabled={!selectedPromptId}
          label="Send comment"
          loading={submitting}
          onPress={handleComment}
          variant="secondary"
        />
      </Card>
    </Screen>
  );
};
