// src/crypto/encryption.ts
import Sodium, { sodiumReady } from "@/src/crypto/sodium";


export type EncryptedMessage = {
  nonceB64: string;
  cipherTextB64: string;
};

export async function encryptMessage(
  plaintext: string,
  messageKey: Uint8Array
): Promise<EncryptedMessage> {
  await sodiumReady();

  const nonce = Sodium.randombytes_buf(
    Sodium.crypto_secretbox_NONCEBYTES
  );

  const cipher = Sodium.crypto_secretbox_easy(
    Sodium.from_string(plaintext),
    nonce,
    messageKey
  );

  return {
    nonceB64: Sodium.to_base64(nonce),
    cipherTextB64: Sodium.to_base64(cipher),
  };
}

export async function decryptMessage(
  encrypted: EncryptedMessage,
  messageKey: Uint8Array
): Promise<string> {
  await sodiumReady();

  const nonce = Sodium.from_base64(encrypted.nonceB64);
  const cipher = Sodium.from_base64(encrypted.cipherTextB64);

  const plain = Sodium.crypto_secretbox_open_easy(
    cipher,
    nonce,
    messageKey
  );

  return Sodium.to_string(plain);
}