/**
 * 計程車模擬考 — 主程式
 * 科目選擇 → 考試 → 計分 → 錯題複習
 * 支援是非題與選擇題
 */

/* ─── State ─── */
const state = {
  currentScreen: 'home',
  selectedCategory: null,
  examQuestions: [],
  currentIndex: 0,
  answers: [],
  timerSeconds: 0,
  timerInterval: null,
  questionCount: 10,
  timePerQuestion: 90,
  isReviewMode: false,
  results: [],
};

/* ─── DOM Cache ─── */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const screens = {
  home:       $('#screen-home'),
  category:   $('#screen-category'),
  exam:       $('#screen-exam'),
  result:     $('#screen-result'),
  review:     $('#screen-review'),
  history:    $('#screen-history'),
  settings:   $('#screen-settings'),
};

/* ─── Utility ─── */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getFilteredQuestions(category) {
  if (!category) return QUESTION_BANK.slice();
  return QUESTION_BANK.filter(q => q.category === category);
}

function getCategoryCount(category) {
  return QUESTION_BANK.filter(q => q.category === category).length;
}

function getCategoryIcon(category) {
  const map = { '交通法規': 'gavel', '地理環境': 'map-pin', '職業道德': 'heart-handshake' };
  return map[category] || 'help-circle';
}

/* ─── Screen Navigation ─── */
function showScreen(name) {
  Object.keys(screens).forEach(key => {
    screens[key].classList.toggle('active', key === name);
  });
  state.currentScreen = name;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ─── Home ─── */
function renderHome() {
  const total = QUESTION_BANK.length;
  const catCount = new Set(QUESTION_BANK.map(q => q.category)).size;
  const saved = getHistory();

  $('#total-questions').textContent = total.toLocaleString();
  $('#total-categories').textContent = catCount + ' 類';
  $('#exam-count').textContent = saved.length + ' 次測驗';
}

/* ─── Category Selection ─── */
function renderCategories() {
  const cats = [...new Set(QUESTION_BANK.map(q => q.category))];
  const container = $('#category-list');
  container.innerHTML = cats.map(cat => `
    <div class="category-card" data-category="${cat}">
      <div class="cat-icon blue" data-lucide="${getCategoryIcon(cat)}"></div>
      <div class="cat-info">
        <div class="name">${cat}</div>
        <div class="count">${getCategoryCount(cat)} 題</div>
      </div>
      <div class="radio-circle"></div>
    </div>
  `).join('');

  container.insertAdjacentHTML('afterbegin', `
    <div class="category-card" data-category="all">
      <div class="cat-icon orange" data-lucide="layers"></div>
      <div class="cat-info">
        <div class="name">全部科目</div>
        <div class="count">${QUESTION_BANK.length.toLocaleString()} 題</div>
      </div>
      <div class="radio-circle"></div>
    </div>
  `);

  container.querySelectorAll('.category-card').forEach(el => {
    el.addEventListener('click', () => {
      container.querySelectorAll('.category-card').forEach(c => c.classList.remove('selected'));
      el.classList.add('selected');
      state.selectedCategory = el.dataset.category === 'all' ? null : el.dataset.category;
    });
  });

  container.querySelector('[data-category="all"]').classList.add('selected');
  state.selectedCategory = null;
  lucide.createIcons();
}

/* ─── Start Exam ─── */
function startExam() {
  const pool = getFilteredQuestions(state.selectedCategory);
  const count = Math.min(state.questionCount, pool.length);
  if (count < 1) return;

  state.examQuestions = shuffle([...pool]).slice(0, count);
  state.currentIndex = 0;
  state.answers = state.examQuestions.map(() => ({ selected: null, correct: false, timeSpent: 0, locked: false }));
  state.isReviewMode = false;

  showScreen('exam');
  renderQuestion();
  startTimer();
}

/* ─── Timer ─── */
function startTimer() {
  if (state.timerInterval) clearInterval(state.timerInterval);
  state.timerSeconds = 0;
  updateTimerDisplay();
  state.timerInterval = setInterval(() => {
    state.timerSeconds++;
    updateTimerDisplay();
    if (state.timerSeconds >= state.timePerQuestion) {
      handleTimeout();
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function updateTimerDisplay() {
  const el = $('#exam-timer');
  const remaining = Math.max(0, state.timePerQuestion - state.timerSeconds);
  const min = Math.floor(remaining / 60);
  const sec = remaining % 60;
  el.innerHTML = `<span data-lucide="clock" style="width:16px;height:16px"></span> ${min}:${sec.toString().padStart(2, '0')}`;
  el.classList.toggle('warning', remaining <= 10);
  lucide.createIcons();
}

function handleTimeout() {
  submitAnswer();
}

/* ─── Render Question ─── */
function renderQuestion() {
  const q = state.examQuestions[state.currentIndex];
  const idx = state.currentIndex;
  const total = state.examQuestions.length;
  const isTF = q.type === 'truefalse';

  $('#exam-progress').textContent = `第 ${idx + 1} / ${total} 題`;
  $('#progress-fill').style.width = `${((idx + 1) / total) * 100}%`;

  // 分類標籤
  const cat = q.category;
  const catColors = {
    '交通法規': { bg: '#e8eeff', fg: '#4a6cf7' },
    '地理環境': { bg: '#e4f9ee', fg: '#2ed573' },
    '職業道德': { bg: '#fef3e2', fg: '#f5a623' },
  };
  const cc = catColors[cat] || { bg: '#e8eeff', fg: '#4a6cf7' };
  $('#q-category').textContent = cat + (isTF ? ' (是非題)' : ' (選擇題)');
  $('#q-category').style.background = cc.bg;
  $('#q-category').style.color = cc.fg;
  $('#q-text').textContent = q.question;

  const list = $('#option-list');
  if (isTF) {
    // 是非題：兩個選項
    list.innerHTML = `
      <button class="option-btn" data-opt-index="0">
        <span class="opt-label"><span data-lucide="check" style="width:18px;height:18px"></span></span>
        <span class="opt-text">正確</span>
      </button>
      <button class="option-btn" data-opt-index="1">
        <span class="opt-label"><span data-lucide="x" style="width:18px;height:18px"></span></span>
        <span class="opt-text">錯誤</span>
      </button>
    `;
  } else {
    // 選擇題
    const labels = ['A', 'B', 'C'];
    list.innerHTML = q.options.map((opt, oi) => `
      <button class="option-btn" data-opt-index="${oi}">
        <span class="opt-label">${labels[oi]}</span>
        <span class="opt-text">${opt}</span>
      </button>
    `).join('');
  }

  // 恢復之前選擇
  const prev = state.answers[idx].selected;
  if (prev !== null) {
    const btn = list.querySelector(`[data-opt-index="${prev}"]`);
    if (btn) btn.classList.add('selected');
  }

  // 已鎖定
  if (state.answers[idx].locked) {
    lockOptions(idx);
  }

  list.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('disabled')) return;
      list.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.answers[idx].selected = parseInt(btn.dataset.optIndex);
    });
  });

  $('#btn-confirm-answer').classList.remove('hidden');
  $('#btn-next-question').classList.add('hidden');
  $('#explanation-box').classList.add('hidden');

  state.timerSeconds = 0;
  lucide.createIcons();
}

