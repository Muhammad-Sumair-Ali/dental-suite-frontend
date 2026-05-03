import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "The Dental Suite | Dr. Nazish Butt — DHA Karachi",
  description: "Premium dental care & aesthetics by Dr. Nazish Butt (BDS). Located in DHA Phase 5, Karachi. Rated 5.0 ★ on Google.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
