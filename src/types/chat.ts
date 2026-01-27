export type Message = {
  id: string;
  text: string;
  senderId: string;
  time: string;
};

export type Chat = {
  id: string;
  title: string;
  isGroup: boolean;
  members: string[];
  messages: Message[];
  lastMessage: string;
  time: string;
  unreadCount: number;
  category?: "WORK" | "FAMILY"; // 👈 ADD THIS
};