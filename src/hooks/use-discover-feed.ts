import { collection, limit, onSnapshot, orderBy, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';

import { db } from '@/src/lib/firebase/client';
import type { UserProfile } from '@/src/types/models';

export const useDiscoverFeed = (currentUid?: string, excludedUserIds: string[] = []) => {
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(Boolean(currentUid));
  const excludedIds = excludedUserIds;

  useEffect(() => {
    if (!currentUid || !db) {
      setProfiles([]);
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(
      query(
        collection(db, 'profiles'),
        where('visible', '==', true),
        where('profileComplete', '==', true),
        orderBy('updatedAt', 'desc'),
        limit(25)
      ),
      (snapshot) => {
        const nextProfiles = snapshot.docs
          .map((item) => item.data() as UserProfile)
          .filter(
            (profile) =>
              profile.uid !== currentUid &&
              !excludedIds.includes(profile.uid) &&
              profile.photoAssets.some((asset) => Boolean(asset.blurredPath))
          );

        setProfiles(nextProfiles);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [currentUid, excludedIds]);

  return { profiles, loading };
};
