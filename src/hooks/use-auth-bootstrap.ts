import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { useEffect } from 'react';

import { auth, db } from '@/src/lib/firebase/client';
import { isFirebaseConfigured } from '@/src/lib/firebase/env';
import { ensureUserShell } from '@/src/services/auth-service';
import { useSessionStore } from '@/src/store/session-store';
import type { AppUser, UserProfile } from '@/src/types/models';

export const useAuthBootstrap = () => {
  const setAuthUser = useSessionStore((state) => state.setAuthUser);
  const setAppUser = useSessionStore((state) => state.setAppUser);
  const setProfile = useSessionStore((state) => state.setProfile);
  const setAuthReady = useSessionStore((state) => state.setAuthReady);
  const setProfileReady = useSessionStore((state) => state.setProfileReady);
  const reset = useSessionStore((state) => state.reset);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth || !db) {
      setAuthReady(true);
      setProfileReady(true);
      return;
    }

    const database = db;
    let unsubscribeUser: () => void = () => undefined;
    let unsubscribeProfile: () => void = () => undefined;

    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      unsubscribeUser();
      unsubscribeProfile();

      if (!firebaseUser) {
        reset();
        return;
      }

      setAuthReady(true);
      setProfileReady(false);
      setAuthUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email ?? '',
      });

      await ensureUserShell(firebaseUser.uid, firebaseUser.email ?? '');

      unsubscribeUser = onSnapshot(doc(database, 'users', firebaseUser.uid), (snapshot) => {
        setAppUser(snapshot.exists() ? (snapshot.data() as AppUser) : null);
      });

      unsubscribeProfile = onSnapshot(doc(database, 'profiles', firebaseUser.uid), (snapshot) => {
        setProfile(snapshot.exists() ? (snapshot.data() as UserProfile) : null);
        setProfileReady(true);
      });
    });

    return () => {
      unsubscribeAuth();
      unsubscribeUser();
      unsubscribeProfile();
    };
  }, [reset, setAppUser, setAuthReady, setAuthUser, setProfile, setProfileReady]);
};
