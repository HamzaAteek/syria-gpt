// src/types/notification.ts
export type NotificationCategory =
  | "system"
  | "message"
  | "warning"
  | "success"
  | "update";

export type Notification = {
  id: string;
  title: string;
  body?: string;
  createdAt: number; // Date.now()
  read: boolean;
  href?: string; // رابط اختياري
  avatarUrl?: string; // صورة مرسل
  category?: NotificationCategory;
};
