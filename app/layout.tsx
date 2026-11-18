import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { CategorySidebar } from "@/features/category/components/CategorySidebar";
import { CategoryTopNav } from "@/features/category/components/CategoryTopNav";
import { getCategoryTree } from "@/features/category/server/getCategoryTree";
import { SearchBar, SearchBarFallback } from "@/features/search/components/SearchBar";
import { ShellFrame } from "@/shared/ui/ShellFrame";
import { themeInitScript } from "@/shared/ui/ThemeToggle";
import "./globals.css";

// Pretendard: the typeface used by the MOZIP design system.
const pretendard = localFont({
  src: "../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "MOAI", template: "%s | MOAI" },
  description: "유튜브의 AI 무료 강의를 카테고리별로 모아 보는 곳",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const tree = await getCategoryTree();

  return (
    <html lang="ko" className={`${pretendard.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full font-sans">
        <ShellFrame
          topNav={<CategoryTopNav tree={tree} />}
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
