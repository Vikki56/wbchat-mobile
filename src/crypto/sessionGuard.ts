import * as SecureStore from "expo-secure-store";

function keyFor(chatId: string) {
  return `session_guard:${chatId}`;
}

/**
 * Prevent replay / downgrade attacks across ratchet resets
 */
export async function checkSessionTransition(
  chatId: string,
  incomingRatchetId: string
) {
  const stored = await SecureStore.getItemAsync(
    keyFor(chatId)
  );

  if (stored && stored !== incomingRatchetId) {
    throw new Error("Illegal session transition detected");
  }

  await SecureStore.setItemAsync(
    keyFor(chatId),
    incomingRatchetId
  );
}

export async function clearSessionGuard(chatId: string) {
  await SecureStore.deleteItemAsync(
    keyFor(chatId)
  );
}