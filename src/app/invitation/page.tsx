import { InvitationCover } from "@/components/invitation/InvitationCover";
import { InvitationGreeting } from "@/components/invitation/InvitationGreeting";
import { InvitationGallery } from "@/components/invitation/InvitationGallery";
import { InvitationFusen } from "@/components/invitation/InvitationFusen";
import { InvitationEventInfo } from "@/components/invitation/InvitationEventInfo";
import { InvitationRsvp } from "@/components/invitation/InvitationRsvp";
import { InvitationDebugMenu } from "@/components/invitation/InvitationDebugMenu";
import { Suspense } from "react";

export default function InvitationPage() {
  return (
    <div className="min-h-screen bg-[var(--color-cream)]">
      <main className="w-full">
        {/* 1. 表紙 */}
        <InvitationCover />

        {/* 2. 挨拶 */}
        <InvitationGreeting />

        {/* 新郎新婦フォトギャラリー */}
        <InvitationGallery />

        {/* 3. 個別付箋 (クエリパラメータ role に応じて表示 - クライアント側で解決するためSuspenseでラップ) */}
        <Suspense fallback={<div className="py-12 text-center text-xs opacity-50 font-mincho">Loading...</div>}>
          <InvitationFusen />
        </Suspense>

        {/* 4. 開催概要 & アクセス */}
        <InvitationEventInfo />

        {/* 5. RSVP（出欠フォーム） */}
        <InvitationRsvp />
      </main>

      {/* フッター / テスト・動作確認用エリア */}
      <footer className="py-12 bg-[var(--color-beige-light)] border-t border-[var(--color-border-light)] text-center font-mincho">
        <p className="text-xs text-[var(--color-text-light)]">
          © 2026 Naoto & Yui. All Rights Reserved.
        </p>

        {/* 管理者・動作確認用のパラメータ切り替えメニュー */}
        <Suspense fallback={null}>
          <InvitationDebugMenu />
        </Suspense>
      </footer>
    </div>
  );
}
