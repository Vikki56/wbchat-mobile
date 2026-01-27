import Sodium, { sodiumReady } from "@/src/crypto/sodium";

import { getRatchetState, setRatchetState } from "./sessionStore";
import { ratchetDecrypt } from "./ratchetState";
import { loadCachedMedia, cacheMedia } from "./mediaCache";

const seenMedia = new Set<string>();

export async function receiveEncryptedMessage(
  envelope: {
    chatId: string;
    ratchetId: string;
    msgNum: number;
    ciphertextB64: string;
    macB64: string;
    mediaHash?: string;
  }
): Promise<string> {
  await sodiumReady();

  const state = getRatchetState(envelope.chatId);
  if (!state) throw new Error("No ratchet");

  if (envelope.mediaHash) {
    if (seenMedia.has(envelope.mediaHash)) {
      throw new Error("Media replay detected");
    }
    seenMedia.add(envelope.mediaHash);

    const cached = await loadCachedMedia(envelope.mediaHash);
    if (cached) {
      return `__image__:${cached}`;
    }
  }

  const plaintext = ratchetDecrypt(
    state,
    Sodium.from_base64(envelope.ciphertextB64),
    envelope.msgNum,
    Sodium.from_base64(envelope.macB64)
  );

  const text = Sodium.to_string(plaintext);

  if (envelope.mediaHash && text.startsWith("__image__:")) {
    await cacheMedia(
      envelope.mediaHash,
      text.replace("__image__:", "")
    );
  }

  setRatchetState(envelope.chatId, state);
  return text;
}