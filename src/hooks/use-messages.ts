import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { useEffect, useState } from 'react';

import { db } from '@/src/lib/firebase/client';
import type { ChatMessage } from '@/src/types/models';

export const useMessages = (matchId?: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(Boolean(matchId));

  useEffect(() => {
    if (!matchId || !db) {
      setMessages([]);
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(
      query(collection(db, 'matches', matchId, 'messages'), orderBy('createdAt', 'asc')),
      (snapshot) => {
        setMessages(
          snapshot.docs.map((item) => ({
            ...(item.data() as Omit<ChatMessage, 'id'>),
            id: item.id,
          }))
        );
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [matchId]);

  return { messages, loading };
};
