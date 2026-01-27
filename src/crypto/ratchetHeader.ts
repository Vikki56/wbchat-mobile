// src/crypto/ratchetHeader.ts

export type RatchetHeader = {
    v: 1;          // protocol version
    dh?: string;   // base64 public key (optional)
    n: number;     // message number
    pn: number;    // previous chain length
  };
  
  export function createHeader(params: {
    msgNum: number;
    prevChainLen: number;
    dhPublic?: Uint8Array;
  }): RatchetHeader {
    return {
      v: 1,
      n: params.msgNum,
      pn: params.prevChainLen,
      ...(params.dhPublic && {
        dh: Buffer.from(params.dhPublic).toString("base64"),
      }),
    };
  }