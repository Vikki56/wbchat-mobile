// src/crypto/messageKeys.ts
import Sodium, { sodiumReady } from "@/src/crypto/sodium";


export type ChainState = {
  chainKey: Uint8Array;
  index: number;
};

export type MessageKey = {
  key: Uint8Array;
  index: number;
};

export async function deriveMessageKey(
  state: ChainState
): Promise<{ messageKey: MessageKey; nextState: ChainState }> {
  await sodiumReady();

  // message key = HMAC(chainKey, 0x01)
  const msgKey = Sodium.crypto_auth(
    new Uint8Array([1]),
    state.chainKey
  );

  // next chain key = HMAC(chainKey, 0x02)
  const nextChainKey = Sodium.crypto_auth(
    new Uint8Array([2]),
    state.chainKey
  );

  return {
    messageKey: {
      key: msgKey,
      index: state.index,
    },
    nextState: {
      chainKey: nextChainKey,
      index: state.index + 1,
    },
  };
}