/* ─── Submit Answer ─── */
function submitAnswer() {
  const idx = state.currentIndex;
  const q = state.examQuestions[idx];
  const answer = state.answers[idx];

  if (answer.selected === null) {
    answer.selected = -1;
    answer.correct = false;
  } else if (q.type === 'truefalse') {
    // 是非題: 0=正確(true), 1=錯誤(false)
    answer.correct = (answer.selected === 0 && q.answer === true) ||
                     (answer.selected === 1 && q.answer === false);
  } else {
    answer.correct = answer.selected === q.answer;
  }
  answer.locked = true;
  answer.timeSpent = state.timerSeconds;

  stopTimer();
  lockOptions(idx);
  showExplanation(idx);

  $('#btn-confirm-answer').classList.add('hidden');
  $('#btn-next-question').classList.remove('hidden');

  if (answer.correct && navigator.vibrate) {
    navigator.vibrate(10);
  } else if (!answer.correct && navigator.vibrate) {
    navigator.vibrate([30, 50, 30]);
  }
}

function lockOptions(idx) {
  const q = state.examQuestions[idx];
  const answer = state.answers[idx];
  const list = $('#option-list');
  const isTF = q.type === 'truefalse';

  list.querySelectorAll('.option-btn').forEach(btn => {
    btn.classList.add('disabled');
    const oi = parseInt(btn.dataset.optIndex);

    let isCorrectOpt = false;
    if (isTF) {
      // 正確選項: oi=0當答案為true, oi=1當答案為false
      isCorrectOpt = (oi === 0 && q.answer === true) || (oi === 1 && q.answer === false);
    } else {
      isCorrectOpt = (oi === q.answer);
    }

    if (isCorrectOpt) {
      btn.classList.add('correct');
    }
    if (oi === answer.selected && !isCorrectOpt) {
      btn.classList.add('wrong');
    }

    // 更新標籤
    const label = btn.querySelector('.opt-label');
    if (isCorrectOpt) {
      label.innerHTML = `<span data-lucide="check" style="width:18px;height:18px"></span>`;
    } else if (oi === answer.selected && !isCorrectOpt) {
      label.innerHTML = `<span data-lucide="x" style="width:18px;height:18px"></span>`;
    }
  });
  lucide.createIcons();
}

