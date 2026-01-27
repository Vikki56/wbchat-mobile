import Sodium, { sodiumReady } from "@/src/crypto/sodium";


/**
 * 🔐 Generate stable ratchetId from DH public key
 */
export function ratchetIdFromPublicKey(pk: Uint8Array): string {
  return Sodium.to_base64(
    Sodium.crypto_generichash(16, pk, null)
  );
}

export type RatchetState = {
  rootKey: Uint8Array;

  sendChainKey: Uint8Array | null;
  recvChainKey: Uint8Array | null;

  sendMsgIndex: number;
  recvMsgIndex: number;

  dhPrivate: Uint8Array;
  dhPublic: Uint8Array;
  remoteDhPublic: Uint8Array | null;

  currentRatchetId: string;
  previousRatchetId?: string;
};

export async function initRatchet(
  rootKey: Uint8Array,
  myDhPrivate: Uint8Array,
  myDhPublic: Uint8Array,
  remoteDhPublic: Uint8Array
): Promise<RatchetState> {
  await sodiumReady();

  const dhSecret = Sodium.crypto_scalarmult(
    myDhPrivate,
    remoteDhPublic
  );

  const out = Sodium.crypto_generichash(
    64,
    dhSecret,
    rootKey
  );

  return {
    rootKey: out.slice(0, 32),
    sendChainKey: null,
    recvChainKey: out.slice(32),
    sendMsgIndex: 0,
    recvMsgIndex: 0,
    dhPrivate: myDhPrivate,
    dhPublic: myDhPublic,
    remoteDhPublic,
    currentRatchetId: ratchetIdFromPublicKey(myDhPublic),
  };
}

export function kdfChain(
  chainKey: Uint8Array
): [Uint8Array, Uint8Array] {
  const msgKey = Sodium.crypto_generichash(
    32,
    chainKey,
    Sodium.from_string("msg")
  );

  const nextChain = Sodium.crypto_generichash(
    32,
    chainKey,
    Sodium.from_string("chain")
  );

  return [nextChain, msgKey];
}