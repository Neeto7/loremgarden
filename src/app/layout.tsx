import type { Metadata } from "next";
import { Lora } from 'next/font/google';
import "./globals.css";

const loraBody = Lora({ 
  subsets: ['latin'], 
  weight: ['400', '500'],
  style: ['normal'],
  variable: '--font-lora-body', 
});

const loraHeading = Lora({
  subsets: ['latin'],
  weight: ['600'], 
  style: ['italic'], 
  variable: '--font-lora-heading', 
});

export const metadata: Metadata = {
  title: "LoremGarden",
  description: "Generated b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${loraBody.variable} ${loraHeading.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
