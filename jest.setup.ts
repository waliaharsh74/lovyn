import '@testing-library/jest-native/extend-expect';

jest.mock('expo-router', () => {
  const React = require('react');

  return {
    Link: ({ children }: { children: React.ReactNode }) => children,
    Redirect: () => null,
    Stack: {
      Screen: () => null,
    },
    Tabs: {
      Screen: () => null,
    },
    useLocalSearchParams: () => ({}),
    usePathname: () => '/',
    useRouter: () => ({
      back: jest.fn(),
      push: jest.fn(),
      replace: jest.fn(),
    }),
    useSegments: () => [],
  };
});

jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));
