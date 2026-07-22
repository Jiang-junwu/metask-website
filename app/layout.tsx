import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "metask.ai";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const imageUrl = `${protocol}://${host}/og.png`;
  const title = "Metask｜Enterprise AI Work System";
  const description = "Metask 连接企业的数据、知识、流程、工具与人员，推动复杂业务任务从理解、规划到执行与优化形成完整闭环。";

  return {
    title,
    description,
    icons: {
      icon: "/metask-symbol-purple.png",
      shortcut: "/metask-symbol-purple.png",
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "zh_CN",
      images: [{ url: imageUrl, width: 1536, height: 910, alt: "Metask 企业工作的智能中枢" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [imageUrl] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
