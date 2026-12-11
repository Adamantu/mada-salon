// Генератор сайта Mada: данные -> статичный index.html (без картинок, вся графика — SVG/CSS).
// Запуск: node build.mjs
import { writeFileSync } from 'node:fs';

/* ───────── Данные (перенесены с прайс-листов) ───────── */
// Валюта в прайсах не указана. Впишите сюда, например '₸' — и она появится у всех цен.
const CUR = '₸';

// [название, длительность, цена за 1, цена в курсе, сеансов в курсе, цена курса]
const procedures = [
  ['LPG массаж', '35 минут', 15000, 12000, 10, 120000],
  ['Мадеротерапия', '60 минут', 20000, 15000, 10, 150000],
  ['Вакуумный массаж', '30–40 минут', 10000, 8000, 5, 40000],
  ['Субдермальный массаж', '30–40 минут', 10000, 8000, 5, 40000],
  ['Лазерный липолиз', '30 минут', 7000, 5000, 5, 25000],
  ['РФ лифтинг тела', '30 минут', 9000, 7000, 6, 42000],
  ['Ультразвуковая кавитация', '30 минут', 9000, 7000, 6, 42000],
  ['Точечный лифтинг', '30 минут', 6000, 4000, 10, 40000],
  ['Миостимуляция', '30 минут', 6000, 4000, 10, 40000],
  ['Прессотерапия', '30 минут', 6000, 4000, 10, 40000],
  ['Фитотерапия', '30 минут', 6000, 4000, 3, 12000],
  ['СПА капсула', '30 минут', 6000, 4000, 3, 12000],
  ['Виски-пеленание (бандажное обёртывание)', '1,5 часа', 30000, 25000, 4, 100000],
  ['Бразильская попка', '30 минут', 9000, 7000, 5, 35000],
  ['Микровейв', '30–60 минут', 15000, 12000, 3, 36000],
];

// [название, срок, состав (строка с процедурами), цена, скидка %, итоговая цена, vip?]
const courses = [
  { n: 'Красивый живот', term: '3 сеанса', price: 25000,
    inc: ['Точечный лифтинг', 'кавитация', 'миостимуляция', 'лазерный липолиз', 'вакуумный массаж', 'горячий вакуум', 'микровэйв', 'субдермальный массаж'] },
  { n: 'Экспресс курс', term: '3 сеанса по 3–4 процедуры', note: 'по времени 1,5–2 часа', price: 50000 },
  { n: 'Знакомство', term: '5 дней', count: '15 процедур', price: 80000,
    inc: ['Кавитация', 'прессотерапия', 'миостимуляция', 'лазерный липолиз', 'РФ лифтинг тела', 'фитотерапия', 'обёртывание', 'вакуумный массаж', 'субдермальный массаж', 'точечный лифтинг'] },
  { n: 'Плоский живот', term: '10 сеансов', old: 120000, off: 20, price: 96000,
    inc: ['Точечный лифтинг', 'кавитация', 'миостимуляция', 'лазерный липолиз', 'вакуумный массаж', 'горячий вакуум', 'микровэйв', 'субдермальный массаж'] },
  { n: 'Стандарт', term: '10 дней', count: '30 процедур', old: 160000, off: 10, price: 144000,
    inc: ['Кавитация', 'прессотерапия', 'миостимуляция', 'лазерный липолиз', 'РФ лифтинг тела', 'фитотерапия', 'обёртывание', 'вакуумный массаж', 'субдермальный массаж', 'точечный лифтинг'] },
  { n: 'Антицеллюлитный', term: '15 сеансов', count: '30–35 процедур', old: 240000, off: 30, price: 168000,
    note: 'Процедуры проводятся на ноги и ягодицы',
    inc: ['LPG массаж', 'кавитация', 'прессотерапия', 'миостимуляция', 'лазерный липолиз', 'РФ лифтинг тела', 'фитотерапия', 'обёртывание', 'вакуумный массаж', 'субдермальный массаж', 'точечный лифтинг'] },
  { n: 'Прощай пивной животик', term: '12 сеансов', old: 220000, off: 15, price: 187000,
    inc: ['Прессотерапия', 'кавитация', 'миостимуляция', 'фитотерапия', 'обёртывание', 'лазерный липолиз', 'вакуумный массаж', 'горячий вакуум', 'микровэйв', 'роликовый массаж'] },
  { n: 'Восстановление после родов', term: '15 сеансов', count: '45 процедур', old: 240000, off: 20, price: 192000,
    inc: ['LPG массаж', 'прессотерапия', 'миостимуляция', 'лазерный липолиз', 'фитотерапия', 'обёртывание', 'вакуумный массаж', 'субдермальный массаж', 'точечный лифтинг', 'микровейв', 'кавитация', 'РФ лифтинг тела'] },
  { n: 'Интенсив', term: '15 дней', count: '45 процедур', old: 240000, off: 15, price: 204000,
    inc: ['LPG массаж', 'кавитация', 'прессотерапия', 'миостимуляция', 'лазерный липолиз', 'РФ лифтинг тела', 'фитотерапия', 'обёртывание', 'вакуумный массаж', 'субдермальный массаж', 'точечный лифтинг'] },
  { n: 'Супер микс', term: '20 дней', count: '60 процедур', old: 320000, off: 20, price: 256000,
    inc: ['LPG массаж', 'кавитация', 'микровейв', 'прессотерапия', 'миостимуляция', 'лазерный липолиз', 'РФ лифтинг тела', 'фитотерапия', 'обёртывание', 'вакуумный массаж', 'субдермальный массаж', 'точечный лифтинг'] },
  { n: 'Идеальное тело', term: '30 дней', count: '90 процедур', old: 480000, off: 30, price: 336000,
    inc: ['LPG массаж', 'кавитация', 'микровейв', 'мадеротерапия', 'прессотерапия', 'миостимуляция', 'лазерный липолиз', 'РФ лифтинг тела', 'фитотерапия', 'обёртывание', 'вакуумный массаж', 'субдермальный массаж', 'точечный лифтинг'] },
  { n: 'VIP', term: '3 календарных месяца посещений', note: '5 дней в неделю', old: 1440000, off: 70, price: 432000, vip: true },
];

