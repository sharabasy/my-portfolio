import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import AppProvider from "@/context/AppProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" });
export const instant = false;

export const metadata: Metadata = {
  title: "Abdelrahman El Sharabasy | Frontend Engineer",
  description:
    "Frontend Engineer specializing in React.js, Next.js and TypeScript. Based in Riyadh, available in Saudi Arabia and Egypt.",
  openGraph: {
    title: "Abdelrahman El Sharabasy | Frontend Engineer",
    description:
      "React.js · Next.js · TypeScript — live production apps, realtime dashboards and platforms.",
    images: ["/images/profile.jpg"],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme")?.value === "light" ? "light" : "dark";
  const lang = cookieStore.get("lang")?.value === "ar" ? "ar" : "en";
  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={theme === "dark" ? "dark" : undefined}
      style={{ background: theme === "dark" ? "#0a0f1e" : "#f8fafc" }}
      suppressHydrationWarning
    >
      <body className={`${inter.variable} ${cairo.variable} antialiased`}>
        <AppProvider initialTheme={theme} initialLang={lang}>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}