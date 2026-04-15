# AGENTS.md

## Project

**Lovyn** is a privacy-first mobile matchmaking app for people seeking **lavender marriages** and **intentional partnerships**.

This is **not** a hookup app and **not** a typical dating app. The core product value is:

* privacy-first discovery
* intent and expectation alignment
* respectful communication
* immediate chat after mutual interest / match

The goal is to build a **working, testable MVP** for **Android first** using **React Native + Expo + Firebase**.

---

# 1. Mission

Build a production-shaped MVP that is small in scope but fully usable.

The app must allow users to:

1. sign up / log in
2. complete onboarding
3. create a profile
4. upload photos that are **blurred by default**
5. browse profiles in a card-based feed
6. like prompts / comment / send interest
7. match when interest is mutual
8. **chat immediately after matching**
9. reveal photos only after match via privacy controls

This must be implemented as a **real runnable app**, not wireframes, not mocked flows pretending to be an app.

---

# 2. Non-negotiable MVP requirements

## Core

* Android app only for Phase 1
* Expo / React Native
* Firebase backend
* real authentication
* real Firestore persistence
* real Storage upload
* real matching logic
* real chat with real-time updates

## Chat

* Chat is **mandatory**
* No payment wall
* No premium gating
* No limits on number of messages
* Basic text chat only is enough for MVP

## Privacy

* Photos blurred by default everywhere outside reveal permissions
* Users can choose initials instead of full visible name
* Reveal happens only after match

## UX style

* soft
* minimal
* clean
* pastel / lavender theme
* profile experience inspired by prompt-based apps like Hinge, but **without swipe mechanics**

---

# 3. Tech stack

## Mobile

* Expo
* React Native
* TypeScript
* Expo Router or React Navigation
* Zustand for lightweight local UI state
* React Hook Form + Zod for forms and validation
* Firebase JS SDK

## Backend / infra

* Firebase Authentication
* Cloud Firestore
* Firebase Storage
* Firebase Cloud Functions
* Firebase Cloud Messaging (optional in MVP if time is tight, but structure should be ready)

## Testing

* Jest for unit tests
* React Native Testing Library for component / screen tests
* Firebase Emulator Suite for local backend testing where practical

---

# 4. Build philosophy

## Do this

* Prefer simple architecture
* Prefer explicit types
* Prefer small reusable components
* Prefer feature-first folder organization
* Prefer Firestore data model that is easy to reason about
* Keep UI clean and testable
* Use optimistic updates only where safe
* Use Cloud Functions for trusted match / reveal logic

## Do NOT do this

* Do not add premium features
* Do not add subscriptions
* Do not add video calls
* Do not add social login unless needed later
* Do not build a custom backend server in Phase 1
* Do not add overengineered abstractions
* Do not add unnecessary animations that slow delivery
* Do not build swipe-based Tinder mechanics

---

# 5. Deliverables

The agent must produce:

1. a runnable Expo app
2. Firebase config integration
3. screens and flows for auth, onboarding, browsing, matches, chat, profile, privacy
4. Firestore collections and rules
5. Storage rules and photo handling logic
6. Cloud Functions for match creation and reveal logic
7. basic tests
8. basic setup documentation
9. seed / demo guidance so app is testable

---

# 6. Definition of done

The MVP is done only when all of the following are true:

* a user can sign up and log in
* onboarding answers are saved
* profile can be created and edited
* photos can be uploaded
* blurred photos are shown in browse views
* users can browse a list / feed of profiles
* a user can like a prompt, comment, or send interest
* mutual interest creates a match exactly once
* matched users can open a chat thread immediately
* matched users can exchange text messages in real time
* reveal request / approval flow works
* Firestore / Storage access is protected by rules
* app can be tested locally with at least two demo users

If any of the above is missing, it is not complete.

---

# 7. App flows

## 7.1 Authentication flow

### MVP recommendation

Implement **email + password** authentication first for speed.

Optional later:

* phone OTP login

### Required screens

* Welcome screen
* Sign up screen
* Log in screen
* Session restore / splash loader

### Success criteria

* user can create account
* user can log in after app restart
* user is redirected to onboarding if profile is incomplete
* user is redirected to home if profile is complete

---

## 7.2 Onboarding flow

After signup, show a simple questionnaire.

### Questions / data to capture

* what are you looking for
* what kind of arrangement / partnership do you want
* emotional expectations
* lifestyle expectations
* family visibility / privacy preference
* children preference (optional field)
* relocation openness (optional)
* deal breakers (short text or tags)

### Requirements

* use structured fields, not one giant blob
* validate form inputs
* persist onboarding data in Firestore

---

## 7.3 Profile creation

Each user profile must include:

* display name or initials
* age
* city
* short bio
* prompt answers
* photos
* privacy settings

### Prompt examples

