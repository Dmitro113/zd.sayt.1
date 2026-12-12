/* =====================================================
   ІНТЕРАКТИВ: тести, гра «Фішинг чи ні?», тренажер логічних виразів,
   пошук по сайту, форма зворотного зв’язку, розклад, слайдер.
   Підключається автоматично з script.js, окремо додавати не треба.
   Питання тестів і ситуації гри — у списках угорі файлу: їх можна
   змінювати й доповнювати, решту коду чіпати не потрібно.
   ===================================================== */

/* ---------- Тест: Інтернет-шахрайство (для всіх класів) ---------- */
const QUIZ_FRAUD = {
  title: 'Інтернет-шахрайство: як не потрапити на гачок',
  questions: [
    { q: 'Що таке фішинг?',
      a: ['Спроба виманити паролі чи дані картки через підроблені повідомлення й сайти', 'Спосіб швидко завантажити файли з інтернету', 'Програма для захисту від вірусів', 'Гра про рибалку'],
      c: 0, e: 'Шахрай закидає «наживку» — підроблене повідомлення, і чекає, поки людина сама віддасть свої дані.' },
    { q: 'Від якого англійського слова походить термін «phishing»?',
      a: ['fishing — рибалка', 'phone — телефон', 'fashion — мода', 'finish — завершення'],
      c: 0, e: 'Слово «phishing» утворено від «fishing»: шахрай «ловить» людей на гачок, наживкою якого є підроблене повідомлення.' },
    { q: 'Що вимагав шахрай в афері «Іспанський в’язень»?',
      a: ['Сплатити наперед «витрати» в обмін на обіцяну величезну винагороду', 'Надіслати фото документів', 'Встановити програму на комп’ютер', 'Нічого, це була безкоштовна лотерея'],
      c: 0, e: 'Формула обману: привід → довіра → тиск → прохання грошей наперед. Вона відточена ще до появи комп’ютерів.' },
    { q: 'Що означає число 419 у назві листів «нігерійського принца»?',
      a: ['Номер статті кримінального кодексу Нігерії про шахрайство', 'Кількість надісланих листів', 'Поштовий індекс', 'Суму винагороди'],
      c: 0, e: 'Листи «419» названо за статтею кримінального кодексу Нігерії про шахрайство.' },
    { q: 'У месенджері пише «друг» з нового номера й просить терміново переказати гроші. Що робити?',
      a: ['Зателефонувати другові на його старий номер і все перевірити', 'Одразу переказати, бо людині погано', 'Попросити надіслати фото картки', 'Відповісти й переказати половину'],
      c: 0, e: 'Перевіряйте інформацію іншим каналом: зателефонуйте самі. Поспіх — головний союзник шахрая.' },
    { q: 'Що таке дипфейк?',
      a: ['Підроблене відео чи голос, створені штучним інтелектом', 'Швидкий інтернет', 'Програма для монтажу, яка не потребує комп’ютера', 'Різновид пароля'],
      c: 0, e: 'ШІ може копіювати обличчя й голос людини. Довіра до знайомого голосу вже не доказ, що це справді він.' },
    { q: 'Які емоції шахраї використовують найчастіше?',
      a: ['Страх, жадібність, довіру й поспіх', 'Лише радість', 'Нудьгу', 'Цікавість до школи'],
      c: 0, e: 'Психологічні тригери не змінилися століттями: «хтось у біді», «легкий заробіток», «знайоме обличчя», «терміново!».' },
    { q: 'Тобі прийшов SMS-код, і «адміністратор» просить його назвати. Що робити?',
      a: ['Нікому не називати код і повідомити дорослих', 'Назвати, якщо адміністратор вічливий', 'Переслати код другу', 'Опублікувати в чаті'],
      c: 0, e: 'Коди з SMS, паролі й дані картки не просить ніхто — ні банк, ні адміністратор гри, ні «служба підтримки».' },
    { q: 'Що слід зробити першим, коли повідомлення викликає паніку чи надто радує?',
      a: ['Зупинитися, зробити паузу й не діяти поспіхом', 'Швидко відповісти', 'Перейти за посиланням, щоб розібратися', 'Переслати всім друзям'],
      c: 0, e: 'Правило: СТОП (пауза) → ПОДУМАЙ (яку емоцію викликають) → ПЕРЕВІР (сам зателефонуй) → РОЗКАЖИ ДОРОСЛИМ.' },
  ],
};

