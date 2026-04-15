import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';

import { db } from '@/src/lib/firebase/client';
import type { RevealRequest } from '@/src/types/models';

export const useRevealRequests = (matchId?: string) => {
  const [requests, setRequests] = useState<RevealRequest[]>([]);

  useEffect(() => {
    if (!matchId || !db) {
      setRequests([]);
      return;
    }

    const unsubscribe = onSnapshot(
      query(collection(db, 'revealRequests'), where('matchId', '==', matchId)),
      (snapshot) => {
        setRequests(
          snapshot.docs.map((item) => ({
            ...(item.data() as Omit<RevealRequest, 'id'>),
            id: item.id,
          }))
        );
      }
    );

    return unsubscribe;
  }, [matchId]);

  return requests;
};