* My ideal partnership looks like…
* What I need from this arrangement…
* What kind of life I want to build…
* Something important people should know about me…

### Requirements

* minimum 2 prompts answered before profile goes live
* at least 1 photo required for profileComplete = true
* photos stored in Firebase Storage
* blurred version must exist for discovery views

---

## 7.4 Browse / discovery

### UI

* card-based feed
* each card shows:

  * blurred primary photo
  * display initials / alias
  * city / age
  * 1–2 prompt previews

### Actions

* like a specific prompt
* comment on a prompt
* send interest
* open profile detail

### Requirements

* no swipe mechanics
* do not show own profile
* hide profiles already matched with
* hide blocked / invisible profiles

---

## 7.5 Matching

A match happens when both users show interest.

### Required behavior

* create only one match doc for a pair
* create chat thread immediately
* both users see match in matches list
* match screen can be simple

### Important

This logic must not rely purely on client-side trust.
Use Cloud Functions or server-validated transaction logic.

---

## 7.6 Chat

### Requirements

* chat starts immediately after match
* text messages only for MVP
* real-time updates
* list of matches / chat threads
* unread count optional
* read receipts optional if time allows

### Basic chat UI

* thread header
* messages list
* text input
* send button

### Non-goals

* no audio
* no attachments in MVP
* no typing indicator unless time allows

---

## 7.7 Privacy / reveal

### Required

* photos blurred by default in browse and profile preview contexts
* initials mode supported
* matched users may request reveal
* reveal must require explicit approval in MVP

### Required reveal flow

1. user A sends reveal request
2. user B sees request in matched profile / chat context
3. user B approves or declines
4. if approved, user A can see original photo(s)

### Important

Do not expose raw original photo access to unauthorized users via simple client hiding.
The backend / storage strategy must enforce this.

---

# 8. Recommended project structure

```txt
lovyn/
  app/
    (auth)/
    (onboarding)/
    (tabs)/
    profile/
    discover/
    matches/
    chat/
    settings/
  src/
    components/
      ui/
      cards/
      forms/
      chat/
    features/
      auth/
      onboarding/
      profile/
      discover/
      interests/
      matches/
      chat/
      privacy/
    lib/
      firebase/
      validation/
      utils/
      constants/
      theme/
    store/
    hooks/
    types/
    services/
  functions/
    src/
      match/
      reveal/
      notifications/
      utils/
  firestore.rules
  storage.rules
  firestore.indexes.json
  firebase.json
  app.config.ts
  README.md
```

If Expo Router is used, keep routes simple and consistent.

---

# 9. Data model

Use Firestore collections structured like this.

## 9.1 users/{uid}

```ts
{
  uid: string,
  email: string,
  createdAt: Timestamp,
  lastSeenAt: Timestamp,
  status: 'active' | 'paused' | 'blocked'
}
```

## 9.2 profiles/{uid}

