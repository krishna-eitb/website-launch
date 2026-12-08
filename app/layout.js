
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Studio R — Architecture, Engineering & Construction",
  description:
    "Signature villas, private residences and landmark corporate offices.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-white font-body text-body antialiased">
        {children}
      </body>
    </html>
  );
}