const unlimited = [
  { p: '1 месяц', price: 150000, was: 240000 },
  { p: '3 месяца', price: 336000, was: 432000 },
  { p: '6 месяцев', price: 449000, was: 864000 },
  { p: '12 месяцев', price: 595000, was: 1741000 },
];

/* ───────── Проверка данных ───────── */
for (const [n, , one, inCourse, cnt, total] of procedures)
  if (inCourse * cnt !== total) throw new Error(`Процедура «${n}»: ${inCourse}×${cnt} ≠ ${total}`);
for (const c of courses)
  if (c.off && Math.round(c.old * (1 - c.off / 100)) !== c.price) throw new Error(`Курс «${c.n}»: скидка не сходится`);

/* ───────── Хелперы ───────── */
const WA = '77000800845'; // +7 700 080 0845
const qa = (s) => esc(s).replace(/"/g, '&quot;');
const WA_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.27-1.5A9.9 9.9 0 1 0 12.04 2Zm5.8 14.12c-.25.7-1.45 1.34-2 1.4-.52.06-1.17.09-1.9-.12a17 17 0 0 1-1.72-.64c-3.03-1.31-5-4.36-5.15-4.56-.15-.2-1.23-1.64-1.23-3.12s.78-2.2 1.05-2.5c.28-.3.6-.38.8-.38h.58c.19 0 .43-.07.67.5.25.6.85 2.08.92 2.23.08.15.12.33.02.52-.1.2-.15.33-.3.5-.15.18-.31.4-.44.53-.15.15-.3.3-.13.6.17.3.77 1.27 1.65 2.05 1.14 1 2.1 1.32 2.4 1.47.3.15.47.13.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.76.83 2.06.98.3.15.5.23.57.35.08.13.08.73-.17 1.43Z"/></svg>';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const num = (n) => n.toLocaleString('ru-RU').replace(/ /g, ' '); // 15 000 с узким пробелом
const money = (n) => `${num(n)}${CUR ? ' ' + CUR : ''}`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ───────── Фигура: линейный рисунок, вместо фото ───────── */
/* ───────── Разметка ───────── */
const about = {
  "LPG массаж": "Аппаратный массаж: вакуум и ролики разминают ткани и разгоняют кровь и лимфу. Помогает сгладить «апельсиновую корку», убрать отёчность и сделать кожу плотнее.",
  "Мадеротерапия": "Ручной массаж деревянными валиками и чашами. Разбивает жировые уплотнения, запускает отток лишней жидкости и помогает чётче обозначить контуры тела.",
  "Вакуумный массаж": "Вакуумные насадки мягко втягивают кожу и усиливают кровоток в тканях. Помогает при целлюлите и отёках, выравнивает рельеф кожи.",
  "Субдермальный массаж": "Глубокий аппаратный массаж, который работает с подкожным слоем. Разрабатывает плотные участки жировой ткани и улучшает рельеф кожи.",
  "Лазерный липолиз": "Лазер малой мощности воздействует на жировые клетки и помогает им отдать содержимое. Уменьшает локальные жировые отложения на животе, бёдрах и боках.",
  "РФ лифтинг тела": "Радиочастотный ток прогревает глубокие слои кожи и запускает выработку собственного коллагена. Кожа подтягивается, становится плотнее и упруже.",
  "Ультразвуковая кавитация": "Ультразвук создаёт в жировой ткани микропузырьки, которые разрушают оболочки жировых клеток. Организм выводит их естественным путём, и объёмы в проблемных зонах уменьшаются.",
  "Точечный лифтинг": "Прицельная работа по отдельным зонам, где кожа потеряла упругость. Подтягивает контур и улучшает тонус кожи.",
  "Миостимуляция": "Лёгкие электрические импульсы заставляют мышцы сокращаться, как при тренировке. Укрепляет мышцы, улучшает тонус и форму тела.",
  "Прессотерапия": "Воздушные манжеты волнами сжимают ткани и гонят лимфу. Снимает отёки и тяжесть в ногах, ускоряет вывод лишней жидкости.",
  "Фитотерапия": "Травяные составы и тепло расслабляют тело и ускоряют обмен веществ. Помогает снять отёчность и подготовить кожу к другим процедурам.",
  "СПА капсула": ["Выводит токсины и лишнюю жидкость", "Улучшает микроциркуляцию крови", "Снимает напряжение в мышцах", "Помогает снять стресс", "Очищает и омолаживает кожу", "Сжигает калории", "Стимулирует потерю веса"],
  "Виски-пеленание (бандажное обёртывание)": "Бинты, пропитанные активным составом, плотно облегают тело. Хорошо снимает отёчность, помогает уменьшить объёмы и подтягивает кожу.",
  "Бразильская попка": "Комплекс процедур для ягодиц. Подтягивает кожу, подчёркивает форму и улучшает упругость.",
  "Микровейв": "Микроволны прогревают глубокие слои и воздействуют на жировые отложения. Подтягивает кожу и уменьшает локальные объёмы."
};
for (const [n] of procedures) if (!about[n]) throw new Error('Нет описания: ' + n);
const ses = (n) => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? 'сеанс' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'сеанса' : 'сеансов');
const pick = (id, group, name, opt, price, label) =>
  `<button class="pick" type="button" aria-pressed="false" data-id="${id}" data-group="${group}" data-name="${qa(name)}" data-opt="${qa(opt)}" data-price="${price}">${label}</button>`;
