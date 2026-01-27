// src/crypto/ratchetStore.ts

import * as SecureStore from "expo-secure-store";
import Sodium, { sodiumReady } from "@/src/crypto/sodium";

import { RatchetState } from "./ratchetState";
import { clearSessionGuard } from "./sessionGuard";

function keyFor(chatId: string) {
  return `ratchet:${chatId}`;
}

type StoredRatchet = {
  rootKey: string;

  sendChainKey?: string;
  recvChainKey?: string;

  sendCount: number;
  recvCount: number;
  previousRecvCount: number;

  dhPublic: string;
  dhPrivate: string;
  dhRemotePublic?: string;

  currentRatchetId: string;
  previousRatchetId?: string;
};

export async function saveRatchetState(
  chatId: string,
  state: RatchetState
) {
  const payload: StoredRatchet = {
    rootKey: Sodium.to_base64(state.rootKey),

    sendChainKey: state.sendChainKey
      ? Sodium.to_base64(state.sendChainKey)
      : undefined,

    recvChainKey: state.recvChainKey
      ? Sodium.to_base64(state.recvChainKey)
      : undefined,

    sendCount: state.sendCount,
    recvCount: state.recvCount,
    previousRecvCount: state.previousRecvCount,

    dhPublic: Sodium.to_base64(state.dhPair.publicKey),
    dhPrivate: Sodium.to_base64(state.dhPair.privateKey),

    dhRemotePublic: state.dhRemotePublic
      ? Sodium.to_base64(state.dhRemotePublic)
      : undefined,

    currentRatchetId: state.currentRatchetId,
    previousRatchetId: state.previousRatchetId,
  };

  await SecureStore.setItemAsync(
    keyFor(chatId),
    JSON.stringify(payload)
  );
}

export async function loadRatchetState(
  chatId: string
): Promise<RatchetState | null> {
  const raw = await SecureStore.getItemAsync(keyFor(chatId));
  if (!raw) return null;

  const s: StoredRatchet = JSON.parse(raw);

  return {
    rootKey: Sodium.from_base64(s.rootKey),

    sendChainKey: s.sendChainKey
      ? Sodium.from_base64(s.sendChainKey)
      : undefined,

    recvChainKey: s.recvChainKey
      ? Sodium.from_base64(s.recvChainKey)
      : undefined,

    sendCount: s.sendCount,
    recvCount: s.recvCount,
    previousRecvCount: s.previousRecvCount,

    dhPair: {
      publicKey: Sodium.from_base64(s.dhPublic),
      privateKey: Sodium.from_base64(s.dhPrivate),
    },

    dhRemotePublic: s.dhRemotePublic
      ? Sodium.from_base64(s.dhRemotePublic)
      : undefined,

    currentRatchetId: s.currentRatchetId,
    previousRatchetId: s.previousRatchetId,
  };
}

// ✅ SINGLE clear function (STEP 3.26)
export async function clearRatchetState(chatId: string) {
  await SecureStore.deleteItemAsync(keyFor(chatId));
  await clearSessionGuard(chatId);
}