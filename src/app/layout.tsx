// src/app/layout.tsx
import Navbar from "@/src/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "Notifications Demo",
  description: "US-042 Notifications UI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar">
      <body>
        <Navbar /> {/* لا مشكلة هنا */}
        {children}
      </body>
    </html>
  );
}
