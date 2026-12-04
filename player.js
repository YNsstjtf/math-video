
/* ========================================
   高校数学 学習動画
   共通ページ制御
======================================== */

"use strict";

/* ========================================
   科目設定
======================================== */

const COURSES = {

  math1: {
    title: "数学Ⅰ",
    english: "MATHEMATICS I",
    file: "data/math1.js"
  },

  math2: {
    title: "数学Ⅱ",
    english: "MATHEMATICS II",
    file: "data/math2.js"
  },

  math3: {
    title: "数学Ⅲ",
    english: "MATHEMATICS III",
    file: "data/math3.js"
  },

  mathA: {
    title: "数学A",
    english: "MATHEMATICS A",
    file: "data/mathA.js"
  },

  mathB: {
    title: "数学B",
    english: "MATHEMATICS B",
    file: "data/mathB.js"
  },

  mathC: {
    title: "数学C",
    english: "MATHEMATICS C",
    file: "data/mathC.js"
  }

};

/* ========================================
   DOM・状態管理
======================================== */

const tabs = document.getElementById("unit-tabs");
const content = document.getElementById("unit-content");
const dialog = document.getElementById("video-dialog");
const player = document.getElementById("video-player");

let units = [];
let currentUnit = null;
let lastVideoButton = null;

/* ========================================
   共通関数
======================================== */

function escapeHTML(value = "") {

  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

}

function safeURL(value) {

  if (!value || !String(value).trim()) return "";

  try {

    const url = new URL(value, location.href);

    if (
      url.protocol === "https:" ||
      url.protocol === "http:" ||
      url.protocol === "file:"
    ) {
      return url.href;
    }

  } catch {
    return "";
  }

  return "";

}

/* ========================================
   Google Drive URLの変換
======================================== */

function getDrivePreviewURL(value) {

  try {

    const url = new URL(value);

    if (url.hostname !== "drive.google.com") return "";

    const match = url.pathname.match(
      /\/file\/d\/([A-Za-z0-9_-]+)/
    );

    const id = match
      ? match[1]
      : url.searchParams.get("id");

    if (!id || !/^[A-Za-z0-9_-]+$/.test(id)) {
      return "";
    }

    const preview = new URL(
      `https://drive.google.com/file/d/${id}/preview`
    );

    const resourceKey = url.searchParams.get("resourcekey");

    if (resourceKey) {
      preview.searchParams.set("resourcekey", resourceKey);
    }

    return preview.href;

  } catch {
    return "";
  }

}

/* ========================================
   SVGアイコン
======================================== */

function fileIcon(size = 20) {

  return `
    <svg class="file-icon"
         width="${size}"
         height="${size}"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.5"
         aria-hidden="true">

      <path d="M5 2h9l5 5v15H5z"/>
      <path d="M14 2v6h5"/>
      <path d="M8 13h8M8 17h8"/>

    </svg>
  `;

}

const playIcon = `
  <span class="play-icon" aria-hidden="true">

    <svg width="16" height="16"
         viewBox="0 0 24 24"
         fill="currentColor">

      <path d="M8 5l13 7-13 7z"/>

    </svg>

  </span>
`;

/* ========================================
   公開状態の判定
======================================== */

function hasMaterials(item) {

  return Boolean(
    safeURL(item.worksheet) ||
    safeURL(item.answer)
  );

}

function isPublished(lesson) {

  return Boolean(
    safeURL(lesson.video) ||
    hasMaterials(lesson)
  );

}

function isUnitAvailable(unit) {

  return hasMaterials(unit) ||
    (unit.lessons || []).some(isPublished);

}

/* ========================================
   教材リンク
======================================== */

function materialLink(url, title, meta) {

  const href = safeURL(url);

  if (!href) return "";

  return `
    <a class="material-link"
       href="${escapeHTML(href)}"
       target="_blank"
       rel="noopener noreferrer">

      ${fileIcon(26)}

      <div class="material-info">

        <div class="material-title">
          ${escapeHTML(title)}
        </div>

        <div class="material-meta">
          ${escapeHTML(meta)}
        </div>

      </div>

      <span class="external-arrow">↗</span>

    </a>
  `;

}

function smallMaterialLink(url, title) {

  const href = safeURL(url);

  if (!href) return "";

  return `
    <a class="small-link"
       href="${escapeHTML(href)}"
       target="_blank"
       rel="noopener noreferrer">

      ${fileIcon(16)}

      <span>${escapeHTML(title)}</span>

      <span class="external-arrow">↗</span>

    </a>
  `;

}

/* ========================================
   単元共通教材の生成
======================================== */

function renderMaterials(unit) {

  const links = [

    materialLink(
      unit.worksheet,
      "予習問題",
      "単元共通教材"
    ),

    materialLink(
      unit.answer,
      "予習問題解説",
      "単元共通教材"
    )

  ].join("");

  if (!links) return "";

  return `
    <section class="materials">

      <h3>単元共通教材</h3>

      <p class="materials-description">
        ${escapeHTML(
          unit.materialNote ||
          "この単元の学習に使用する共通教材です。"
        )}
      </p>

      <div class="material-grid">
        ${links}
      </div>

    </section>
  `;

}

