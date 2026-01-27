import { create } from "zustand";

type DeviceTrust = {
  trustedDevices: Record<string, boolean>;
  trustDevice: (deviceId: string) => void;
  revokeDevice: (deviceId: string) => void;
  isTrusted: (deviceId: string) => boolean;
};

export const useDeviceTrustStore = create<DeviceTrust>((set, get) => ({
  trustedDevices: {},

  trustDevice: (deviceId) =>
    set((s) => ({
      trustedDevices: {
        ...s.trustedDevices,
        [deviceId]: true,
      },
    })),

  revokeDevice: (deviceId) =>
    set((s) => {
      const copy = { ...s.trustedDevices };
      delete copy[deviceId];
      return { trustedDevices: copy };
    }),

  isTrusted: (deviceId) =>
    !!get().trustedDevices[deviceId],
}));