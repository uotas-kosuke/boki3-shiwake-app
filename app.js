const STORAGE_KEY = "boki3-shiwake-bookmarks";

const accountGroups = {
  資産: [
    "現金",
    "小口現金",
    "当座預金",
    "普通預金",
    "定期預金",
    "受取手形",
    "電子記録債権",
    "売掛金",
    "クレジット売掛金",
    "貸付金",
    "立替金",
    "仮払金",
    "未収入金",
    "前払金",
    "前払費用",
    "繰越商品",
    "貯蔵品",
    "備品",
    "車両運搬具",
    "建物",
    "土地",
    "差入保証金",
    "仮払消費税",
    "減価償却累計額",
    "貸倒引当金"
  ],
  負債: [
    "買掛金",
    "支払手形",
    "電子記録債務",
    "借入金",
    "未払金",
    "未払費用",
    "前受金",
    "預り金",
    "仮受金",
    "未払消費税",
    "仮受消費税"
  ],
  純資産: ["資本金", "繰越利益剰余金"],
  費用: [
    "仕入",
    "給料",
    "法定福利費",
    "旅費交通費",
    "通信費",
    "広告宣伝費",
    "支払家賃",
    "保険料",
    "水道光熱費",
    "消耗品費",
    "租税公課",
    "支払手数料",
    "発送費",
    "修繕費",
    "支払利息",
    "雑損",
    "減価償却費",
    "貸倒損失",
    "貸倒引当金繰入",
    "固定資産売却損",
    "法人税等"
  ],
  収益: [
    "売上",
    "受取手数料",
    "受取利息",
    "雑益",
    "固定資産売却益",
    "貸倒引当金戻入",
    "償却債権取立益"
  ]
};

const accountTypeByName = Object.entries(accountGroups).reduce((map, [type, names]) => {
  names.forEach((name) => {
    map[name] = type;
  });
  return map;
}, {});

const accountNames = Object.values(accountGroups).flat();
const accountTypes = Object.keys(accountGroups);

const e = (name) => ({ type: accountTypeByName[name], name });

