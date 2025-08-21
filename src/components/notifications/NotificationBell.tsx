// components/notifications/NotificationBell.tsx
"use client";

import { useMemo } from "react";
import { Bell, CheckCheck, Trash2 } from "lucide-react";
import { useNotifications } from "@/src/lib/notifications-store";
import NotificationItem from "./NotificationItem";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/src/components/ui/dropdown-menu";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import { Button } from "@/src/components/ui/button";
import { Separator } from "@/src/components/ui/separator";

export default function NotificationBell() {
  const notifications = useNotifications((s) => s.notifications);
  const markAllRead = useNotifications((s) => s.markAllRead);
  const clear = useNotifications((s) => s.clear);

  const unread = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );
  const countLabel = unread > 99 ? "99+" : unread.toString();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="relative rounded-full p-2 outline-none transition hover:bg-gray-100 focus:ring-2 focus:ring-gray-300"
          aria-label="الإشعارات"
        >
          <Bell className="size-6" />
          {unread > 0 && (
            <span className="absolute -right-0.5 -top-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white shadow">
              {countLabel}
            </span>
          )}
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-[380px] p-0">
        <div className="p-3">
          <div className="mb-2 flex items-center justify-between">
            <DropdownMenuLabel className="p-0 text-base">
              الإشعارات
            </DropdownMenuLabel>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={markAllRead}
                disabled={unread === 0}
              >
                <CheckCheck className="mr-1 size-4" />
                تعليم الكل مقروء
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={clear}
                aria-label="حذف الكل"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>

          <Separator />
        </div>

        <ScrollArea className="max-h-[60vh] px-3 pb-3">
          <div className="flex flex-col gap-2">
            {notifications.length === 0 ? (
              <div className="py-10 text-center text-sm text-gray-500">
                لا توجد إشعارات
              </div>
            ) : (
              notifications.map((n) => (
                <NotificationItem
                  key={n.id}
                  notification={n}
                  markRead={markAllRead}
                />
              ))
            )}
          </div>
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
