import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ThePuffer",
  description: "Smart solutions for government, IT companies, and industrial factories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
