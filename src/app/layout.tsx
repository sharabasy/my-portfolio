import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import AppProvider from "@/context/AppProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" });
export const instant = false;

const siteUrl = "https://abdelrahman-elsharabasy.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Abdelrahman El Sharabasy | Frontend Engineer",
  description:
    "Frontend Engineer specializing in React.js, Next.js and TypeScript. Based in Riyadh, available in Saudi Arabia and Egypt.",
  keywords: [
    "Abdelrahman El Sharabasy",
    "Frontend Engineer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Riyadh",
  ],
  authors: [{ name: "Abdelrahman El Sharabasy", url: siteUrl }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Abdelrahman El Sharabasy | Frontend Engineer",
    description:
      "React.js · Next.js · TypeScript — live production apps, realtime dashboards and platforms.",
    url: siteUrl,
    siteName: "Abdelrahman El Sharabasy",
    type: "profile",
    images: ["/images/profile.jpg"],
  },
};

// Structured data: tells Google this page is about a person,
// and links his profiles together in search.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdelrahman El Sharabasy",
  jobTitle: "Frontend Engineer",
  url: siteUrl,
  image: `${siteUrl}/images/profile.jpg`,
  email: "abdelrahmanelsharabasy00@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Riyadh",
    addressCountry: "SA",
  },
  sameAs: [
    "https://github.com/sharabasy",
    "https://www.linkedin.com/in/abdelrahman-el-sharabasy-91532a279",
    "https://x.com/__sharabasy",
  ],
  knowsAbout: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <AppProvider initialTheme={theme} initialLang={lang}>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
