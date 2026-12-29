import type React from "react";
import type { Metadata } from "next/types";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { CommandMenuProvider } from "@/components/command-menu-provider";
import { ScrollToTop } from "@/components/scroll-to-top";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"] });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Arsana Labs | SaaS Development & Software Consulting",
  description:
    "We build custom SaaS products, provide software consulting services, and publish insightful content to help businesses grow.",
  metadataBase: new URL("https://arsanalabs.com"),
  openGraph: {
    images: [
      {
        url: "/og.jpeg",
        width: 1200,
        height: 630,
        alt: "Arsana Labs",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${poppins.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <CommandMenuProvider>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <ScrollToTop />
            </div>
          </CommandMenuProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
