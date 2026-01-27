// src/crypto/chainKdf.ts

import Sodium, { sodiumReady } from "@/src/crypto/sodium";


/**
 * Derive a message key from a chain key
 */
export function deriveMessageKey(chainKey: Uint8Array): Uint8Array {
  // HKDF(chainKey, "MSG")
  return Sodium.crypto_generichash(
    32,
    Sodium.from_string("MSG"),
    chainKey
  );
}

/**
 * Advance the chain key (forward secrecy)
 */
export function deriveNextChainKey(chainKey: Uint8Array): Uint8Array {
  // HKDF(chainKey, "CHAIN")
  return Sodium.crypto_generichash(
    32,
    Sodium.from_string("CHAIN"),
    chainKey
  );
}