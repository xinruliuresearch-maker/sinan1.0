import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${APP_NAME} | AI 闭环饮食决策平台`,
  description: "面向胃肠健康、控糖与慢病管理场景的可解释 AI 饮食决策平台"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
