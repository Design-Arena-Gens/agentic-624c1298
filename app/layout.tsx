import "@/app/globals.css";
import { type Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Poppins } from "next/font/google";
import clsx from "clsx";

const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-arabic"
});

const latinFont = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-latin"
});

export const metadata: Metadata = {
  title: "شروع کنیم؟ | Let's Begin",
  description:
    "یک فضای تعاملی برای آغاز پروژه‌ها، تنظیم اهداف و دنبال کردن پیشرفت به صورت زنده."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={clsx(arabicFont.variable, latinFont.variable)}
    >
      <body>{children}</body>
    </html>
  );
}
