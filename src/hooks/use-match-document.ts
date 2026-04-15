import { doc, onSnapshot } from 'firebase/firestore';
import { useEffect, useState } from 'react';

import { db } from '@/src/lib/firebase/client';
import type { MatchRecord } from '@/src/types/models';

export const useMatchDocument = (matchId?: string) => {
  const [match, setMatch] = useState<MatchRecord | null>(null);
  const [loading, setLoading] = useState(Boolean(matchId));

  useEffect(() => {
    if (!matchId || !db) {
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(doc(db, 'matches', matchId), (snapshot) => {
      setMatch(snapshot.exists() ? (snapshot.data() as MatchRecord) : null);
      setLoading(false);
    });

    return unsubscribe;
  }, [matchId]);

  return { match, loading };
};
