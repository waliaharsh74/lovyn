import { initializeApp } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { logger } from 'firebase-functions';
import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import { HttpsError, onCall } from 'firebase-functions/v2/https';
import { onObjectFinalized } from 'firebase-functions/v2/storage';
import * as fs from 'node:fs/promises';
import * as os from 'node:os';
import * as path from 'node:path';
import sharp from 'sharp';

import { createMatchId, trimPreview } from './shared/utils';

initializeApp();

const db = getFirestore();
const storage = getStorage();

type InterestRecord = {
  fromUid: string;
  toUid: string;
  type: 'prompt_like' | 'prompt_comment' | 'interest';
};

type MatchRecord = {
  userIds: [string, string];
  reveal?: {
    approvedViewers?: string[];
  };
};

type RevealRequest = {
  id: string;
  matchId: string;
  requesterUid: string;
  targetUid: string;
  status: 'pending' | 'approved' | 'declined';
};

const assertAuthenticated = (uid?: string) => {
  if (!uid) {
    throw new HttpsError('unauthenticated', 'Authentication is required.');
  }

  return uid;
};

export const onInterestCreated = onDocumentCreated('interests/{interestId}', async (event) => {
  const interest = event.data?.data() as InterestRecord | undefined;

  if (!interest || interest.type !== 'interest') {
    return;
  }

  const matchId = createMatchId(interest.fromUid, interest.toUid);
  const reciprocalId = `interest_${interest.toUid}_${interest.fromUid}`;
  const reciprocalRef = db.collection('interests').doc(reciprocalId);
  const matchRef = db.collection('matches').doc(matchId);

  await db.runTransaction(async (transaction) => {
    const reciprocalSnap = await transaction.get(reciprocalRef);
    const matchSnap = await transaction.get(matchRef);

    if (!reciprocalSnap.exists || matchSnap.exists) {
      return;
    }

    transaction.set(matchRef, {
      id: matchId,
      userIds: [interest.fromUid, interest.toUid].sort(),
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
      status: 'active',
      reveal: {
        approvedViewers: [],
      },
    });
  });
});

export const onMessageCreated = onDocumentCreated(
  'matches/{matchId}/messages/{messageId}',
  async (event) => {
    const message = event.data?.data() as { text?: string } | undefined;
    const matchId = event.params.matchId;

    if (!message?.text) {
      return;
    }

    await db.collection('matches').doc(matchId).set(
      {
        updatedAt: FieldValue.serverTimestamp(),
        lastMessageAt: FieldValue.serverTimestamp(),
        lastMessagePreview: trimPreview(message.text),
      },
      { merge: true }
    );
  }
);

