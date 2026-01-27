import Sodium, { sodiumReady } from "@/src/crypto/sodium";

import { ratchetDecrypt } from "./ratchetState";
import { getRatchetState } from "./sessionStore";

export async function decryptImage(
  chatId: string,
  encryptedB64: string,
  msgNum: number,
  macB64: string
): Promise<Uint8Array> {
  await sodiumReady();

  const state = getRatchetState(chatId);
  if (!state) throw new Error("Ratchet missing");

  return ratchetDecrypt(
    state,
    Sodium.from_base64(encryptedB64),
    msgNum,
    Sodium.from_base64(macB64)
  );
}