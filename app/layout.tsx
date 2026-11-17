import type { Metadata, Viewport } from "next";
import AppShell from "@/components/AppShell";
import "./globals.css";


export const metadata: Metadata = {
  title: "Oxpedia",
  description: "Oxford College of Emory University 中国留学生测评平台",
};

export const viewport: Viewport = {
  themeColor: "#f7f7f2",
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        {/* 提前和数据库建立连接，减少首次请求的握手延迟 */}
        {supabaseUrl && <link rel="preconnect" href={supabaseUrl} crossOrigin="" />}
        {supabaseUrl && <link rel="dns-prefetch" href={supabaseUrl} />}
      </head>
      <body className="min-h-screen text-slate-900 antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
