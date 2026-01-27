import Sodium, { sodiumReady } from "@/src/crypto/sodium";


/**
 * Derive a dedicated MEDIA key from message key
 * (prevents text/media key reuse)
 */
export async function deriveMediaKey(
  messageKey: Uint8Array
): Promise<Uint8Array> {
  await sodiumReady();

  return Sodium.crypto_generichash(
    32,
    messageKey,
    Sodium.from_string("MEDIA")
  );
}