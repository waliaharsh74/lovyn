export const createMatchId = (uidA: string, uidB: string) => [uidA, uidB].sort().join('_');

export const trimPreview = (text: string, maxLength = 80) =>
  text.length <= maxLength ? text : `${text.slice(0, maxLength).trimEnd()}...`;