const questions = [
  {
    id: "q001",
    category: "現金・預金",
    text: "商品を売り上げ、代金は現金で受け取った。",
    debit: [e("現金")],
    credit: [e("売上")]
  },
  {
    id: "q002",
    category: "商品売買",
    text: "商品を仕入れ、代金は掛けとした。",
    debit: [e("仕入")],
    credit: [e("買掛金")]
  },
  {
    id: "q003",
    category: "商品売買",
    text: "商品を売り上げ、代金は掛けとした。",
    debit: [e("売掛金")],
    credit: [e("売上")]
  },
  {
    id: "q004",
    category: "商品売買",
    text: "掛代金を普通預金から支払った。",
    debit: [e("買掛金")],
    credit: [e("普通預金")]
  },
  {
    id: "q005",
    category: "商品売買",
    text: "掛代金を当座預金口座に受け入れた。",
    debit: [e("当座預金")],
    credit: [e("売掛金")]
  },
  {
    id: "q006",
    category: "手形",
    text: "商品を売り上げ、代金は約束手形で受け取った。",
    debit: [e("受取手形")],
    credit: [e("売上")]
  },
  {
    id: "q007",
    category: "手形",
    text: "商品を仕入れ、代金は約束手形を振り出した。",
    debit: [e("仕入")],
    credit: [e("支払手形")]
  },
  {
    id: "q008",
    category: "電子記録債権債務",
    text: "売掛金について電子記録債権の発生記録を行った。",
    debit: [e("電子記録債権")],
    credit: [e("売掛金")]
  },
  {
    id: "q009",
    category: "電子記録債権債務",
    text: "買掛金について電子記録債務の発生記録を行った。",
    debit: [e("買掛金")],
    credit: [e("電子記録債務")]
  },
  {
    id: "q010",
    category: "クレジット売掛金",
    text: "商品をクレジット払いで販売した。",
    debit: [e("クレジット売掛金")],
    credit: [e("売上")]
  },
  {
    id: "q011",
    category: "固定資産",
    text: "営業用の備品を購入し、代金は普通預金から支払った。",
    debit: [e("備品")],
    credit: [e("普通預金")]
  },
  {
    id: "q012",
    category: "固定資産",
    text: "営業用の土地を購入し、代金は未払いである。",
    debit: [e("土地")],
    credit: [e("未払金")]
  },
  {
    id: "q013",
    category: "建物・修繕",
    text: "建物の通常の修理を行い、代金は現金で支払った。",
    debit: [e("修繕費")],
    credit: [e("現金")]
  },
  {
    id: "q014",
    category: "建物・修繕",
    text: "建物の増築工事を行い、代金は未払いである。",
    debit: [e("建物")],
    credit: [e("未払金")]
  },
  {
    id: "q015",
    category: "借入金",
    text: "銀行から借り入れ、普通預金口座に入金された。",
    debit: [e("普通預金")],
    credit: [e("借入金")]
  },
  {
    id: "q016",
    category: "借入金",
    text: "借入金を普通預金から返済した。",
    debit: [e("借入金")],
    credit: [e("普通預金")]
  },
  {
    id: "q017",
    category: "貸付金",
    text: "従業員に現金を貸し付けた。",
    debit: [e("貸付金")],
    credit: [e("現金")]
  },
  {
    id: "q018",
    category: "費用",
    text: "従業員給料を現金で支払った。",
    debit: [e("給料")],
    credit: [e("現金")]
  },
  {
    id: "q019",
    category: "費用",
    text: "会社負担分の社会保険料を普通預金から支払った。",
    debit: [e("法定福利費")],
    credit: [e("普通預金")]
  },
  {
    id: "q020",
    category: "費用",
    text: "電車代を現金で支払った。",
    debit: [e("旅費交通費")],
    credit: [e("現金")]
  },
  {
    id: "q021",
    category: "費用",
    text: "電話料金を普通預金から支払った。",
    debit: [e("通信費")],
    credit: [e("普通預金")]
  },
  {
    id: "q022",
    category: "費用",
    text: "広告掲載料を現金で支払った。",
    debit: [e("広告宣伝費")],
    credit: [e("現金")]
  },
  {
    id: "q023",
    category: "費用",
    text: "店舗家賃を普通預金から支払った。",
    debit: [e("支払家賃")],
    credit: [e("普通預金")]
  },
  {
    id: "q024",
    category: "費用",
    text: "火災保険料を現金で支払った。",
    debit: [e("保険料")],
    credit: [e("現金")]
  },
  {
    id: "q025",
    category: "費用",
    text: "電気料金を現金で支払った。",
    debit: [e("水道光熱費")],
    credit: [e("現金")]
  },
  {
    id: "q026",
    category: "費用",
    text: "収入印紙を購入し、代金は現金で支払った。",
    debit: [e("租税公課")],
    credit: [e("現金")]
  },
  {
    id: "q027",
    category: "費用",
    text: "振込手数料を普通預金から支払った。",
    debit: [e("支払手数料")],
    credit: [e("普通預金")]
  },
  {
    id: "q028",
    category: "収益",
    text: "受取手数料を現金で受け取った。",
    debit: [e("現金")],
    credit: [e("受取手数料")]
  },
  {
    id: "q029",
    category: "収益",
    text: "貸付金の利息を現金で受け取った。",
    debit: [e("現金")],
    credit: [e("受取利息")]
  },
  {
    id: "q030",
    category: "純資産",
    text: "店主が現金を元入れした。",
    debit: [e("現金")],
    credit: [e("資本金")]
  },
  {
    id: "q031",
    category: "複数仕訳",
    text: "商品を仕入れ、代金の一部は現金で支払い、残額は掛けとした。",
    debit: [e("仕入")],
    credit: [e("現金"), e("買掛金")]
  },
  {
    id: "q032",
    category: "複数仕訳",
    text: "商品を売り上げ、代金の一部は現金で受け取り、残額は掛けとした。",
    debit: [e("現金"), e("売掛金")],
    credit: [e("売上")]
  },
  {
    id: "q033",
    category: "複数仕訳",
    text: "従業員の給料から所得税を差し引き、残額を現金で支払った。",
    debit: [e("給料")],
    credit: [e("預り金"), e("現金")]
  },
  {
    id: "q034",
    category: "複数仕訳",
    text: "借入金を利息とともに普通預金から返済した。",
    debit: [e("借入金"), e("支払利息")],
    credit: [e("普通預金")]
  },
  {
    id: "q035",
    category: "複数仕訳",
    text: "商品を仕入れ、代金は掛け、引取運賃は現金で支払った。",
    debit: [e("仕入")],
    credit: [e("買掛金"), e("現金")]
  },
  {
    id: "q036",
    category: "複数仕訳",
    text: "商品を売り上げ、代金は掛け、発送費は現金で支払った。",
    debit: [e("売掛金"), e("発送費")],
    credit: [e("売上"), e("現金")]
  },
  {
    id: "q037",
    category: "仮払金・仮受金",
    text: "出張旅費の概算額を現金で渡した。",
    debit: [e("仮払金")],
    credit: [e("現金")]
  },
  {
    id: "q038",
    category: "仮払金・仮受金",
    text: "出張者が帰社し、旅費を精算した。",
    debit: [e("旅費交通費")],
    credit: [e("仮払金")]
  },
  {
    id: "q039",
    category: "仮払金・仮受金",
    text: "内容不明の入金が普通預金にあった。",
    debit: [e("普通預金")],
    credit: [e("仮受金")]
  },
  {
    id: "q040",
    category: "前払・前受",
    text: "商品売買の手付金を現金で受け取った。",
    debit: [e("現金")],
    credit: [e("前受金")]
  },
  {
    id: "q041",
    category: "前払・前受",
    text: "商品売買の手付金を現金で支払った。",
    debit: [e("前払金")],
    credit: [e("現金")]
  },
  {
    id: "q042",
    category: "決算整理",
    text: "備品について減価償却を行った。",
    debit: [e("減価償却費")],
    credit: [e("減価償却累計額")]
  },
  {
    id: "q043",
    category: "決算整理",
    text: "売掛金について貸倒れを見積もった。",
    debit: [e("貸倒引当金繰入")],
    credit: [e("貸倒引当金")]
  },
  {
    id: "q044",
    category: "決算整理",
    text: "期末商品棚卸高を繰り越した。",
    debit: [e("繰越商品")],
    credit: [e("仕入")]
  },
  {
    id: "q045",
    category: "消費税",
    text: "商品を仕入れ、代金と消費税は掛けとした。",
    debit: [e("仕入"), e("仮払消費税")],
    credit: [e("買掛金")]
  },
  {
    id: "q046",
    category: "消費税",
    text: "商品を売り上げ、代金と消費税は掛けとした。",
    debit: [e("売掛金")],
    credit: [e("売上"), e("仮受消費税")]
  },
  {
    id: "q047",
    category: "固定資産売却",
    text: "備品を売却し、代金は現金で受け取り、売却益が生じた。",
    debit: [e("現金"), e("減価償却累計額")],
    credit: [e("備品"), e("固定資産売却益")]
  },
  {
    id: "q048",
    category: "固定資産売却",
    text: "備品を売却し、代金は現金で受け取り、売却損が生じた。",
    debit: [e("現金"), e("減価償却累計額"), e("固定資産売却損")],
    credit: [e("備品")]
  }
];

