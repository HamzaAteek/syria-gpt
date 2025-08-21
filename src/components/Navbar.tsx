"use client";

import NotificationBell from "@/src/components/notifications/NotificationBell";

export default function Navbar() {
  return (
    <header className="p-4 shadow-md flex justify-between items-center">
      <div className="text-lg font-semibold">مشروعي</div>
      <div className="flex items-center gap-2">
        <NotificationBell />
      </div>
    </header>
  );
}
