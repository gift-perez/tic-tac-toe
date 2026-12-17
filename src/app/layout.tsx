import type { Metadata, Viewport } from "next";
import { Grandstander } from "next/font/google";
import "./globals.css";

const grandstander = Grandstander({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tic-Tac-Toe",
  description:
    "Fairy against butterfly, two players, nine blossoms. Land on three in a row to win.",
};

export const viewport: Viewport = {
  themeColor: "#2a7349",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grandstander.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
