import * as SecureStore from "expo-secure-store";
import { RatchetState } from "./ratchetState";

const ratchetStateMap = new Map<string, RatchetState>();

export async function saveSession(
  peerDeviceId: string,
  rootKeyB64: string
) {
  await SecureStore.setItemAsync(
    `session_${peerDeviceId}`,
    rootKeyB64
  );
}

export async function loadSession(peerDeviceId: string) {
  return SecureStore.getItemAsync(`session_${peerDeviceId}`);
}

// 🔐 In-memory ratchet state (runtime only)
export function getRatchetState(
  chatId: string
): RatchetState | undefined {
  return ratchetStateMap.get(chatId);
}

export function setRatchetState(
  chatId: string,
  state: RatchetState
) {
  ratchetStateMap.set(chatId, state);
}