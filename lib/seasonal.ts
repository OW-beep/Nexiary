// 季節の特集棚。月ごとに「いまの困りごと」と記事4本を出す。
// ラベルは棚の見出し用の短い呼び名（記事タイトルそのものではない）。
export interface SeasonalItem {
  label: string;
  href: string;
}

export interface SeasonalShelfData {
  title: string;
  description: string;
  items: SeasonalItem[];
}

// index 0 = 1月
export const seasonalShelves: SeasonalShelfData[] = [
  {
    title: "真冬の乾燥と静電気",
    description: "空気がいちばん乾く季節。デスクと玄関の小さな困りごとを先回りで。",
    items: [
      { label: "静電気除去キーホルダー", href: "/posts/static-electricity-keychain-guide" },
      { label: "卓上加湿器のレビュー", href: "/posts/desktop-usb-humidifier-review" },
      { label: "加湿器のお手入れ", href: "/posts/humidifier-cleaning-guide" },
      { label: "冬のデスク周りガジェット", href: "/posts/winter-desk-warm-gadgets-2026" },
    ],
  },
  {
    title: "花粉と空気の備え",
    description: "花粉が飛び始める前に、空気と身の回りを整えておく月。",
    items: [
      { label: "光触媒の空気清浄機", href: "/posts/fujico-photocatalyst-air-purifier-guide" },
      { label: "メガネのくもり止め", href: "/posts/glasses-antifog-guide" },
      { label: "卓上加湿器のレビュー", href: "/posts/desktop-usb-humidifier-review" },
      { label: "静電気除去キーホルダー", href: "/posts/static-electricity-keychain-guide" },
    ],
  },
  {
    title: "新生活の片付け",
    description: "引っ越しと衣替えの季節。眠っている物から手放していく。",
    items: [
      { label: "古いPCの無料回収", href: "/posts/relet-japan-pc-collection-guide" },
      { label: "写真の整理とバックアップ", href: "/posts/photo-backup-organize-guide" },
      { label: "冷凍庫レンタルという選択", href: "/posts/freezer-rental-guide" },
      { label: "洗濯槽クリーナーの選び方", href: "/posts/washing-machine-tub-cleaner-guide" },
    ],
  },
  {
    title: "新年度のデスク環境",
    description: "働く場所を整え直す月。腰と回線と明るさから。",
    items: [
      { label: "ガス圧式スタンディングデスク", href: "/posts/gas-lift-standing-desk-review" },
      { label: "Wi-Fiルーターの選び方", href: "/posts/wifi-router-buying-guide-2026" },
      { label: "USBデスクライトの設置", href: "/posts/usb-desk-light-setup-guide" },
      { label: "透明デスクマットのレビュー", href: "/posts/transparent-desk-mat-review" },
    ],
  },
  {
    title: "梅雨の前のカビ対策",
    description: "湿気が来る前に、水まわりのカビを「生やさない」側へ。",
    items: [
      { label: "お風呂の防カビくん煙剤", href: "/posts/bath-mold-prevention-guide" },
      { label: "洗濯槽クリーナーの選び方", href: "/posts/washing-machine-tub-cleaner-guide" },
      { label: "換気扇の貼るだけフィルター", href: "/posts/range-hood-filter-guide" },
      { label: "鏡のウロコ取り", href: "/posts/mirror-scale-remover-guide" },
    ],
  },
  {
    title: "梅雨の湿気とカビ",
    description: "雨の季節の水まわり点検。気づいたら生えている、の前に。",
    items: [
      { label: "お風呂の防カビくん煙剤", href: "/posts/bath-mold-prevention-guide" },
      { label: "鏡のウロコ取り", href: "/posts/mirror-scale-remover-guide" },
      { label: "洗濯槽クリーナーの選び方", href: "/posts/washing-machine-tub-cleaner-guide" },
      { label: "加湿器のお手入れ", href: "/posts/humidifier-cleaning-guide" },
    ],
  },
  {
    title: "暑さと夏の夜",
    description: "首元を冷やして、冷凍庫を確保して、夜は映画を大きく。",
    items: [
      { label: "ネックファンのレビュー", href: "/posts/neck-fan-cooling-plate-reviews" },
      { label: "ソーラーパネルの選び方", href: "/posts/solar-panel-buying-guide" },
      { label: "冷凍庫レンタルという選択", href: "/posts/freezer-rental-guide" },
      { label: "Fire TV Stickのレビュー", href: "/posts/fire-tv-stick-review" },
    ],
  },
  {
    title: "台風と防災の備え",
    description: "停電と断水に備える月。電源と通信と食料の置き場所を確認。",
    items: [
      { label: "ソーラーパネルの選び方", href: "/posts/solar-panel-buying-guide" },
      { label: "ソーラーパネルの実測ガイド", href: "/posts/jackery-solar-panel-output-guide" },
      { label: "膨らんだバッテリーの捨て方", href: "/posts/mobile-battery-swelling-disposal-guide" },
      { label: "月額なしのポケットWiFi", href: "/posts/premium-charge-wifi-guide" },
    ],
  },
  {
    title: "衣替えと防災月間",
    description: "ニットを出す前に毛玉を落として、防災の棚も見直す。",
    items: [
      { label: "電動毛玉取りの選び方", href: "/posts/electric-lint-remover-guide" },
      { label: "写真の整理とバックアップ", href: "/posts/photo-backup-organize-guide" },
      { label: "ソーラーパネルの選び方", href: "/posts/solar-panel-buying-guide" },
      { label: "冷凍庫レンタルという選択", href: "/posts/freezer-rental-guide" },
    ],
  },
  {
    title: "衣替えと乾燥のはじまり",
    description: "毛玉ケアと加湿の準備。空気が乾き始める合図の月。",
    items: [
      { label: "電動毛玉取りの選び方", href: "/posts/electric-lint-remover-guide" },
      { label: "加湿器のお手入れ", href: "/posts/humidifier-cleaning-guide" },
      { label: "卓上加湿器のレビュー", href: "/posts/desktop-usb-humidifier-review" },
      { label: "メガネのくもり止め", href: "/posts/glasses-antifog-guide" },
    ],
  },
  {
    title: "冬支度",
    description: "結露と静電気と足元の冷え。本格的な冬の前に揃えておく。",
    items: [
      { label: "冬のデスク周りガジェット", href: "/posts/winter-desk-warm-gadgets-2026" },
      { label: "結露吸水テープ", href: "/posts/window-condensation-tape-guide" },
      { label: "静電気除去キーホルダー", href: "/posts/static-electricity-keychain-guide" },
      { label: "C60スマートウォッチのレビュー", href: "/posts/c60-smartwatch-review" },
    ],
  },
  {
    title: "大掃除と結露",
    description: "一年の汚れを落とす月。水まわりと窓から順番に。",
    items: [
      { label: "結露吸水テープ", href: "/posts/window-condensation-tape-guide" },
      { label: "換気扇の貼るだけフィルター", href: "/posts/range-hood-filter-guide" },
      { label: "洗濯槽クリーナーの選び方", href: "/posts/washing-machine-tub-cleaner-guide" },
      { label: "鏡のウロコ取り", href: "/posts/mirror-scale-remover-guide" },
    ],
  },
];
