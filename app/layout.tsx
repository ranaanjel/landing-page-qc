import type { Metadata } from "next";
import { Geist, Geist_Mono, DM_Sans  } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const dmSans = DM_Sans({
  weight:["300", "400", "500","600","700"],
  variable : "--font-dm-sans",
  subsets : ["latin"]
})

export const metadata: Metadata = {
  title: "Quickrats Services",
  description: "Quikcrats Services, providing all in one vendor solution to restaurants",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
