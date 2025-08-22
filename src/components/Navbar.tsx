"use client";

import NotificationBell from "@/src/components/notifications/NotificationBell";
import { Button } from "@/src/components/ui/button";
import { Sun, Moon } from "lucide-react";
import { useThemeStore } from "@/src/lib/notifications-store";

export default function Navbar() {
  const darkMode = useThemeStore((s) => s.darkMode);
  const toggleDarkMode = useThemeStore((s) => s.toggle);
  return (
    <header
      className={`p-4 shadow-md flex justify-between items-center ${
        darkMode ? "dark" : "light"
      }`}
    >
      <div className="text-lg font-semibold">Syria gpt</div>
      {/* زر Toggle الوضع الليلي/النهاري */}
      <div className="flex justify-end mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={toggleDarkMode}
          className={`relative w-12 h-6 rounded-full p-0 transition-colors duration-300 ${
            darkMode ? "dark" : "light"
          }`}
        >
          {/* الكرة المتحركة */}
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 text-goldd bg-red-950  rounded-full shadow-md flex items-center justify-center text-xs font-bold transition-all duration-300 ${
              darkMode ? "translate-x-6 bg-red-700" : "translate-x-0"
            }`}
          >
            {darkMode ? "✓" : "✕"}
          </span>
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <NotificationBell />
      </div>
    </header>
  );
}
