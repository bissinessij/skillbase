import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkillBase - SES企業のためのエンジニアデータベース",
  description: "エンジニアのスキル・稼働状況・収益を一画面で把握。SES企業の営業チーム向けデータベースツール。",
  openGraph: {
    title: "SkillBase - SES企業のためのエンジニアデータベース",
    description: "エンジニア情報、まだExcelで管理していませんか？スキル・稼働・収益を一元管理。",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
