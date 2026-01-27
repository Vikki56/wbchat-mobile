import Sodium, { sodiumReady } from "@/src/crypto/sodium";


export async function x3dhDeriveSharedSecret(params: {
  myIdentityPriv: Uint8Array;
  myEphemeralPriv: Uint8Array;

  remoteIdentityPub: Uint8Array;
  remoteSignedPreKeyPub: Uint8Array;
  remoteOneTimePreKeyPub?: Uint8Array;
}): Promise<Uint8Array> {
  await sodiumReady();

  const dh1 = Sodium.crypto_scalarmult(
    params.myIdentityPriv,
    params.remoteSignedPreKeyPub
  );

  const dh2 = Sodium.crypto_scalarmult(
    params.myEphemeralPriv,
    params.remoteIdentityPub
  );

  const dh3 = Sodium.crypto_scalarmult(
    params.myEphemeralPriv,
    params.remoteSignedPreKeyPub
  );

  let material = new Uint8Array([
    ...dh1,
    ...dh2,
    ...dh3,
  ]);

  if (params.remoteOneTimePreKeyPub) {
    const dh4 = Sodium.crypto_scalarmult(
      params.myEphemeralPriv,
      params.remoteOneTimePreKeyPub
    );
    material = new Uint8Array([...material, ...dh4]);
  }

  // Final root key
  return Sodium.crypto_generichash(32, material, null);
}