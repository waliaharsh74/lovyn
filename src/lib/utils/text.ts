import type { MatchRecord, PhotoAsset, UserProfile } from '@/src/types/models';

export const getInitials = (value: string) => {
  const parts = value
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);

  if (!parts.length) {
    return 'LV';
  }

  return parts.map((part) => part.charAt(0).toUpperCase()).join('');
};

export const createMatchId = (uidA: string, uidB: string) => [uidA, uidB].sort().join('_');

export const createInterestDocumentId = (params: {
  fromUid: string;
  toUid: string;
  type: 'prompt_like' | 'interest';
  promptId?: string;
}) => {
  const suffix = params.promptId ? `_${params.promptId}` : '';

  return `${params.type}_${params.fromUid}_${params.toUid}${suffix}`;
};

export const normalizeDealBreakers = (value: string) =>
  value
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);

export const trimPreview = (text: string, maxLength = 80) =>
  text.length <= maxLength ? text : `${text.slice(0, maxLength).trimEnd()}...`;

export const getPrimaryPhoto = (photoAssets: PhotoAsset[]) =>
  photoAssets.find((asset) => asset.isPrimary) ?? photoAssets[0] ?? null;

export const getOtherUserId = (match: MatchRecord, currentUid: string) =>
  match.userIds.find((uid) => uid !== currentUid) ?? currentUid;

export const isProfileComplete = (profile: Partial<UserProfile>) => {
  const answeredPrompts =
    profile.prompts?.filter((prompt) => prompt.answer.trim().length >= 20).length ?? 0;

  return Boolean(
    profile.displayName?.trim() &&
      profile.city?.trim() &&
      profile.bio?.trim().length &&
      profile.lookingFor?.trim() &&
      profile.expectations?.emotional?.trim() &&
      profile.expectations?.lifestyle?.trim() &&
      typeof profile.age === 'number' &&
      profile.age >= 18 &&
      answeredPrompts >= 2 &&
      (profile.photoAssets?.length ?? 0) >= 1
  );
};

export const formatTimeAgo = (dateValue?: Date | null) => {
  if (!dateValue) {
    return 'Just now';
  }

  const diffMs = Date.now() - dateValue.getTime();
  const diffMinutes = Math.max(1, Math.round(diffMs / 60000));

  if (diffMinutes < 60) {
    return `${diffMinutes}m ago`;
  }

  const diffHours = Math.round(diffMinutes / 60);

  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }

  const diffDays = Math.round(diffHours / 24);

  if (diffDays < 7) {
    return `${diffDays}d ago`;
  }

  return dateValue.toLocaleDateString();
};

export const toDateValue = (value: { toDate?: () => Date } | Date | null | undefined) => {
  if (!value) {
    return null;
  }

  if (value instanceof Date) {
    return value;
  }

  return typeof value.toDate === 'function' ? value.toDate() : null;
};

export const mapFirebaseError = (error: unknown) => {
  if (error instanceof Error) {
    if (error.message.includes('auth/invalid-credential')) {
      return 'Those credentials do not match an account.';
    }

    if (error.message.includes('auth/email-already-in-use')) {
      return 'That email address is already in use.';
    }

    if (error.message.includes('permission-denied')) {
      return 'You do not have access to do that.';
    }

    return error.message.replace(/^Firebase:\s*/i, '').trim();
  }

  return 'Something went wrong. Please try again.';
};
