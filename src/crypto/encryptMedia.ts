import Sodium, { sodiumReady } from "@/src/crypto/sodium";


/**
 * STEP 11 — Media encryption with forward secrecy
 * - messageKey used ONCE
 * - key wiped after use
 */
export async function encryptMedia(
  bytes: Uint8Array,
  messageKey: Uint8Array
) {
  await sodiumReady();

  const nonce = Sodium.randombytes_buf(24);
  const cipher = Sodium.crypto_secretbox_easy(
    bytes,
    nonce,
    messageKey
  );

  // 🔥 STEP 11.2 — wipe media key immediately
  messageKey.fill(0);

  return {
    nonceB64: Sodium.to_base64(nonce),
    cipherB64: Sodium.to_base64(cipher),
  };
}