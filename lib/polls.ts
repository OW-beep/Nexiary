// 投票（どっち派？）のデータ。集計サーバーは持たず、回答は本人のブラウザにだけ保存される。
// 結果は「みんなの意見」としてXで聞く形にしている（架空の集計率は表示しない）。
export interface Poll {
  id: string;
  question: string;
  options: [string, string];
  shareText: string;
}

export const polls: Poll[] = [
  {
    id: "lint-remover",
    question: "毛玉取り、あなたはどっち派？",
    options: ["100均で十分", "専用機を使っている"],
    shareText: "毛玉取り、100均派と専用機派、どっちが多いんだろう？",
  },
  {
    id: "humidifier",
    question: "冬の乾燥対策、どうしてる？",
    options: ["加湿器を使う", "特に対策していない"],
    shareText: "冬の乾燥対策、加湿器を使う人と使わない人、どっちが多いんだろう？",
  },
  {
    id: "standing-desk",
    question: "デスクワーク、座りっぱなし対策は？",
    options: ["立つ時間を作る", "座ったまま工夫する"],
    shareText: "座りっぱなし対策、立つ時間を作る派と座って工夫する派、どっちが多いんだろう？",
  },
];
