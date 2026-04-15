import { doc, onSnapshot } from 'firebase/firestore';
import { useEffect, useState } from 'react';

import { db } from '@/src/lib/firebase/client';
import type { UserProfile } from '@/src/types/models';

export const useProfileDocument = (uid?: string) => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(Boolean(uid));

  useEffect(() => {
    if (!uid || !db) {
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(doc(db, 'profiles', uid), (snapshot) => {
      setProfile(snapshot.exists() ? (snapshot.data() as UserProfile) : null);
      setLoading(false);
    });

    return unsubscribe;
  }, [uid]);

  return { profile, loading };
};
