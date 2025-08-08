import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "متجرنا الأسطوري",
  description: "بناء متجر إلكتروني قوي واحترافي",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={inter.className}>
        {/* سنضيف Navbar جديد لاحقاً */}
        {children}
      </body>
    </html>
  );
}