/* ---------- Тести за класами ---------- */
const QUIZ_GRADE = {
  5: { title: 'Перевірте себе: інформатика, 5 клас', questions: [
    { q: 'Який із пристроїв призначений для введення даних?', a: ['Миша', 'Монітор', 'Принтер', 'Колонки'], c: 0, e: 'Миша передає в комп’ютер дані про рухи й натискання. Монітор, принтер і колонки виводять дані.' },
    { q: 'Що таке алгоритм?', a: ['Скінченна послідовність команд для розв’язування задачі', 'Вид комп’ютерного вірусу', 'Назва програми для малювання', 'Пристрій пам’яті'], c: 0, e: 'Алгоритм описує, які кроки і в якому порядку потрібно виконати.' },
    { q: 'Яка комбінація клавіш копіює виділений фрагмент?', a: ['Ctrl + C', 'Ctrl + V', 'Ctrl + Z', 'Ctrl + S'], c: 0, e: 'Ctrl + C — копіювати, Ctrl + V — вставити, Ctrl + Z — скасувати, Ctrl + S — зберегти.' },
    { q: 'Який із паролів найнадійніший?', a: ['Kv!7mR2#pL9x', '12345678', 'qwerty', 'мій день народження'], c: 0, e: 'Надійний пароль довгий, містить різні символи й не пов’язаний з особистими даними.' },
    { q: 'Що з переліченого є розширенням файлу з текстовим документом Word?', a: ['.docx', '.jpg', '.mp3', '.exe'], c: 0, e: '.docx — документ Word, .jpg — зображення, .mp3 — звук, .exe — програма.' },
  ] },
  6: { title: 'Перевірте себе: інформатика, 6 клас', questions: [
    { q: 'Яка програма призначена для перегляду вебсторінок?', a: ['Браузер', 'Архіватор', 'Текстовий редактор', 'Антивірус'], c: 0, e: 'Браузер (наприклад, Chrome чи Firefox) відображає вебсторінки.' },
    { q: 'Що таке гіперпосилання?', a: ['Елемент, клацання на якому відкриває інший документ чи сторінку', 'Різновид вірусу', 'Назва файлу', 'Спосіб стиснення даних'], c: 0, e: 'Гіперпосилання пов’язує документи між собою й дає змогу переходити від одного до іншого.' },
    { q: 'Який із цих сервісів є електронною поштою?', a: ['Gmail', 'Paint', 'Scratch', 'Калькулятор'], c: 0, e: 'Gmail — сервіс електронної пошти. Scratch — середовище програмування, Paint — графічний редактор.' },
    { q: 'Що з переліченого є растровим графічним файлом?', a: ['Фотографія у форматі .png', 'Лише текст .txt', 'Пісня .mp3', 'Програма .exe'], c: 0, e: 'Растрові зображення складаються з пікселів. До них належать .png, .jpg, .bmp.' },
    { q: 'Що робить стиснення даних (архівування)?', a: ['Зменшує розмір файлів для зберігання чи передавання', 'Видаляє вірус', 'Збільшує швидкість інтернету', 'Змінює мову програми'], c: 0, e: 'Архіватор упаковує файли в архів меншого розміру.' },
  ] },
  7: { title: 'Перевірте себе: інформатика, 7 клас', questions: [
    { q: 'Який прийом допомагає знайти в пошуковій системі точну фразу?', a: ['Узяти її в лапки', 'Написати великими літерами', 'Додати знак оклику', 'Поставити крапку'], c: 0, e: 'Лапки означають, що слова мають зустрічатися саме в такому порядку.' },
    { q: 'Яка ознака може вказувати на фейкове повідомлення?', a: ['Немає посилань на джерела, багато емоційних закликів', 'Вказано автора й дату', 'Є посилання на офіційний сайт', 'Інформацію підтверджують кілька джерел'], c: 0, e: 'Фейки діють на емоції й не дають змоги перевірити джерело.' },
    { q: 'Що таке хмарний сервіс?', a: ['Онлайн-сервіс для зберігання й опрацювання даних на віддалених серверах', 'Погодна програма', 'Різновид монітора', 'Антивірусна база'], c: 0, e: 'Google Диск і Google Документи — приклади хмарних сервісів.' },
    { q: 'Що таке змінна в програмі?', a: ['Іменована область пам’яті для зберігання значення', 'Кнопка на формі', 'Помилка в програмі', 'Тип файлу'], c: 0, e: 'Змінна має ім’я, тип і значення, яке можна змінювати.' },
    { q: 'Яке значення матиме x після команд x := 3; x := x + 2;?', a: ['5', '3', '2', '32'], c: 0, e: 'Спочатку x = 3, потім до нього додали 2, тож x = 5.' },
  ] },
  8: { title: 'Перевірте себе: логічні вирази, 8 клас', questions: [
    { q: 'Яке значення має вираз not (3 > 5)?', a: ['True', 'False', '3', 'Помилка'], c: 0, e: '3 > 5 хибно (False), а not змінює значення на протилежне, отже True.' },
    { q: 'Коли вираз x and y дає True?', a: ['Коли обидва вирази істинні', 'Коли хоча б один істинний', 'Коли обидва хибні', 'Завжди'], c: 0, e: 'Кон’юнкція (and) істинна лише тоді, коли істинні обидва вирази.' },
    { q: 'Коли вираз x or y дає False?', a: ['Коли обидва вирази хибні', 'Коли хоча б один хибний', 'Коли обидва істинні', 'Ніколи'], c: 0, e: 'Диз’юнкція (or) хибна лише тоді, коли хибні обидва вирази.' },
    { q: 'Яка операція виконується першою у виразі a or b and not c (без дужок)?', a: ['not c', 'b and …', 'a or …', 'Усі одночасно'], c: 0, e: 'Пріоритет: спочатку not, потім and, потім or.' },
    { q: 'Яке значення має вираз True or False and False?', a: ['True', 'False', '0', 'Помилка'], c: 0, e: 'Спочатку and: False and False = False. Потім True or False = True.' },
    { q: 'Як правильно записати перевірку, що x належить проміжку від 1 до 10?', a: ['(x >= 1) and (x <= 10)', 'x >= 1 and <= 10', '(x >= 1) or (x <= 10)', 'x = 1..10'], c: 0, e: 'Кожне порівняння беруть у дужки, а умови з’єднують операцією and.' },
    { q: 'Скільки різних повідомлень можна закодувати 3 бітами?', a: ['8', '3', '6', '9'], c: 0, e: 'Кожен біт має 2 стани, отже 2 · 2 · 2 = 8.' },
  ] },
  9: { title: 'Перевірте себе: інформатика, 9 клас', questions: [
    { q: 'a = [8, 10, 12, 7, 9]. Що виведе print(a[0])?', a: ['8', '10', '9', '0'], c: 0, e: 'Нумерація елементів списку в Python починається з нуля, тому a[0] — перший елемент.' },
    { q: 'Що виведе print(len(a)) для списку a = [8, 10, 12, 7, 9]?', a: ['5', '4', '12', '9'], c: 0, e: 'len() повертає кількість елементів списку. Їх п’ять.' },
    { q: 'Що виведе print(a[-1]) для a = [8, 10, 12, 7, 9]?', a: ['9', '8', '-1', 'Помилку'], c: 0, e: 'Індекс -1 означає останній елемент списку.' },
    { q: 'Що виведе print(max(a)) для a = [8, 10, 12, 7, 9]?', a: ['12', '8', '9', '46'], c: 0, e: 'max() повертає найбільший елемент списку.' },
    { q: 'Що таке цифровий слід?', a: ['Дані, які користувач залишає в мережі, користуючись інтернетом', 'Відбиток пальця на екрані', 'Тип файлу', 'Налаштування принтера'], c: 0, e: 'Це історія дій, дописи, пошукові запити й інші дані. Їх варто враховувати, щоб захистити приватність.' },
    { q: 'Що робить програма-вимагач?', a: ['Шифрує файли й вимагає викуп за доступ до них', 'Прискорює комп’ютер', 'Робить резервні копії', 'Перекладає тексти'], c: 0, e: 'Захист: оновлення системи, антивірус, резервні копії й обережність з вкладеннями та посиланнями.' },
  ] },
};

