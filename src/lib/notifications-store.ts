// lib/notifications-store.ts
"use client";

import { create } from "zustand";
import type { Notification } from "@/.next/types/notification";
import { uid } from "@/src/lib/id";
import { toast } from "sonner";

type Store = {
  notifications: Notification[];
  add: (input: Omit<Notification, "id" | "createdAt" | "read">) => Notification;
  markRead: (id: string) => void;
  setRead: (id: string, read: boolean) => void;
  markAllRead: () => void;
  remove: (id: string) => void;
  clear: () => void;
};
type ThemeStore = {
  darkMode: boolean;
  toggle: () => void;
  setDarkMode: (value: boolean) => void;
};

export const useThemeStore = create<ThemeStore>((set) => ({
  darkMode: false,
  toggle: () => set((state) => ({ darkMode: !state.darkMode })),
  setDarkMode: (value: boolean) => set({ darkMode: value }),
}));
export const useNotifications = create<Store>((set, get) => ({
  notifications: [],

  add: (input) => {
    const n: Notification = {
      id: uid(),
      title: input.title,
      body: input.body,
      href: input.href,
      avatarUrl: input.avatarUrl,
      category: input.category,
      createdAt: Date.now(),
      read: false,
    };
    set((s) => ({ notifications: [n, ...s.notifications] }));

    // Toast فوري للإشعار الجديد
    toast(n.title, {
      description: n.body,
      action: n.href
        ? {
            label: "فتح",
            onClick: () => {
              if (n.href) window.location.href = n.href;
            },
          }
        : undefined,
    });

    return n;
  },

  markRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),

  setRead: (id, read) =>
    set((s) => ({
      notifications: s.notifications.map((n) =>
        n.id === id ? { ...n, read } : n
      ),
    })),

  markAllRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    })),

  remove: (id) =>
    set((s) => ({ notifications: s.notifications.filter((n) => n.id !== id) })),

  clear: () => set({ notifications: [] }),
}));