/* ========================================
   動画カードの生成
======================================== */

function renderLesson(lesson, index) {

  const ready = Boolean(safeURL(lesson.video));

  const number = String(
    lesson.number || index + 1
  ).padStart(2, "0");

  const individualMaterials = [

    smallMaterialLink(
      lesson.worksheet,
      "予習問題"
    ),

    smallMaterialLink(
      lesson.answer,
      "予習問題解説"
    )

  ].join("");

  const thumbnailURL = safeURL(lesson.thumbnail);

  const thumbnail = thumbnailURL
    ? `
      <span class="thumbnail has-image">

        <img
          class="thumbnail-image"
          src="${escapeHTML(thumbnailURL)}"
          alt=""
          loading="lazy">

        ${ready ? playIcon : ""}

      </span>
    `
    : `
      <span class="thumbnail">

        <span class="lesson-number">
          LESSON ${number}
        </span>

        <span class="formula"
              data-formula="${escapeHTML(lesson.formula || "")}">

          ${escapeHTML(
            lesson.formulaText ||
            lesson.title
          )}

        </span>

        ${ready
          ? playIcon
          : '<span class="pending-label">準備中</span>'}

      </span>
    `;

  return `
    <article class="lesson-card ${ready ? "ready" : ""}">

      <button
        class="lesson-open"
        data-lesson-index="${index}"
        aria-label="${escapeHTML(lesson.title)}：${ready ? "動画を見る" : "準備中"}"
        ${ready ? "" : "disabled"}>

        ${thumbnail}

        <span class="lesson-body">

          <span class="lesson-title">
            ${escapeHTML(lesson.title)}
          </span>

          <span class="lesson-meta">

            <span>
              ${escapeHTML(
                lesson.duration
                  ? "◷ " + lesson.duration
                  : "学習動画"
              )}
            </span>

            ${ready
              ? '<span class="lesson-watch">動画を見る ↗</span>'
              : '<span class="lesson-pending">準備中</span>'}

          </span>

          ${lesson.problems
            ? `
              <span class="problem-range">
                対応する予習問題：
                ${escapeHTML(lesson.problems)}
              </span>
            `
            : ""}

        </span>

      </button>

      ${individualMaterials
        ? `
          <div class="lesson-materials">
            ${individualMaterials}
          </div>
        `
        : ""}

    </article>
  `;

}

/* ========================================
   KaTeXによる数式描画
======================================== */

function renderFormulas() {

  if (typeof katex === "undefined") return;

  content.querySelectorAll("[data-formula]")
    .forEach(element => {

      const formula = element.dataset.formula;

      if (!formula) return;

      const fallback = element.textContent;

      try {

        katex.render(formula, element, {
          displayMode: true,
          throwOnError: true,
          trust: false
        });

        // 数式がカード幅を超える場合は縮小する

        const math = element.querySelector(".katex");

        if (math && math.scrollWidth > element.clientWidth) {

          const ratio =
            element.clientWidth / math.scrollWidth;

          math.style.fontSize = `${ratio * 0.96}em`;

        }

      } catch (error) {

        element.textContent = fallback;

        console.warn("数式描画エラー", formula, error);

      }

    });

}

/* ========================================
   準備中の表示
======================================== */

function renderEmptyState() {

  return `
    <div class="empty-state">

      <h3>現在準備中です</h3>

      <p>学習動画や教材は順次追加予定です。</p>

    </div>
  `;

}

/* ========================================
   単元タブ
======================================== */

function renderTabs() {

  tabs.innerHTML = units.map(unit => `

    <button
      class="tab ${isUnitAvailable(unit) ? "" : "unavailable"}"
      data-unit="${escapeHTML(unit.id)}">

      ${escapeHTML(unit.title)}

    </button>

  `).join("");

  tabs.querySelectorAll(".tab").forEach(tab => {

    tab.addEventListener("click", () => {

      const id = tab.dataset.unit;

      if (location.hash === "#" + id) {

        renderUnit(id);

      } else {

        location.hash = id;

      }

    });

  });

}

/* ========================================
   単元の描画
======================================== */