/* ---------- Гра «Фішинг чи ні?» ---------- */
const PHISH_ITEMS = [
  { kind: 'SMS', from: 'Невідомий номер', text: 'Ви виграли новий смартфон! Щоб отримати приз, сплатіть доставку 49 грн: bit.ly/prz-xx', scam: true,
    why: 'Виграш у конкурсі, в якому ви не брали участі, передоплата й скорочене посилання — класична схема.' },
  { kind: 'Лист', from: 'Служба безпеки банку', text: 'Ваш рахунок заблоковано! Протягом години введіть дані картки на bank-secure-login.net, інакше кошти буде втрачено.', scam: true,
    why: 'Страх і поспіх, а адреса не збігається з офіційним сайтом банку. Банк ніколи не просить ввести дані картки за посиланням.' },
  { kind: 'SMS', from: 'Мама (збережено в контактах)', text: 'Привіт! Купила хліба, буду вдома за 20 хвилин.', scam: false,
    why: 'Знайомий відправник, звичайний зміст, ніхто не просить ні грошей, ні даних.' },
  { kind: 'Месенджер', from: 'Макс (новий номер)', text: 'Привіт, це Макс! Мій акаунт зламали, терміново переведи 500 грн на цю картку, завтра поверну.', scam: true,
    why: 'Прохання про гроші з нового номера й поспіх. Спочатку зателефонуйте Максу на його старий номер.' },
  { kind: 'Чат класу', from: 'Класний керівник', text: 'Завтра урок інформатики в кабінеті 12. Візьміть зошити й навушники.', scam: false,
    why: 'Звичайне шкільне оголошення від відомої людини: без посилань, паролів і грошей.' },
  { kind: 'Онлайн-гра', from: '«Адмін гри»', text: 'Привіт! Я адміністратор. Назви свій пароль, і ми повернемо тобі втрачені скіни.', scam: true,
    why: 'Справжні адміністратори ніколи не питають пароль. Пароль не повідомляють нікому.' },
  { kind: 'Реклама', from: 'Оголошення в соцмережі', text: 'Смартфон за 1/5 ціни! Лише сьогодні! Оплата тільки переказом на картку наперед.', scam: true,
    why: 'Надто низька ціна, поспіх і оплата наперед на картку. Типова схема фальшивого продавця.' },
  { kind: 'SMS', from: 'Сервіс, у якому ви щойно входили', text: 'Код підтвердження: 4821. Нікому його не повідомляйте.', scam: false,
    why: 'Ви самі щойно запросили код. Небезпечно було б, якби його просив назвати хтось інший.' },
  { kind: 'Лист', from: '«Державна виплата»', text: 'Вам призначено виплату 5000 грн. Введіть дані картки на сайті vyplaty-gov.site, щоб отримати кошти.', scam: true,
    why: 'Підроблений сайт під державну службу. Офіційні сайти мають домен gov.ua, а виплати не потребують введення даних картки на сторонніх сайтах.' },
  { kind: 'Голосове', from: '«Директор школи»', text: 'Терміново переведіть гроші постачальнику й нікому не кажіть. Пізніше все поясню.', scam: true,
    why: 'Голос можна підробити штучним інтелектом (дипфейк). Секретність і поспіх — ознаки шахрайства; перевірте, зателефонувавши самі.' },
];

