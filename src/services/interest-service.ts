import { addDoc, collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';

import { db } from '@/src/lib/firebase/client';
import { createInterestDocumentId } from '@/src/lib/utils/text';

const getRequiredDb = () => {
  if (!db) {
    throw new Error('Firebase is not configured. Add your EXPO_PUBLIC_FIREBASE_* values first.');
  }

  return db;
};

export const sendInterest = async (fromUid: string, toUid: string) => {
  const database = getRequiredDb();
  const id = createInterestDocumentId({ fromUid, toUid, type: 'interest' });

  await setDoc(doc(database, 'interests', id), {
    id,
    fromUid,
    toUid,
    type: 'interest',
    createdAt: serverTimestamp(),
  });
};

export const sendPromptLike = async (fromUid: string, toUid: string, promptId: string) => {
  const database = getRequiredDb();
  const id = createInterestDocumentId({ fromUid, toUid, type: 'prompt_like', promptId });

  await setDoc(doc(database, 'interests', id), {
    id,
    fromUid,
    toUid,
    type: 'prompt_like',
    promptId,
    createdAt: serverTimestamp(),
  });
};

export const sendPromptComment = async (
  fromUid: string,
  toUid: string,
  promptId: string,
  commentText: string
) => {
  const database = getRequiredDb();

  await addDoc(collection(database, 'interests'), {
    fromUid,
    toUid,
    type: 'prompt_comment',
    promptId,
    commentText: commentText.trim(),
    createdAt: serverTimestamp(),
  });
};
