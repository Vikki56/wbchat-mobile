// src/crypto/skippedKeys.ts

const MAX_SKIPPED = 50;

/**
 * key = `${ratchetId}:${messageNumber}`
 */
const skippedMessageKeys = new Map<string, Uint8Array>();

function makeKey(ratchetId: string, msgNum: number): string {
  return `${ratchetId}:${msgNum}`;
}

export function storeSkippedMessageKey(
  ratchetId: string,
  msgNum: number,
  key: Uint8Array
) {
  if (skippedMessageKeys.size >= MAX_SKIPPED) {
    // Evict oldest (FIFO)
    const iter = skippedMessageKeys.keys().next();
    if (!iter.done && iter.value) {
      skippedMessageKeys.delete(iter.value);
    }
  }

  skippedMessageKeys.set(makeKey(ratchetId, msgNum), key);
}

export function loadSkippedMessageKey(
  ratchetId: string,
  msgNum: number
): Uint8Array | undefined {
  const k = makeKey(ratchetId, msgNum);
  const key = skippedMessageKeys.get(k);
  if (key) skippedMessageKeys.delete(k); // one-time use
  return key;
}

export function hasSkippedMessageKey(
  ratchetId: string,
  msgNum: number
): boolean {
  return skippedMessageKeys.has(makeKey(ratchetId, msgNum));
}

export function clearSkippedKeysForRatchet(ratchetId: string) {
  for (const k of skippedMessageKeys.keys()) {
    if (k.startsWith(ratchetId + ":")) {
      skippedMessageKeys.delete(k);
    }
  }
}