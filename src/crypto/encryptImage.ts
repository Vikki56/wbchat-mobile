import Sodium, { sodiumReady } from "@/src/crypto/sodium";

import { ratchetEncrypt } from "./ratchetState";
import { getRatchetState } from "./sessionStore";

export async function encryptImage(
  chatId: string,
  imageBytes: Uint8Array
): Promise<{
  encryptedB64: string;
  msgNum: number;
  macB64: string;
}> {
  await sodiumReady();

  const state = getRatchetState(chatId);
  if (!state) throw new Error("Ratchet missing");

  const { ciphertext, msgNum, mac } = ratchetEncrypt(
    state,
    imageBytes
  );

  return {
    encryptedB64: Sodium.to_base64(ciphertext),
    msgNum,
    macB64: Sodium.to_base64(mac),
  };
}