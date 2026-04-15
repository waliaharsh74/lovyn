import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';

import { auth, db } from '@/src/lib/firebase/client';
import { createEmptyProfile, createEmptyUser } from '@/src/lib/utils/profile-defaults';

const getRequiredClients = () => {
  if (!auth || !db) {
    throw new Error('Firebase is not configured. Add your EXPO_PUBLIC_FIREBASE_* values first.');
  }

  return { auth, db };
};

export const ensureUserShell = async (uid: string, email: string) => {
  const { db } = getRequiredClients();

  await Promise.all([
    setDoc(
      doc(db, 'users', uid),
      {
        ...createEmptyUser(uid, email),
        createdAt: serverTimestamp(),
        lastSeenAt: serverTimestamp(),
      },
      { merge: true }
    ),
    setDoc(
      doc(db, 'profiles', uid),
      {
        ...createEmptyProfile(uid),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    ),
  ]);
};

export const signUpWithEmail = async (email: string, password: string) => {
  const { auth } = getRequiredClients();
  const credentials = await createUserWithEmailAndPassword(auth, email.trim(), password);

  await ensureUserShell(credentials.user.uid, credentials.user.email ?? email.trim());
  return credentials.user;
};

export const logInWithEmail = async (email: string, password: string) => {
  const { auth } = getRequiredClients();
  const credentials = await signInWithEmailAndPassword(auth, email.trim(), password);

  await ensureUserShell(credentials.user.uid, credentials.user.email ?? email.trim());
  return credentials.user;
};

export const logOut = async () => {
  const { auth } = getRequiredClients();
  await signOut(auth);
};
