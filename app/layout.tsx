import "./globals.css";
import { Special_Elite } from "next/font/google";
import { ReactNode } from "react";
import Nav from "../components/Nav";

const grungeFont = Special_Elite({ subsets: ["latin"], weight: "400" });

export const metadata = {
  title: "CrateTour",
  description: "Grit • Vinyl • Basement Shows • Collect what matters",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${grungeFont.className} bg-[#111] text-gray-200 min-h-screen flex flex-col`}
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #111, #111 20px, #1a1a1a 20px, #1a1a1a 40px)",
        }}
      >
        {/* ✅ NAVIGATION */}
        <Nav />

        {/* ✅ MAIN CONTENT */}
        <main className="flex-1 p-8">{children}</main>

        {/* ✅ FOOTER */}
        <footer className="p-4 text-center text-gray-500 text-sm border-t border-gray-700 bg-black/60">
          Grit • Vinyl • Basement Shows • Collect what matters
        </footer>
      </body>
    </html>
  );
}
