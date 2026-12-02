import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Any Support — Engineering Technical Support Dashboard",
  description:
    "Modern technical support dashboard with WhatsApp Business integration. Built with Next.js, React & TypeScript.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="h-full font-sans antialiased bg-[#f7f8fa] text-gray-900">
        {children}
      </body>
    </html>
  );
}
