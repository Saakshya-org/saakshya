import PageTransition from "@/components/PageTransition";
declare module "next/font/google";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Saakshya",
  description: "Student Achievement & Engagement Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>{children}</body>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
  <PageTransition>
    {children}
  </PageTransition>
</body>
    </html>
  );
}
