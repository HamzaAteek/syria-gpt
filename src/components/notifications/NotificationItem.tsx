"use client";

import { timeAgo } from "@/src/lib/time";
import { ChevronLeft, Trash2 } from "lucide-react";
import type { Notification } from "@/.next/types/notification";
import { Button } from "@/src/components/ui/button";

type Props = {
  notification: Notification;
  markRead: (id: string) => void;
  remove: (id: string) => void;
};

export default function NotificationItem({
  notification,
  markRead,
  remove,
}: Props) {
  const { id, title, body, createdAt, read, href } = notification;

  const onClick = () => {
    if (!read) markRead(id);
  };

  return (
    <div
      className={`relative flex items-start justify-between rounded-xl border p-3 transition hover:bg-goldd dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-700`}
    >
      <button
        onClick={onClick}
        className="flex-1 flex items-start gap-3 text-left"
      >
        <span
          className={
            "mt-1 inline-block h-2.5 w-2.5 rounded-full " +
            (read ? "bg-gray-300" : "bg-blue-500")
          }
          aria-hidden
        />
        <div className="flex-1">
          <div className="mb-0.5 flex items-center justify-between">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              {title}
            </h4>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {timeAgo(createdAt)}
            </span>
          </div>
          {body && (
            <p className="text-sm text-gray-600 dark:text-gray-300">{body}</p>
          )}
        </div>
        {href && (
          <ChevronLeft className="mt-1 size-4 shrink-0 text-gray-400 dark:text-gray-500" />
        )}
      </button>

      {/* زر الحذف الفردي */}
      <Button
        size="icon"
        variant="ghost"
        className="ml-2 self-start shrink-0"
        onClick={() => remove(id)}
        aria-label="حذف الإشعار"
      >
        <Trash2 className="size-4 text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400" />
      </Button>
    </div>
  );
}
