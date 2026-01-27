import { generateAndUploadPreKeys } from "./prekeys";

/**
 * 🔐 STEP 6 — PreKey exhaustion handling
 * Refill when remaining keys are low
 */
export async function maybeRefillPreKeys(
  deviceId: string,
  remaining: number
) {
  // Threshold = 3 (Signal-style)
  if (remaining <= 3) {
    await generateAndUploadPreKeys(deviceId);
  }
}