import Sodium, { sodiumReady } from "@/src/crypto/sodium";
import * as SecureStore from "expo-secure-store";
import api from "@/src/services/api";

const KEY_PRIVATE = "e2ee_identity_private";
const KEY_PUBLIC = "e2ee_identity_public";
const KEY_DEVICE_ID = "e2ee_device_id";

export type IdentityKeys = {
  deviceId: string;
  publicKeyB64: string;
};

export async function getOrCreateIdentity(): Promise<IdentityKeys> {
  await sodiumReady();

  const privateKey = await SecureStore.getItemAsync(KEY_PRIVATE);
  const publicKey = await SecureStore.getItemAsync(KEY_PUBLIC);
  const deviceId = await SecureStore.getItemAsync(KEY_DEVICE_ID);

  if (privateKey && publicKey && deviceId) {
    return { deviceId, publicKeyB64: publicKey };
  }

  const kp = Sodium.crypto_box_keypair();

  const privB64 = Sodium.to_base64(kp.privateKey);
  const pubB64 = Sodium.to_base64(kp.publicKey);

  const deviceRandom = Sodium.randombytes_buf(16);
  const newDeviceId = Sodium.to_hex(deviceRandom);

  await SecureStore.setItemAsync(KEY_PRIVATE, privB64);
  await SecureStore.setItemAsync(KEY_PUBLIC, pubB64);
  await SecureStore.setItemAsync(KEY_DEVICE_ID, newDeviceId);

  await api.post("/api/keys/register", {
    deviceId: newDeviceId,
    publicKeyB64: pubB64,
  });

  return {
    deviceId: newDeviceId,
    publicKeyB64: pubB64,
  };
}

export async function getMyIdentityPublicKey(): Promise<Uint8Array> {
  await sodiumReady();

  const pub = await SecureStore.getItemAsync(KEY_PUBLIC);
  if (!pub) throw new Error("Identity not initialized");

  return Sodium.from_base64(pub);
}