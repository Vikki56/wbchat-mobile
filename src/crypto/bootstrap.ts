import Sodium, { sodiumReady } from "@/src/crypto/sodium";

import * as SecureStore from "expo-secure-store";
import api from "../services/api";
import { getOrCreateIdentity } from "./identity";
import { saveSession } from "./sessionStore";

export async function bootstrapSession(peerDeviceId: string) {
  await sodiumReady();

  // 1. Ensure identity exists
  const me = await getOrCreateIdentity();

  // 2. Fetch peer public key
  const res = await api.get(`/api/keys/${peerDeviceId}`);
  const peerPublicKeyB64 = res.data;

  // 3. Load my private key
  const myPrivateKeyB64 = await SecureStore.getItemAsync(
    "e2ee_identity_private"
  );

  if (!myPrivateKeyB64) {
    throw new Error("Missing private identity key");
  }

  // 4. Decode keys
  const myPrivateKey = Sodium.from_base64(myPrivateKeyB64);
  const peerPublicKey = Sodium.from_base64(peerPublicKeyB64);

  // 5. X25519 shared secret
  const shared = Sodium.crypto_scalarmult(
    myPrivateKey,
    peerPublicKey
  );

  // 6. Derive root key
  const rootKey = Sodium.crypto_generichash(32, shared, null);
  const rootKeyB64 = Sodium.to_base64(rootKey);

  // 7. Save session
  await saveSession(peerDeviceId, rootKeyB64);

  return rootKeyB64;
}