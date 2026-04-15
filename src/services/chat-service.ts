import { addDoc, collection, serverTimestamp } from 'firebase/firestore';

import { db } from '@/src/lib/firebase/client';

const getRequiredDb = () => {
  if (!db) {
    throw new Error('Firebase is not configured. Add your EXPO_PUBLIC_FIREBASE_* values first.');
  }

  return db;
};

export const sendMessage = async (matchId: string, senderUid: string, text: string) => {
  const database = getRequiredDb();

  await addDoc(collection(database, 'matches', matchId, 'messages'), {
    senderUid,
    text: text.trim(),
    createdAt: serverTimestamp(),
    seenBy: [senderUid],
  });
};
