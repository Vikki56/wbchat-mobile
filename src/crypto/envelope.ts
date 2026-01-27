// src/crypto/envelope.ts

export type EncryptedEnvelope = {
    ratchetId: string;
    msgNum: number;
    ciphertextB64: string;
    macB64: string;
  
    // 🔐 STEP 11 — media replay protection
    mediaHash?: string;
  };
  
  export function serializeEnvelope(
    env: EncryptedEnvelope
  ): string {
    return JSON.stringify(env);
  }
  
  export function deserializeEnvelope(
    raw: string
  ): EncryptedEnvelope {
    return JSON.parse(raw);
  }