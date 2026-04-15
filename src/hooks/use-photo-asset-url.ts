import { getDownloadURL, ref } from 'firebase/storage';
import { useEffect, useState } from 'react';

import { storage } from '@/src/lib/firebase/client';
import { getOriginalPhotoUrl } from '@/src/services/privacy-service';
import type { PhotoAsset } from '@/src/types/models';

type AccessMode = 'blurred' | 'owner' | 'revealed';

type Params = {
  asset?: PhotoAsset | null;
  ownerUid?: string;
  accessMode: AccessMode;
};

export const usePhotoAssetUrl = ({ asset, ownerUid, accessMode }: Params) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(Boolean(asset));

  useEffect(() => {
    let cancelled = false;

    const resolve = async () => {
      if (!asset || !storage) {
        setUrl('');
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        let nextUrl = '';

        if (accessMode === 'owner') {
          nextUrl = await getDownloadURL(ref(storage, asset.originalPath));
        } else if (accessMode === 'revealed' && ownerUid) {
          nextUrl = await getOriginalPhotoUrl(ownerUid, asset.originalPath);
        } else if (asset.blurredPath) {
          nextUrl = await getDownloadURL(ref(storage, asset.blurredPath));
        }

        if (!cancelled) {
          setUrl(nextUrl);
        }
      } catch {
        if (!cancelled) {
          setUrl('');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void resolve();

    return () => {
      cancelled = true;
    };
  }, [accessMode, asset, ownerUid]);

  return { url, loading };
};
