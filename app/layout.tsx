import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DailyMood — твой год в настроении",
  description: "Личный дневник оценок, календарь и аналитика года.",
  icons: { icon: "./dailymood-avatar.webp", apple: "./dailymood-avatar.webp" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
