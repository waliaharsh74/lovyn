import type { Timestamp } from 'firebase/firestore';

export type TimestampValue = Timestamp | null;

export type UserStatus = 'active' | 'paused' | 'blocked';
export type InterestType = 'prompt_like' | 'prompt_comment' | 'interest';
export type MatchStatus = 'active' | 'blocked' | 'closed';
export type RevealRequestStatus = 'pending' | 'approved' | 'declined';

export interface AppUser {
  uid: string;
  email: string;
  createdAt: TimestampValue;
  lastSeenAt: TimestampValue;
  status: UserStatus;
  onboardingComplete: boolean;
}

export interface ProfileExpectations {
  emotional: string;
  lifestyle: string;
  arrangementType?: string;
  familyVisibility?: string;
  childrenPreference?: string;
  relocationPreference?: string;
  dealBreakers?: string[];
}

export interface ProfilePrompt {
  id: string;
  question: string;
  answer: string;
}

export interface PhotoAsset {
  id: string;
  originalPath: string;
  blurredPath: string;
  isPrimary: boolean;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  useInitialsOnly: boolean;
  initials: string;
  age: number;
  city: string;
  bio: string;
  lookingFor: string;
  expectations: ProfileExpectations;
  prompts: ProfilePrompt[];
  photoAssets: PhotoAsset[];
  profileComplete: boolean;
  visible: boolean;
  createdAt: TimestampValue;
  updatedAt: TimestampValue;
}

export interface InterestRecord {
  id: string;
  fromUid: string;
  toUid: string;
  type: InterestType;
  promptId?: string;
  commentText?: string;
  createdAt: TimestampValue;
}

export interface MatchRecord {
  id: string;
  userIds: [string, string];
  createdAt: TimestampValue;
  updatedAt: TimestampValue;
  status: MatchStatus;
  lastMessageAt?: TimestampValue;
  lastMessagePreview?: string;
  reveal: {
    approvedViewers: string[];
  };
}

export interface ChatMessage {
  id: string;
  senderUid: string;
  text: string;
  createdAt: TimestampValue;
  seenBy?: string[];
}

export interface RevealRequest {
  id: string;
  matchId: string;
  requesterUid: string;
  targetUid: string;
  status: RevealRequestStatus;
  createdAt: TimestampValue;
  updatedAt: TimestampValue;
}

export interface BlockRecord {
  blockerUid: string;
  blockedUid: string;
  createdAt: TimestampValue;
}

export interface SessionUser {
  uid: string;
  email: string;
}
