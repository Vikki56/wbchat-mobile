import api from "@/src/services/api";

export async function registerDevice(
  userId: string,
  deviceId: string
) {
  await api.post("/api/devices/register", {
    userId,
    deviceId,
  });
}