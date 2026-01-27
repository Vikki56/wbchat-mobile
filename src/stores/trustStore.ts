import { create } from "zustand";

type TrustState = {
  trustedChats: Record<string, boolean>;
  trust: (chatId: string) => void;
  untrust: (chatId: string) => void;
  isTrusted: (chatId: string) => boolean;
};

export const useTrustStore = create<TrustState>((set, get) => ({
  trustedChats: {},

  trust: (chatId) =>
    set((s) => ({
      trustedChats: { ...s.trustedChats, [chatId]: true },
    })),

  untrust: (chatId) =>
    set((s) => {
      const copy = { ...s.trustedChats };
      delete copy[chatId];
      return { trustedChats: copy };
    }),

  isTrusted: (chatId) => !!get().trustedChats[chatId],
}));