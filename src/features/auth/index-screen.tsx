import { View } from 'react-native';

import { FirebaseConfigNotice } from '@/src/components/ui/firebase-config-notice';
import { LoadingState } from '@/src/components/ui/loading-state';
import { Screen } from '@/src/components/ui/screen';
import { AppText } from '@/src/components/ui/text';
import { isFirebaseConfigured } from '@/src/lib/firebase/env';

export const IndexScreen = () => (
  <Screen contentContainerStyle={{ justifyContent: 'center' }}>
    {isFirebaseConfigured ? (
      <LoadingState message="Routing you into Lovyn..." />
    ) : (
      <View style={{ gap: 12 }}>
        <FirebaseConfigNotice />
        <AppText tone="muted">
          The navigation shell is ready. Firebase-backed actions will work once the environment values are
          present.
        </AppText>
      </View>
    )}
  </Screen>
);
