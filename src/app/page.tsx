"use client";
import { useNotifications } from "@/src/lib/notifications-store";
import { Button } from "@/src/components/ui/button";
import { useThemeStore } from "@/src/lib/notifications-store";
export default function HomePage() {
  const addNotification = useNotifications((s) => s.add);
  const darkMode = useThemeStore((s) => s.darkMode);

  // دالة لإطلاق إشعار حسب النوع
  const notify = (
    type: "message" | "success" | "warning" | "system" | "update"
  ) => {
    const presets = {
      message: {
        title: "رسالة جديدة",
        body: "لديك رسالة واردة من الدعم.",
        category: "message" as const,
      },
      success: {
        title: "تم الحفظ",
        body: "تم حفظ التغييرات بنجاح.",
        category: "success" as const,
      },
      warning: {
        title: "تحذير أمني",
        body: "محاولة تسجيل دخول غير معتادة.",
        category: "warning" as const,
      },
      system: {
        title: "تحديث النظام",
        body: "سيتم إجراء صيانة ليلية اليوم.",
        category: "system" as const,
      },
      update: {
        title: "إصدار جديد",
        body: "تحديث 1.2.0 متاح الآن.",
        category: "update" as const,
      },
    };

    // إضافة الإشعار
    addNotification(presets[type]);
  };

  return (
    <div
      className={`min-h-screen p-6 transition-colors duration-300  ${
        darkMode ? "dark" : "light"
      }`}
    >
      <h1 className="text-2xl font-bold mb-4">تجربة الإشعارات (US-042)</h1>

      <div className="flex flex-wrap gap-2 mb-4">
        <Button onClick={() => notify("message")}>رسالة</Button>
        <Button onClick={() => notify("success")}>نجاح</Button>
        <Button onClick={() => notify("warning")}>تحذير</Button>
        <Button onClick={() => notify("system")}>نظام</Button>
        <Button onClick={() => notify("update")}>تحديث</Button>
      </div>

      <p>
        جرّب الضغط على الأزرار لإطلاق إشعارات. ستظهر في قائمة الجرس وتحدّث عداد
        الإشعارات غير المقروءة.
      </p>
    </div>
  );
}
