import Sodium, { sodiumReady } from "@/src/crypto/sodium";

import * as SecureStore from "expo-secure-store";
import api from "@/src/services/api";
import { x3dhDeriveSharedSecret } from "./x3dh";
import { setRatchetState } from "./sessionStore";
import { ratchetIdFromPublicKey } from "./ratchetState";
import { maybeRefillPreKeys } from "./prekeyRefill";

export async function bootstrapSession(
  chatId: string,
  myDeviceId: string,
  peerDeviceId: string
) {
  await sodiumReady();

  // Fetch prekey bundle
  const bundle = await api.get(`/api/prekeys/${peerDeviceId}`);

  const remoteIdentityPub = Sodium.from_base64(
    bundle.data.identityKeyB64
  );
  const remoteSignedPreKeyPub = Sodium.from_base64(
    bundle.data.signedPreKeyB64
  );
  const remoteOneTime = bundle.data.oneTimePreKeyB64
    ? Sodium.from_base64(bundle.data.oneTimePreKeyB64)
    : undefined;

  // 🔐 STEP 6 — refill if peer is running low
  if (
    typeof bundle.data.remainingOneTimePreKeys === "number"
  ) {
    await maybeRefillPreKeys(
      myDeviceId,
      bundle.data.remainingOneTimePreKeys
    );
  }

  // My identity key
  const myIdentityPriv = Sodium.from_base64(
    (await SecureStore.getItemAsync("x3dh_identity_key"))!
  );

  // Ephemeral key
  const eph = Sodium.crypto_kx_keypair();

  const rootKey = await x3dhDeriveSharedSecret({
    myIdentityPriv,
    myEphemeralPriv: eph.privateKey,
    remoteIdentityPub,
    remoteSignedPreKeyPub,
    remoteOneTimePreKeyPub: remoteOneTime,
  });

  // Initialize ratchet
  setRatchetState(chatId, {
    rootKey,
    sendChainKey: undefined,
    recvChainKey: undefined,

    sendCount: 0,
    recvCount: 0,
    previousRecvCount: 0,

    dhPair: eph,
    dhRemotePublic: remoteSignedPreKeyPub,

    currentRatchetId: ratchetIdFromPublicKey(
      remoteSignedPreKeyPub
    ),
  });
}