let order = [];
let index = -1;
let currentQuestion = null;
let total = 0;
let correct = 0;
let answered = false;
let bookmarks = loadBookmarks();

const elements = {
  scoreText: document.querySelector("#scoreText"),
  questionTag: document.querySelector("#questionTag"),
  questionText: document.querySelector("#questionText"),
  accountOptions: document.querySelector("#accountOptions"),
  debitEntries: document.querySelector("#debitEntries"),
  creditEntries: document.querySelector("#creditEntries"),
  answerForm: document.querySelector("#answerForm"),
  checkButton: document.querySelector("#checkButton"),
  bookmarkButton: document.querySelector("#bookmarkButton"),
  resultPanel: document.querySelector("#resultPanel"),
  judgeStage: document.querySelector("#judgeStage"),
  judgeText: document.querySelector("#judgeText"),
  explanationButton: document.querySelector("#explanationButton"),
  nextButton: document.querySelector("#nextButton"),
  explanationPanel: document.querySelector("#explanationPanel"),
  answerDebit: document.querySelector("#answerDebit"),
  answerCredit: document.querySelector("#answerCredit"),
  bookmarkCount: document.querySelector("#bookmarkCount"),
  bookmarkList: document.querySelector("#bookmarkList")
};

function normalizeValue(value) {
  return String(value).replace(/\s+/g, "").trim();
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function loadBookmarks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveBookmarks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
}

function fillAccountOptions() {
  elements.accountOptions.innerHTML = accountNames
    .map((account) => `<option value="${account}"></option>`)
    .join("");
}

function updateScore() {
  elements.scoreText.textContent = `${correct} / ${total}`;
}

function buildOrder() {
  order = shuffle(questions.map((question) => question.id));
  index = -1;
}

function getQuestionById(id) {
  return questions.find((question) => question.id === id);
}

function typeOptions(selectedType = "") {
  return ["", ...accountTypes]
    .map((type) => {
      const label = type || "選択";
      const selected = type === selectedType ? " selected" : "";
      return `<option value="${type}"${selected}>${label}</option>`;
    })
    .join("");
}

function renderEntryRows(side, entries) {
  const target = side === "debit" ? elements.debitEntries : elements.creditEntries;
  const label = side === "debit" ? "借方" : "貸方";
  target.innerHTML = entries
    .map(
      (_, rowIndex) => `
        <div class="entry-row" data-side="${side}" data-row="${rowIndex}">
          <label>
            <span>${label}${rowIndex + 1} 勘定科目</span>
            <select class="account-type" required>
              ${typeOptions()}
            </select>
          </label>
          <label>
            <span>${label}${rowIndex + 1} 勘定科目名</span>
            <input class="account-name" list="accountOptions" autocomplete="off" required>
          </label>
        </div>
      `
    )
    .join("");
}

