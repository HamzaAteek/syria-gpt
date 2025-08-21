"use client";

import { timeAgo } from "@/src/lib/time";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import type { Notification } from "@/.next/types/notification";

type Props = {
  notification: Notification;
  markRead: (id: string) => void; // نمرر الدالة من الأعلى
};

export default function NotificationItem({ notification, markRead }: Props) {
  const { id, title, body, createdAt, read, href } = notification;
  const router = useRouter();

  const onClick = () => {
    if (!read) markRead(id);
    if (href) router.push(href);
  };

  return (
    <button
      onClick={onClick}
      className={
        "w-full text-right rounded-xl border p-3 transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200 " +
        (read ? "opacity-75" : "bg-white")
      }
    >
      <div className="flex items-start gap-3">
        <span
          className={
            "mt-1 inline-block h-2.5 w-2.5 rounded-full " +
            (read ? "bg-gray-300" : "bg-blue-500")
          }
          aria-hidden
        />
        <div className="flex-1">
          <div className="mb-0.5 flex items-center justify-between">
            <h4 className="text-sm font-semibold">{title}</h4>
            <span className="text-xs text-gray-500">{timeAgo(createdAt)}</span>
          </div>
          {body && <p className="text-sm text-gray-600">{body}</p>}
        </div>
        {href && <ChevronLeft className="mt-1 size-4 shrink-0 text-gray-400" />}
      </div>
    </button>
  );
}
