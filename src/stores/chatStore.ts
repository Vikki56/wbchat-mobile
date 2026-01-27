import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Chat, Message } from "@/src/types/chat";

type Mode = "FAMILY" | "WORK";

type ChatState = {
  mode: Mode;
  chats: Chat[];

  // 🔐 STEP 11 — in-memory media replay guard
  seenMediaHashes: Set<string>;

  toggleMode: () => void;

  createDirectChat: (data: {
    id: string;
    title: string;
    category: Mode;
    isGroup: boolean;
  }) => void;

  sendMessage: (
    chatId: string,
    text: string,
    mediaHash?: string
  ) => void;
};

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      mode: "FAMILY",
      chats: [],

      // 🔐 STEP 11 — not persisted
      seenMediaHashes: new Set(),

      toggleMode: () =>
        set((s) => ({
          mode: s.mode === "FAMILY" ? "WORK" : "FAMILY",
        })),

      createDirectChat: ({ id, title, category, isGroup }) =>
        set((state) => {
          if (state.chats.some((c) => c.id === id)) return state;

          return {
            chats: [
              {
                id,
                title: title || " ",
                category,
                isGroup,
                members: [],
                messages: [],
                lastMessage: "",
                time: "",
                unreadCount: 0,
              },
              ...state.chats,
            ],
          };
        }),

      sendMessage: (chatId, text, mediaHash) =>
        set((state) => {
          // 🔐 STEP 11.3 — block media replay
          if (
            mediaHash &&
            state.seenMediaHashes.has(mediaHash)
          ) {
            return state;
          }

          if (mediaHash) {
            state.seenMediaHashes.add(mediaHash);
          }

          return {
            chats: state.chats.map((chat) => {
              if (chat.id !== chatId) return chat;

              const msg: Message = {
                id: Date.now().toString(),
                text,
                senderId: "me",
                time: new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              };

              return {
                ...chat,
                messages: [...chat.messages, msg],
                lastMessage: text,
                time: msg.time,
                unreadCount: 0,
              };
            }),
          };
        }),
    }),
    {
      name: "chat-store",
      storage: createJSONStorage(() => AsyncStorage),

      // 🚫 STEP 11.4 — do NOT persist replay state
      partialize: (state) => ({
        mode: state.mode,
        chats: state.chats,
      }),
    }
  )
);