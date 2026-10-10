import Link from "next/link";
import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tips Inquiry Desk",
  description: "Bilingual customer inquiry triage with human review",
};

export default function RootLayout({children}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="border-b p-4 text-sm flex gap-4">
          <Link href="/" className="hover:underline">Home</Link>
          <a href="/submit" className="hover:underline">Submit Inquiry</a>
          <Link href="/inquiries" className="hover:underline">Staff Inbox</Link>
</nav>
        {children}
        </body>
    </html>
  );
}
