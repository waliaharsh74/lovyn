import { collection, onSnapshot, orderBy, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';

import { db } from '@/src/lib/firebase/client';
import type { MatchRecord } from '@/src/types/models';

export const useMatches = (uid?: string) => {
  const [matches, setMatches] = useState<MatchRecord[]>([]);
  const [loading, setLoading] = useState(Boolean(uid));

  useEffect(() => {
    if (!uid || !db) {
      setMatches([]);
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(
      query(
        collection(db, 'matches'),
        where('userIds', 'array-contains', uid),
        orderBy('updatedAt', 'desc')
      ),
      (snapshot) => {
        setMatches(snapshot.docs.map((item) => item.data() as MatchRecord));
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [uid]);

  return { matches, loading };
};
