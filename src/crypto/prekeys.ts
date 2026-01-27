import Sodium, { sodiumReady } from "@/src/crypto/sodium";
import * as SecureStore from "expo-secure-store";
import api from "@/src/services/api";

const IDENTITY_KEY = "x3dh_identity_key";

export async function generateAndUploadPreKeys(deviceId: string) {
  await sodiumReady();

  let identity = await SecureStore.getItemAsync(IDENTITY_KEY);
  if (!identity) {
    const kp = Sodium.crypto_box_keypair();
    identity = Sodium.to_base64(kp.privateKey);
    await SecureStore.setItemAsync(IDENTITY_KEY, identity);
  }

  const identityPriv = Sodium.from_base64(identity);
  const identityPub = Sodium.crypto_scalarmult_base(identityPriv);

  const signedPreKey = Sodium.crypto_box_keypair();
  const signature = Sodium.crypto_sign_detached(
    signedPreKey.publicKey,
    identityPriv
  );

  const oneTimePreKeys: string[] = [];
  for (let i = 0; i < 10; i++) {
    const kp = Sodium.crypto_box_keypair();
    oneTimePreKeys.push(Sodium.to_base64(kp.publicKey));
  }

  await api.post("/api/prekeys/upload", {
    deviceId,
    identityKeyB64: Sodium.to_base64(identityPub),
    signedPreKeyB64: Sodium.to_base64(signedPreKey.publicKey),
    signedPreKeySignatureB64: Sodium.to_base64(signature),
    oneTimePreKeysB64: oneTimePreKeys,
  });
}