import { Image } from 'expo-image';
import { ScrollView, View } from 'react-native';

import { usePhotoAssetUrl } from '@/src/hooks/use-photo-asset-url';
import { colors, radii, spacing } from '@/src/lib/theme/tokens';
import type { PhotoAsset } from '@/src/types/models';

type AccessMode = 'blurred' | 'owner' | 'revealed';

type PhotoGalleryProps = {
  assets: PhotoAsset[];
  ownerUid?: string;
  accessMode: AccessMode;
};

const PhotoTile = ({
  asset,
  ownerUid,
  accessMode,
}: {
  asset: PhotoAsset;
  ownerUid?: string;
  accessMode: AccessMode;
}) => {
  const { url } = usePhotoAssetUrl({ asset, ownerUid, accessMode });

  return (
    <View
      style={{
        width: 132,
        height: 168,
        overflow: 'hidden',
        borderRadius: radii.lg,
        backgroundColor: colors.surfaceMuted,
        borderWidth: 1,
        borderColor: colors.border,
      }}>
      {url ? (
        <Image contentFit="cover" source={{ uri: url }} style={{ width: '100%', height: '100%' }} />
      ) : null}
    </View>
  );
};

export const PhotoGallery = ({ assets, ownerUid, accessMode }: PhotoGalleryProps) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
    <View style={{ flexDirection: 'row', gap: spacing.md }}>
      {assets.map((asset) => (
        <PhotoTile accessMode={accessMode} asset={asset} key={asset.id} ownerUid={ownerUid} />
      ))}
    </View>
  </ScrollView>
);
