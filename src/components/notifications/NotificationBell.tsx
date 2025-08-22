"use client";

import { useMemo, useState } from "react";
import { Bell, CheckCheck, Trash2 } from "lucide-react";
import { useNotifications } from "@/src/lib/notifications-store";
import NotificationItem from "./NotificationItem";
import { useThemeStore } from "@/src/lib/notifications-store";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
} from "@/src/components/ui/dropdown-menu";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import { Button } from "@/src/components/ui/button";
import { Separator } from "@/src/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function NotificationBell() {
  const notifications = useNotifications((s) => s.notifications);
  const markAllRead = useNotifications((s) => s.markAllRead);
  const markRead = useNotifications((s) => s.markRead);
  const remove = useNotifications((s) => s.remove);
  const clear = useNotifications((s) => s.clear);

  const unread = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );
  const countLabel = unread > 99 ? "99+" : unread.toString();

  const darkMode = useThemeStore((s) => s.darkMode);

  const [selected, setSelected] = useState<(typeof notifications)[0] | null>(
    null
  );

  return (
    <>
      <div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="relative text-[#B9A779] rounded-full p-2 outline-none transition hover:bg-primary focus:ring-2 focus:ring-gray-300"
              aria-label="الإشعارات"
            >
              <Bell className="size-6" />
              {unread > 0 && (
                <span className="absolute -right-0.5 -top-0.5 text-[#B9A779] inline-flex min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-boldshadow">
                  {countLabel}
                </span>
              )}
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-full sm:w-[380px] max-h-[80vh] p-0"
          >
            <div className={`p-3 bg-[#161616] text-[#B9A779]`}>
              <div className="mb-2 flex flex-row-reverse items-start sm:items-center justify-between gap-2">
                <DropdownMenuLabel className="p-0 text-base">
                  الإشعارات
                </DropdownMenuLabel>
                <div className={`flex items-center gap-2`}>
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
                    <Trash2 className="size-4 text-[#B9A779] hover:text-red-500 dark:hover:text-red-400" />
                  </Button>
                </div>
              </div>

              <Separator />
            </div>

            <ScrollArea className={` bg-[#161616] text-[#B9A779] px-3 pb-3`}>
              <div
                className={`flex flex-col gap-2 
                  `}
              >
                {notifications.length === 0 ? (
                  <div className="py-10 text-center text-sm">
                    لا توجد إشعارات
                  </div>
                ) : (
                  // notifications.map((n) => (
                  //   <NotificationItem
                  //     key={n.id}
                  //     notification={n}
                  //     markRead={(id) => {
                  //       markRead(id);
                  //       setSelected(n);
                  //     }}
                  //     remove={remove}
                  //   />
                  // ))
                  notifications.map((n) => (
                    <NotificationItem
                      key={n.id}
                      notification={n}
                      markRead={(id) => {
                        if (!n.read) markRead(id); // ضع فقط إذا كان غير مقروء
                        setSelected(n); // افتح النافذة دائمًا
                      }}
                      remove={remove}
                    />
                  ))
                )}
              </div>
            </ScrollArea>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* نافذة منبثقة */}
        <div>
          <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
            <DialogContent>
              {selected && (
                <>
                  <DialogHeader>
                    <DialogTitle>{selected.title}</DialogTitle>
                  </DialogHeader>
                  <div className="mt-2 text-sm text-[#B9A779]">
                    {selected.body}
                  </div>
                  <div className="mt-4 text-xs text-left text-[#B9A779]">
                    {new Date(selected.createdAt).toLocaleString("ar-EG")}
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </>
  );
}