const procRows = procedures.map(([n, dur, one, inCourse, cnt, total], i) => {
  const off = Math.round((1 - inCourse / one) * 100);
  return `
        <tr data-reveal style="--i:${i % 4}">
          <th scope="row"><span class="p-name">${esc(n)}</span><span class="p-dur">${esc(dur)}</span>${Array.isArray(about[n]) ? `<ul class="p-list">${about[n].map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<span class="p-desc">${esc(about[n])}</span>`}
            <span class="p-pick">${pick('p' + i + 'a', 'p' + i, n, '1 процедура', one, 'Выбрать 1 процедуру')}${pick('p' + i + 'b', 'p' + i, n, 'курс, ' + ses(cnt), total, 'Выбрать курс · ' + ses(cnt))}</span></th>
          <td data-label="За 1 процедуру"><span class="n">${money(one)}</span></td>
          <td data-label="В курсе"><span class="n">${money(inCourse)}</span><span class="pill">−${off}%</span></td>
          <td data-label="Кол-во сеансов за курс"><span class="n">${cnt}</span></td>
          <td data-label="Цена курса"><span class="n n-strong">${money(total)}</span></td>
        </tr>`;
}).join('');

const sorted = [...courses].sort((a, b) => a.price - b.price);
// VIP — всегда последним, на всю ширину
const ordered = [...sorted.filter((c) => !c.vip), ...sorted.filter((c) => c.vip)];

const courseRows = ordered.map((c, i) => {
  const meta = [c.term, c.count].filter(Boolean).join(' · ');
  const incl = c.inc ? `<p class="c-desc">${esc(cap(c.inc.join(', ')))}. Процедуры назначаются индивидуально.</p>`
    : c.vip ? '<p class="c-desc">Процедуры назначаются индивидуально.</p>' : '';
  const note = c.note ? `<p class="c-note">${esc(c.note)}</p>` : '';
  const old = c.old ? `<span class="was">вместо ${money(c.old)}</span><span class="pill">−${c.off}%</span>` : '';
  return `
        <li class="course" data-reveal style="--i:${i % 2}">
          <p class="r-label"><b>${esc(c.n)}</b> — ${esc(meta)}</p>
          ${note}
          <p class="r-price"><span class="now">${money(c.price)}</span>${old}</p>
          ${incl}
          ${pick('c' + i, 'c' + i, c.n, meta, c.price, '<span class="t-off">Выбрать</span><span class="t-on">Выбрано</span>')}
        </li>`;
}).join('');

const unlRows = unlimited.map((u, i) => `
          <li class="row" data-reveal style="--i:${i}">
            <p class="r-label">${esc(u.p)} —</p>
            <p class="r-price"><span class="now" data-count="${u.price}">${money(u.price)}</span><span class="was">вместо ${money(u.was)}</span></p>
            ${pick('u' + i, 'u' + i, 'Безлимит', u.p, u.price, '<span class="t-off">Выбрать</span><span class="t-on">Выбрано</span>')}
          </li>`).join('');

const unlInc = ['миостимуляция', 'кавитация', 'микровейв', 'прессотерапия', 'вакуумный массаж', 'субдермальный массаж', 'LPG массаж', 'точечный лифтинг', 'РФ лифтинг', 'фитотерапия', 'обёртывание', 'спа капсула'];

const maxOff = Math.max(...courses.map((c) => c.off || 0));

const css = `
:root{
  --bg:#f7ecec; --surface:#fbf4f3; --ink:#3d3337; --muted:#6c5f64; --line:#b8a8ad;
  --rose:#e8c6c4; --peach:#f3dccd; --wine:#8e1b3f; --wine-deep:#561026; --on-wine:#fbeaea;
  --ease-out:cubic-bezier(.23,1,.32,1);
  --serif:"Cormorant Garamond","Cormorant",Georgia,"Times New Roman",serif;
  --sans:"Manrope",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  --wrap:min(1180px,100% - 48px);
}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth;scroll-padding-top:84px;-webkit-text-size-adjust:100%}
body{background:var(--bg);color:var(--ink);font:400 1rem/1.6 var(--sans);-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit}
img,svg{display:block;max-width:100%}
.wrap{width:var(--wrap);margin-inline:auto}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
:focus-visible{outline:2px solid var(--wine);outline-offset:3px;border-radius:4px}
.skip{position:absolute;left:12px;top:-60px;background:var(--ink);color:#fff;padding:10px 16px;border-radius:8px;z-index:100;transition:top .15s}
.skip:focus{top:12px}

/* типографика */
h1,h2,h3{font-family:var(--serif);font-weight:500;line-height:1;letter-spacing:-.01em}
.n,.now,.was,.plan-p{font-feature-settings:"lnum" 1,"tnum" 1}

/* кнопки */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5em;min-height:48px;padding:0 26px;border-radius:999px;font:600 .95rem/1 var(--sans);text-decoration:none;border:1.5px solid var(--wine);cursor:pointer;transition:transform .16s var(--ease-out),background-color .2s,color .2s,border-color .2s}
.btn:active{transform:scale(.97)}
.btn-primary{background:var(--wine);color:#fff}
.btn-ghost{background:transparent;color:var(--wine)}
@media (hover:hover) and (pointer:fine){
  .btn-primary:hover{background:var(--wine-deep);border-color:var(--wine-deep)}
  .btn-ghost:hover{background:var(--wine);color:#fff}
}

/* шапка */
.top{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--bg) 78%,transparent);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%);border-bottom:1px solid transparent;transition:border-color .2s}
.top.stuck{border-bottom-color:color-mix(in srgb,var(--line) 55%,transparent)}
.top .wrap{display:flex;align-items:center;justify-content:space-between;height:84px;gap:24px}
.logo{display:block;text-decoration:none}
.logo img{display:block;height:72px;width:auto}
.top nav{display:flex;gap:32px}
.top nav a{font-size:.92rem;font-weight:500;text-decoration:none;position:relative;padding:6px 0}
.top nav a::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1.5px;background:var(--wine);transform:scaleX(0);transform-origin:left;transition:transform .25s var(--ease-out)}
.top .btn{min-height:42px;padding:0 20px;font-size:.88rem}
@media (hover:hover) and (pointer:fine){.top nav a:hover::after{transform:scaleX(1)}}
@media (max-width:760px){.top nav{display:none}.top .wrap{height:72px}.logo img{height:58px}}

/* hero */
.hero{position:relative;min-height:min(820px,calc(100svh - 84px));display:flex;align-items:center;padding:48px 0 40px;isolation:isolate;overflow:hidden}
.hero>.wrap{width:var(--wrap)}
.hero .wrap{position:relative;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);align-items:center;gap:24px}
.hero-links{grid-column:1/-1}
.hero-copy{position:relative;z-index:2}
.hero h1{font-size:clamp(3.2rem,7.4vw,6.8rem);font-weight:400;line-height:.94;letter-spacing:-.025em}
.hero h1 em{display:block;font-style:italic;font-weight:400;color:var(--wine);margin-top:.06em}
.lead{max-width:34ch;margin-top:28px;font-size:1.12rem;line-height:1.6;color:var(--muted)}
.hero-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:34px}
.hero-links{position:relative;z-index:2;display:grid;grid-template-columns:repeat(3,1fr);margin-top:56px;border-top:1px solid color-mix(in srgb,var(--line) 70%,transparent)}
.hero-links a{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:20px 24px 4px 0;text-decoration:none;font:500 1.55rem/1.2 var(--serif);transition:color .2s}
.hero-links a span{font:500 .82rem/1 var(--sans);color:var(--muted)}
@media (hover:hover) and (pointer:fine){.hero-links a:hover{color:var(--wine)}}
@media (max-width:860px){
  .hero{align-items:flex-start;padding-top:36px}
  .hero .wrap{grid-template-columns:1fr}

  .hero h1{font-size:clamp(3.1rem,15vw,5rem)}
  .lead{max-width:30ch;font-size:1.05rem;color:var(--ink)}
  .hero-links{margin-top:40px;grid-template-columns:1fr}
  .hero-links a{padding:14px 0;border-bottom:1px solid color-mix(in srgb,var(--line) 45%,transparent)}
  .hero-links a:last-child{border:0}
}

/* hero: один выход при загрузке */
@media (prefers-reduced-motion:no-preference){
  .hero-copy > *,.hero-links{opacity:0;transform:translateY(14px);animation:rise .7s var(--ease-out) forwards}
  .hero-copy > :nth-child(1){animation-delay:.05s}
  .hero-copy > :nth-child(2){animation-delay:.17s}
  .hero-copy > :nth-child(3){animation-delay:.28s}
  .hero-links{animation-delay:.42s}
  .hero-art{animation:wipe 2.4s cubic-bezier(.65,0,.35,1) .2s backwards}
  .poster-art.in{animation:wipe 2.4s cubic-bezier(.65,0,.35,1) backwards}
}
@keyframes rise{to{opacity:1;transform:none}}
@keyframes blob{to{opacity:1;transform:none}}
@keyframes wipe{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}

/* секции */
section.block{padding:clamp(72px,10vw,128px) 0}
.sec-head{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,.7fr);gap:24px 40px;align-items:end;margin-bottom:clamp(32px,5vw,56px)}
.sec-head h2{font-size:clamp(2.6rem,5.6vw,4.6rem);font-weight:400;letter-spacing:-.02em}
.sec-head p{color:var(--muted);max-width:44ch;justify-self:end}
@media (max-width:860px){.sec-head{grid-template-columns:1fr}.sec-head p{justify-self:start}}

/* таблица процедур */
.table-wrap{background:var(--surface);border-radius:28px;padding:clamp(8px,2vw,20px) clamp(8px,3vw,36px)}
table{width:100%;border-collapse:collapse}
caption{text-align:left}
thead th{font:600 .8rem/1.3 var(--sans);color:var(--muted);text-align:right;padding:22px 16px 16px;border-bottom:1px solid var(--line);vertical-align:bottom}
thead th:first-child{text-align:left;padding-left:0}
tbody th{text-align:left;padding:20px 16px 20px 0;font-weight:400;border-bottom:1px solid color-mix(in srgb,var(--line) 40%,transparent)}
tbody td{text-align:right;padding:20px 16px;border-bottom:1px solid color-mix(in srgb,var(--line) 40%,transparent);white-space:nowrap}
tbody tr:last-child th,tbody tr:last-child td{border-bottom:0}
.p-name{display:block;font:500 1.4rem/1.15 var(--serif);max-width:24ch}
.p-dur{display:block;margin-top:4px;font:italic 400 .98rem/1.2 var(--serif);color:var(--muted)}
.p-desc{display:block;margin-top:10px;max-width:46ch;font:400 .92rem/1.55 var(--sans);color:var(--muted);white-space:normal}
.p-list{list-style:none;padding:0;margin-top:10px;display:grid;gap:3px;font:400 .92rem/1.5 var(--sans);color:var(--muted);white-space:normal}
.p-list li{padding-left:16px;position:relative}
.p-list li::before{content:"";position:absolute;left:0;top:.62em;width:6px;height:6px;border-radius:50%;background:var(--rose)}
.n{font:500 1.5rem/1 var(--serif)}
.n-strong{color:var(--wine);font-weight:600}
.pill{display:inline-block;margin-left:10px;padding:3px 9px;border-radius:999px;background:var(--rose);color:var(--wine-deep);font:700 .74rem/1.3 var(--sans);vertical-align:middle;font-feature-settings:"lnum" 1}
tbody tr{transition:background-color .2s}
@media (hover:hover) and (pointer:fine){tbody tr:hover{background:color-mix(in srgb,var(--peach) 55%,transparent)}}
@media (max-width:860px){
  .table-wrap{padding:6px 20px}
  thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
  table,tbody,tr,th,td{display:block}
  tbody tr{padding:22px 0;border-bottom:1px solid color-mix(in srgb,var(--line) 55%,transparent);display:grid;grid-template-columns:1fr 1fr;gap:14px 16px}
  tbody tr:last-child{border:0}
  tbody th{grid-column:1/-1;padding:0;border:0}
  tbody td{padding:0;border:0;text-align:left;white-space:normal}
  tbody td::before{content:attr(data-label);display:block;font:600 .74rem/1.2 var(--sans);color:var(--muted);margin-bottom:5px}
  td[data-label="Цена курса"]{grid-column:1/-1;padding-top:12px;border-top:1px dashed color-mix(in srgb,var(--line) 70%,transparent)}
  td[data-label="Цена курса"] .n{font-size:1.9rem}
}

/* постер: безлимит и курсы */
.poster{position:relative;overflow:hidden;isolation:isolate}
.blob{position:absolute;z-index:-1;display:block;border-radius:58% 42% 50% 50% / 46% 58% 42% 54%;animation:drift 22s ease-in-out infinite alternate;will-change:transform}
.b-rose{background:var(--rose);width:min(46vw,620px);aspect-ratio:1.1;top:-14%;right:-12%}
.b-peach{background:var(--peach);width:min(54vw,720px);aspect-ratio:1.3;bottom:-20%;left:-12%;animation-duration:28s;animation-direction:alternate-reverse}
.alt .b-rose{top:auto;bottom:-10%;right:-14%}
.alt .b-peach{bottom:auto;top:-12%;left:-14%}
@keyframes drift{to{transform:translate(-18px,14px) rotate(4deg)}}
.poster h2{font-size:clamp(3.6rem,10vw,8.2rem);line-height:.9;font-weight:500;letter-spacing:-.02em;color:var(--wine-deep);margin-bottom:clamp(28px,4.5vw,56px)}
.poster-note{max-width:46ch;margin:-12px 0 clamp(28px,4vw,48px);color:var(--muted)}
.poster-grid{max-width:620px}
.rows{list-style:none;padding:0;display:grid;gap:clamp(20px,3vw,36px)}
.rows.cols{grid-template-columns:repeat(2,minmax(0,1fr));gap:36px 64px}
.r-label{font:500 1.05rem/1.35 var(--sans);color:var(--ink)}
.r-label b{font-weight:700}
.r-price{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 16px;margin-top:2px}
.now{font:400 clamp(2.6rem,5.2vw,4rem)/1.05 var(--serif);color:#6a1233}
.was{font:400 .92rem/1.3 var(--sans);color:var(--muted);background:linear-gradient(currentColor,currentColor) 0 56%/100% 1px no-repeat;transition:background-size .8s var(--ease-out) .4s}
.js [data-reveal]:not(.in) .was{background-size:0 1px}
.c-note{font:italic 400 1.02rem/1.35 var(--serif);color:var(--muted);margin-top:2px}
.course{padding-top:20px;border-top:1px solid color-mix(in srgb,var(--line) 55%,transparent)}
.course .now{font-size:clamp(2.3rem,4vw,3.2rem)}
.course .pill{margin:0}
.c-desc{margin-top:10px;font:400 .92rem/1.55 var(--sans);color:var(--muted)}
.c-desc b{font-weight:700;color:var(--ink)}
.unl-info{margin-top:clamp(28px,4vw,44px)}
.u-lead{font:500 1.05rem/1.5 var(--sans);color:var(--ink)}
.row,.course{transition:transform .35s var(--ease-out)}
@media (hover:hover) and (pointer:fine){.row:hover,.course:hover{transform:translateX(6px)}}
.hero-art,.poster-art,.cta-art{position:absolute;right:0;bottom:0;pointer-events:none;z-index:0}
.hero-art img,.poster-art img,.cta-art img{display:block;height:100%;width:auto}
.hero-art{height:min(94%,780px)}
.poster-art{height:min(88%,720px)}
.cta-art{height:min(72%,520px);opacity:.55}
.js .poster-art:not(.in){clip-path:inset(0 0 100% 0)}
.poster>.wrap,.cta>.wrap{position:relative;z-index:1}
/* появление при прокрутке: один раз, без блокировки hover */
.js [data-reveal]:not(.in){opacity:0}
.js [data-reveal].in{animation:reveal .8s var(--ease-out) calc(var(--i,0) * 90ms) backwards}
@keyframes reveal{from{opacity:0;transform:translateY(20px)}}
@media (max-width:980px){.rows.cols{grid-template-columns:1fr}}
@media (max-width:760px){
  .hero-art{height:62%;right:-8%;opacity:.5}
  .poster-art{height:56%;right:-10%;opacity:.55;z-index:0}
  .cta-art{height:46%;opacity:.3}
}

/* выбор и корзина */
.pick{font:600 .84rem/1.2 var(--sans);min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid var(--wine);background:transparent;color:var(--wine);cursor:pointer;transition:transform .16s var(--ease-out),background-color .2s,color .2s}
.pick:active{transform:scale(.97)}
.pick[aria-pressed="true"]{background:var(--wine);color:#fff}
.pick .t-on,.pick[aria-pressed="true"] .t-off{display:none}
.pick[aria-pressed="true"] .t-on{display:inline}
.pick[aria-pressed="true"]::before{content:"✓ "}
@media (hover:hover) and (pointer:fine){.pick:not([aria-pressed="true"]):hover{background:color-mix(in srgb,var(--wine) 10%,transparent)}}
.p-pick{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.course>.pick,.row>.pick{margin-top:12px}
tbody tr.sel{background:color-mix(in srgb,var(--peach) 60%,transparent)}
.cart{position:fixed;left:0;right:0;bottom:0;z-index:60;padding-bottom:env(safe-area-inset-bottom);background:color-mix(in srgb,var(--surface) 92%,transparent);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%);border-top:1px solid color-mix(in srgb,var(--line) 60%,transparent);box-shadow:0 -10px 30px rgba(86,16,38,.08);transform:translateY(0);transition:transform .45s var(--ease-out)}
.cart[hidden]{display:block;transform:translateY(110%);visibility:hidden;transition:transform .45s var(--ease-out),visibility 0s .45s}
.cart-bar{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:76px}
.cart-sum{display:flex;align-items:center;gap:12px;min-height:48px;border:0;background:none;cursor:pointer;font:inherit;color:var(--ink);text-align:left;padding:0}
.cart-count{display:inline-grid;place-items:center;min-width:28px;height:28px;padding:0 8px;border-radius:999px;background:var(--rose);color:var(--wine-deep);font:700 .85rem/1 var(--sans)}
.cart-total{font:600 1.7rem/1 var(--serif);color:var(--wine)}
.cart-more{font-size:.8rem;color:var(--muted);text-decoration:underline;text-underline-offset:3px}
.cart-panel{max-height:46vh;overflow:auto;padding:18px 0 4px;border-bottom:1px solid color-mix(in srgb,var(--line) 45%,transparent)}
.cart-panel[hidden]{display:none}
.cart-list{list-style:none;padding:0;display:grid;gap:2px}
.cart-list li{display:flex;align-items:center;gap:12px;justify-content:space-between;padding:8px 0;border-bottom:1px dashed color-mix(in srgb,var(--line) 55%,transparent)}
.cart-list .ci{min-width:0}
.cart-list b{font-weight:600}
.cart-list small{display:block;color:var(--muted)}
.cart-list .cp{white-space:nowrap;font:500 1.15rem/1 var(--serif)}
.cart-x{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:none;color:var(--muted);font-size:1.4rem;line-height:1;cursor:pointer}
.cart-foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 16px;padding:12px 0 14px;font-size:.8rem;color:var(--muted)}
.cart-foot button{border:0;background:none;color:var(--wine);font:600 .8rem/1 var(--sans);cursor:pointer;text-decoration:underline;text-underline-offset:3px;min-height:32px}
body.has-cart{padding-bottom:92px}
@media (max-width:560px){.cart-total{font-size:1.45rem}.cart-bar .btn{padding:0 18px;font-size:.88rem}.cart-more{display:none}}

/* запись */
.cta{position:relative;overflow:hidden;text-align:center;isolation:isolate}
.cta h2{font-size:clamp(2.8rem,7vw,5.6rem);font-weight:400;letter-spacing:-.02em}
.cta p{max-width:40ch;margin:22px auto 34px;color:var(--muted);font-size:1.1rem}
.cta .cta-tel{margin:18px auto 0;font-size:1rem}
.cta .cta-tel a{text-underline-offset:4px}

footer{padding:36px 0 44px;border-top:1px solid color-mix(in srgb,var(--line) 55%,transparent);color:var(--muted);font-size:.88rem}
footer .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 32px}
footer img{display:block;height:72px;width:auto}

@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .blob{animation:none}
  .btn,.row,.course,tbody tr,.was{transition-duration:0s}
}
@media (prefers-reduced-transparency:reduce){.top{background:var(--bg);backdrop-filter:none}}
`;

const js = `
document.documentElement.classList.add('js');
const bar=document.querySelector('.top');
const onScroll=()=>bar.classList.toggle('stuck',scrollY>8);
onScroll();addEventListener('scroll',onScroll,{passive:true});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fmt=n=>n.toLocaleString('ru-RU').replace(/\u00a0/g,'\u202f')+'\u202f₸';
const countUp=el=>{
  const to=+el.dataset.count,t0=performance.now(),d=1100;
  const tick=t=>{const k=Math.min((t-t0)/d,1),e=1-Math.pow(1-k,4);el.textContent=fmt(Math.round(to*e));if(k<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
};
const show=el=>{el.classList.add('in');if(!calm)el.querySelectorAll('[data-count]').forEach(countUp)};
const WA='${WA}';
const sel=new Map();
const cart=document.getElementById('cart'),list=document.getElementById('cart-list'),panel=document.getElementById('cart-panel'),sumBtn=document.getElementById('cart-sum'),wa=document.getElementById('cart-wa');
const plain=n=>fmt(n).replace(/\u202f/g,' ');
const render=()=>{
  const all=[...sel.values()],total=all.reduce((a,x)=>a+x.price,0);
  document.querySelectorAll('.pick').forEach(b=>{const on=sel.has(b.dataset.id);b.setAttribute('aria-pressed',on);const r=b.closest('tr');if(r)r.classList.toggle('sel',!!r.querySelector('.pick[aria-pressed="true"]'))});
  cart.hidden=!all.length;document.body.classList.toggle('has-cart',all.length>0);
  document.getElementById('cart-count').textContent=all.length;
  document.getElementById('cart-total').textContent=fmt(total);
  list.innerHTML='';
  all.forEach(x=>{const li=document.createElement('li');li.innerHTML='<span class="ci"><b></b><small></small></span><span class="cp"></span><button class="cart-x" type="button" aria-label="Убрать">×</button>';
    li.querySelector('b').textContent=x.name;li.querySelector('small').textContent=x.opt;li.querySelector('.cp').textContent=fmt(x.price);
    li.querySelector('.cart-x').onclick=()=>{sel.delete(x.id);render()};list.appendChild(li)});
  const msg='Здравствуйте! Хочу записаться в Mada.'+(all.length?'\\n\\nВыбрано:\\n'+all.map((x,i)=>(i+1)+'. '+x.name+' — '+x.opt+' — '+plain(x.price)).join('\\n')+'\\n\\nИтого по прайсу: '+plain(total):'');
  wa.href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
  if(!all.length){panel.hidden=true;sumBtn.setAttribute('aria-expanded','false')}
};
document.addEventListener('click',e=>{
  const b=e.target.closest('.pick');if(!b)return;
  const d=b.dataset,was=sel.has(d.id);
  sel.forEach((v,k)=>{if(v.group===d.group)sel.delete(k)});
  if(!was)sel.set(d.id,{id:d.id,group:d.group,name:d.name,opt:d.opt,price:+d.price});
  render();
});
sumBtn.onclick=()=>{const o=panel.hidden;panel.hidden=!o;sumBtn.setAttribute('aria-expanded',o)};
document.getElementById('cart-clear').onclick=()=>{sel.clear();render()};
render();
const items=document.querySelectorAll('[data-reveal],[data-draw]');
if(calm||!('IntersectionObserver' in window)){items.forEach(e=>e.classList.add('in'))}
else{
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){show(e.target);io.unobserve(e.target)}}),{threshold:.2,rootMargin:'0px 0px -6% 0px'});
  items.forEach(e=>io.observe(e));
}
`;

const html = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mada — коррекция фигуры: процедуры и курсы</title>
<meta name="description" content="Салон красоты Mada: ${procedures.length} процедур для коррекции фигуры — LPG массаж, кавитация, лазерный липолиз, РФ-лифтинг. Курсы со скидкой до ${maxOff}% и безлимит от месяца.">
<meta name="theme-color" content="#f7ecec">
<meta property="og:title" content="Mada — коррекция фигуры">
<meta property="og:description" content="Процедуры по отдельности и курсами со скидкой до ${maxOff}%. Безлимит от месяца.">
<meta property="og:type" content="website">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%238e1b3f'/%3E%3Ctext x='32' y='45' font-family='Georgia,serif' font-size='38' text-anchor='middle' fill='%23fbeaea'%3EM%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@400;500;600;700&display=swap">
<style>${css}</style>
</head>
<body>
<a class="skip" href="#procedures">К ценам</a>

<header class="top">
  <div class="wrap">
    <a class="logo" href="#top" aria-label="Mada — наверх"><img src="mada-logo.webp" alt="Mada — центр красоты и коррекции фигуры" width="1000" height="561"></a>
    <nav aria-label="Разделы">
      <a href="#procedures">Процедуры</a>
      <a href="#courses">Курсы</a>
      <a href="#unlimited">Безлимит</a>
    </nav>
    <a class="btn btn-primary" href="#book">Записаться</a>
  </div>
</header>

<main id="top">
  <section class="hero" aria-labelledby="h1">
    <i class="blob b-rose" aria-hidden="true"></i><i class="blob b-peach" aria-hidden="true"></i>
    <div class="hero-art" aria-hidden="true"><img src="mada-figure.webp" alt="" width="702" height="1440" decoding="async" fetchpriority="high"></div>
    <div class="wrap">
      <div class="hero-copy">
        <h1 id="h1">Коррекция фигуры <em>в салоне Mada</em></h1>
        <p class="lead">LPG массаж, кавитация, лазерный липолиз, РФ лифтинг и ещё ${procedures.length - 4} процедур. По одной или курсом со скидкой до ${maxOff}%.</p>
        <div class="hero-cta">
          <a class="btn btn-primary" href="#book">Записаться</a>
          <a class="btn btn-ghost" href="#procedures">Смотреть цены</a>
        </div>
      </div>
      <nav class="hero-links" aria-label="Что внутри">
        <a href="#procedures">Процедуры <span>${procedures.length}</span></a>
        <a href="#courses">Курсы <span>${courses.length}</span></a>
        <a href="#unlimited">Безлимит <span>${unlimited.length}</span></a>
      </nav>
    </div>
  </section>

  <section class="block" id="procedures" aria-labelledby="h-proc">
    <div class="wrap">
      <div class="sec-head" data-reveal>
        <h2 id="h-proc">Аппаратная коррекция<br>фигуры</h2>
        <p>Цена за одну процедуру и цена, если вы берёте курс. Чем больше сеансов, тем выгоднее.</p>
      </div>
      <div class="table-wrap">
        <table>
          <caption class="sr">Аппаратная коррекция фигуры: цены за одну процедуру и в курсе</caption>
          <thead>
            <tr>
              <th scope="col">Процедура</th>
              <th scope="col">Цена за 1 процедуру</th>
              <th scope="col">Цена при покупке курса</th>
              <th scope="col">Кол-во сеансов за курс</th>
              <th scope="col">Цена за курс</th>
            </tr>
          </thead>
          <tbody>${procRows}
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="block poster alt" id="courses" aria-labelledby="h-courses">
    <i class="blob b-rose" aria-hidden="true"></i><i class="blob b-peach" aria-hidden="true"></i>
    <div class="wrap">
      <h2 id="h-courses" data-reveal>Курсы<br>процедур</h2>
      <p class="poster-note" data-reveal>От самых доступных к самым полным. Процедуры внутри курса назначаются индивидуально.</p>
      <ul class="rows cols">${courseRows}
      </ul>
    </div>
  </section>

  <section class="block poster" id="unlimited" aria-labelledby="h-unl">
    <i class="blob b-rose" aria-hidden="true"></i><i class="blob b-peach" aria-hidden="true"></i>
    <div class="poster-art" data-draw aria-hidden="true"><img src="mada-figure.webp" alt="" width="702" height="1440" decoding="async" loading="lazy"></div>
    <div class="wrap">
      <h2 id="h-unl" data-reveal>Курс<br>Безлимит</h2>
      <div class="poster-grid">
        <ol class="rows">${unlRows}
        </ol>
        <div class="unl-info" data-reveal>
          <p class="u-lead">Месячный абонемент в наш Центр. Посещение 3 раза в неделю, по 3 процедуры в день. По времени 1,5 часа.</p>
          <p class="c-desc"><b>Курс включает:</b> ${esc(unlInc.join(', '))}. Процедуры назначаются индивидуально.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="block cta" id="book" aria-labelledby="h-book">
    <div class="cta-art" aria-hidden="true"><img src="mada-figure.webp" alt="" width="702" height="1440" decoding="async" loading="lazy"></div>
    <div class="wrap">
      <h2 id="h-book">Запишитесь в Mada</h2>
      <p>Напишите нам — подскажем, какие процедуры и какой курс подойдут именно вам.</p>
      <a class="btn btn-primary" href="https://wa.me/${WA}?text=${encodeURIComponent('Здравствуйте! Хочу записаться в Mada.')}" target="_blank" rel="noopener">${WA_ICON} Написать в WhatsApp</a>
      <p class="cta-tel"><a href="tel:+${WA}">+7 700 080 0845</a></p>
    </div>
  </section>
</main>

<footer>
  <div class="wrap">
    <img src="mada-logo.webp" alt="Mada" width="1000" height="561" loading="lazy">
    <span>Процедуры назначаются индивидуально. Есть противопоказания, нужна консультация специалиста.</span>
  </div>
</footer>
<div class="cart" id="cart" hidden>
  <div class="wrap">
    <div class="cart-panel" id="cart-panel" hidden>
      <ul class="cart-list" id="cart-list"></ul>
      <div class="cart-foot"><span>Сумма по прайсу. Точную стоимость и расписание уточнит администратор.</span><button type="button" id="cart-clear">Очистить</button></div>
    </div>
    <div class="cart-bar">
      <button class="cart-sum" type="button" id="cart-sum" aria-expanded="false" aria-controls="cart-panel"><span class="cart-count" id="cart-count">0</span><span class="cart-total" id="cart-total"></span><span class="cart-more">состав</span></button>
      <a class="btn btn-primary" id="cart-wa" href="#" target="_blank" rel="noopener">${WA_ICON} Написать в WhatsApp</a>
    </div>
  </div>
</div>
<script>${js}</script>
</body>
</html>
`;

writeFileSync(new URL('./index.html', import.meta.url), html);
console.log('index.html:', (html.length / 1024).toFixed(1), 'KB');
