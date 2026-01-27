import { create } from "zustand";

export type Message = {
  id: string;
  text: string;
  fromMe: boolean;
};

export type Chat = {
  id: string;
  title: string;
  isGroup: boolean;
  members: string[];
  category: "work" | "family";
  messages: Message[];
};

type ChatState = {
  chats: Chat[];

  startDirectChat: (
    contactId: string,
    title: string,
    category: "work" | "family"
  ) => void;

  createGroupChat: (
    title: string,
    members: string[],
    category: "work" | "family"
  ) => void;

  sendMessage: (chatId: string, text: string) => void;
};

export const useChatStore = create<ChatState>((set) => ({
  chats: [],

  startDirectChat: (contactId, title, category) =>
    set((state) => ({
      chats: [
        ...state.chats,
        {
          id: contactId,
          title,
          isGroup: false,
          members: [contactId],
          category,
          messages: [],
        },
      ],
    })),

  createGroupChat: (title, members, category) =>
    set((state) => ({
      chats: [
        ...state.chats,
        {
          id: Date.now().toString(),
          title,
          isGroup: true,
          members,
          category,
          messages: [],
        },
      ],
    })),

  sendMessage: (chatId, text) =>
    set((state) => ({
      chats: state.chats.map((c) =>
        c.id === chatId
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  id: Date.now().toString(),
                  text,
                  fromMe: true,
                },
              ],
            }
          : c
      ),
    })),
}));