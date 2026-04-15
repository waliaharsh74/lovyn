# Lovyn

Lovyn is a privacy-first Android MVP for lavender marriages and intentional partnerships.

This build uses Expo Router on the client and Firebase for auth, Firestore, Storage, Cloud Functions, and security rules. It ships the core flow:

- email/password auth
- onboarding questionnaire
- editable profile with prompts
- photo upload to protected Storage
- blurred-by-default discovery cards
- prompt likes and comments
- mutual-interest matching
- real-time chat per match
- reveal request and approval flow

## Stack

- Expo + React Native + TypeScript
- Expo Router
- Firebase Auth, Firestore, Storage, Cloud Functions
- Zustand
- React Hook Form + Zod
- Jest + React Native Testing Library

## Project structure

```txt
app/                Expo Router routes
src/                app code, services, hooks, components, feature screens
functions/          Firebase Cloud Functions (match, reveal, blur, chat metadata)
__tests__/          unit and component tests
firestore.rules     Firestore security rules
storage.rules       Storage security rules
firebase.json       Firebase + emulator config
```

## Setup

1. Install client dependencies:

```bash
npm install
```

2. Install functions dependencies:

```bash
npm run functions:install
```

3. Copy `.env.example` to `.env` and fill in your Firebase project values:

```bash
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_APP_ID=
EXPO_PUBLIC_FIREBASE_EMULATOR_HOST=10.0.2.2
EXPO_PUBLIC_USE_FIREBASE_EMULATORS=false
```

## Firebase setup

1. Create a Firebase project.
2. Enable Email/Password in Authentication.
3. Create a Firestore database.
4. Create a default Storage bucket.
5. Deploy rules and indexes:

```bash
firebase deploy --only firestore:rules,firestore:indexes,storage
```

6. Build and deploy functions:

```bash
npm run functions:build
firebase deploy --only functions
```

## Run locally

Start the app:

```bash
npm start
```

Open on Android:

```bash
npm run android
```

Run local verification:

```bash
npm run lint
npm run typecheck
npm test
```

## Emulator flow

Set `EXPO_PUBLIC_USE_FIREBASE_EMULATORS=true` in `.env`, then start emulators:

```bash
firebase emulators:start
```

For Android emulators the default host is already set to `10.0.2.2`.

## Two-account demo guidance

Use two separate devices, two Android emulators, or one emulator plus Expo Go on a physical Android device.

1. Create account A with email/password.
2. Complete onboarding.
3. Open Edit Profile, answer at least two prompts, upload one photo, save.
4. Repeat for account B.
5. From A, open Discover and send interest to B.
6. From B, open Discover and send interest to A.
7. Confirm both accounts now see the match in Matches.
8. Open the chat thread and send a message from A.
9. Confirm B receives it in real time.
10. From A, request photo reveal in the chat thread.
11. From B, approve the reveal request.
12. Confirm A now sees B's original photos in the same thread.

## Manual QA checklist

- Sign up, log in, and log out work.
- Session restores after app restart.
- Onboarding answers persist.
- Profile edits persist.
- Discovery only shows other visible, complete profiles with blurred photos.
- Mutual `interest` creates exactly one match.
- Match chat opens immediately and updates in real time.
- Reveal requests can be approved or declined.

## Test coverage included

- initials generation
- match id generation
- profile completion utility
- validation schemas
- sign-up form validation
- onboarding form submission
- profile card rendering
- chat composer behavior

## Known limitations

- Push notifications are not implemented.
- Blur generation depends on the Cloud Function or local Storage trigger path, so discovery photos stay empty until that processing finishes.
- Original photo access is granted through a callable function that returns a short-lived signed URL after reveal approval.
- There is no seed script yet; demo setup is documented through the two-account flow above.
- The functions package targets Node 20 for Firebase deployment.