```ts
{
  uid: string,
  displayName: string,
  useInitialsOnly: boolean,
  initials: string,
  age: number,
  city: string,
  bio: string,
  lookingFor: string,
  expectations: {
    emotional: string,
    lifestyle: string,
    arrangementType?: string,
    familyVisibility?: string,
    childrenPreference?: string,
    relocationPreference?: string,
    dealBreakers?: string[]
  },
  prompts: [
    {
      id: string,
      question: string,
      answer: string
    }
  ],
  photoAssets: [
    {
      id: string,
      originalPath: string,
      blurredPath: string,
      isPrimary: boolean
    }
  ],
  profileComplete: boolean,
  visible: boolean,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## 9.3 interests/{interestId}

```ts
{
  id: string,
  fromUid: string,
  toUid: string,
  type: 'prompt_like' | 'prompt_comment' | 'interest',
  promptId?: string,
  commentText?: string,
  createdAt: Timestamp
}
```

## 9.4 matches/{matchId}

```ts
{
  id: string,
  userIds: [string, string],
  createdAt: Timestamp,
  updatedAt: Timestamp,
  status: 'active' | 'blocked' | 'closed',
  lastMessageAt?: Timestamp,
  lastMessagePreview?: string,
  reveal: {
    approvedViewers: string[]
  }
}
```

Use a deterministic match id based on sorted user ids if convenient, e.g. `uidA_uidB` with sorted ordering.

## 9.5 matches/{matchId}/messages/{messageId}

```ts
{
  id: string,
  senderUid: string,
  text: string,
  createdAt: Timestamp,
  seenBy?: string[]
}
```

## 9.6 revealRequests/{requestId}

```ts
{
  id: string,
  matchId: string,
  requesterUid: string,
  targetUid: string,
  status: 'pending' | 'approved' | 'declined',
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## 9.7 blocks/{blockId}

Optional but recommended.

```ts
{
  blockerUid: string,
  blockedUid: string,
  createdAt: Timestamp
}
```

---

# 10. Matching logic

## Rule

A match is created when:

* user A has sent `interest` to user B
* user B has sent `interest` to user A

Prompt likes or comments alone should not create a match unless product explicitly decides so.

## Implementation guidance

Use one of these approaches:

### Preferred

Cloud Function triggered on creation of `interests/{interestId}`:

* if type !== `interest`, do nothing
* query for opposite interest
* if exists, create deterministic `matches/{matchId}` if not already present
* initialize chat metadata if needed

### Requirements

* idempotent
* no duplicate matches
* safe under concurrent creation

---

# 11. Chat implementation

## Requirements

* Use Firestore real-time listeners
* One chat thread per match
* Only matched users can read/write messages

## Message send flow

1. verify current user belongs to match
2. add message in subcollection
3. update parent match metadata with `lastMessageAt`, `lastMessagePreview`, `updatedAt`

## Chat list flow

Query matches where current uid is inside `userIds`, ordered by `updatedAt desc`.

## Chat screen acceptance criteria

* open chat from match list
* send message
* other signed-in user sees message appear in real time
* app survives reload and history remains available

---

# 12. Photo blur / reveal implementation

## MVP strategy

When a user uploads a photo:

1. upload original to Storage path like `users/{uid}/original/{photoId}.jpg`
2. generate blurred version either:

   * on-device before upload, or
   * in Cloud Function after upload
3. store both paths in `profiles.photoAssets`

## Recommendation

For MVP speed, implement **client-side blur preview generation** if feasible and reliable.
If that becomes messy, use Cloud Function image processing.

## Rules

* discovery views use `blurredPath`
* matched views still use blurred unless reveal approved
* original paths must not be broadly public

## Reveal access rule strategy

For MVP, it is acceptable to:

* store originals in a protected path
* use app logic + Storage rules + reveal-approved metadata

If Storage rules become too restrictive for array-based reveal lookups, introduce a callable function that returns a short-lived signed URL only after server-side validation.

---

# 13. Security rules requirements

## Firestore rules must ensure

* only authenticated users access app data
* users can edit only their own user/profile docs
* users can create interests only as themselves
* users can read matches only if they belong to the match
* users can read/write messages only if they belong to the parent match
* users cannot spoof senderUid or fromUid
* reveal requests must involve actual match participants

## Storage rules must ensure

* users can upload only their own photos
* originals are not publicly readable by everyone
* blurred photos may be readable if product logic allows
* original photo reads require authorization based on reveal logic

Do not leave dev-open rules in final MVP.

---

# 14. UI / design system guidance

## Style

* soft minimal design
* pastel / lavender palette
* generous whitespace
* rounded cards
* subtle shadows
* strong readability
* no cluttered dating-app visual noise

## Suggested design tokens

* background: off-white / warm lavender tint
* primary: lavender / muted violet
* text: dark gray, not pure black
* accent: soft plum / rose
* danger: muted red

## Component list

* Button
* TextInput
* Card
* ProfileCard
* PromptBlock
* ChatBubble
* Avatar / initials circle
* SectionHeader
* EmptyState
* LoadingState

---

# 15. Required screens

## Auth

* welcome
* sign up
* log in

## Onboarding

* onboarding intro
* questionnaire step(s)
* completion screen

## Main app

* discover feed
* profile detail
* matches list
* chat thread
* my profile
* edit profile
* privacy settings

## Optional if time permits

* notifications / activity screen
* reveal requests inbox

---

# 16. Navigation expectations

Tabs can be:

* Discover
* Matches
* Profile

Nested stack:

* profile detail
* chat thread
* edit profile
* privacy settings

Keep navigation easy and unsurprising.

---

# 17. State management guidance

## Use local state for

* form drafts
* active UI toggles
* selected card state

## Use Zustand for

* auth/session convenience state
* user summary state if needed

## Use Firestore listeners / query hooks for

* discover feed
* match list
* chat messages
* profile data

Do not duplicate too much server state into local global stores.

---

# 18. Validation rules

Use Zod schemas for:

* signup/login inputs
* onboarding data
* profile update payloads
* message send payloads
* interest creation payloads

## Examples

* age must be >= 18
* prompt answers should have minimum length
* message text cannot be empty or whitespace-only
* comment text length capped

---

# 19. Error handling

The app must gracefully handle:

* login failure
* network disconnects
* failed uploads
* duplicate action attempts
* missing profile data
* unauthorized reads/writes

## UX guidance

* show simple user-readable messages
* avoid raw Firebase error dumps in UI
* log useful debug info in development

---

# 20. Testing requirements

## Minimum tests required

### Unit tests

* profile completion utility
* initials generation utility
* match id generator
* validation schemas

### Integration-ish tests / screen tests

* signup form validation
* onboarding submission flow
* profile card rendering
* chat message composer behavior

### Manual QA checklist

Must be documented and testable with two accounts:

1. user A signs up
2. user B signs up
3. both complete onboarding/profile
4. A discovers B
5. A sends interest
6. B sends interest
7. match appears for both
8. A opens chat and sends message
9. B receives message in real time
10. A requests photo reveal
11. B approves
12. A can now view original photo

---

# 21. Environment and config

Use environment variables for all Firebase config values where possible.

## Required secrets / config

* Firebase apiKey
* authDomain
* projectId
* storageBucket
* messagingSenderId
* appId

Do not hardcode secrets in random files.

Provide `.env.example`.

---

# 22. Seeding / testability

The app must be easy to demo.

## Required

Provide one or more of these:

* a small dev seed script for demo profiles, or
* a documented process to create two demo accounts quickly, or
* a dev-only helper path to populate sample data

At minimum, document how to create 2–3 profiles and test matching/chat locally.

---

# 23. Performance expectations

For MVP:

* list rendering should use FlatList or equivalent
* avoid fetching excessive profile detail in card list
* paginate discover feed if possible, but a simple limit is acceptable initially
* chat messages should render efficiently

Do not prematurely optimize into unreadable code.

---

# 24. Accessibility / product quality

At minimum:

* buttons should have clear labels
* touch targets should be large enough
* text contrast should be acceptable
* forms should show validation help

Even MVPs should not feel insulting to use.

---

# 25. Suggested execution phases

## Phase A: setup

* initialize Expo app
* configure TypeScript
* set up Firebase project integration
* set up folder structure, theme, navigation

## Phase B: auth + onboarding

* auth screens
* session handling
* onboarding forms
* Firestore persistence

## Phase C: profile

* edit profile screen
* prompt answers
* photo upload
* blurred photo pipeline
* profile completeness logic

## Phase D: discovery + interest

* discover feed
* profile detail
* like/comment/interest actions
* store interests

## Phase E: matching + chat

* Cloud Function for match creation
* matches list
* chat thread
* real-time messages

## Phase F: privacy + hardening

* reveal request flow
* rules tightening
* loading / empty / error states
* tests
* README

---

# 26. README expectations

The generated README must include:

* project overview
* stack used
* setup steps
* Firebase setup steps
* env config
* how to run app locally
* how to run functions locally if supported
* how to test with two accounts
* known limitations

---

# 27. Implementation priorities when time is tight

If tradeoffs are required, preserve these in order:

1. auth works
2. onboarding/profile works
3. browse works
4. mutual interest -> match works
5. chat works
6. blurred photos work
7. reveal request works
8. push notifications
9. polish extras

Never cut chat.
Never cut privacy defaults.

---

# 28. Coding standards

* TypeScript strict mode preferred
* avoid `any` unless justified
* keep functions small
* prefer named exports where practical
* co-locate feature code sensibly
* do not create giant god-files
* comment only where intent is not obvious
* keep naming explicit and boring rather than clever

---

# 29. Agent instructions

When implementing, the agent must:

1. create the project structure first
2. define types and schemas early
3. implement auth and navigation foundation before fancy UI
4. keep all Firebase access centralized in service/helpers
5. implement real Firestore listeners for matches/messages
6. write security rules before declaring backend done
7. add a small amount of test coverage before finalizing
8. ensure the app is testable with two demo accounts

If blocked by one advanced piece, implement the rest fully and isolate the blocked part with a clearly marked TODO and documented fallback.

---

# 30. Acceptance checklist

## Auth

* [ ] sign up works
* [ ] login works
* [ ] logout works
* [ ] session restore works

## Onboarding

* [ ] questionnaire renders
* [ ] validation works
* [ ] values persist

## Profile

* [ ] create/edit profile works
* [ ] prompts save correctly
* [ ] photos upload successfully
* [ ] blurred photo path available

## Discover

* [ ] profile feed loads
* [ ] prompt preview shows
* [ ] like/comment/interest works

## Matching

* [ ] mutual interest creates match once
* [ ] match appears for both users

## Chat

* [ ] chat opens from match
* [ ] send message works
* [ ] receive message works in real time
* [ ] history persists

## Privacy

* [ ] initials mode works
* [ ] photos are blurred by default
* [ ] reveal request works
* [ ] reveal approval updates visible media access

## Quality

* [ ] basic tests exist
* [ ] README exists
* [ ] app runs locally

---

# 31. Final instruction

Build the smallest complete version of Lovyn that feels real.

Do not chase decorative complexity.
A working privacy-first matchmaking MVP with immediate post-match chat is the target.

If a decision is unclear, choose the path that:

* keeps the code testable
* preserves privacy
* ships faster
* does not compromise chat or matching integrity
