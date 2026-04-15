import { ThemeProvider } from '@react-navigation/native';
import * as SystemUI from 'expo-system-ui';
import { usePathname, useRouter, useSegments } from 'expo-router';
import { useEffect, type PropsWithChildren } from 'react';

import { useAuthBootstrap } from '@/src/hooks/use-auth-bootstrap';
import { isFirebaseConfigured } from '@/src/lib/firebase/env';
import { navigationTheme } from '@/src/lib/theme/navigation';
import { colors } from '@/src/lib/theme/tokens';
import { useSessionStore } from '@/src/store/session-store';

const RouteGate = () => {
  const router = useRouter();
  const segments = useSegments();
  const pathname = usePathname();
  const authUser = useSessionStore((state) => state.authUser);
  const appUser = useSessionStore((state) => state.appUser);
  const profile = useSessionStore((state) => state.profile);
  const authReady = useSessionStore((state) => state.authReady);
  const profileReady = useSessionStore((state) => state.profileReady);

  useEffect(() => {
    if (!isFirebaseConfigured || !authReady || !profileReady) {
      return;
    }

    const segment = segments[0];
    const inAuth = segment === '(auth)';
    const inOnboarding = segment === '(onboarding)';

    if (!authUser) {
      if (!inAuth) {
        router.replace('/(auth)/welcome');
      }
      return;
    }

    if (!appUser?.onboardingComplete) {
      if (!inOnboarding) {
        router.replace('/(onboarding)/intro');
      }
      return;
    }

    if (!profile?.profileComplete) {
      if (!pathname.startsWith('/profile')) {
        router.replace('/profile/edit');
      }
      return;
    }

    if (inAuth || inOnboarding || pathname === '/') {
      router.replace('/(tabs)/discover');
    }
  }, [
    appUser?.onboardingComplete,
    authReady,
    authUser,
    pathname,
    profile?.profileComplete,
    profileReady,
    router,
    segments,
  ]);

  return null;
};

export const AppProviders = ({ children }: PropsWithChildren) => {
  useAuthBootstrap();

  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(colors.background);
  }, []);

  return (
    <ThemeProvider value={navigationTheme}>
      {children}
      <RouteGate />
    </ThemeProvider>
  );
};
