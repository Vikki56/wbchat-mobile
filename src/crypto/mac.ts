import Sodium, { sodiumReady } from "@/src/crypto/sodium";


export function computeMac(
  macKey: Uint8Array,
  data: Uint8Array
): Uint8Array {
  return Sodium.crypto_auth(data, macKey);
}

export function verifyMac(
  mac: Uint8Array,
  data: Uint8Array,
  macKey: Uint8Array
): boolean {
  return Sodium.crypto_auth_verify(mac, data, macKey);
}