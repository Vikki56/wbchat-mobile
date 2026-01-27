import { create } from "zustand";

export type ContactCategory = "work" | "family";

export type Contact = {
  id: string;
  fullName: string;
  phone: string;
  category: ContactCategory;
};

type ContactState = {
  contacts: Contact[];
  addContact: (c: Contact) => void;
};

export const useContactStore = create<ContactState>((set) => ({
  contacts: [],
  addContact: (c) =>
    set((s) => ({ contacts: [...s.contacts, c] })),
}));