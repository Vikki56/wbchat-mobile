import Sodium, { sodiumReady } from "@/src/crypto/sodium";


export async function computeSafetyNumber(
  myIdentityPub: Uint8Array,
  theirIdentityPub: Uint8Array,
  rootKey: Uint8Array
): Promise<string> {
  await sodiumReady();

  const combined = new Uint8Array(
    myIdentityPub.length +
      theirIdentityPub.length +
      rootKey.length
  );

  combined.set(myIdentityPub, 0);
  combined.set(theirIdentityPub, myIdentityPub.length);
  combined.set(
    rootKey,
    myIdentityPub.length + theirIdentityPub.length
  );

  // ✅ FIX: added `null` as key argument
  const hash = Sodium.crypto_generichash(
    32,
    combined,
    null
  );

  // Human-readable fingerprint
  return Sodium.to_hex(hash)
    .match(/.{1,5}/g)!
    .join("-");
}