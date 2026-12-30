import type { Metadata } from "next";
import "./globals.css";
import { CustomCursor } from "@/components/common/CustomCursor";
import { SiteMotion } from "@/components/common/SiteMotion";

const siteUrl = "https://view.dawsondx.top";
const title = "Dawson — 「Dawson聊AI提效」主理人 ｜ AI FDE";
const description =
  "Dawson，「Dawson聊AI提效」主理人。体验题印、Skill 指北和 Skill 深度体检，浏览 ima 效率工具知识库，了解 Office 教学与企业 AI 工作流定制。";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: siteUrl,
    siteName: "Dawson",
    title,
    description,
    images: [
      {
        url: "/seo/og.png",
        width: 1200,
        height: 630,
        alt: "Dawson — 「Dawson聊AI提效」主理人 / AI FDE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/seo/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <SiteMotion />
        <CustomCursor />
        {/*
          Cloudflare Web Analytics。以下为 Cloudflare 控制台「Manually add a site」
          给出的原始片段，逐字保留：type="module" 在 HTML 解析阶段加载，不依赖 hydration。
          静态导出会把它原样写进 out/index.html 的 body 末尾。
        */}
        <div
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `<!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "f6194082d20c498298da7b02b9dfff64"}'></script><!-- End Cloudflare Web Analytics -->`,
          }}
        />
      </body>
    </html>
  );
}
