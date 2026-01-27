import { Platform } from "react-native";

let Sodium: any = null;
let ready: Promise<void> | null = null;

const IS_EXPO_GO =
  typeof global !== "undefined" &&
  // Expo Go runtime detection
  (global as any).expo !== undefined;

if (!IS_EXPO_GO) {
  // ✅ Real sodium ONLY for Dev Client / Native build
  Sodium = require("libsodium-wrappers");
}

export function sodiumReady() {
  if (IS_EXPO_GO) {
    // Expo Go → instantly ready
    return Promise.resolve();
  }

  if (!ready) {
    ready = Sodium.ready;
  }
  return ready!;
}

/**
 * 🔒 Sodium API (real OR mock)
 */
const sodium = IS_EXPO_GO
  ? {
      // ---- MOCK IMPLEMENTATION ----
      crypto_box_keypair: () => {
        const pk = new Uint8Array(32);
        const sk = new Uint8Array(32);
        return { publicKey: pk, privateKey: sk };
      },

      randombytes_buf: (n: number) => new Uint8Array(n),

      to_base64: (_u: Uint8Array) => "MOCK_BASE64",

      from_base64: (_s: string) => new Uint8Array(32),

      to_hex: (_u: Uint8Array) => "MOCK_DEVICE_ID",
    }
  : Sodium;

export default sodium;