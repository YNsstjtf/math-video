/*
========================================
数学Ⅲ 学習動画データ

video      : Google Driveの動画共有URL
worksheet  : 予習問題PDFのURL
answer     : 解答PDFのURL
duration   : 動画の長さ（例：12:35）
problems   : 対応する予習問題（例：問1・問2）
formula    : サムネイルに表示する文字・数式
thumbnail  : サムネイル画像のURL（任意）

不要な項目は "" のままでよい。
========================================
*/

const MATH3_UNITS = [

  /* ==================================
     01 数列の極限
  ================================== */

  {
    id: "sequence",
    title: "数列の極限",

    // 単元全体に対応する教材

    worksheet: "",
    answer: "",

    materialNote:
      "以下の予習問題は，全6回の学習動画に対応しています。",

    lessons: [

      {
        title: "数列の収束・発散",
        formula: "limₙ→∞ aₙ",
        thumbnail: "",
        video: "",
        duration: "",
        problems: "",
        worksheet: "",
        answer: ""
      },

      {
        title: "数列の極限の性質",
        formula: "limₙ→∞ (aₙ + bₙ)",
        thumbnail: "",
        video: "",
        duration: "",
        problems: "",
        worksheet: "",
        answer: ""
      },

      {
        title: "はさみうちの原理",
        formula: "aₙ ≤ cₙ ≤ bₙ",
        thumbnail: "",
        video: "",
        duration: "",
        problems: "",
        worksheet: "",
        answer: ""
      },

      {
        title: "無限等比数列",
        formula: "limₙ→∞ rⁿ",
        thumbnail: "",
        video: "",
        duration: "",
        problems: "",
        worksheet: "",
        answer: ""
      },

      {
        title: "無限級数①",
        formula: "a₁ + a₂ + a₃ + ⋯",
        thumbnail: "",
        video: "",
        duration: "",
        problems: "",
        worksheet: "",
        answer: ""
      },

      {
        title: "無限級数②",
        formula: "S = a / (1 − r)",
        thumbnail: "",
        video: "",
        duration: "",
        problems: "",
        worksheet: "",
        answer: ""
      }

    ]
  },

  /* ==================================
     02 関数
  ================================== */

  {
    id: "function",
    title: "関数",
    worksheet: "",
    answer: "",
    materialNote: "",
    lessons: []
  },

  /* ==================================
     03 関数の極限
  ================================== */

  {
    id: "function-limit",
    title: "関数の極限",
    worksheet: "",
    answer: "",
    materialNote: "",
    lessons: []
  },

  /* ==================================
     04 微分法
  ================================== */

  {
    id: "differentiation",
    title: "微分法",
    worksheet: "",
    answer: "",
    materialNote: "",
    lessons: []
  },

  /* ==================================
     05 積分法
  ================================== */

  {
    id: "integration",
    title: "積分法",
    worksheet: "",
    answer: "",
    materialNote: "",
    lessons: []
  }

];