function readEntries(side) {
  const target = side === "debit" ? elements.debitEntries : elements.creditEntries;
  return [...target.querySelectorAll(".entry-row")].map((row) => ({
    type: normalizeValue(row.querySelector(".account-type").value),
    name: normalizeValue(row.querySelector(".account-name").value)
  }));
}

function entryKey(entry) {
  return `${normalizeValue(entry.type)}|${normalizeValue(entry.name)}`;
}

function sameEntries(answerEntries, correctEntries) {
  if (answerEntries.length !== correctEntries.length) return false;

  const answerKeys = answerEntries.map(entryKey).sort();
  const correctKeys = correctEntries.map(entryKey).sort();
  return answerKeys.every((key, keyIndex) => key === correctKeys[keyIndex]);
}

function formatEntry(entry) {
  return `${entry.type} - ${entry.name}`;
}

function formatEntries(entries) {
  return entries.map((entry) => `<p>${formatEntry(entry)}</p>`).join("");
}

function showQuestion(question = null) {
  if (!question) {
    if (index >= order.length - 1) {
      buildOrder();
    }
    index += 1;
    question = getQuestionById(order[index]);
  }

  currentQuestion = question;
  answered = false;
  elements.questionTag.textContent = question.category;
  elements.questionText.textContent = question.text;
  renderEntryRows("debit", question.debit);
  renderEntryRows("credit", question.credit);
  elements.resultPanel.hidden = true;
  elements.explanationPanel.hidden = true;
  elements.checkButton.disabled = false;
  updateBookmarkButton();
  window.scrollTo({ top: 0, behavior: "smooth" });
  elements.debitEntries.querySelector("select")?.focus({ preventScroll: true });
}

function checkAnswer(event) {
  event.preventDefault();
  if (answered) return;

  const isCorrect =
    sameEntries(readEntries("debit"), currentQuestion.debit) &&
    sameEntries(readEntries("credit"), currentQuestion.credit);

  answered = true;
  total += 1;
  if (isCorrect) correct += 1;

  updateScore();
  showJudgement(isCorrect);
}

function showJudgement(isCorrect) {
  elements.resultPanel.hidden = false;
  elements.explanationPanel.hidden = true;
  elements.judgeStage.classList.remove("judge-correct", "judge-wrong", "judge-pop");
  void elements.judgeStage.offsetWidth;
  elements.judgeStage.classList.add(isCorrect ? "judge-correct" : "judge-wrong", "judge-pop");
  elements.judgeText.textContent = isCorrect ? "正解!" : "不正解";
  elements.checkButton.disabled = true;
}

function showExplanation() {
  elements.explanationPanel.hidden = false;
  elements.answerDebit.innerHTML = formatEntries(currentQuestion.debit);
  elements.answerCredit.innerHTML = formatEntries(currentQuestion.credit);
}

function toggleBookmark() {
  const id = currentQuestion.id;
  if (bookmarks.includes(id)) {
    bookmarks = bookmarks.filter((bookmarkId) => bookmarkId !== id);
  } else {
    bookmarks = [id, ...bookmarks];
  }
  saveBookmarks();
  updateBookmarkButton();
  renderBookmarks();
}

function updateBookmarkButton() {
  const isBookmarked = bookmarks.includes(currentQuestion.id);
  elements.bookmarkButton.classList.toggle("is-bookmarked", isBookmarked);
  elements.bookmarkButton.querySelector("span").textContent = isBookmarked ? "★" : "☆";
}

function renderBookmarks() {
  elements.bookmarkCount.textContent = `${bookmarks.length}件`;

  if (bookmarks.length === 0) {
    elements.bookmarkList.innerHTML = `<p class="empty-text">まだ保存された問題はありません。</p>`;
    return;
  }

  elements.bookmarkList.innerHTML = bookmarks
    .map((id) => {
      const question = getQuestionById(id);
      if (!question) return "";
      return `
        <button class="bookmark-item" type="button" data-id="${question.id}">
          <span>${question.category}</span>
          ${question.text}
        </button>
      `;
    })
    .join("");
}

function openBookmarkedQuestion(event) {
  const button = event.target.closest("[data-id]");
  if (!button) return;
  const question = getQuestionById(button.dataset.id);
  if (question) showQuestion(question);
}

fillAccountOptions();
buildOrder();
updateScore();
renderBookmarks();
showQuestion();

elements.answerForm.addEventListener("submit", checkAnswer);
elements.bookmarkButton.addEventListener("click", toggleBookmark);
elements.explanationButton.addEventListener("click", showExplanation);
elements.nextButton.addEventListener("click", () => showQuestion());
elements.bookmarkList.addEventListener("click", openBookmarkedQuestion);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}
