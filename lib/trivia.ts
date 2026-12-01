// 「今日の雑学」のデータ。記事で扱った確かな知識だけを短く切り出したもの。
// 日付で決定的にローテーションする（同じ日は全員同じ雑学）。
export interface TriviaItem {
  text: string;
  articleTitle: string;
  href: string;
}

export const triviaItems: TriviaItem[] = [
  {
    text: "静電気の「バチッ」は、気温20℃以下・湿度40%以下で起きやすくなります。冬の玄関が怖いのは、気のせいではなく条件がそろっているからです。",
    articleTitle: "静電気除去キーホルダーの使い方",
    href: "/posts/static-electricity-keychain-guide",
  },
  {
    text: "窓の結露は、室内の水蒸気が冷えたガラスに触れて水に戻る現象。放っておくと窓枠や壁紙のカビの原因になります。",
    articleTitle: "結露吸水テープの使い方",
    href: "/posts/window-condensation-tape-guide",
  },
  {
    text: "洗濯物に付く黒いカスの正体は、洗濯槽の裏側ではがれ落ちたカビ。表側は洗われても、裏側には洗剤カスと湿気が残り続けます。",
    articleTitle: "洗濯槽クリーナーの選び方",
    href: "/posts/washing-machine-tub-cleaner-guide",
  },
  {
    text: "お風呂の防カビは「生えたカビを落とす」のではなく「原因菌を除菌して生やさない」という発想。煙タイプは天井や換気扇の裏まで届きます。",
    articleTitle: "お風呂の防カビくん煙剤ガイド",
    href: "/posts/bath-mold-prevention-guide",
  },
  {
    text: "鏡のウロコの正体は、水道水のミネラル分が固まったもの。洗剤では落ちにくいので、研磨シートで薄く削り落とすのが確実です。",
    articleTitle: "鏡のウロコ取りガイド",
    href: "/posts/mirror-scale-remover-guide",
  },
  {
    text: "メガネの曇りは、レンズの表面で起きる小さな結露。曇り止めジェルはレンズに被膜を作って、水滴が広がるように変える仕組みです。",
    articleTitle: "メガネのくもり止めガイド",
    href: "/posts/glasses-antifog-guide",
  },
  {
    text: "毛玉は、繊維同士の摩擦で表面の毛が絡まってできます。電動毛玉取りは強く押し付けず、平らな場所で軽く当てるのが生地を傷めないコツです。",
    articleTitle: "電動毛玉取りの選び方",
    href: "/posts/electric-lint-remover-guide",
  },
  {
    text: "換気扇の貼るだけフィルターは、汚れると「交換お知らせサイン」が浮き出るものがあります。交換の目安は約1ヶ月です。",
    articleTitle: "レンジフードフィルターガイド",
    href: "/posts/range-hood-filter-guide",
  },
  {
    text: "家庭で使わなくなったパソコンは、国の認定を受けた事業者に無料で回収してもらえる制度があります。捨てる前に確認する価値ありです。",
    articleTitle: "古いPCの無料回収ガイド",
    href: "/posts/relet-japan-pc-collection-guide",
  },
  {
    text: "マウスの裏の「ソール（マウスフィート）」は消耗品。摩耗すると滑りが悪くなるので、貼り替えるだけで操作感が戻ることがあります。",
    articleTitle: "マウスソールの貼り替えガイド",
    href: "/posts/gaming-mouse-sole-replacement-guide",
  },
  {
    text: "Apple Pencilのペン先は消耗品です。摩耗して短くなると描き味や反応が変わるため、紙フィルム派ほど交換サイクルが早くなります。",
    articleTitle: "Apple Pencilペン先の比較",
    href: "/posts/apple-pencil-nib-comparison-guide",
  },
  {
    text: "コントローラーのスティックが勝手に動く「ドリフト」は、接点の摩耗やホコリが原因のことが多く、買い替えの前に試せる対処があります。",
    articleTitle: "コントローラーのドリフト対処法",
    href: "/posts/controller-stick-drift-fix-guide",
  },
  {
    text: "Fire TVのリモコンをなくしても、スマホアプリがそのままリモコン代わりになります。家族分を入れておくと「予備」として使えます。",
    articleTitle: "Fire TVのリモコンをなくしたときの対処法",
    href: "/posts/fire-tv-remote-lost-guide",
  },
  {
    text: "膨らんだモバイルバッテリーは、内部でガスが発生しているサイン。使用を止めて、自治体やJBRCなどの回収ルートで処分するのが安全です。",
    articleTitle: "膨らんだモバイルバッテリーの捨て方",
    href: "/posts/mobile-battery-swelling-disposal-guide",
  },
  {
    text: "加湿器から出る白い粉は、水道水に含まれるミネラル分が乾いたもの。気になる場合は、タンクやフィルターのお手入れで軽減できます。",
    articleTitle: "加湿器のお手入れ・買い替えガイド",
    href: "/posts/humidifier-cleaning-guide",
  },
  {
    text: "写真のバックアップは「3-2-1ルール」が目安。3部持ち、2種類の媒体に分け、1つは別の場所へ。自動アップロードをONにするだけで大半は完了します。",
    articleTitle: "写真の整理とバックアップガイド",
    href: "/posts/photo-backup-organize-guide",
  },
  {
    text: "Wi-Fi 7の速さの鍵は6GHz帯。ただし、ルーターと端末の両方が対応していないと、その帯域は使えません。",
    articleTitle: "Wi-Fiルーターの選び方2026",
    href: "/posts/wifi-router-buying-guide-2026",
  },
  {
    text: "ポケットWiFiには、月額契約ではなく「買い切り＋使う分だけチャージ」型もあります。使わない月の料金がゼロなのが特徴です。",
    articleTitle: "月額なしの買い切りポケットWiFi",
    href: "/posts/premium-charge-wifi-guide",
  },
];
