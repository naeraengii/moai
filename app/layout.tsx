import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { Suspense } from "react";
import { CategorySidebar } from "@/features/category/components/CategorySidebar";
import { getCategoryTree } from "@/features/category/server/getCategoryTree";
import { SearchBar, SearchBarFallback } from "@/features/search/components/SearchBar";
import { ShellFrame } from "@/shared/ui/ShellFrame";
import { themeInitScript } from "@/shared/ui/ThemeToggle";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "MOAI", template: "%s | MOAI" },
  description: "유튜브의 AI 무료 강의를 카테고리별로 모아 보는 곳",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const tree = await getCategoryTree();

  return (
    <html lang="ko" className={`${notoSansKr.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full font-sans">
        <ShellFrame
          sidebar={<CategorySidebar tree={tree} />}
          search={
            <Suspense fallback={<SearchBarFallback initialQuery="" />}>
              <SearchBar />
            </Suspense>
          }
        >
          {children}
        </ShellFrame>
      </body>
    </html>
  );
}
