export type ContactCategory = "work" | "family";

export type Contact = {
  id: string;
  fullName: string;
  phone: string;
  category: ContactCategory;
};