/*
 * Julian Knight-Alvarez and Yassine Ouzzi | December 4, 2026
 * This is the root layout that wraps every page of the IMR Movies site.
 * It takes the page content as children.
 * It wraps the app in AuthProvider so every page knows who is logged in, and adds the Navbar and Footer.
 * It outputs the html and body tags with the navbar on top, the page in the middle and the footer at the bottom.
 */
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthProvider from "@/components/AuthProvider";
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
  title: "IMR Movies",
  description: "Browse the Internet Movies Rental Company catalog.",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* AuthProvider shares the logged-in user with every page */}
        <AuthProvider>
          {/* Keep the navbar and footer visible across all pages. */}
          <div className="flex min-h-screen flex-col bg-zinc-950 text-white">
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
};

export default RootLayout;