/* ---------- Розклад занять: заповніть, і таблиця з’явиться на сторінці ---------- */
// Приклад рядка: { day: 'Понеділок', time: '10:00–10:45', note: 'Інформатика, кабінет 12' }
const SCHEDULE = { 5: [], 6: [], 7: [], 8: [], 9: [] };

/* ===================================================== */
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const grade = (pageKey.match(/^(?:students|teachers|materials)\/(\d)\//) || [])[1];
  const mainBox = () => $('main .section .container');

  /* ---------- Підзаголовок перед списком зовнішніх ресурсів ---------- */
  function subheadBeforeResources(text) {
    const list = $('.resources');
    if (list) list.insertAdjacentHTML('beforebegin', `<h2 class="activity__subhead">${esc(text)}</h2>`);
  }

  /* ---------- Тест ---------- */
  function mountQuiz(box, quiz, onBack) {
    const total = quiz.questions.length;
    let i = 0;
    let score = 0;

    const verdict = (s) => {
      const p = s / total;
      if (p === 1) return 'Бездоганно! Ви знаєте матеріал на відмінно.';
      if (p >= 0.7) return 'Дуже добре! Ще трохи практики, і буде ідеально.';
      if (p >= 0.4) return 'Непогано. Перегляньте пояснення й спробуйте ще раз.';
      return 'Варто повторити тему та пройти тест знову. Усе вийде!';
    };

    function question() {
      const item = quiz.questions[i];
      const opts = shuffle(item.a.map((text, idx) => ({ text, ok: idx === item.c })));
      box.innerHTML = `
        <div class="quiz__head">
          <h3>${esc(quiz.title)}</h3>
          <span class="quiz__progress">Питання ${i + 1} з ${total}</span>
        </div>
        <div class="quiz__bar" aria-hidden="true"><span style="width:${(i / total) * 100}%"></span></div>
        <p class="quiz__q">${esc(item.q)}</p>
        <div class="quiz__opts">
          ${opts.map((o, n) => `<button type="button" class="quiz__opt" data-ok="${o.ok}" data-n="${n}">${esc(o.text)}</button>`).join('')}
        </div>
        <div class="quiz__feedback" aria-live="polite"></div>
        <button type="button" class="btn quiz__next" hidden>${i + 1 === total ? 'Показати результат' : 'Далі'}</button>`;

      $$('.quiz__opt', box).forEach((btn) =>
        btn.addEventListener('click', () => {
          const ok = btn.dataset.ok === 'true';
          if (ok) score++;
          $$('.quiz__opt', box).forEach((b) => {
            b.disabled = true;
            if (b.dataset.ok === 'true') b.classList.add('is-right');
          });
          if (!ok) btn.classList.add('is-wrong');
          $('.quiz__feedback', box).innerHTML = `<strong>${ok ? 'Правильно!' : 'Не зовсім.'}</strong> ${esc(item.e)}`;
          $('.quiz__feedback', box).className = `quiz__feedback ${ok ? 'is-right' : 'is-wrong'}`;
          const next = $('.quiz__next', box);
          next.hidden = false;
          next.focus();
        })
      );
      $('.quiz__next', box).addEventListener('click', () => {
        i++;
        i < total ? question() : result();
      });
    }

    function result() {
      box.innerHTML = `
        <div class="quiz__result">
          <p class="quiz__score"><strong>${score}</strong> з ${total}</p>
          <p>${verdict(score)}</p>
          <div class="quiz__actions">
            <button type="button" class="btn" data-act="again">Пройти ще раз</button>
            ${onBack ? '<button type="button" class="btn btn--outline" data-act="back">Обрати інший тест</button>' : ''}
          </div>
        </div>`;
      $('[data-act="again"]', box).addEventListener('click', () => { i = 0; score = 0; question(); });
      const back = $('[data-act="back"]', box);
      if (back) back.addEventListener('click', onBack);
    }

    question();
  }

  function mountQuizHub(parent, g) {
    const tests = [
      QUIZ_GRADE[g] && { ...QUIZ_GRADE[g], tag: `${g} клас`, text: 'Короткий тест за темами курсу.' },
      { ...QUIZ_FRAUD, tag: 'Для всіх класів', text: 'Проєкт про інтернет-шахраїв: фішинг, дипфейки, правила безпеки.' },
    ].filter(Boolean);

    const hub = document.createElement('section');
    hub.className = 'activity';
    parent.prepend(hub);

    function showList() {
      hub.innerHTML = `
        <span class="kicker">Інтерактив</span>
        <h2>Пройдіть тест на сайті</h2>
        <p>Миттєва перевірка з поясненнями до кожної відповіді. Реєструватися не потрібно.</p>
        <div class="cards">
          ${tests.map((t, n) => `
            <button type="button" class="card card--btn" data-n="${n}">
              <span class="resource__type">${esc(t.tag)}</span>
              <h3>${esc(t.title)}</h3>
              <p>${esc(t.text)} ${t.questions.length} ${plural(t.questions.length, ['питання', 'питання', 'питань'])}.</p>
              <span class="resource__go">Розпочати →</span>
            </button>`).join('')}
        </div>`;
      $$('.card--btn', hub).forEach((b) =>
        b.addEventListener('click', () => {
          hub.innerHTML = '<div class="quiz"></div>';
          mountQuiz($('.quiz', hub), tests[Number(b.dataset.n)], showList);
        })
      );
    }
    showList();
    subheadBeforeResources('Тести на інших платформах');
  }

  /* ---------- Гра «Фішинг чи ні?» ---------- */
  function mountPhishGame(parent) {
    const sec = document.createElement('section');
    sec.className = 'activity';
    parent.prepend(sec);

    function play() {
      const deck = shuffle(PHISH_ITEMS);
      let i = 0;
      let score = 0;

      function card() {
        const it = deck[i];
        sec.innerHTML = `
          <span class="kicker">Гра</span>
          <h2>Шахрайство чи безпечно?</h2>
          <p>Прочитайте повідомлення й оцініть його. Картка ${i + 1} з ${deck.length}, правильних відповідей: ${score}.</p>
          <div class="msg">
            <div class="msg__meta"><span class="msg__kind">${esc(it.kind)}</span><span>Від: <strong>${esc(it.from)}</strong></span></div>
            <p class="msg__text">${esc(it.text)}</p>
          </div>
          <div class="game__buttons">
            <button type="button" class="btn game__scam" data-ans="true">Це шахрайство</button>
            <button type="button" class="btn btn--outline game__safe" data-ans="false">Це безпечно</button>
          </div>
          <div class="quiz__feedback" aria-live="polite"></div>
          <button type="button" class="btn quiz__next" hidden>${i + 1 === deck.length ? 'Результат' : 'Наступне повідомлення'}</button>`;

        $$('[data-ans]', sec).forEach((b) =>
          b.addEventListener('click', () => {
            const ok = (b.dataset.ans === 'true') === it.scam;
            if (ok) score++;
            $$('[data-ans]', sec).forEach((x) => (x.disabled = true));
            const fb = $('.quiz__feedback', sec);
            fb.className = `quiz__feedback ${ok ? 'is-right' : 'is-wrong'}`;
            fb.innerHTML = `<strong>${ok ? 'Правильно!' : 'Помилка.'}</strong> ${it.scam ? 'Це шахрайство.' : 'Це безпечне повідомлення.'} ${esc(it.why)}`;
            const next = $('.quiz__next', sec);
            next.hidden = false;
            next.focus();
          })
        );
        $('.quiz__next', sec).addEventListener('click', () => {
          i++;
          i < deck.length ? card() : finish();
        });
      }

      function finish() {
        const msg = score >= 9 ? 'Ви справжній детектив: шахраї вас не обманять!'
          : score >= 6 ? 'Добре! Але пильність не завадить: перегляньте помилки й зіграйте ще раз.'
          : 'Шахраї майстерно маскуються. Запам’ятайте правило: СТОП, ПОДУМАЙ, ПЕРЕВІР, РОЗКАЖИ ДОРОСЛИМ.';
        sec.innerHTML = `
          <span class="kicker">Гра</span>
          <h2>Результат</h2>
          <div class="quiz__result">
            <p class="quiz__score"><strong>${score}</strong> з ${deck.length}</p>
            <p>${msg}</p>
            <div class="quiz__actions"><button type="button" class="btn" id="again">Зіграти ще раз</button></div>
          </div>`;
        $('#again', sec).addEventListener('click', play);
      }
      card();
    }
    play();
    subheadBeforeResources('Ігри на інших сайтах');
  }

  /* ---------- Тренажер логічних виразів (8 клас) ---------- */
  function mountLogicTrainer(parent) {
    const EXPRS = ['A and B', 'A or B', 'not A', 'not A and B', 'A or not B', 'not (A and B)', 'not A or not B',
      '(A or B) and C', 'A or B and C', 'not (A or B)', 'A and not B or C', '(A or not B) and not C', 'not A and not B', 'A and (B or C)'];
    const toJs = (e) => e.replace(/\band\b/g, '&&').replace(/\bor\b/g, '||').replace(/\bnot\b/g, '!');
    const calc = (e, v) => Function('A', 'B', 'C', `return ${toJs(e)};`)(v.A, v.B, v.C);
    const show = (b) => (b ? 'True' : 'False');

    const sec = document.createElement('section');
    sec.className = 'activity';
    parent.prepend(sec);
    const ROUNDS = 10;

    function play() {
      const deck = shuffle(EXPRS).slice(0, ROUNDS);
      let i = 0;
      let score = 0;

      function round() {
        const e = deck[i];
        const v = { A: Math.random() < 0.5, B: Math.random() < 0.5, C: Math.random() < 0.5 };
        const answer = calc(e, v);
        const filled = e.replace(/\b[ABC]\b/g, (m) => show(v[m]));
        sec.innerHTML = `
          <span class="kicker">Тренажер · 8 клас</span>
          <h2>Обчисліть логічний вираз</h2>
          <p>Пріоритет операцій: спочатку <code>not</code>, потім <code>and</code>, потім <code>or</code>. Дужки змінюють порядок. Приклад ${i + 1} з ${ROUNDS}, правильних: ${score}.</p>
          <div class="msg">
            <p class="trainer__expr"><code>${esc(e)}</code></p>
            <p class="trainer__vals">A = <b>${show(v.A)}</b>, B = <b>${show(v.B)}</b>, C = <b>${show(v.C)}</b></p>
          </div>
          <div class="game__buttons">
            <button type="button" class="btn" data-ans="true">True</button>
            <button type="button" class="btn btn--outline" data-ans="false">False</button>
          </div>
          <div class="quiz__feedback" aria-live="polite"></div>
          <button type="button" class="btn quiz__next" hidden>${i + 1 === ROUNDS ? 'Результат' : 'Далі'}</button>`;
        $$('[data-ans]', sec).forEach((b) =>
          b.addEventListener('click', () => {
            const ok = (b.dataset.ans === 'true') === answer;
            if (ok) score++;
            $$('[data-ans]', sec).forEach((x) => (x.disabled = true));
            const fb = $('.quiz__feedback', sec);
            fb.className = `quiz__feedback ${ok ? 'is-right' : 'is-wrong'}`;
            fb.innerHTML = `<strong>${ok ? 'Правильно!' : 'Помилка.'}</strong> Підставляємо значення: <code>${esc(filled)}</code> дорівнює <b>${show(answer)}</b>.`;
            const next = $('.quiz__next', sec);
            next.hidden = false;
            next.focus();
          })
        );
        $('.quiz__next', sec).addEventListener('click', () => {
          i++;
          i < ROUNDS ? round() : finish();
        });
      }

      function finish() {
        sec.innerHTML = `
          <span class="kicker">Тренажер · 8 клас</span>
          <h2>Результат</h2>
          <div class="quiz__result">
            <p class="quiz__score"><strong>${score}</strong> з ${ROUNDS}</p>
            <p>${score >= 9 ? 'Чудово! Логічні вирази вам підкоряються.' : score >= 6 ? 'Добре! Потренуйтеся ще, особливо з пріоритетом операцій.' : 'Повторіть таблицю істинності й пріоритет операцій, а тоді спробуйте знову.'}</p>
            <div class="quiz__actions"><button type="button" class="btn" id="again">Ще раз</button></div>
          </div>`;
        $('#again', sec).addEventListener('click', play);
      }
      round();
    }
    play();
    subheadBeforeResources('Вправи LearningApps до уроку');
  }

  /* ---------- Розклад ---------- */
  function mountSchedule(parent, g) {
    const rows = SCHEDULE[g] || [];
    if (!rows.length) return false;
    parent.insertAdjacentHTML('afterbegin', `
      <div class="table-wrap"><table class="schedule">
        <thead><tr><th>День</th><th>Час</th><th>Урок</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td>${esc(r.day)}</td><td>${esc(r.time)}</td><td>${esc(r.note || '')}</td></tr>`).join('')}</tbody>
      </table></div>`);
    return true;
  }

  /* ---------- Порожні розділи: замість службового напису ---------- */
  function fixPlaceholders() {
    const holders = $$('.placeholder');
    if (!holders.length) return;
    const box = holders[0].parentElement;
    const filled = $('.resources, .activity, .schedule', box);
    if (filled) { holders.forEach((h) => h.remove()); return; }
    const topic = /\/schedule$/.test(pageKey) ? 'schedule' : 'material';
    const g = grade ? `&grade=${grade}` : '';
    holders.slice(1).forEach((h) => h.remove());
    holders[0].outerHTML = `
      <div class="empty">
        <p class="empty__title">${topic === 'schedule' ? 'Розклад ще не опубліковано' : 'Матеріали готуються'}</p>
        <p>${topic === 'schedule' ? 'Актуальний розклад занять з’явиться тут найближчим часом. Якщо він потрібен уже зараз, напишіть мені.' : 'Цей розділ ще наповнюється. Потрібен конкретний матеріал чи є пропозиція? Напишіть мені.'}</p>
        <a class="btn" href="${ROOT}contact.html?topic=${topic}${g}">Написати</a>
      </div>`;
  }

  /* ---------- Пошук ---------- */
  const KEYWORDS = {
    tests: 'інтерактивний тест квіз перевірити знання',
    games: 'гра ігри фішинг шахрайство безпека',
    practice: 'практичні завдання вправи логічні вирази тренажер істинності',
    schedule: 'розклад уроків заняття',
    videos: 'відеоуроки відео відеоурок',
    useful: 'корисні посилання поради безпека',
  };

  function flatten(items, trail = []) {
    return items.flatMap((it) => [
      { label: it.label, href: it.href, trail },
      ...(it.children ? flatten(it.children, [...trail, it.label]) : []),
    ]);
  }

  function buildIndex() {
    const labels = {};
    const pagesIdx = flatten(NAV).map((p) => {
      const key = p.href.replace(/\.html$/, '').replace(/\/index$/, '/index');
      labels[key] = [...p.trail, p.label].join(' › ');
      const slug = key.split('/').pop();
      return {
        kind: 'page', title: p.label, path: p.trail.join(' › '), url: ROOT + p.href,
        text: norm(`${p.trail.join(' ')} ${p.label} ${KEYWORDS[slug] || ''}`),
      };
    });
    const extra = [
      { title: 'Про автора', path: '', url: ROOT + 'author.html', text: 'про автора зуйков дмитро вінницький педагогічний університет' },
      { title: 'Контакти та форма зворотного зв’язку', path: '', url: ROOT + 'contact.html', text: 'контакти зворотний зв’язок написати лист пошта телефон відгук пропозиція' },
    ].map((p) => ({ kind: 'page', ...p, text: norm(p.text) }));
    labels.project = 'Проєкт'; labels.news = 'Новинки/Цікавинки';

    const res = RESOURCES.map((r) => ({
      kind: 'resource', title: r.title, desc: r.desc, type: RESOURCE_TYPES[r.type] || 'Посилання', official: !!r.official,
      url: /^https?:\/\//.test(r.url) ? r.url : ROOT + r.url,
      where: [...new Set(r.where)].slice(0, 3).map((w) => labels[w]).filter(Boolean),
      text: norm(`${r.title} ${r.desc} ${RESOURCE_TYPES[r.type] || ''}`),
    }));
    return { pages: [...pagesIdx, ...extra], res };
  }

  const norm = (t) => t.toLowerCase().replace(/[’'`ʼ]/g, '’');
  const stem = (w) => (w.length >= 6 ? w.slice(0, w.length - 2) : w.length === 5 ? w.slice(0, 4) : w);
  const tokens = (q) => norm(q).split(/[^\p{L}\p{N}’]+/u).filter(Boolean);

  function mountSearch(app) {
    const idx = buildIndex();
    const input = $('input[type="search"]', app);
    const out = $('.search__out', app);

    const mark = (text, toks) => {
      let html = esc(text);
      toks.forEach((t) => {
        const s = stem(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        html = html.replace(new RegExp(`(${s}[\\p{L}\\p{N}]*)`, 'giu'), '<mark>$1</mark>');
      });
      return html;
    };

    function run() {
      const q = input.value.trim();
      try { history.replaceState(null, '', q ? `?q=${encodeURIComponent(q)}` : location.pathname); } catch {}
      const toks = tokens(q);
      if (!toks.length) { out.innerHTML = '<p class="search__hint">Введіть слово чи фразу, наприклад: <em>фішинг</em>, <em>8 клас</em>, <em>програма</em>, <em>тест</em>.</p>'; return; }
      const stems = toks.map(stem);
      const score = (item) => {
        if (!stems.every((s) => item.text.includes(s))) return 0;
        const title = item.title.toLowerCase();
        return 1 + stems.reduce((n, s) => n + (title.includes(s) ? 3 : 0), 0);
      };
      const pick = (arr) => arr.map((it) => [score(it), it]).filter(([s]) => s).sort((a, b) => b[0] - a[0]).map(([, it]) => it);
      const pages = pick(idx.pages);
      const res = pick(idx.res);

      if (!pages.length && !res.length) {
        out.innerHTML = `<p class="search__hint">За запитом «${esc(q)}» нічого не знайдено. Спробуйте інше слово або <a href="${ROOT}contact.html">напишіть мені</a>.</p>`;
        return;
      }
      const pageHtml = pages.slice(0, 20).map((p) => `
        <li><a class="found" href="${esc(p.url)}">
          <span class="found__title">${mark(p.title, toks)}</span>
          ${p.path ? `<span class="found__path">${esc(p.path)}</span>` : ''}
        </a></li>`).join('');
      const resHtml = res.slice(0, 40).map((r) => `
        <li><a class="found" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
          <span class="found__meta"><span class="resource__type">${esc(r.type)}</span>${r.official ? '<span class="resource__official">Офіційний ресурс</span>' : ''}</span>
          <span class="found__title">${mark(r.title, toks)}</span>
          <span class="found__desc">${mark(r.desc, toks)}</span>
          ${r.where.length ? `<span class="found__path">Розділ: ${esc(r.where.join(' · '))}</span>` : ''}
        </a></li>`).join('');
      out.innerHTML = `
        <p class="search__count">Знайдено: ${pages.length + res.length}</p>
        ${pages.length ? `<h2>Сторінки сайту</h2><ul class="found-list">${pageHtml}</ul>` : ''}
        ${res.length ? `<h2>Матеріали та ресурси</h2><ul class="found-list">${resHtml}</ul>` : ''}`;
    }

    input.value = new URLSearchParams(location.search).get('q') || '';
    input.addEventListener('input', run);
    $('form', app).addEventListener('submit', (e) => { e.preventDefault(); run(); });
    run();
    input.focus();
  }

  /* ---------- Форма зворотного зв’язку ---------- */
  function mountContact(form) {
    const qs = new URLSearchParams(location.search);
    if (qs.get('topic')) form.elements.topic.value = qs.get('topic');
    if (qs.get('grade')) form.elements.grade.value = `${qs.get('grade')} клас`;
    const note = $('.form__note', form.parentElement);

    const compose = () => {
      const f = form.elements;
      const topicText = f.topic.selectedOptions[0].textContent;
      const subject = `${SITE_NAME}: ${topicText}`;
      const lines = [`Ім’я: ${f.name.value.trim()}`, `Хто я: ${f.role.value}`];
      if (f.grade.value) lines.push(`Клас: ${f.grade.value}`);
      if (f.reply.value.trim()) lines.push(`Як відповісти: ${f.reply.value.trim()}`);
      const body = `${lines.join('\n')}\n\n${f.message.value.trim()}`;
      return { subject, body };
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const { subject, body } = compose();
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      note.hidden = false;
    });

    $('[data-copy]', form.parentElement).addEventListener('click', async (e) => {
      if (!form.reportValidity()) return;
      const { subject, body } = compose();
      const text = `Кому: ${EMAIL}\nТема: ${subject}\n\n${body}`;
      try {
        await navigator.clipboard.writeText(text);
        e.target.textContent = 'Скопійовано ✓';
      } catch {
        window.prompt('Скопіюйте текст листа:', text);
      }
    });
  }

  /* ---------- Слайдер зі слайдами проєкту ---------- */
  function mountSlider(box) {
    const track = $('.slider__track', box);
    const step = () => track.clientWidth;
    $('[data-dir="prev"]', box).addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    $('[data-dir="next"]', box).addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    const count = $('.slider__count', box);
    const total = $$('.slider__slide', box).length;
    const update = () => { count.textContent = `${Math.round(track.scrollLeft / step()) + 1} / ${total}`; };
    track.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------- Запуск ---------- */
  const box = mainBox();
  if (box) {
    if (grade && /^students\/\d\/tests$/.test(pageKey)) mountQuizHub(box, grade);
    if (grade && /^students\/\d\/games$/.test(pageKey)) mountPhishGame(box);
    if (pageKey === 'students/8/practice') mountLogicTrainer(box);
    if (grade && /^students\/\d\/schedule$/.test(pageKey)) mountSchedule(box, grade);
  }
  fixPlaceholders();
  const s = $('#search-app'); if (s) mountSearch(s);
  const c = $('form[data-contact]'); if (c) mountContact(c);
  $$('[data-slider]').forEach(mountSlider);
})();
