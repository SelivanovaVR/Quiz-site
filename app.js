/* ============================================================
   ВШТ — технический тест
   ============================================================ */

(() => {
  'use strict';

  /* ------------------------------------------------------------
     НАСТРОЙКИ
     Вставьте сюда URL веб-приложения Google Apps Script
     (заканчивается на /exec). Пока пусто — работает демо-режим.
     ------------------------------------------------------------ */
  const CONFIG = {
    sheetsEndpoint: 'https://script.google.com/macros/s/AKfycbyGdOTLELt8RIzwcpCrICRwAWknq_nf24OikQrDVVjyrqonTyFJv8TyvOhFtsDy_R_R/exec',
    quizTitle: 'ВШТ · технический тест',
    requireContact: false,
  };

  /* correct — массив индексов правильных вариантов.
     multi: true — вопрос с несколькими вариантами ответа. */
  const QUESTIONS = [
    {
      q: 'Что такое машинно-тракторный агрегат (МТА)?',
      options: [
        'Трактор с прицепом только для перевозки грузов',
        'Система из трактора и одной или нескольких сельхозмашин, соединённых для совместной работы',
        'Комплект запасных частей и инструментов к трактору',
        'Несколько тракторов, одновременно работающих в одном поле',
      ],
      correct: [1],
      multi: false,
    },
    {
      q: 'Почему на тракторы устанавливается дизельный, а не бензиновый двигатель? (выберите все правильные ответы)',
      options: [
        'Высокий крутящий момент на низких и средних оборотах',
        'Дизельный двигатель легче бензинового при той же мощности',
        'Более высокая топливная экономичность',
        'Дизельный двигатель работает без системы охлаждения',
        'Дизельный двигатель развивает максимальную мощность на холостом ходу',
        'Стабильность работы под переменной нагрузкой (за счёт всережимного регулятора)',
      ],
      correct: [0, 2, 5],
      multi: true,
    },
    {
      q: 'Почему на тракторах применяется двух- и трёхступенчатая система очистки воздуха двигателя?',
      options: [
        'Чтобы дополнительно охлаждать всасываемый воздух',
        'Чтобы повысить мощность двигателя',
        'Из-за эксплуатации в сильно запылённых условиях (поле, карьер)',
        'Чтобы уменьшить массу воздушного фильтра',
      ],
      correct: [2],
      multi: false,
    },
    {
      q: 'Какие функции выполняет система выпуска отработавших газов? (выберите все правильные ответы)',
      options: [
        'Охлаждение поршней и цилиндров',
        'Выпуск из цилиндров продуктов сгорания топлива',
        'Подогрев всасываемого воздуха зимой',
        'Снижение шума отработавших газов',
        'Снижение токсичности отработавших газов',
        'Смазка кривошипно-шатунного механизма',
      ],
      correct: [1, 3, 4],
      multi: true,
    },
    {
      q: 'Какие типы воздухоочистителей могут применяться на тракторах? (выберите все правильные ответы)',
      options: [
        'Циклонный',
        'Электрический',
        'Масляный',
        'Магнитный',
        'Фильтрующий сухой',
        'Вакуумный',
        'Комбинированный',
        'Пневматический',
      ],
      correct: [0, 2, 4, 6],
      multi: true,
    },
    {
      q: 'Какие характерные особенности трактора с раздельно-агрегатной компоновкой (шарнирно-сочленённой рамой)? (выберите все правильные ответы)',
      options: [
        'Поворот трактора за счёт складывания рам',
        'Поворот только передними колёсами, разного с задними размера',
        'Передние и задние колёса одинакового размера',
        'Переднее расположение двигателя, кабина размещена за двигателем (примерно посередине колёсной базы)',
        'Заднее расположение двигателя и кабина впереди',
        'Коробка передач жёстко или через карданную передачу соединяется с двигателем',
        'Передний и задний мосты приводятся с помощью карданных передач',
      ],
      correct: [0, 2, 3, 5, 6],
      multi: true,
    },
    {
      q: 'Как называется устройство для охлаждения наддувочного воздуха двигателя?',
      options: [
        'Турбокомпрессор',
        'Радиатор системы охлаждения двигателя',
        'Сапун картера',
        'Интеркулер',
      ],
      correct: [3],
      multi: false,
    },
    {
      q: 'Зачем инженеру необходимо знать и соблюдать требования стандартов ЕСКД?',
      options: [
        'Чтобы уменьшить количество чертежей',
        'Чтобы документация была однозначной и пригодной для изготовления, контроля и эксплуатации',
        'Чтобы ускорить печать документации',
        'Чтобы удешевить производство изделия',
      ],
      correct: [1],
      multi: false,
    },
    {
      q: 'Почему нормоконтроль является обязательным этапом разработки конструкторской документации?',
      options: [
        'Ускоряет выпуск продукции на конвейере',
        'Заменяет контроль качества готового изделия',
        'Проверяет соответствие нормам, обеспечивает единообразие и предупреждает ошибки',
        'Нужен только для проверки орфографии и шрифтов в документах',
      ],
      correct: [2],
      multi: false,
    },
    {
      q: 'Как правильно расшифровываются МОМ и ВОМ, и в чём их отличие?',
      options: [
        'МОМ — «момент отбора мощности» (кратковременный импульс), а ВОМ — «время отбора мощности» (продолжительность работы)',
        'МОМ — «метод обработки мощности», а ВОМ — «вариант обработки мощности»',
        'МОМ — «машина откладки мощности», а ВОМ — «вал откладки мощности»',
        'МОМ — «механизм отбора мощности» (шестерни, муфта, приводы), а ВОМ — «вал отбора мощности» (сам выходной шлицевой вал)',
      ],
      correct: [3],
      multi: false,
    },
    {
      q: 'Стандартизованные частоты вращения ВОМ',
      options: [
        '540 и 1500 об/мин',
        '540 и 2000 об/мин',
        '540 и 1000 об/мин',
        '540E и 2000 об/мин',
      ],
      correct: [2],
      multi: false,
    },
    {
      q: 'Резисторы какого номинала должны находиться на противоположных концах информационной шины CAN?',
      options: ['60 Ом', '120 Ом', '1 кОм', '4,7 кОм'],
      correct: [1],
      multi: false,
    },
    {
      q: 'Как с помощью аккумуляторных батарей в тракторе формируется бортовое напряжение 24 В?',
      options: [
        'Параллельным соединением двух 12-вольтовых батарей',
        'Одной батареей на 6 В с удвоением тока',
        'Путём повышения напряжения до 24 В стартером',
        'Последовательным соединением двух 12-вольтовых батарей',
      ],
      correct: [3],
      multi: false,
    },
    {
      q: 'Чем отличаются друг от друга виды агрегатирования «полунавесное» и «полуприцепное»?',
      options: [
        'В полунавесном орудие жёстко закреплено на тракторе без возможности снятия',
        'В полунавесном точка соединения меняет положение при переводе орудия в транспортное положение',
        'Полунавесное и полуприцепное — полные синонимы',
        'В полуприцепном точка соединения меняет положение, а в полунавесном — нет',
      ],
      correct: [1],
      multi: false,
    },
    {
      q: 'Выберите три верных преимущества сельскохозяйственной трёхточечной гидронавесной системы',
      options: [
        'Снижение расхода топлива двигателем',
        'Самозаглубляемость рабочих органов лемешных орудий',
        'Увеличение максимальной скорости движения агрегата',
        'Догружение ведущих колёс весом орудия',
        'Полное исключение пробуксовки ведущих колёс',
        'Хорошее копирование рельефа местности',
      ],
      correct: [1, 3, 5],
      multi: true,
    },
  ];

  const TOTAL = QUESTIONS.length;
  const SUBMISSIONS_KEY = 'vsht.submissions';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (sel) => document.querySelector(sel);

  const screens = {
    start: $('#screen-start'),
    intro: $('#screen-intro'),
    quiz: $('#screen-quiz'),
    results: $('#screen-results'),
  };

  const el = {
    startBtn: $('#startBtn'),
    backToStart: $('#backToStart'),
    form: $('#participantForm'),
    name: $('#name'),
    contact: $('#contact'),
    qCounter: $('#qCounter'),
    qScore: $('#qScore'),
    qLabel: $('#qLabel'),
    qMulti: $('#qMulti'),
    questionText: $('#questionText'),
    options: $('#options'),
    progress: $('#progress'),
    progressFill: $('#progressFill'),
    checkBtn: $('#checkBtn'),
    feedback: $('#feedback'),
    feedbackTitle: $('#feedbackTitle'),
    feedbackText: $('#feedbackText'),
    nextBtn: $('#nextBtn'),
    resultScore: $('#resultScore'),
    resultTotal: $('#resultTotal'),
    resultTier: $('#resultTier'),
    resultText: $('#resultText'),
    saveStatus: $('#saveStatus'),
    reviewList: $('#reviewList'),
    reviewSummary: $('#reviewSummary'),
    restartBtn: $('#restartBtn'),
    year: $('#year'),
    headerCount: $('#headerCount'),
    statTotal: $('#statTotal'),
    questionCard: $('.card--question'),
  };

  const state = {
    participant: { name: '', contact: '' },
    current: 0,
    score: 0,
    answers: [],
    multiSelected: [],
    locked: false,
    startedAt: 0,
    finishedAt: 0,
    submitted: false,
    submissionId: '',
    submitting: false,
  };

  const LETTERS = ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ж', 'З', 'И'];

  /* ---------- Утилиты ---------- */

  function plural(n, forms) {
    const n10 = n % 10;
    const n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return forms[0];
    if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
    return forms[2];
  }

  function sameSet(a, b) {
    if (a.length !== b.length) return false;
    const s = new Set(a);
    return b.every((x) => s.has(x));
  }

  function makeId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }

  function isEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  }

  function isPhone(v) {
    const digits = v.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15 && /^[+\d\s()\-]+$/.test(v);
  }

  function isContact(v) {
    return isEmail(v) || isPhone(v);
  }

  function getTier(percent) {
    if (percent === 100) return { title: 'Отлично', text: 'Безупречный результат — весь материал усвоен.' };
    if (percent >= 80) return { title: 'Хорошо', text: 'Крепкий результат, осталось подтянуть пару тем.' };
    if (percent >= 60) return { title: 'Удовлетворительно', text: 'База есть, но стоит повторить материал.' };
    if (percent >= 40) return { title: 'Есть над чем поработать', text: 'Рекомендуем вернуться к конспектам и разобрать ошибки.' };
    return { title: 'Стоит повторить материал', text: 'Не расстраивайтесь — пройдите тест ещё раз после повторения.' };
  }

  function showScreen(name) {
    Object.entries(screens).forEach(([key, node]) => {
      const active = key === name;
      node.hidden = !active;
      node.classList.toggle('is-active', active);
    });
    window.scrollTo(0, 0);
  }

  /* ---------- Старт и знакомство ---------- */

  function openIntro() {
    showScreen('intro');
    setTimeout(() => el.name.focus({ preventScroll: true }), 80);
  }

  function setFieldError(field, hasError) {
    const input = document.getElementById(field);
    const msg = document.querySelector(`[data-error-for="${field}"]`);
    if (input) input.setAttribute('aria-invalid', hasError ? 'true' : 'false');
    if (msg) msg.hidden = !hasError;
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    const name = el.name.value.trim();
    const contact = el.contact.value.trim();

    let valid = true;
    if (!name) {
      setFieldError('name', true);
      valid = false;
    } else {
      setFieldError('name', false);
    }

    if (CONFIG.requireContact && !isContact(contact)) {
      setFieldError('contact', true);
      valid = false;
    } else {
      setFieldError('contact', false);
    }

    if (!valid) return;

    state.participant = { name, contact };
    startQuiz();
  }

  function startQuiz() {
    state.current = 0;
    state.score = 0;
    state.answers = new Array(TOTAL).fill(null);
    state.multiSelected = [];
    state.locked = false;
    state.startedAt = Date.now();
    state.finishedAt = 0;
    state.submitted = false;
    state.submitting = false;
    state.submissionId = makeId();

    showScreen('quiz');
    renderQuestion();
  }

  /* ---------- Рендер вопроса ---------- */

  function updateScoreLabel() {
    el.qScore.textContent = `${state.score} ${plural(state.score, ['балл', 'балла', 'баллов'])}`;
  }

  function renderQuestion() {
    const question = QUESTIONS[state.current];
    state.locked = false;
    state.multiSelected = [];

    el.qCounter.textContent = `Вопрос ${state.current + 1} из ${TOTAL}`;
    el.qLabel.textContent = `Вопрос ${String(state.current + 1).padStart(2, '0')}`;
    el.questionText.textContent = question.q;
    el.qMulti.hidden = !question.multi;

    updateScoreLabel();

    el.progress.setAttribute('aria-valuemax', String(TOTAL));
    el.progress.setAttribute('aria-valuenow', String(state.current + 1));
    el.progressFill.style.width = `${((state.current + 1) / TOTAL) * 100}%`;

    el.feedback.hidden = true;
    el.feedback.classList.remove('is-correct', 'is-wrong');
    el.checkBtn.hidden = !question.multi;
    el.checkBtn.disabled = true;
    el.nextBtn.textContent = state.current === TOTAL - 1 ? 'Показать результат →' : 'Следующий вопрос →';

    el.options.replaceChildren();
    question.options.forEach((text, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      btn.dataset.index = String(index);

      const key = document.createElement('span');
      key.className = 'option__key';
      key.setAttribute('aria-hidden', 'true');
      key.textContent = String(index + 1);

      const label = document.createElement('span');
      label.className = 'option__text';
      label.textContent = text;

      const mark = document.createElement('span');
      mark.className = 'option__mark';
      mark.setAttribute('aria-hidden', 'true');

      btn.append(key, label, mark);

      if (question.multi) {
        btn.addEventListener('click', () => toggleMulti(index));
      } else {
        btn.addEventListener('click', () => selectSingle(index));
      }

      el.options.append(btn);
    });

    el.questionCard.classList.remove('is-swapping');
    void el.questionCard.offsetWidth;
    el.questionCard.classList.add('is-swapping');

    el.questionText.focus({ preventScroll: true });
  }

  function optionButtons() {
    return [...el.options.querySelectorAll('.option')];
  }

  /* ---------- Один ответ ---------- */

  function selectSingle(index) {
    if (state.locked) return;
    const question = QUESTIONS[state.current];
    state.locked = true;
    state.answers[state.current] = index;

    const isCorrect = index === question.correct[0];
    if (isCorrect) state.score += 1;
    updateScoreLabel();

    optionButtons().forEach((btn, i) => {
      btn.disabled = true;
      const mark = btn.querySelector('.option__mark');
      if (i === question.correct[0]) {
        btn.classList.add('is-correct');
        mark.textContent = '✓';
      } else if (i === index) {
        btn.classList.add('is-wrong');
        mark.textContent = '✕';
      } else {
        btn.classList.add('is-dim');
      }
    });

    showFeedback(isCorrect, question.correct);
  }

  /* ---------- Несколько ответов ---------- */

  function toggleMulti(index) {
    if (state.locked) return;
    const pos = state.multiSelected.indexOf(index);
    if (pos >= 0) state.multiSelected.splice(pos, 1);
    else state.multiSelected.push(index);

    optionButtons().forEach((btn, i) => {
      btn.classList.toggle('is-selected', state.multiSelected.includes(i));
    });

    el.checkBtn.disabled = state.multiSelected.length === 0;
  }

  function checkMulti() {
    if (state.locked || state.multiSelected.length === 0) return;
    const question = QUESTIONS[state.current];
    state.locked = true;
    state.answers[state.current] = [...state.multiSelected];

    const isCorrect = sameSet(state.multiSelected, question.correct);
    if (isCorrect) state.score += 1;
    updateScoreLabel();

    optionButtons().forEach((btn, i) => {
      btn.disabled = true;
      btn.classList.remove('is-selected');
      const mark = btn.querySelector('.option__mark');
      const inCorrect = question.correct.includes(i);
      const inSelected = state.multiSelected.includes(i);

      if (inCorrect) {
        btn.classList.add('is-correct');
        mark.textContent = '✓';
      } else if (inSelected) {
        btn.classList.add('is-wrong');
        mark.textContent = '✕';
      } else {
        btn.classList.add('is-dim');
      }
    });

    el.checkBtn.hidden = true;
    showFeedback(isCorrect, question.correct);
  }

  /* ---------- Обратная связь ---------- */

  function showFeedback(isCorrect, correctIdx) {
    el.feedbackTitle.textContent = isCorrect ? 'Верно!' : 'Не совсем';
    el.feedback.classList.toggle('is-correct', isCorrect);
    el.feedback.classList.toggle('is-wrong', !isCorrect);

    const correctText = correctIdx
      .map((i) => `${LETTERS[i]} — ${QUESTIONS[state.current].options[i]}`)
      .join('; ');
    el.feedbackText.textContent = isCorrect
      ? 'Ответ засчитан.'
      : `Правильный ответ: ${correctText}`;

    el.feedback.hidden = false;
    el.nextBtn.focus({ preventScroll: true });
  }

  /* ---------- Переход дальше ---------- */

  function nextQuestion() {
    if (!state.locked) return;
    if (state.current >= TOTAL - 1) {
      state.finishedAt = Date.now();
      showResults();
      return;
    }
    state.current += 1;
    renderQuestion();
  }

  /* ---------- Результат ---------- */

  function showResults() {
    const percent = Math.round((state.score / TOTAL) * 100);
    const tier = getTier(percent);

    el.resultScore.textContent = String(state.score);
    el.resultTotal.textContent = `из ${TOTAL}`;
    el.resultTier.textContent = tier.title;
    el.resultText.textContent = tier.text;
    el.reviewSummary.textContent = `Правильно: ${state.score} из ${TOTAL}`;

    renderReview();
    animateRing(percent);
    showScreen('results');

    el.resultTier.setAttribute('tabindex', '-1');
    el.resultTier.focus({ preventScroll: true });

    submitResults();
  }

  function animateRing(percent) {
    const ring = $('#ringFg');
    const circumference = 2 * Math.PI * 76;
    const offset = circumference * (1 - percent / 100);

    ring.style.transition = 'none';
    ring.style.strokeDasharray = String(circumference);
    ring.style.strokeDashoffset = String(circumference);

    if (reduceMotion.matches) {
      ring.style.strokeDashoffset = String(offset);
      return;
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ring.style.transition = 'stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1)';
        ring.style.strokeDashoffset = String(offset);
      });
    });
  }

  function renderReview() {
    el.reviewList.replaceChildren();

    QUESTIONS.forEach((question, index) => {
      const user = state.answers[index];
      let isCorrect = false;

      if (question.multi) {
        isCorrect = Array.isArray(user) && sameSet(user, question.correct);
      } else {
        isCorrect = user === question.correct[0];
      }

      const item = document.createElement('li');
      item.className = `review-item ${isCorrect ? 'is-correct' : 'is-wrong'}`;

      const icon = document.createElement('span');
      icon.className = 'review-item__icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = isCorrect ? '✓' : '✕';

      const body = document.createElement('div');
      body.className = 'review-item__body';

      const qLine = document.createElement('p');
      qLine.className = 'review-item__q';
      const num = document.createElement('span');
      num.className = 'review-item__num';
      num.textContent = `${index + 1}.`;
      qLine.append(num, document.createTextNode(` ${question.q}`));
      body.append(qLine);

      const userLine = document.createElement('p');
      userLine.className = 'review-item__answer';
      const userLabel = document.createElement('span');
      userLabel.className = 'label';
      userLabel.textContent = 'Ваш ответ:';
      const userText = question.multi
        ? (Array.isArray(user) && user.length ? user.map((i) => LETTERS[i]).join(', ') : '—')
        : (user === null || user === undefined ? '—' : LETTERS[user]);
      userLine.append(userLabel, document.createTextNode(` ${userText}`));
      body.append(userLine);

      if (!isCorrect) {
        const correctLine = document.createElement('p');
        correctLine.className = 'review-item__answer review-item__answer--correct';
        const correctLabel = document.createElement('span');
        correctLabel.className = 'label';
        correctLabel.textContent = 'Правильно:';
        const correctText = question.correct.map((i) => LETTERS[i]).join(', ');
        correctLine.append(correctLabel, document.createTextNode(` ${correctText}`));
        body.append(correctLine);
      }

      item.append(icon, body);
      el.reviewList.append(item);
    });
  }

  /* ---------- Отправка в Google Таблицу ---------- */

  function buildPayload() {
    const finished = state.finishedAt || Date.now();
    return {
      id: state.submissionId,
      quiz: CONFIG.quizTitle,
      name: state.participant.name,
      contact: state.participant.contact,
      score: state.score,
      total: TOTAL,
      percent: Math.round((state.score / TOTAL) * 100),
      startedAt: new Date(state.startedAt).toISOString(),
      finishedAt: new Date(finished).toISOString(),
      durationSec: Math.max(1, Math.round((finished - state.startedAt) / 1000)),
      answers: QUESTIONS.map((question, index) => {
        const user = state.answers[index];
        let selected = '';
        let correct = question.correct.map((i) => LETTERS[i]).join(', ');
        let isCorrect = false;

        if (question.multi) {
          selected = Array.isArray(user) && user.length ? user.map((i) => LETTERS[i]).join(', ') : '—';
          isCorrect = Array.isArray(user) && sameSet(user, question.correct);
        } else {
          selected = (user === null || user === undefined) ? '—' : LETTERS[user];
          isCorrect = user === question.correct[0];
        }

        return {
          index: index + 1,
          question: question.q,
          selected,
          correct,
          isCorrect,
        };
      }),
    };
  }

  function renderSaveStatus(kind) {
    el.saveStatus.hidden = false;
    el.saveStatus.dataset.state = kind;
    el.saveStatus.replaceChildren();

    if (kind === 'saving') {
      const spinner = document.createElement('span');
      spinner.className = 'spinner';
      spinner.setAttribute('aria-hidden', 'true');
      el.saveStatus.append(spinner, document.createTextNode('Сохраняем результат…'));
      return;
    }
    if (kind === 'saved') {
      el.saveStatus.append(document.createTextNode('✓ Результат сохранён в таблице'));
      return;
    }
    if (kind === 'demo') {
      el.saveStatus.append(document.createTextNode('◐ Демо-режим: результат сохранён в этом браузере'));
      return;
    }
    el.saveStatus.append(document.createTextNode('Не удалось отправить результат. '));
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'status-btn';
    retry.textContent = 'Повторить';
    retry.addEventListener('click', () => {
      state.submitted = false;
      submitResults();
    });
    el.saveStatus.append(retry);
  }

  async function submitResults() {
    if (state.submitted || state.submitting) return;
    state.submitting = true;
    renderSaveStatus('saving');

    const payload = buildPayload();
    const endpoint = String(CONFIG.sheetsEndpoint || '').trim();

    if (!endpoint) {
      saveLocal(payload);
      state.submitted = true;
      state.submitting = false;
      renderSaveStatus('demo');
      return;
    }

    try {
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        cache: 'no-store',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        keepalive: true,
      });
      state.submitted = true;
      renderSaveStatus('saved');
    } catch (error) {
      console.error('Не удалось отправить результат:', error);
      renderSaveStatus('error');
    } finally {
      state.submitting = false;
    }
  }

  function saveLocal(payload) {
    try {
      const raw = localStorage.getItem(SUBMISSIONS_KEY);
      const list = raw ? JSON.parse(raw) : [];
      const safe = Array.isArray(list) ? list : [];
      safe.push(payload);
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(safe.slice(-100)));
    } catch (error) {
      console.warn('Не удалось сохранить демо-результат:', error);
    }
  }

  /* ---------- Клавиатура ---------- */

  function handleKeydown(event) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (screens.quiz.hidden) return;

    const tag = (event.target && event.target.tagName ? event.target.tagName : '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select';

    if (event.key === 'Enter') {
      if (state.locked) {
        event.preventDefault();
        nextQuestion();
      } else if (!el.checkBtn.hidden && !el.checkBtn.disabled) {
        event.preventDefault();
        checkMulti();
      }
      return;
    }

    if (typing || state.locked) return;

    const m = /^[1-8]$/.exec(event.key);
    if (m) {
      const idx = Number(m[0]) - 1;
      const question = QUESTIONS[state.current];
      if (idx >= question.options.length) return;
      event.preventDefault();
      if (question.multi) toggleMulti(idx);
      else selectSingle(idx);
    }
  }

  /* ---------- Инициализация ---------- */

  function init() {
    el.year.textContent = String(new Date().getFullYear());
    el.headerCount.textContent = `${TOTAL} ${plural(TOTAL, ['вопрос', 'вопроса', 'вопросов'])}`;
    el.statTotal.textContent = String(TOTAL);

    el.startBtn.addEventListener('click', openIntro);
    el.backToStart.addEventListener('click', () => showScreen('start'));
    el.form.addEventListener('submit', handleFormSubmit);
    el.nextBtn.addEventListener('click', nextQuestion);
    el.checkBtn.addEventListener('click', checkMulti);
    el.restartBtn.addEventListener('click', openIntro);

    el.name.addEventListener('input', () => setFieldError('name', false));
    el.contact.addEventListener('input', () => setFieldError('contact', false));

    document.addEventListener('keydown', handleKeydown);
  }

  init();
})();
