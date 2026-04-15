import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';

import { db } from '@/src/lib/firebase/client';
import type { InterestRecord } from '@/src/types/models';

export const useOutgoingInterests = (uid?: string) => {
  const [interests, setInterests] = useState<InterestRecord[]>([]);

  useEffect(() => {
    if (!uid || !db) {
      setInterests([]);
      return;
    }

    const unsubscribe = onSnapshot(
      query(collection(db, 'interests'), where('fromUid', '==', uid)),
      (snapshot) => {
        setInterests(snapshot.docs.map((item) => item.data() as InterestRecord));
      }
    );

    return unsubscribe;
  }, [uid]);

  return interests;
};
