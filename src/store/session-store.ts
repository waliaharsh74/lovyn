import { create } from 'zustand';

import type { AppUser, SessionUser, UserProfile } from '@/src/types/models';

type SessionState = {
  authUser: SessionUser | null;
  appUser: AppUser | null;
  profile: UserProfile | null;
  authReady: boolean;
  profileReady: boolean;
  setAuthUser: (value: SessionUser | null) => void;
  setAppUser: (value: AppUser | null) => void;
  setProfile: (value: UserProfile | null) => void;
  setAuthReady: (value: boolean) => void;
  setProfileReady: (value: boolean) => void;
  reset: () => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  authUser: null,
  appUser: null,
  profile: null,
  authReady: false,
  profileReady: false,
  setAuthUser: (value) => set({ authUser: value }),
  setAppUser: (value) => set({ appUser: value }),
  setProfile: (value) => set({ profile: value }),
  setAuthReady: (value) => set({ authReady: value }),
  setProfileReady: (value) => set({ profileReady: value }),
  reset: () =>
    set({
      authUser: null,
      appUser: null,
      profile: null,
      authReady: true,
      profileReady: true,
    }),
}));
