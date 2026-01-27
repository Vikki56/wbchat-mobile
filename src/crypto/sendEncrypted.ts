import Sodium, { sodiumReady } from "@/src/crypto/sodium";
import { ratchetEncrypt } from "./ratchetState";
import { serializeEnvelope } from "./envelope";
import { getRatchetState } from "./sessionStore";

export async function encryptForSend(
  chatId: string,
  plaintext: string
): Promise<string | null> {
  await sodiumReady();

  const state = getRatchetState(chatId);

  // ✅ FIX: ratchet missing → no crash
  if (!state) {
    console.warn("[E2EE] Ratchet state missing for chat:", chatId);
    return null;
  }

  const { ciphertext, msgNum, mac } = ratchetEncrypt(
    state,
    Sodium.from_string(plaintext)
  );

  let mediaHash: string | undefined;

  if (plaintext.startsWith("__image__:")) {
    const mk = Sodium.crypto_generichash(32, ciphertext, null);
    mediaHash = Sodium.to_hex(mk);
  }

  return serializeEnvelope({
    ratchetId: state.currentRatchetId,
    msgNum,
    ciphertextB64: Sodium.to_base64(ciphertext),
    macB64: Sodium.to_base64(mac),
    mediaHash,
  });
}