import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LenisWrapper from "@/components/LenisWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "𝗜𝗠𝗔𝗣 — Institut des Métiers Appliqués Privé",
    description: 'Formations professionnelles en design graphique, développement web, comptabilité, bureautique, et plus. Apprenez, créez, innovez à IMAP.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} w-screen hide-scrollbar min-h-screen overflow-x-hidden h-auto ${geistMono.variable} antialiased`}
      >
        <LenisWrapper>
          {children}
        </LenisWrapper>
      </body>
    </html>
  );
}
