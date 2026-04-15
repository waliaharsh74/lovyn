import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  View,
} from 'react-native';

import { PhotoGallery } from '@/src/components/cards/photo-gallery';
import { ChatBubble } from '@/src/components/chat/chat-bubble';
import { ChatComposer } from '@/src/components/chat/chat-composer';
import { Button } from '@/src/components/ui/button';
import { Card } from '@/src/components/ui/card';
import { EmptyState } from '@/src/components/ui/empty-state';
import { Screen } from '@/src/components/ui/screen';
import { AppText } from '@/src/components/ui/text';
import { useMatchDocument } from '@/src/hooks/use-match-document';
import { useMessages } from '@/src/hooks/use-messages';
import { useProfileDocument } from '@/src/hooks/use-profile-document';
import { useRevealRequests } from '@/src/hooks/use-reveal-requests';
import { getOtherUserId, mapFirebaseError } from '@/src/lib/utils/text';
import { messageSchema } from '@/src/lib/validation/schemas';
import { sendMessage } from '@/src/services/chat-service';
import {
  requestReveal,
  respondToRevealRequest,
} from '@/src/services/privacy-service';
import { useSessionStore } from '@/src/store/session-store';
import { spacing } from '@/src/lib/theme/tokens';

export const ChatThreadScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams<{ matchId?: string | string[] }>();
  const matchId = Array.isArray(params.matchId) ? params.matchId[0] : params.matchId;
  const currentUid = useSessionStore((state) => state.authUser?.uid);
  const { match, loading } = useMatchDocument(matchId);
  const otherUid = match && currentUid ? getOtherUserId(match, currentUid) : undefined;
  const { profile } = useProfileDocument(otherUid);
  const { messages } = useMessages(matchId);
  const revealRequests = useRevealRequests(matchId);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  if (!matchId || loading || !match || !currentUid || !profile) {
    return (
      <Screen>
        <AppText tone="muted">Loading chat...</AppText>
      </Screen>
    );
  }

  const revealApproved = match.reveal.approvedViewers.includes(currentUid);
  const incomingRequest = revealRequests.find(
    (request) => request.status === 'pending' && request.targetUid === currentUid
  );
  const outgoingRequest = revealRequests.find(
    (request) => request.status === 'pending' && request.requesterUid === currentUid
  );

  const handleSend = async (text: string) => {
    const parsed = messageSchema.safeParse({ text });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Message cannot be empty.');
      return;
    }

    setError('');

    try {
      await sendMessage(matchId, currentUid, text);
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    }
  };

  const handleRequestReveal = async () => {
    setActionLoading(true);
    setError('');

    try {
      await requestReveal(matchId);
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    } finally {
      setActionLoading(false);
    }
  };

  const handleRevealResponse = async (decision: 'approved' | 'declined') => {
    if (!incomingRequest) {
      return;
    }

    setActionLoading(true);
    setError('');

    try {
      await respondToRevealRequest(incomingRequest.id, decision);
    } catch (submissionError) {
      setError(mapFirebaseError(submissionError));
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <Screen contentContainerStyle={{ gap: spacing.md }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, gap: spacing.md }}>
        <View style={{ gap: spacing.md }}>
          <Pressable onPress={() => router.back()}>
            <AppText tone="accent" weight="medium">
              Back to matches
            </AppText>
          </Pressable>

          <Card style={{ gap: spacing.md }}>
            <View style={{ gap: spacing.xs }}>
              <AppText style={{ fontSize: 26, lineHeight: 30 }} weight="heading">
                {profile.useInitialsOnly ? profile.initials : profile.displayName}
              </AppText>
              <AppText style={{ fontSize: 14 }} tone="muted">
                {profile.age} • {profile.city}
              </AppText>
            </View>

            <PhotoGallery
              accessMode={revealApproved ? 'revealed' : 'blurred'}
              assets={profile.photoAssets}
              ownerUid={profile.uid}
            />

            {revealApproved ? (
              <AppText style={{ fontSize: 13, lineHeight: 20 }} tone="muted">
                Reveal approved. You can view original photos in this thread.
              </AppText>
            ) : outgoingRequest ? (
              <AppText style={{ fontSize: 13, lineHeight: 20 }} tone="muted">
                Reveal request pending approval.
              </AppText>
            ) : (
              <Button
                label="Request photo reveal"
                loading={actionLoading}
                onPress={handleRequestReveal}
                variant="secondary"
              />
            )}

            {incomingRequest ? (
              <View style={{ gap: spacing.sm }}>
                <AppText style={{ fontSize: 14, lineHeight: 22 }} tone="muted">
                  This match asked to see your original photos.
                </AppText>
                <Button label="Approve reveal" loading={actionLoading} onPress={() => handleRevealResponse('approved')} />
                <Button
                  label="Decline reveal"
                  onPress={() => handleRevealResponse('declined')}
                  variant="ghost"
                />
              </View>
            ) : null}
          </Card>

          {error ? (
            <Card>
              <AppText tone="danger">{error}</AppText>
            </Card>
          ) : null}
        </View>

        <View style={{ flex: 1 }}>
          {messages.length ? (
            <FlatList
              contentContainerStyle={{ gap: spacing.sm, paddingBottom: spacing.md }}
              data={messages}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <ChatBubble isOwnMessage={item.senderUid === currentUid} message={item} />
              )}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <EmptyState
              description="Chat opens immediately after matching. Start with something clear, warm, and respectful."
              title="No messages yet"
            />
          )}
        </View>

        <ChatComposer onSend={handleSend} />
      </KeyboardAvoidingView>
    </Screen>
  );
};
