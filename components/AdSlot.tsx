// AdSense審査通過後、NEXT_PUBLIC_ADSENSE_CLIENT / スロットIDを.envに設定すると表示される。
// 審査前・未設定時は何も描画しない（空枠でレイアウト崩れを起こさないようにするため）
export default function AdSlot({ slot, format = "auto" }: { slot: string; format?: string }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  // クライアントIDか広告ユニットIDのどちらかが未設定なら何も出さない（ダミーIDで配信して無効リクエストになるのを防ぐ）
  if (!client || !slot) return null;

  return (
    // 広告読み込みで本文が押し下げられないよう、高さを先に予約する（CLS対策）
    <div className="not-prose my-8 flex min-h-[280px] items-center justify-center">
      <ins
        className="adsbygoogle"
        style={{ display: "block", width: "100%", minHeight: 250 }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: "(adsbygoogle = window.adsbygoogle || []).push({});",
        }}
      />
    </div>
  );
}
