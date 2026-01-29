import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Professional Rewrite Agent",
  description:
    "Convert rough email drafts into polished, professional messaging."
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
