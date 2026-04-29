import type { Metadata } from "next";
import { Baloo_2, Noto_Sans_SC } from "next/font/google";

import "./globals.css";

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-display",
});

const notoSansSc = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "泡泡尾巴 Pet Spa | 宠物洗护店",
  description:
    "泡泡尾巴 Pet Spa 提供宠物洗澡、美容修剪、护理 SPA 与安心寄养服务，打造温柔、洁净、有仪式感的宠物洗护体验。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${baloo.variable} ${notoSansSc.variable}`}>{children}</body>
    </html>
  );
}
