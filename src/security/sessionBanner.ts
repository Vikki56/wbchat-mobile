let unverifiedChats = new Set<string>();

export function markSessionUnverified(chatId: string) {
  unverifiedChats.add(chatId);
}

export function isSessionUnverified(chatId: string) {
  return unverifiedChats.has(chatId);
}

export function markSessionVerified(chatId: string) {
  unverifiedChats.delete(chatId);
}