function showExplanation(idx) {
  const q = state.examQuestions[idx];
  const answer = state.answers[idx];
  const box = $('#explanation-box');
  box.classList.remove('hidden');

  const isCorrect = answer.correct;
  const mnemonicText = q.mnemonic ? `<div class="exp-text" style="margin-top:8px;padding:8px 12px;background:#f0f4ff;border-radius:8px;font-weight:600">💡 ${q.mnemonic}</div>` : '';

  box.innerHTML = `
    <div class="exp-title">
      <span data-lucide="${isCorrect ? 'check-circle' : 'x-circle'}" style="width:18px;height:18px"></span>
      ${isCorrect ? '✓ 回答正確！' : '✗ 回答錯誤'}
    </div>
    <div class="exp-text">${q.explanation || '無詳解'}</div>
    ${mnemonicText}
  `;
  box.style.borderLeftColor = isCorrect ? '#2ed573' : '#ff4757';
  lucide.createIcons();
}

/* ─── Next Question / Finish ─── */
function nextQuestion() {
  state.currentIndex++;
  if (state.currentIndex >= state.examQuestions.length) {
    finishExam();
    return;
  }
  renderQuestion();
  startTimer();
}

/* ─── Finish Exam ─── */
function finishExam() {
  stopTimer();
  calcResult();
  showScreen('result');
  renderResult();
  saveToHistory();
}

function calcResult() {
  const total = state.examQuestions.length;
  const correct = state.answers.filter(a => a.correct).length;
  const wrong = total - correct;
  const passThreshold = Math.ceil(total * 0.7);
  const passed = correct >= passThreshold;

  state.result = {
    total, correct, wrong, passThreshold, passed,
    score: Math.round((correct / total) * 100),
    date: new Date().toISOString(),
    category: state.selectedCategory || '全部科目',
  };
}

function renderResult() {
  const r = state.result;
  const isPass = r.passed;

  $('#result-icon').className = `result-icon ${isPass ? 'pass' : 'fail'}`;
  $('#result-icon').innerHTML = `<span data-lucide="${isPass ? 'award' : 'frown'}" style="width:40px;height:40px"></span>`;
  animateScore('#result-score', r.score, r.total);
  $('#result-status').textContent = isPass ? '🎉 恭喜通過！' : '😞 未達及格標準';
  $('#result-status').className = `result-status ${isPass ? 'pass' : 'fail'}`;
  $('#result-detail').textContent = `及格門檻：${r.passThreshold}/${r.total} 題（70%）`;
  $('#stat-correct').textContent = r.correct;
  $('#stat-wrong').textContent = r.wrong;
  $('#stat-total').textContent = r.total;
  lucide.createIcons();
}

function animateScore(selector, score, total) {
  const el = document.querySelector(selector);
  let current = 0;
  const step = Math.ceil(score / 30);
  const interval = setInterval(() => {
    current += step;
    if (current >= score) {
      current = score;
      clearInterval(interval);
    }
    el.innerHTML = `${current}<span class="total">% (${total} 題)</span>`;
  }, 20);
}

/* ─── History ─── */
const HISTORY_KEY = 'taxi-mock-exam-history';

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

function saveToHistory() {
  const history = getHistory();
  history.unshift({
    ...state.result,
    questions: state.examQuestions.map((q, i) => ({
      ...q,
      selected: state.answers[i].selected,
      correct: state.answers[i].correct,
    })),
  });
  if (history.length > 50) history.length = 50;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  state.results = history;
}