function renderUnit(unitId) {

  const unit =
    units.find(item => item.id === unitId) ||
    units.find(isUnitAvailable) ||
    units[0];

  if (!unit) {

    content.innerHTML = renderEmptyState();
    return;

  }

  currentUnit = unit;

  tabs.querySelectorAll(".tab").forEach(tab => {

    const selected = tab.dataset.unit === unit.id;

    tab.classList.toggle("active", selected);

    if (selected) {

      tab.setAttribute("aria-current", "true");

    } else {

      tab.removeAttribute("aria-current");

    }

  });

  const lessons = unit.lessons || [];

  const readyCount = lessons.filter(
    lesson => Boolean(safeURL(lesson.video))
  ).length;

  content.innerHTML = `

    <div class="section-head">

      <h2>${escapeHTML(unit.title)}</h2>

      <span class="count">
        ${lessons.length
          ? `${readyCount} / ${lessons.length} 公開中`
          : "COMING SOON"}
      </span>

    </div>

    ${renderMaterials(unit)}

    ${lessons.length
      ? `
        <div class="lesson-heading">

          <h3>学習動画</h3>

          <span class="count">
            ${lessons.length} LESSONS
          </span>

        </div>

        <div class="lesson-grid">

          ${lessons.map(renderLesson).join("")}

        </div>
      `
      : hasMaterials(unit)
        ? ""
        : renderEmptyState()
    }

  `;

  renderFormulas();

  content.querySelectorAll(".lesson-open")
    .forEach(button => {

      button.addEventListener("click", () => {

        lastVideoButton = button;

        const index = Number(
          button.dataset.lessonIndex
        );

        openVideo(lessons[index]);

      });

    });

}

/* ========================================
   動画再生
======================================== */

function dialogLink(url, title) {

  const href = safeURL(url);

  if (!href) return "";

  return `
    <a class="dialog-link"
       href="${escapeHTML(href)}"
       target="_blank"
       rel="noopener noreferrer">

      ${escapeHTML(title)} ↗

    </a>
  `;

}

function openVideo(lesson) {

  if (!lesson || !lesson.video) return;

  const previewURL = getDrivePreviewURL(lesson.video);
  const directURL = safeURL(lesson.video);

  if (!directURL) return;

  if (
    !previewURL ||
    typeof dialog.showModal !== "function"
  ) {

    window.open(
      directURL,
      "_blank",
      "noopener,noreferrer"
    );

    return;

  }

  document.getElementById("dialog-title").textContent =
    lesson.title;

  player.title = lesson.title;
  player.src = previewURL;

  document.getElementById("dialog-links").innerHTML = [

    dialogLink(
      lesson.video,
      "Google Driveで直接開く"
    ),

    dialogLink(
      lesson.worksheet,
      "予習問題"
    ),

    dialogLink(
      lesson.answer,
      "予習問題解説"
    ),

    dialogLink(
      currentUnit.worksheet,
      "単元共通の予習問題"
    ),

    dialogLink(
      currentUnit.answer,
      "単元共通の予習問題解説"
    )

  ].join("");

  dialog.showModal();

  document.body.style.overflow = "hidden";

}

/* ========================================
   ポップアップを閉じる
======================================== */

document.getElementById("close-dialog")
  .addEventListener("click", () => {

    dialog.close();

  });

dialog.addEventListener("click", event => {

  const rect = dialog.getBoundingClientRect();

  if (
    event.target === dialog &&
    (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
  ) {

    dialog.close();

  }

});

dialog.addEventListener("close", () => {

  player.removeAttribute("src");

  document.body.style.overflow = "";

  if (lastVideoButton) {
    lastVideoButton.focus();
  }

});

/* ========================================
   URLによる単元指定
======================================== */

function loadUnitFromHash() {

  renderUnit(location.hash.slice(1));

}

window.addEventListener("hashchange", loadUnitFromHash);

/* ========================================
   科目データの読み込み
======================================== */

function loadCourseData(file) {

  return new Promise((resolve, reject) => {

    delete window.COURSE_DATA;

    const script = document.createElement("script");

    script.src = file;

    script.onload = () => {

      const data = window.COURSE_DATA;

      if (
        data &&
        Array.isArray(data.units)
      ) {

        resolve(data);

      } else {

        reject(
          new Error("科目データの形式が正しくありません。")
        );

      }

    };

    script.onerror = () => {

      reject(
        new Error("科目データファイルが見つかりません。")
      );

    };

    document.head.appendChild(script);

  });

}

/* ========================================
   初期化
======================================== */

async function initialize() {

  const params = new URLSearchParams(location.search);

  const courseId = params.get("course") || "math1";

  if (
    !Object.prototype.hasOwnProperty.call(
      COURSES, courseId
    )
  ) {

    content.textContent = "指定された科目が見つかりません。";
    return;

  }

  const course = COURSES[courseId];

  document.title =
    course.title + " | 高校数学 学習動画";

  document.getElementById("course-title").textContent =
    course.title;

  document.getElementById("course-en").textContent =
    course.english;

  try {

    const data = await loadCourseData(course.file);

    if (data.id !== courseId) {
      throw new Error("科目データが一致していません。");
    }

    units = data.units;

    renderTabs();
    loadUnitFromHash();

  } catch (error) {

    content.innerHTML = `

      <div class="empty-state">

        <h3>教材データを読み込めませんでした。</h3>

        <p>${escapeHTML(error.message)}</p>

        <p>読み込み先：${escapeHTML(course.file)}</p>

      </div>

    `;

    console.error(error);

  }

}

initialize();
