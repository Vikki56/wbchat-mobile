// src/crypto/dhRatchet.ts

import Sodium, { sodiumReady } from "@/src/crypto/sodium";

import { RatchetState } from "./ratchetState";
import { deriveNextChainKey } from "./chainKdf";
import { clearSkippedKeysForRatchet } from "./skippedKeys";

/**
 * Perform a DH ratchet step when remote public key changes
 */
export async function performDHRatchet(
  state: RatchetState,
  newRemotePublic: Uint8Array
) {
  await sodiumReady();

  // 1️⃣ Clear skipped keys for old ratchet
  if (state.dhRemotePublic) {
    clearSkippedKeysForRatchet(
      Sodium.to_base64(state.dhRemotePublic)
    );
  }

  // 2️⃣ Save previous receive count
  state.previousRecvCount = state.recvCount;
  state.recvCount = 0;
  state.sendCount = 0;

  // 3️⃣ DH(state.DHs, DHr)
  const dh1 = Sodium.crypto_scalarmult(
    state.dhPair.privateKey,
    newRemotePublic
  );

  // 4️⃣ Update root key
  state.rootKey = Sodium.crypto_generichash(
    32,
    dh1,
    state.rootKey
  );

  // 5️⃣ Initialize receiving chain
  state.recvChainKey = deriveNextChainKey(state.rootKey);

  // 6️⃣ Generate new DH keypair (DHs')
  const newDh = Sodium.crypto_kx_keypair();
  state.dhPair = {
    publicKey: newDh.publicKey,
    privateKey: newDh.privateKey,
  };

  // 7️⃣ DH(DHs', DHr)
  const dh2 = Sodium.crypto_scalarmult(
    state.dhPair.privateKey,
    newRemotePublic
  );

  // 8️⃣ Update root key again
  state.rootKey = Sodium.crypto_generichash(
    32,
    dh2,
    state.rootKey
  );

  // 9️⃣ Initialize sending chain
  state.sendChainKey = deriveNextChainKey(state.rootKey);

  // 🔟 Save new remote public key
  state.dhRemotePublic = newRemotePublic;
}