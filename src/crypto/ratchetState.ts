import Sodium, { sodiumReady } from "@/src/crypto/sodium";

import {
  deriveMessageKey,
  deriveNextChainKey,
} from "./chainKdf";
import {
  storeSkippedMessageKey,
  loadSkippedMessageKey,
} from "./skippedKeys";
import { computeMac, verifyMac } from "./mac";

/**
 * Stable ratchet identifier derived from DH public key
 */
export function ratchetIdFromPublicKey(pk: Uint8Array): string {
  return Sodium.to_base64(
    Sodium.crypto_generichash(16, pk, null)
  );
}

export type RatchetState = {
  rootKey: Uint8Array;

  sendChainKey?: Uint8Array;
  recvChainKey?: Uint8Array;

  sendCount: number;
  recvCount: number;
  previousRecvCount: number;

  dhPair: {
    publicKey: Uint8Array;
    privateKey: Uint8Array;
  };

  dhRemotePublic?: Uint8Array;

  currentRatchetId: string;
  previousRatchetId?: string;
};

/**
 * Encrypt outgoing message (STEP 3.18 + 3.20)
 */
export function ratchetEncrypt(
  state: RatchetState,
  plaintext: Uint8Array
): {
  ciphertext: Uint8Array;
  msgNum: number;
  mac: Uint8Array;
} {
  if (!state.sendChainKey) {
    if (!state.dhRemotePublic) {
      throw new Error("Remote DH public missing for send bootstrap");
    }

    const dhSecret = Sodium.crypto_scalarmult(
      state.dhPair.privateKey,
      state.dhRemotePublic
    );

    const derived = Sodium.crypto_generichash(
      64,
      dhSecret,
      state.rootKey
    );

    state.rootKey = derived.slice(0, 32);
    state.sendChainKey = derived.slice(32);
    state.sendCount = 0;
  }

  // ✅ TS FIX: non-null assertion (runtime already guaranteed)
  const messageKey = deriveMessageKey(state.sendChainKey!);
  state.sendChainKey = deriveNextChainKey(state.sendChainKey!);

  const nonce = Sodium.randombytes_buf(24);
  const encrypted = Sodium.crypto_secretbox_easy(
    plaintext,
    nonce,
    messageKey
  );

  const ciphertext = new Uint8Array(nonce.length + encrypted.length);
  ciphertext.set(nonce, 0);
  ciphertext.set(encrypted, nonce.length);

  const msgNum = state.sendCount;
  state.sendCount += 1;

  const macKey = Sodium.crypto_generichash(
    32,
    messageKey,
    null
  );

  const header = new Uint8Array([
    ...Sodium.from_string(state.currentRatchetId),
    ...Sodium.from_string(msgNum.toString()),
  ]);

  const macInput = new Uint8Array(header.length + ciphertext.length);
  macInput.set(header, 0);
  macInput.set(ciphertext, header.length);

  const mac = computeMac(macKey, macInput);

  return { ciphertext, msgNum, mac };
}

/**
 * Decrypt incoming message (STEP 3.18)
 */
export function ratchetDecrypt(
  state: RatchetState,
  ciphertext: Uint8Array,
  msgNum: number,
  mac: Uint8Array
): Uint8Array {
  if (!state.dhRemotePublic) {
    throw new Error("Remote DH public key missing");
  }

  const nonce = ciphertext.slice(0, 24);
  const encrypted = ciphertext.slice(24);

  const header = new Uint8Array([
    ...Sodium.from_string(state.currentRatchetId),
    ...Sodium.from_string(msgNum.toString()),
  ]);

  const macInput = new Uint8Array(header.length + ciphertext.length);
  macInput.set(header, 0);
  macInput.set(ciphertext, header.length);

  const skippedKey = loadSkippedMessageKey(state.currentRatchetId, msgNum);
  if (skippedKey) {
    const macKey = Sodium.crypto_generichash(32, skippedKey, null);
    if (!verifyMac(mac, macInput, macKey)) {
      throw new Error("MAC verification failed (skipped)");
    }

    return Sodium.crypto_secretbox_open_easy(
      encrypted,
      nonce,
      skippedKey
    );
  }

  if (!state.recvChainKey) {
    throw new Error("Receive chain not initialized");
  }

  if (msgNum > state.recvCount) {
    for (let i = state.recvCount; i < msgNum; i++) {
      const mk = deriveMessageKey(state.recvChainKey!);
      storeSkippedMessageKey(state.currentRatchetId, i, mk);
      state.recvChainKey = deriveNextChainKey(state.recvChainKey!);
    }
  }

  const messageKey = deriveMessageKey(state.recvChainKey!);
  state.recvChainKey = deriveNextChainKey(state.recvChainKey!);
  state.recvCount = msgNum + 1;

  const macKey = Sodium.crypto_generichash(
    32,
    messageKey,
    null
  );
  if (!verifyMac(mac, macInput, macKey)) {
    throw new Error("MAC verification failed");
  }

  return Sodium.crypto_secretbox_open_easy(
    encrypted,
    nonce,
    messageKey
  );
}

/**
 * 🔄 STEP 3.19 — DH Ratchet Rotation
 */
export async function rotateRatchet(
  state: RatchetState,
  newRemoteDhPublic: Uint8Array
) {
  await sodiumReady();

  state.previousRatchetId = state.currentRatchetId;
  state.dhRemotePublic = newRemoteDhPublic;

  const kp = Sodium.crypto_box_keypair();
  state.dhPair = {
    publicKey: kp.publicKey,
    privateKey: kp.privateKey,
  };

  const dhSecret = Sodium.crypto_scalarmult(
    kp.privateKey,
    newRemoteDhPublic
  );

  const derived = Sodium.crypto_generichash(
    64,
    dhSecret,
    state.rootKey
  );

  state.rootKey = derived.slice(0, 32);
  state.recvChainKey = derived.slice(32);
  state.sendChainKey = undefined;

  state.previousRecvCount = state.recvCount;
  state.recvCount = 0;
  state.sendCount = 0;

  state.currentRatchetId = ratchetIdFromPublicKey(
    newRemoteDhPublic
  );
}