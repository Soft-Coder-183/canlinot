import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "CanlıNote — AI çalışma kağıdı",
  description:
    "Ders materyallerini yükle, animasyonlu ve düzenlenebilir bir çalışma kağıdı al.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-white text-[#1c1b22]">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
