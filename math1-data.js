/*
========================================
数学Ⅰ 学習動画データ

video      : Google Driveの動画共有URL
worksheet  : 予習問題PDFのURL
answer     : 解答PDFのURL
duration   : 動画の長さ
problems   : 対応する予習問題
formula    : KaTeXによる数式
thumbnail  : サムネイル画像（任意）
========================================
*/

const MATH1_UNITS = [

  /* ==================================
     01 数と式
  ================================== */

  {
    id: "numbers",
    title: "数と式",
    worksheet: "",
    answer: "",
    materialNote: "",
    lessons: []
  },

  /* ==================================
     02 集合と命題
  ================================== */

  {
    id: "sets",
    title: "集合と命題",
    worksheet: "",
    answer: "",
    materialNote: "",
    lessons: []
  },

  /* ==================================
     03 二次関数
  ================================== */

  {
    id: "quadratic",
    title: "二次関数",
    worksheet: "",
    answer: "",
    materialNote: "",
    lessons: []
  },

  /* ==================================
     04 図形と計量
  ================================== */

  {
    id: "trigonometry",
    title: "図形と計量",
    worksheet: "",
    answer: "",
    materialNote: "",
    lessons: []
  },

  /* ==================================
     05 データの分析
  ================================== */

  {
    id: "data-analysis",
    title: "データの分析",

    worksheet: "",
    answer: "",
    materialNote: "",

    lessons: [

      {
        title: "資料の整理",
        formula: String.raw`\bar{x}=\frac{1}{n}\sum_{i=1}^{n}x_i`,
        thumbnail: "",
        video: "https://drive.google.com/file/d/1fXurmSiDbm8ZmPBsnw572754XwfKPKjE/view?usp=drive_link",
        duration: "",
        problems: "",
        worksheet: "",
        answer: ""
      },

      {
        title: "分散と標準偏差",
        formula: String.raw`s^2=\frac{1}{n}\sum_{i=1}^{n}(x_i-\bar{x})^2`,
        thumbnail: "",
        video: "",
        duration: "",
        problems: "",
        worksheet: "",
        answer: ""
      },

      {
        title: "変量の変換",
        formula: String.raw`y=ax+b`,
        thumbnail: "",
        video: "",
        duration: "",
        problems: "",
        worksheet: "",
        answer: ""
      },

      {
        title: "共分散と相関係数",
        formula: String.raw`r=\frac{s_{xy}}{s_xs_y}`,
        thumbnail: "",
        video: "",
        duration: "",
        problems: "",
        worksheet: "",
        answer: ""
      },

      {
        title: "仮説検定の考え方",
        formula: String.raw`P(X\geqq k)`,
        thumbnail: "",
        video: "",
        duration: "",
        problems: "",
        worksheet: "",
        answer: ""
      }

    ]
  }

];