export const onOriginalPhotoUploaded = onObjectFinalized(async (event) => {
  const objectPath = event.data.name;

  if (!objectPath) {
    return;
  }

  const match = objectPath.match(/^users\/([^/]+)\/original\/([^/.]+)\.[a-zA-Z0-9]+$/);

  if (!match) {
    return;
  }

  const [, uid, photoId] = match;
  const bucket = storage.bucket(event.data.bucket);
  const tempInput = path.join(os.tmpdir(), `${photoId}-source`);
  const tempOutput = path.join(os.tmpdir(), `${photoId}-blurred.jpg`);
  const blurredPath = `users/${uid}/blurred/${photoId}.jpg`;

  await bucket.file(objectPath).download({ destination: tempInput });
  await sharp(tempInput).resize({ width: 640 }).blur(14).jpeg({ quality: 78 }).toFile(tempOutput);
  await bucket.upload(tempOutput, {
    destination: blurredPath,
    metadata: {
      contentType: 'image/jpeg',
      cacheControl: 'private,max-age=300',
    },
  });

  const profileRef = db.collection('profiles').doc(uid);
  const profileSnap = await profileRef.get();

  if (profileSnap.exists) {
    const profile = profileSnap.data() as { photoAssets?: Array<{ id: string; blurredPath: string }> };
    const nextAssets =
      profile.photoAssets?.map((asset) =>
        asset.id === photoId ? { ...asset, blurredPath } : asset
      ) ?? [];

    await profileRef.set(
      {
        photoAssets: nextAssets,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
  }

  await Promise.allSettled([fs.unlink(tempInput), fs.unlink(tempOutput)]);
});

export const requestRevealAccess = onCall(async (request) => {
  const requesterUid = assertAuthenticated(request.auth?.uid);
  const matchId = request.data.matchId as string | undefined;

  if (!matchId) {
    throw new HttpsError('invalid-argument', 'matchId is required.');
  }

  const matchRef = db.collection('matches').doc(matchId);
  const matchSnap = await matchRef.get();

  if (!matchSnap.exists) {
    throw new HttpsError('not-found', 'Match not found.');
  }

  const match = matchSnap.data() as MatchRecord;

  if (!match.userIds.includes(requesterUid)) {
    throw new HttpsError('permission-denied', 'You are not part of this match.');
  }

  if (match.reveal?.approvedViewers?.includes(requesterUid)) {
    return { requestId: `${matchId}_${requesterUid}` };
  }

  const targetUid = match.userIds.find((uid) => uid !== requesterUid);

  if (!targetUid) {
    throw new HttpsError('failed-precondition', 'Match participants are invalid.');
  }

  const requestId = `${matchId}_${requesterUid}`;
  await db.collection('revealRequests').doc(requestId).set(
    {
      id: requestId,
      matchId,
      requesterUid,
      targetUid,
      status: 'pending',
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
  );

  return { requestId };
});

export const respondToRevealRequest = onCall(async (request) => {
  const actorUid = assertAuthenticated(request.auth?.uid);
  const requestId = request.data.requestId as string | undefined;
  const decision = request.data.decision as 'approved' | 'declined' | undefined;

  if (!requestId || !decision) {
    throw new HttpsError('invalid-argument', 'requestId and decision are required.');
  }

  const revealRef = db.collection('revealRequests').doc(requestId);
  const revealSnap = await revealRef.get();

  if (!revealSnap.exists) {
    throw new HttpsError('not-found', 'Reveal request not found.');
  }

  const revealRequest = revealSnap.data() as RevealRequest;

  if (revealRequest.targetUid !== actorUid) {
    throw new HttpsError('permission-denied', 'Only the target user can respond.');
  }

  await db.runTransaction(async (transaction) => {
    const matchRef = db.collection('matches').doc(revealRequest.matchId);
    const matchSnap = await transaction.get(matchRef);

    if (!matchSnap.exists) {
      throw new HttpsError('not-found', 'Match not found.');
    }

    transaction.set(
      revealRef,
      {
        status: decision,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );

    if (decision === 'approved') {
      transaction.set(
        matchRef,
        {
          reveal: {
            approvedViewers: FieldValue.arrayUnion(revealRequest.requesterUid),
          },
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );
    }
  });

  return { ok: true };
});

export const getAuthorizedPhotoUrl = onCall(async (request) => {
  const viewerUid = assertAuthenticated(request.auth?.uid);
  const ownerUid = request.data.ownerUid as string | undefined;
  const photoPath = request.data.photoPath as string | undefined;

  if (!ownerUid || !photoPath) {
    throw new HttpsError('invalid-argument', 'ownerUid and photoPath are required.');
  }

  if (!photoPath.startsWith(`users/${ownerUid}/original/`)) {
    throw new HttpsError('permission-denied', 'Photo path is invalid.');
  }

  if (viewerUid !== ownerUid) {
    const matchId = createMatchId(viewerUid, ownerUid);
    const matchSnap = await db.collection('matches').doc(matchId).get();

    if (!matchSnap.exists) {
      throw new HttpsError('permission-denied', 'No match exists for this photo.');
    }

    const match = matchSnap.data() as MatchRecord;

    if (!match.reveal?.approvedViewers?.includes(viewerUid)) {
      throw new HttpsError('permission-denied', 'Reveal has not been approved.');
    }
  }

  const [url] = await storage.bucket().file(photoPath).getSignedUrl({
    action: 'read',
    expires: Date.now() + 15 * 60 * 1000,
  });

  logger.info('Generated photo URL', { ownerUid, viewerUid });

  return { url };
});