/* ─── Review ─── */
function showReview(examData) {
  state.isReviewMode = true;
  showScreen('review');

  if (!examData) {
    const history = getHistory();
    if (history.length === 0) {
      $('#review-list').innerHTML = `<div class="empty-state"><div class="empty-icon" data-lucide="file-text"></div><p>尚無測驗記錄</p></div>`;
      lucide.createIcons();
      return;
    }
    examData = history[0];
  }

  const list = $('#review-list');
  const wrongList = examData.questions.filter(q => !q.correct);

  if (wrongList.length === 0) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon" data-lucide="check-circle" style="color:#2ed573"></div><p>全部答對，太厲害了！</p></div>`;
    lucide.createIcons();
    return;
  }

  list.innerHTML = wrongList.map(q => {
    const isTF = q.type === 'truefalse';
    let userAns, correctAns;
    if (isTF) {
      userAns = q.selected === 0 ? '正確' : q.selected === 1 ? '錯誤' : '未作答';
      correctAns = q.answer ? '正確' : '錯誤';
    } else {
      const labels = ['A', 'B', 'C'];
      userAns = q.selected >= 0 ? labels[q.selected] + '. ' + q.options[q.selected] : '未作答';
      correctAns = labels[q.answer] + '. ' + q.options[q.answer];
    }
    const mnemonicHTML = q.mnemonic ? `<div style="margin-top:6px;font-size:0.8rem;color:#4a6cf7;font-weight:600">💡 ${q.mnemonic}</div>` : '';

    return `
      <div class="review-item">
        <div class="r-q">${q.question}</div>
        <div class="r-answer wrong">✗ 你選：${userAns}</div>
        <div class="r-answer correct">✓ 正確答案：${correctAns}</div>
        <div class="r-exp">${q.explanation || '無詳解'}</div>
        ${mnemonicHTML}
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

/* ─── History Screen ─── */
function renderHistory() {
  const history = getHistory();
  const container = $('#history-list');
  state.results = history;

  if (history.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon" data-lucide="history"></div><p>尚無測驗記錄</p></div>`;
    lucide.createIcons();
    return;
  }

  const totalExams = history.length;
  const avgScore = Math.round(history.reduce((s, r) => s + r.score, 0) / totalExams);
  const bestScore = Math.max(...history.map(r => r.score));
  $('#stats-exam-count').textContent = totalExams;
  $('#stats-avg-score').textContent = avgScore + '%';
  $('#stats-best-score').textContent = bestScore + '%';

  container.innerHTML = history.map((r, i) => `
    <div class="review-item" style="cursor:pointer" data-review-index="${i}">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px">
        <span style="font-weight:600;font-size:0.9rem;color:#4a6cf7">${r.category}</span>
        <span style="font-size:0.8rem;color:#888">${formatDate(r.date)}</span>
      </div>
      <div style="display:flex;gap:12px;align-items:center">
        <div style="font-size:1.3rem;font-weight:700;color:${r.passed ? '#2ed573' : '#ff4757'}">${r.score}%</div>
        <div style="font-size:0.8rem;color:#888">
          ${r.correct}/${r.total} 題正確
          ${r.passed ? '✅' : '❌'}
        </div>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('[data-review-index]').forEach(el => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.dataset.reviewIndex);
      showReview(history[idx]);
    });
  });
  lucide.createIcons();
}

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
}

/* ─── Settings ─── */
function renderSettings() {
  $('#setting-count').value = state.questionCount;
  $('#setting-count-display').textContent = state.questionCount;
  $('#setting-count').addEventListener('input', () => {
    const val = parseInt($('#setting-count').value) || 10;
    state.questionCount = Math.min(val, QUESTION_BANK.length);
    $('#setting-count-display').textContent = state.questionCount;
  });

  $('#setting-time').value = state.timePerQuestion;
  $('#setting-time-display').textContent = state.timePerQuestion;
  $('#setting-time').addEventListener('input', () => {
    const val = parseInt($('#setting-time').value) || 90;
    state.timePerQuestion = Math.max(15, val);
    $('#setting-time-display').textContent = state.timePerQuestion;
  });

  $('#btn-clear-history').addEventListener('click', () => {
    if (confirm('確定清除所有測驗記錄？此操作無法復原。')) {
      localStorage.removeItem(HISTORY_KEY);
    }
  });
}

/* ─── Init ─── */
function init() {
  renderHome();
  renderCategories();
  renderSettings();

  $('#btn-start-exam').addEventListener('click', () => showScreen('category'));
  $('#btn-review-errors').addEventListener('click', () => { showReview(null); showScreen('review'); });
  $('#btn-history').addEventListener('click', () => { renderHistory(); showScreen('history'); });
  $('#btn-settings').addEventListener('click', () => showScreen('settings'));
  $('#btn-start-from-cat').addEventListener('click', startExam);
  $('#btn-confirm-answer').addEventListener('click', submitAnswer);
  $('#btn-next-question').addEventListener('click', nextQuestion);

  $('#btn-review-now').addEventListener('click', () => {
    const h = getHistory();
    if (h.length > 0) { showReview(h[0]); showScreen('review'); }
  });
  $('#btn-back-home-from-result').addEventListener('click', () => { showScreen('home'); renderHome(); });
  $('#btn-try-again').addEventListener('click', () => showScreen('category'));

  $('#btn-back-from-review').addEventListener('click', () => { showScreen('home'); renderHome(); });
  $('#btn-back-from-history').addEventListener('click', () => { showScreen('home'); renderHome(); });
  $('#btn-back-from-settings').addEventListener('click', () => { showScreen('home'); renderHome(); });
  $('#btn-back-from-category').addEventListener('click', () => { showScreen('home'); renderHome(); });

  lucide.createIcons();
}

document.addEventListener('DOMContentLoaded', init);