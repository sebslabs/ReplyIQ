import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { AIWidget } from "@/components/shared/AIWidget";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "ReplyIQ | Premium AI Review Management",
  description: "Stop ignoring your customers. ReplyIQ monitors Google, Yelp, and Tripadvisor — and publishes AI replies in your brand voice. Hands-free.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <TooltipProvider>
          {children}
          <AIWidget />
          <Toaster position="bottom-right" />
        </TooltipProvider>
      </body>
    </html>
  );
}
