import Sodium, { sodiumReady } from "@/src/crypto/sodium";


export async function decryptMedia(
  cipherB64: string,
  nonceB64: string,
  messageKey: Uint8Array
) {
  await sodiumReady();

  return Sodium.crypto_secretbox_open_easy(
    Sodium.from_base64(cipherB64),
    Sodium.from_base64(nonceB64),
    messageKey
  );
}