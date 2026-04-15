import Constants from 'expo-constants';

type FirebaseExtra = {
  firebase?: {
    apiKey?: string;
    authDomain?: string;
    projectId?: string;
    storageBucket?: string;
    messagingSenderId?: string;
    appId?: string;
    emulatorHost?: string;
    useEmulators?: string;
  };
};

const extra = (Constants.expoConfig?.extra ?? {}) as FirebaseExtra;
const firebaseExtra = extra.firebase ?? {};

export const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? firebaseExtra.apiKey ?? '',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ?? firebaseExtra.authDomain ?? '',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? firebaseExtra.projectId ?? '',
  storageBucket:
    process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ?? firebaseExtra.storageBucket ?? '',
  messagingSenderId:
    process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ??
    firebaseExtra.messagingSenderId ??
    '',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID ?? firebaseExtra.appId ?? '',
};

export const emulatorHost =
  process.env.EXPO_PUBLIC_FIREBASE_EMULATOR_HOST ?? firebaseExtra.emulatorHost ?? '10.0.2.2';

export const useFirebaseEmulators =
  (process.env.EXPO_PUBLIC_USE_FIREBASE_EMULATORS ?? firebaseExtra.useEmulators ?? 'false') ===
  'true';

export const isFirebaseConfigured = Object.values(firebaseConfig).every(Boolean);
