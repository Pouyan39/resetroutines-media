/* Peyvand · Persian wedding planner · front end */
(function () {
'use strict';

/* ---------- helpers ---------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const app = $('#app');
const LS = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const jparse = s => { try { return s ? JSON.parse(s) : null; } catch (e) { return null; } };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const enc = encodeURIComponent;
const toLatin = s => String(s == null ? '' : s).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776).replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632);
const num = v => { if (v == null || v === '') return null; const n = parseFloat(toLatin(v).replace(/٫/g, '.').replace(/[٬,\s]/g, '').replace(/[^\d.-]/g, '')); return isNaN(n) ? null : n; };
const sum = (a, f) => a.reduce((s, x) => s + (Number(f(x)) || 0), 0);
const pad = n => String(n).padStart(2, '0');
const norm2 = s => toLatin(s).toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\s]+/g, ' ').trim();
const safeUrl = u => (/^https?:\/\/[^\s"'<>]+$/i.test(String(u || '').trim()) ? String(u).trim() : '');
const newId = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const normKey = k => toLatin(k).replace(/[^A-Za-z0-9]/g, '').toUpperCase();
const fmtKey = k => (String(k || '').match(/.{1,4}/g) || []).join('-');

/* ---------- words ---------- */
const T = {
  app: ['پیوند ما', 'Peyvand'],
  tagline: ['پلنر دیجیتال عروسی ایرانی', 'Persian wedding planner'],
  welcomeTxt: ['همهٔ کارهای عروسی، مهمان‌ها و روز جشن در یک جا؛ روی گوشی شما و همراهانتان.', 'Your whole wedding — tasks, guests and the big day — in one place, on your phone and your family’s.'],
  feat1: ['چک‌لیست با موعد خودکار و یادآور تقویم', 'Checklist with automatic due dates and calendar reminders'],
  feat2: ['لینک دعوت شخصی برای هر مهمان و جواب آنلاین «میام / نمیام»', 'A personal invitation link for every guest, with online RSVP'],
  feat3: ['جای نشستن، بودجه، فروشنده‌ها، خرید و هدایا', 'Seating, budget, vendors, shopping and gifts'],
  feat4: ['روز جشن: برنامهٔ ساعتی، همراهان، ورود با QR و ماموریت عکس', 'The big day: schedule, helpers, QR check-in and photo missions'],
  new: ['ساخت پلنر جدید', 'Create a new planner'],
  haveKey: ['کلید دارم', 'I have a key'],
  pc: ['کد خرید', 'Purchase code'],
  pcHint: ['کدی که در فایل راهنمای خریدتان آمده', 'The code in the guide you received with your purchase'],
  bride: ['نام عروس', 'Bride’s name'],
  groom: ['نام داماد', 'Groom’s name'],
  brideEn: ['نام عروس به انگلیسی', 'Bride’s name in English'],
  groomEn: ['نام داماد به انگلیسی', 'Groom’s name in English'],
  brideW: ['عروس', 'Bride'],
  groomW: ['داماد', 'Groom'],
  wdate: ['تاریخ جشن', 'Wedding date'],
  wtime: ['ساعت شروع', 'Start time'],
  cur: ['واحد پول', 'Currency'],
  create: ['بساز', 'Create'],
  key: ['کلید پلنر', 'Planner key'],
  keyHint: ['کلید ۲۴ حرفی که موقع ساخت پلنر گرفتید', 'The 24-character key you got when you created the planner'],
  enter: ['ورود', 'Open'],
  keyTitle: ['کلید پلنر شما', 'Your planner key'],
  keyNote: ['این کلید را جایی امن نگه دارید (مثلاً اسکرین‌شات بگیرید). هر کس این کلید را داشته باشد، پلنر را می‌بیند و می‌تواند تغییر دهد.', 'Keep this key somewhere safe (a screenshot is fine). Anyone with this key can see and edit your planner.'],
  copyKey: ['کپی کلید', 'Copy key'],
  scanOther: ['برای باز کردن روی گوشی همسرتان، این QR را با دوربین آن گوشی اسکن کنید:', 'To open it on your partner’s phone, scan this QR with that phone’s camera:'],
  cont: ['ادامه', 'Continue'],
  back: ['برگشت', 'Back'],
  badPc: ['کد خرید درست نیست', 'That purchase code is not valid'],
  needPc: ['کد خرید را وارد کنید', 'Enter your purchase code'],
  badKey: ['این کلید پیدا نشد', 'That key was not found'],
  net: ['اتصال اینترنت برقرار نیست', 'No internet connection'],
  busy: ['لطفاً چند دقیقه دیگر دوباره امتحان کنید', 'Please try again in a few minutes'],
  err: ['خطایی پیش آمد؛ دوباره امتحان کنید', 'Something went wrong — please try again'],
  offline: ['آفلاین هستید؛ تغییرات بعداً ذخیره می‌شوند', 'You’re offline — changes will sync later'],
  retry: ['دوباره', 'Try again'],
  t_home: ['خانه', 'Home'], t_tasks: ['کارها', 'Tasks'], t_guests: ['مهمان‌ها', 'Guests'], t_money: ['هزینه‌ها', 'Money'], t_day: ['روز جشن', 'The day'],
  s_check: ['چک‌لیست', 'Checklist'], s_appt: ['قرارها', 'Appointments'], s_sofreh: ['سفره عقد', 'Sofreh Aghd'],
  s_list: ['فهرست', 'List'], s_tables: ['میزها', 'Tables'], s_door: ['ورودی', 'Check-in'],
  s_budget: ['بودجه', 'Budget'], s_vendor: ['فروشنده‌ها', 'Vendors'], s_shop: ['خرید', 'Shopping'], s_gift: ['هدایا', 'Gifts'],
  s_prog: ['برنامه', 'Schedule'], s_help: ['همراهان', 'Helpers'], s_mis: ['ماموریت عکس', 'Photo missions'],
  s_guest: ['مهمان', 'Guest'], s_table: ['میز', 'Table'], s_helper: ['همراه', 'Helper'], s_task: ['کار', 'Task'], s_mission: ['ماموریت', 'Mission'],
  settings: ['تنظیمات', 'Settings'],
  add: ['افزودن', 'Add'], edit: ['ویرایش', 'Edit'], save: ['ذخیره', 'Save'], cancel: ['انصراف', 'Cancel'], del: ['حذف', 'Delete'],
  sure: ['مطمئنی؟ دوباره بزن', 'Sure? Tap again'], close: ['بستن', 'Close'], copied: ['کپی شد', 'Copied'], req: ['این قسمت را پر کنید', 'Please fill this in'],
  saved: ['ثبت شد', 'Saved'], empty: ['هنوز چیزی اینجا نیست؛ با دکمهٔ + اضافه کنید', 'Nothing here yet — tap + to add'], search: ['جستجو…', 'Search…'],
  people: ['نفر', 'people'], nPeople: ['{n} نفر', '{n} people'], pct: ['{n}٪', '{n}%'],
  today: ['امروز', 'today'], tomorrow: ['فردا', 'tomorrow'], yesterday: ['دیروز', 'yesterday'], inDays: ['{n} روز دیگر', 'in {n} days'], daysAgo: ['{n} روز پیش', '{n} days ago'],
  openPage: ['باز کردن صفحه', 'Open page'], copyLink: ['کپی لینک', 'Copy link'], copyText: ['کپی متن', 'Copy text'], newLink: ['لینک جدید', 'New link'],
  linkChanged: ['لینک عوض شد؛ لینک قبلی دیگر کار نمی‌کند', 'Link changed — the old one no longer works'], wait: ['چند لحظه صبر کنید…', 'One moment…'],
  tapToAdd: ['برای نوشتن مبلغ بزنید', 'Tap to add amounts'], seeAll: ['دیدن همه', 'See all'],
  ourWedding: ['جشن عروسی', 'Our wedding'], daysLeft: ['روز تا جشن', 'days to go'], isToday: ['امروز روز جشن است؛ مبارک باشد!', 'It’s the big day — congratulations!'], daysPast: ['روز از جشن گذشته', 'days since the wedding'],
  noDate: ['هنوز تاریخ جشن را وارد نکرده‌اید', 'You haven’t set the wedding date yet'], setDate: ['وارد کردن تاریخ', 'Set the date'],
  comingOfInvited: ['می‌آیند / دعوت‌شده', 'coming / invited'], budgetUsed: ['از بودجه', 'of budget'], spent: ['خرج‌شده', 'spent'],
  nextUp: ['کارهای پیش رو', 'Coming up'], upAppt: ['قرارهای بعدی', 'Next appointments'], quick: ['میان‌بُر', 'Shortcuts'], sendInv: ['دعوت مهمان‌ها', 'Invite guests'],
  noReplyN: ['{n} مهمان هنوز جواب نداده‌اند', '{n} guests haven’t replied yet'], remind: ['یادآوری', 'Remind them'], allDone: ['کار نزدیکی نمانده 🌸', 'All caught up 🌸'],
  doneOf: ['انجام شده', 'done'], toCal: ['به تقویم', 'To calendar'], needDate: ['تاریخ جشن را در تنظیمات وارد کنید تا موعدها خودکار حساب شوند', 'Set the wedding date in Settings to get automatic due dates'],
  g_od: ['زودتر انجام بده', 'Do these soon'], g_wk: ['این هفته', 'This week'], g_mo: ['این ماه', 'This month'], g_lt: ['بعداً', 'Later'], g_nd: ['بدون تاریخ', 'No date'], g_done: ['انجام شده', 'Done'], g_past: ['گذشته', 'Past'],
  f_title: ['عنوان', 'Title'], f_due: ['موعد', 'Due date'], dueHint: ['خالی بگذارید تا از روی تاریخ جشن حساب شود', 'Leave empty to calculate it from the wedding date'], f_note: ['یادداشت', 'Note'],
  f_date: ['تاریخ', 'Date'], f_time: ['ساعت', 'Time'], f_place: ['مکان', 'Place'],
  emptyAppt: ['قرار پرو، آرایشگاه، بازدید تالار و… را اینجا ثبت کنید', 'Add fittings, salon visits, venue tours and other appointments here'],
  nothingCal: ['هنوز چیزی با تاریخ برای تقویم نیست', 'Nothing with a date to add yet'], icsWedding: ['عروسی {c}', 'Wedding of {c}'],
  sofTitle: ['وسایل سفره عقد', 'Sofreh Aghd checklist'], sofIntro: ['هر وسیله که آماده شد تیک بزنید. برای نوشتن اینکه چه کسی می‌آورد، روی اسمش بزنید.', 'Tick each item when it’s ready. Tap an item to note who is bringing it.'], f_who: ['مسئول', 'Who'],
  invitedP: ['دعوت‌شده', 'invited'], r_y: ['میاد', 'Coming'], r_n: ['نمیاد', 'Not coming'], r_m: ['شاید', 'Maybe'], r_none: ['بی‌جواب', 'No reply'],
  finalCount: ['قطعی: {a} نفر · اگر «شاید»ها هم بیایند: {b} نفر', 'Confirmed: {a} · if every “maybe” comes: {b}'],
  emptySeat: ['{n} نفر جواب نداده‌اند؛ اگر نیایند و جایشان حساب شده باشد، حدود {m} هزینهٔ صندلی خالی', '{n} people haven’t replied; if they don’t come but their seats are paid for, that’s about {m} in empty seats'],
  import: ['ورود از لیست', 'Import'], export: ['خروجی اکسل', 'Export'], f_all: ['همه', 'All'], notSent: ['ارسال‌نشده', 'Not sent'], sent: ['ارسال شد', 'Sent'],
  side_b: ['طرف عروس', 'Bride’s side'], side_g: ['طرف داماد', 'Groom’s side'], side_o: ['مشترک / سایر', 'Both / other'], send: ['ارسال دعوت', 'Send invitation'],
  emptyGuests: ['مهمان‌ها را تک‌تک با + یا یکجا با «ورود از لیست» اضافه کنید', 'Add guests one by one with +, or paste a whole list with Import'], noMatch: ['موردی پیدا نشد', 'No matches'],
  f_name: ['نام', 'Name'], f_phone: ['شماره موبایل', 'Mobile number'], phoneHint: ['با کد کشور، مثل ‎+1 604 555 0123 (برای واتس‌اپ)', 'With country code, e.g. +1 604 555 0123 (for WhatsApp)'],
  f_inv: ['تعداد دعوت‌شده (نفر)', 'Invited (people)'], f_side: ['طرف', 'Side'], f_gl: ['زبان دعوت', 'Invitation language'], f_table: ['میز', 'Table'], noTable: ['بدون میز', 'No table'],
  f_rsvp: ['جواب', 'Reply'], f_rc: ['تعداد نفراتی که می‌آیند', 'People coming'], sendTo: ['دعوت برای {n}', 'Invitation for {n}'],
  importT: ['ورود مهمان‌ها از لیست', 'Import guests'], importHelp: ['هر مهمان در یک خط: نام، شماره، تعداد نفر. از اکسل یا یادداشت‌ها کپی کنید.', 'One guest per line: name, phone, number of people. Paste from Excel or your notes.'],
  importPh: ['سارا احمدی، ‎+1 604 555 0123، 2', 'Sara Ahmadi, +1 604 555 0123, 2'], importCount: ['{n} مهمان آمادهٔ ورود', '{n} guests ready'], importNone: ['هیچ نامی پیدا نشد', 'No names found'], imported: ['{n} مهمان اضافه شد', '{n} guests added'],
  inviteMsg: ['{n} عزیز، سلام 🌸\nبا کمال مسرت شما را به جشن عروسی {c} دعوت می‌کنیم.\nکارت دعوتتان را از این لینک ببینید و لطفاً جواب بدهید:\n{l}', 'Dear {n} 🌸\nWe would be delighted to have you at the wedding of {c}.\nPlease open your invitation and let us know if you can come:\n{l}'],
  remindMsg: ['{n} عزیز، سلام 🌸\nفقط یک یادآوری کوچک: لطفاً از این لینک بگویید به جشن {c} تشریف می‌آورید یا نه:\n{l}', 'Hi {n} 🌸\nA gentle reminder to let us know if you can join the wedding of {c}:\n{l}'],
  helperMsg: ['سلام {n} عزیز 🌸\nکارهای شما برای جشن {c} اینجاست؛ هر کدام انجام شد تیک بزنید:\n{l}', 'Hi {n} 🌸\nHere are your tasks for the wedding of {c}. Tick each one when it’s done:\n{l}'],
  teamMsg: ['برنامهٔ ساعت به ساعت جشن {c}:\n{l}', 'The schedule for the wedding of {c}:\n{l}'],
  doorMsg: ['لینک ثبت ورود مهمان‌های جشن {c} (فقط برای تیم ورودی؛ لطفاً به کسی ندهید):\n{l}', 'Guest check-in link for the wedding of {c} (door team only, please don’t share):\n{l}'],
  misMsg: ['ماموریت‌های عکاسی جشن {c} 📸\n{l}', 'Photo missions for the wedding of {c} 📸\n{l}'],
  thankMsg: ['{n} عزیز، از حضور گرمتان در جشن ما و هدیهٔ زیبایتان صمیمانه سپاسگزاریم 🌸\n{c}', 'Dear {n}, thank you so much for celebrating with us and for your lovely gift 🌸\n{c}'],
  seats: ['صندلی', 'seats'], seated: ['نشسته', 'seated'], unseated: ['بدون میز', 'unseated'], addMany: ['افزودن چند میز', 'Add several tables'],
  emptyTables: ['میزها را بسازید و بعد با زدن روی هر میز، مهمان‌ها را رویش بچینید', 'Create tables, then tap one to seat guests'], otherTables: ['مهمان‌های میزهای دیگر', 'Guests at other tables'],
  f_tname: ['نام میز', 'Table name'], f_cap: ['ظرفیت (نفر)', 'Seats'], tCount: ['تعداد میز', 'How many tables'], tableWord: ['میز', 'Table'], selN: ['{n} نفر انتخاب شده · ظرفیت {c}', '{n} selected · {c} seats'],
  doorT: ['ورود مهمان‌ها با QR', 'QR check-in at the door'], doorHelp: ['مهمان‌هایی که «میام» زده‌اند یک QR ورود می‌گیرند. تیم ورودی با دوربین گوشی اسکن می‌کند و ورود ثبت می‌شود.', 'Guests who reply yes get an entry QR. Your door team scans it with their phone camera to check them in.'],
  arrivedP: ['رسیده (نفر)', 'arrived'], expectedP: ['منتظر (نفر)', 'expected'], arrivedG: ['مهمان رسیده', 'guests in'], doorLink: ['لینک تیم ورودی', 'Door team link'],
  doorLinkHelp: ['این لینک را فقط برای کسانی که دم در هستند بفرستید. یک بار در مرورگر اصلی گوشی (Chrome یا Safari) باز کنند تا گوشی‌شان آمادهٔ اسکن شود.', 'Send this only to the people at the door. They open it once in their phone’s main browser (Chrome or Safari) and the phone is ready to scan.'],
  lastArrivals: ['آخرین ورودها', 'Latest arrivals'],
  totalBudget: ['بودجهٔ کل', 'Total budget'], planned: ['برآورد کل', 'Planned'], f_paid: ['پرداخت‌شده', 'Paid'], toPay: ['مانده برای پرداخت', 'Still to pay'], left: ['باقی‌ماندهٔ بودجه', 'Budget left'],
  setBudget: ['تعیین بودجهٔ کل', 'Set total budget'], overBudget: ['{m} بیشتر از بودجه', '{m} over budget'], f_cat: ['بخش', 'Category'], f_est: ['برآورد', 'Estimate'], f_act: ['هزینهٔ واقعی', 'Actual cost'],
  booked: ['رزرو شده', 'booked'], f_kind: ['نوع خدمت', 'Service'], f_price: ['قیمت', 'Price'], f_status: ['وضعیت', 'Status'], st_ask: ['در حال پرس‌وجو', 'Asking'], st_book: ['رزرو شد', 'Booked'], st_paid: ['تسویه شد', 'Paid'],
  emptyVendor: ['تالار، عکاس، آرایشگاه، دی‌جی و… را با شماره و قیمت اینجا نگه دارید', 'Keep your venue, photographer, salon, DJ… here with phone and price'],
  bought: ['خریده‌شده', 'bought'], f_item: ['چه چیزی', 'Item'], f_room: ['بخش', 'Room'], f_qty: ['تعداد', 'Qty'], emptyShop: ['لیست خرید و جهیزیه را اینجا بنویسید', 'Write your shopping list here'],
  f_from: ['از طرف', 'From'], f_gkind: ['نوع هدیه', 'Type'], g_cash: ['پول', 'Cash'], g_gold: ['طلا / سکه', 'Gold'], g_gift: ['کادو', 'Gift'], f_amt: ['مبلغ / ارزش', 'Amount / value'],
  g_cashSum: ['جمع پول و طلا', 'Cash & gold'], thanked: ['تشکر شده', 'thanked'], emptyGift: ['هدیه‌ها را ثبت کنید تا یادتان بماند از چه کسی تشکر کنید', 'Log gifts so you remember whom to thank'], sayThanks: ['تشکر', 'Thank'],
  teamLink: ['لینک برنامه برای خانواده و تیم', 'Schedule link for family and team'],
  teamHelp: ['دی‌جی، عکاس و خانواده برنامه را زنده می‌بینند؛ هر تغییری بدهید برای آن‌ها هم عوض می‌شود.', 'Your DJ, photographer and family see the live schedule — any change you make shows up for them too.'],
  emptyProg: ['برنامهٔ ساعت به ساعت جشن را بنویسید', 'Write the hour-by-hour plan of the day'], f_task: ['کار', 'Task'], f_helper: ['مسئول', 'Helper'], f_role: ['نقش', 'Role'], noHelperOpt: ['بدون مسئول', 'Nobody yet'],
  helpIntro: ['برای هر همراه (خواهر، ساقدوش، دوستان) کارهایش را بنویسید و لینک شخصی‌اش را بفرستید. هر کاری که انجام دهد، اینجا تیک می‌خورد.', 'Add each helper (sister, best man, friends), give them tasks and send their personal link. You’ll see each task ticked off here.'],
  addTask: ['کار', 'Task'], noHelper: ['بدون مسئول', 'Not assigned'], emptyHelp: ['اولین همراه را با + اضافه کنید', 'Add your first helper with +'],
  misT: ['ماموریت‌های عکس', 'Photo missions'],
  misHelp: ['مهمان‌ها با اسکن QR روی میز، ماموریت عکس می‌گیرند و جدول امتیاز دارند؛ عکس‌ها را در آلبوم مشترک شما می‌گذارند.', 'Guests scan a QR on their table to get photo missions and a live leaderboard, then add photos to your shared album.'],
  misLink: ['لینک و QR ماموریت‌ها', 'Missions link and QR'], misLinkHelp: ['این QR را چاپ کنید و روی میزها بگذارید.', 'Print this QR and put it on the tables.'],
  album: ['آلبوم مشترک عکس', 'Shared photo album'], albumHint: ['لینک یک آلبوم مشترک (مثل Google Photos) که مهمان‌ها عکس‌ها را آنجا بگذارند', 'Link to a shared album (e.g. Google Photos) where guests can add photos'],
  board: ['جدول امتیاز', 'Leaderboard'], f_mission: ['ماموریت', 'Mission'],
  misGuest: ['از این لحظه‌ها عکس بگیرید و تیک بزنید؛ عکس‌ها را در آلبوم جشن بگذارید.', 'Capture these moments and tick them off, then add your photos to the wedding album.'],
  uploadPhotos: ['گذاشتن عکس‌ها در آلبوم', 'Add photos to the album'], misIntroG: ['امشب عکاس جشن شمایید! ماموریت‌ها را انجام دهید و در جدول بالا بروید.', 'You’re the photographer tonight! Complete the missions and climb the leaderboard.'],
  yourName: ['اسم شما', 'Your name'], start: ['شروع', 'Start'], nameFirst: ['اول اسمتان را بنویسید', 'Enter your name first'],
  wInfo: ['اطلاعات جشن', 'Wedding details'], venue: ['نام تالار / باغ', 'Venue'], addr: ['آدرس', 'Address'], mapLink: ['لینک نقشه', 'Map link'], mapHint: ['اختیاری؛ لینک Google Maps محل جشن', 'Optional: the Google Maps link of the venue'],
  rsvpBy: ['مهلت جواب دادن', 'Reply by'], msgFa: ['متن دعوت (فارسی)', 'Invitation text (Persian)'], msgHint: ['خالی بگذارید تا متن پیش‌فرض نمایش داده شود', 'Leave empty to use the default text'], msgEn: ['متن دعوت (انگلیسی)', 'Invitation text (English)'],
  defLang: ['زبان پیش‌فرض دعوت', 'Default invitation language'], perHead: ['هزینهٔ هر نفر', 'Cost per guest'], perHeadHint: ['برای حساب کردن هزینهٔ صندلی‌های خالی', 'Used to estimate the cost of empty seats'],
  otherPhone: ['باز کردن روی گوشی دیگر', 'Open on another phone'], otherNote: ['این QR مثل کلید پلنر است؛ فقط به همسرتان بدهید.', 'This QR works like your planner key — share it only with your partner.'],
  more: ['بیشتر', 'More'], wcode: ['کد پلنر (برای پشتیبانی)', 'Planner code (for support)'], backup: ['دانلود پشتیبان', 'Download backup'], logout: ['خروج از این گوشی', 'Sign out on this phone'],
  youInvited: ['دعوت به جشن عروسی', 'You’re invited'], dearX: ['{n} عزیز', 'Dear {n}'],
  defInv: ['با کمال مسرت از شما دعوت می‌کنیم تا در جشن پیوندمان شریک شادی ما باشید.', 'We joyfully invite you to celebrate our wedding with us.'],
  atTime: ['ساعت {t}', 'at {t}'], map: ['مسیریابی', 'Directions'], addCal: ['افزودن به تقویم', 'Add to calendar'],
  rsvpQ: ['تشریف می‌آورید؟', 'Will you join us?'], rsvpBy2: ['لطفاً تا {d} جواب بدهید', 'Please reply by {d}'],
  ans_y: ['با کمال میل میام', 'Joyfully accept'], ans_n: ['متأسفانه نمی‌تونم بیام', 'Regretfully decline'], ans_m: ['هنوز مطمئن نیستم', 'Not sure yet'],
  howMany: ['چند نفر می‌آیید؟ (دعوت برای {n} نفر)', 'How many of you are coming? (invitation for {n})'], msgCouple: ['پیام برای عروس و داماد (اختیاری)', 'A message for the couple (optional)'],
  sendAns: ['ثبت جواب', 'Send reply'], thanksYes: ['ممنون! منتظر دیدنتان هستیم', 'Thank you! We can’t wait to see you'], thanksNo: ['ممنون که خبر دادید؛ جایتان خالی خواهد بود', 'Thank you for letting us know — you’ll be missed'],
  yourAns: ['جواب شما', 'Your reply'], change: ['تغییر جواب', 'Change reply'], yourTable: ['میز شما', 'Your table'],
  entryQR: ['QR ورود شما', 'Your entry QR'], entryHelp: ['این کد را روز جشن دم در نشان دهید.', 'Show this code at the door on the day.'],
  helperHi: ['سلام! کارهای شما برای جشن', 'Hi! Your tasks for the wedding'], yourTasks: ['کارهای شما', 'Your tasks'], noTasks: ['هنوز کاری برایتان ثبت نشده', 'No tasks yet'],
  dayPlan: ['برنامهٔ جشن', 'Wedding day schedule'], allTasks: ['کارهای همراهان', 'Helpers’ tasks'],
  searchName: ['جستجوی نام یا میز…', 'Search name or table…'], doorScan: ['برای ثبت سریع، QR مهمان را با دوربین همین گوشی اسکن کنید.', 'For quick check-in, scan the guest’s QR with this phone’s camera.'],
  checkIn: ['ثبت ورود', 'Check in'], updCount: ['ثبت تعداد جدید', 'Update count'], undo: ['لغو ورود', 'Undo check-in'], welcomeIn: ['ورود {n} ثبت شد', '{n} checked in'],
  checkedIn: ['ورود ثبت شد', 'Checked in'], already: ['این مهمان قبلاً وارد شده است', 'Already checked in'], undone: ['ورود لغو شد', 'Check-in undone'],
  invitedN: ['دعوت برای {n} نفر', 'Invited: {n}'], saveCount: ['ثبت تعداد', 'Save count'], backList: ['برگشت به لیست ورودی', 'Back to the door list'], arrivedAt: ['رسید {t}', 'arrived {t}'],
  themeT: ['طرح دعوت‌نامه', 'Invitation design'], themePick: ['انتخاب طرح دعوت‌نامه', 'Choose the invitation design'], changeTheme: ['تغییر طرح', 'Change design'],
  themeHelp: ['مهمان‌ها اول پاکت یا دری را می‌بینند که با یک لمس باز می‌شود و بعد کارت دعوتتان پیدا می‌شود.', 'Guests first see an envelope or doors that open with a tap, then your invitation appears.'],
  th_velvet: ['مخمل و انار', 'Velvet & pomegranate'], th_termeh: ['ترمه و مروارید', 'Termeh & pearl'], th_mirror: ['ارسی و آینه‌کاری', 'Stained glass & mirror hall'], th_pearl: ['ساتن و مروارید', 'Satin & pearls'], th_blush: ['گل‌های کاغذی', 'Paper flowers'],
  tapOpen: ['برای باز کردن دعوت‌نامه بزنید', 'Tap to open your invitation'], forX: ['برای {n}', 'For {n}'],
  linkBad: ['این لینک معتبر نیست یا عوض شده است.', 'This link is not valid or has been changed.'], off: ['این بخش فعلاً فعال نیست.', 'This page is not active right now.'],
  expT: ['پلنر بسته شد', 'This planner has closed'],
  expMsg: ['این پلنر ۶ ماه آنلاین بود و حالا خاموش شده است. اگر فایل پشتیبان پلنرتان را می‌خواهید، در Etsy به فروشگاه ResetRoutines پیام بدهید و این کد را بنویسید:', 'This planner was online for 6 months and has now switched off. If you would like a backup file of your planner, message ResetRoutines on Etsy with this code:'],
  pubExp: ['این صفحه دیگر فعال نیست.', 'This page is no longer active.'],
  endsOn: ['آنلاین تا', 'Online until'],
  endSoon: ['پلنر شما {d} خاموش می‌شود. می‌توانید همین حالا از تنظیمات «دانلود پشتیبان» یک نسخه بگیرید یا بعداً در Etsy فایل پشتیبان را از ما بخواهید.', 'Your planner switches off on {d}. You can save a copy now (Settings → Download backup) or ask us on Etsy for a backup file later.']
};
let lang = LS.get('pv_lang') === 'en' ? 'en' : 'fa';
function t(k, o) {
  const e = T[k];
  let s = e ? (e[lang === 'en' ? 1 : 0] || e[0]) : k;
  if (o) s = s.replace(/\{(\w+)\}/g, (m, x) => (o[x] != null ? o[x] : ''));
  return s;
}
function tl(l, k, o) { const old = lang; lang = l === 'en' ? 'en' : 'fa'; try { return t(k, o); } finally { lang = old; } }
function setLang(l, keep) {
  lang = l === 'en' ? 'en' : 'fa';
  if (!keep) LS.set('pv_lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
}

/* ---------- numbers, money, dates ---------- */
const NF = {};
function N(n) { n = Number(n) || 0; const l = lang === 'en' ? 'en-US' : 'fa-IR'; const f = NF[l] || (NF[l] = new Intl.NumberFormat(l, { maximumFractionDigits: 2 })); return f.format(n); }
const fd = s => (lang === 'en' ? String(s) : String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
const CUR = {
  USD: ['دلار آمریکا', 'دلار', '$', 1], CAD: ['دلار کانادا', 'دلار', 'CA$', 1], EUR: ['یورو', 'یورو', '€', 1], GBP: ['پوند انگلیس', 'پوند', '£', 1],
  AUD: ['دلار استرالیا', 'دلار', 'A$', 1], AED: ['درهم امارات', 'درهم', 'AED', 0], TRY: ['لیر ترکیه', 'لیر', 'TRY', 0], IRT: ['تومان', 'تومان', 'Toman', 0], IRR: ['ریال', 'ریال', 'Rial', 0]
};
const curOpts = () => Object.keys(CUR).map(k => [k, lang === 'en' ? k + ' · ' + CUR[k][2] : CUR[k][0]]);
function M(n) {
  const st = P.kind ? ((P.d && P.d.set) || {}) : set();
  const c = CUR[st.cur] || CUR.USD; const r = Math.round(Number(n) || 0);
  if (lang === 'en') return c[3] ? (r < 0 ? '-' : '') + c[2] + N(Math.abs(r)) : N(r) + ' ' + c[2];
  return N(r) + ' ' + c[1];
}
const DF = {};
const dfmt = (loc, o) => { const k = loc + JSON.stringify(o); return DF[k] || (DF[k] = new Intl.DateTimeFormat(loc, o)); };
const isISO = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ''));
function dObj(iso) { const p = String(iso).split('-').map(Number); return new Date(p[0], (p[1] || 1) - 1, p[2] || 1, 12); }
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const todayISO = () => iso(new Date());
function addDays(s, n) { const d = dObj(s); d.setDate(d.getDate() + n); return iso(d); }
const diffDays = s => Math.round((dObj(s) - dObj(todayISO())) / 864e5);
function fmtD(s, long) {
  if (!isISO(s)) return '';
  const o = long ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long', year: 'numeric' };
  try { return dfmt(lang === 'en' ? 'en-GB' : 'fa-IR-u-ca-persian', o).format(dObj(s)); } catch (e) { return s; }
}
function fmtD2(s) { if (!isISO(s)) return ''; try { return dfmt(lang === 'en' ? 'en-u-ca-persian' : 'fa-IR-u-ca-gregory', { day: 'numeric', month: 'long', year: 'numeric' }).format(dObj(s)); } catch (e) { return ''; } }
const fmtDual = s => (isISO(s) ? fmtD(s) + ' · ' + fmtD2(s) : '');
function rel(s) { const n = diffDays(s); return n === 0 ? t('today') : n === 1 ? t('tomorrow') : n === -1 ? t('yesterday') : n > 0 ? t('inDays', { n: N(n) }) : t('daysAgo', { n: N(-n) }); }
const T5 = s => (s && /^\d{1,2}:\d{2}/.test(s) ? fd(s.slice(0, 5)) : '');
const hm = ts => { const d = new Date(ts); return fd(pad(d.getHours()) + ':' + pad(d.getMinutes())); };
const byName = (a, b) => String(a.name || '').localeCompare(String(b.name || ''), lang === 'en' ? 'en' : 'fa');
const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const byTime = (a, b) => String(a.time || '99:99').localeCompare(String(b.time || '99:99')) || byId(a, b);
const byDT = (a, b) => String((a.date || '9999') + (a.time || '')).localeCompare(String((b.date || '9999') + (b.time || '')));

/* ---------- icons ---------- */
const IC = {
  home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  tasks: '<path d="M10 6h10M10 12h10M10 18h10M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17"/>',
  guests: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.6a3.3 3.3 0 0 1 0 6.4M18.2 14.8c1.8.8 3 2.6 3.4 5.2"/>',
  money: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16 15h2"/>',
  day: '<path d="M12 3l2.4 5.4 5.8.6-4.4 3.9 1.3 5.7L12 15.7l-5.1 2.9 1.3-5.7L3.8 9l5.8-.6z"/>',
  gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  up: '<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
  rot: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  door: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3"/>'
};
const ic = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k] || ''}</svg>`;
const orn = () => '<svg class="orn" viewBox="0 0 120 12" aria-hidden="true"><path d="M2 6h44M74 6h44" stroke="currentColor" stroke-width="1"/><path d="M60 1.5l4.5 4.5-4.5 4.5-4.5-4.5z" fill="currentColor"/><circle cx="50" cy="6" r="1.5" fill="currentColor"/><circle cx="70" cy="6" r="1.5" fill="currentColor"/></svg>';
function qrSvg(s) { try { const q = qrcode(0, 'M'); q.addData(s); q.make(); return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } catch (e) { return ''; } }

/* ---------- ready-made content ---------- */
const CHECK = [
  [365, 'تعیین بودجهٔ کلی عروسی', 'Set the overall wedding budget'], [360, 'نوشتن فهرست اولیهٔ مهمان‌ها', 'Draft the guest list'],
  [330, 'انتخاب تاریخ عقد و عروسی', 'Choose the ceremony and reception dates'], [300, 'رزرو تالار یا باغ', 'Book the venue'],
  [280, 'رزرو عکاس و فیلمبردار', 'Book the photographer and videographer'], [270, 'انتخاب سفره‌آرا برای سفره عقد', 'Book the Sofreh Aghd designer'],
  [250, 'هماهنگی با عاقد یا محضر', 'Arrange the officiant'], [240, 'رزرو دی‌جی یا گروه موسیقی', 'Book the DJ or band'],
  [220, 'سفارش یا خرید لباس عروس', 'Order the wedding dress'], [210, 'رزرو آرایشگاه عروس', 'Book hair and makeup'],
  [200, 'انتخاب کیک و شیرینی', 'Choose the cake and pastries'], [180, 'انتخاب منوی شام و پذیرایی', 'Choose the dinner menu'],
  [170, 'خرید حلقه‌ها', 'Buy the wedding rings'], [160, 'رزرو گل‌آرایی و دیزاین سالن', 'Book flowers and décor'],
  [150, 'تهیهٔ لباس داماد', 'Get the groom’s suit'], [120, 'طراحی کارت دعوت', 'Design the invitations'],
  [110, 'رزرو ماشین عروس', 'Book the wedding car'], [100, 'خرید آینه و شمعدان', 'Buy the mirror and candelabras'],
  [90, 'فرستادن دعوت و لینک جواب برای مهمان‌ها', 'Send invitations and RSVP links'], [75, 'کارهای اداری و مدارک ازدواج', 'Marriage paperwork and licence'],
  [60, 'خرید وسایل سفره عقد', 'Buy the Sofreh Aghd items'], [45, 'پیگیری مهمان‌هایی که جواب نداده‌اند', 'Follow up with guests who haven’t replied'],
  [30, 'چیدن میزها و جای نشستن', 'Plan the seating chart'], [30, 'نوشتن برنامهٔ ساعت به ساعت روز جشن', 'Write the hour-by-hour schedule'],
  [21, 'تست آرایش و پرو نهایی لباس', 'Makeup trial and final dress fitting'], [14, 'تأیید نهایی با همهٔ فروشنده‌ها', 'Confirm every vendor'],
  [7, 'اعلام تعداد نهایی مهمان‌ها به تالار', 'Give the final headcount to the venue'], [7, 'آماده کردن پاکت‌های پرداخت و انعام', 'Prepare payment and tip envelopes'],
  [3, 'بستن کیف روز عروسی', 'Pack the wedding-day bag'], [1, 'استراحت و خواب کافی', 'Rest and get a good night’s sleep'],
  [-14, 'پاگشا و پیام تشکر برای مهمان‌ها', 'Pagosha and thank-you messages']
];
const BUD = [['تالار و پذیرایی', 'Venue & catering'], ['سفره عقد', 'Sofreh Aghd'], ['عکاس و فیلمبردار', 'Photo & video'], ['لباس عروس', 'Wedding dress'], ['لباس داماد', 'Groom’s attire'],
  ['آرایشگاه', 'Hair & makeup'], ['حلقه و طلا', 'Rings & jewellery'], ['گل و دیزاین', 'Flowers & décor'], ['موسیقی و دی‌جی', 'Music & DJ'], ['کیک و شیرینی', 'Cake & sweets'],
  ['کارت دعوت', 'Invitations'], ['ماشین عروس', 'Wedding car'], ['عاقد و مدارک', 'Officiant & paperwork'], ['ماه عسل', 'Honeymoon'], ['متفرقه', 'Miscellaneous']];
const MIS = [['لحظهٔ «بله» گفتن عروس', 'The moment the bride says “Baleh”'], ['قند سابیدن بالای سر عروس و داماد', 'Sugar being rubbed above the couple'], ['عسل خوردن عروس و داماد', 'The couple sharing honey'],
  ['رقص چاقو', 'The knife dance'], ['سلفی با کسی که امشب اولین بار دیدید', 'A selfie with someone you just met tonight'], ['عکس دسته‌جمعی میز خودتان', 'A group photo of your table'],
  ['قدیمی‌ترین زوج جشن', 'The longest-married couple at the party'], ['وقتی همه وسط پیست‌اند', 'Everyone on the dance floor']];
const PROG = [['18:00', 'ورود مهمان‌ها', 'Guests arrive'], ['18:30', 'مراسم عقد', 'Aghd ceremony'], ['19:30', 'ورود عروس و داماد به سالن', 'The couple’s grand entrance'], ['19:45', 'رقص اول', 'First dance'],
  ['20:30', 'شام', 'Dinner'], ['21:30', 'کیک و رقص چاقو', 'Cake and knife dance'], ['22:00', 'رقص خانوادگی', 'Family dance'], ['23:30', 'پایان جشن', 'Farewell']];
const SOF = [
  ['mirror', 'آینهٔ بخت', 'Mirror of fate', 'روشنایی و آینده‌ای روشن', 'Light and a bright future'],
  ['cand', 'شمعدان‌ها', 'Candelabras', 'گرما و روشنایی زندگی مشترک', 'Warmth and light in married life'],
  ['bread', 'نان عقد تزئین‌شده', 'Decorated flatbread', 'برکت و روزی سفره', 'Prosperity for the home'],
  ['eggs', 'تخم‌مرغ، گردو و بادام', 'Eggs and nuts', 'باروری و زایش', 'Fertility'],
  ['honey', 'کاسهٔ عسل', 'Bowl of honey', 'شیرینی زندگی؛ عروس و داماد به هم عسل می‌دهند', 'Sweetness — the couple feed each other honey'],
  ['sugar', 'کله‌قند', 'Sugar cones', 'بالای سر عروس و داماد سابیده می‌شود تا زندگی شیرین باشد', 'Rubbed above the couple for a sweet life'],
  ['coins', 'سکه', 'Coins', 'ثروت و رفاه', 'Wealth and comfort'],
  ['rue', 'اسپند', 'Wild rue', 'دور کردن چشم‌زخم', 'Wards off the evil eye'],
  ['rose', 'گلاب', 'Rosewater', 'خوشبویی و پاکی', 'Fragrance and purity'],
  ['fruit', 'سبد میوه', 'Fruit basket', 'شادی و فراوانی', 'Joy and abundance'],
  ['nbs', 'نان، پنیر و سبزی', 'Bread, cheese and herbs', 'برکت سفرهٔ زندگی', 'A blessing for the new home'],
  ['needle', 'سوزن و نخ هفت‌رنگ', 'Needle and seven-coloured thread', 'نمادی برای بستن زبان بدگویان', 'Symbolically “sews shut” gossip'],
  ['book', 'کتاب مقدس یا دیوان حافظ', 'Holy book or poetry', 'راهنمایی و برکت', 'Guidance and blessing'],
  ['canopy', 'پارچهٔ ترمه یا تور بالای سر', 'Fine cloth canopy', 'هنگام عقد بالای سر زوج نگه داشته می‌شود', 'Held over the couple during the ceremony']
];
const ROOMS = [['kit', 'آشپزخانه', 'Kitchen'], ['bed', 'اتاق خواب', 'Bedroom'], ['liv', 'پذیرایی', 'Living room'], ['bath', 'حمام و سرویس', 'Bathroom'], ['wed', 'عروسی', 'Wedding'], ['oth', 'سایر', 'Other']];
const L = r => (lang === 'en' ? r[2] : r[1]);
const LANGS = [['fa', 'فارسی'], ['en', 'English']];
const THEMES = [['velvet', 'th_velvet'], ['termeh', 'th_termeh'], ['mirror', 'th_mirror'], ['pearl', 'th_pearl'], ['blush', 'th_blush']];
const TH = {
  velvet: { a: 'up', dk: 1, r: '900/1193', b: [33, 10, 5, 10], s: 1 },
  termeh: { a: 'up', dk: 1, r: '9/16', b: [16, 18, 14, 18], s: .92 },
  mirror: { a: 'zoom', dk: 0, r: '9/16', b: [32, 26, 25, 26], s: .8 },
  pearl: { a: 'up', dk: 0, r: '9/16', b: [27.5, 23, 30.5, 23], s: .82 },
  blush: { a: 'zoom', dk: 0, r: '9/16', b: [24, 30, 22, 30], s: .74 }
};
const themeOf = st => (TH[st && st.theme] ? st.theme : 'velvet');
const sofName = id => { const s = SOF.find(x => x[0] === id); return s ? L(s) : id; };

/* ---------- state ---------- */
const S = { key: LS.get('pv_key') || '', w: null, it: {}, srv: 0, loaded: false, pend: {}, dirty: 0 };
const V = { tab: 'home', sub: { tasks: 'check', guests: 'list', money: 'budget', day: 'prog' }, f: 'all', q: '', open: {}, w: null };
(function () { const o = jparse(LS.get('pv_v')); if (o) { if (o.tab) V.tab = o.tab; if (o.sub) Object.assign(V.sub, o.sub); } })();
const saveV = () => LS.set('pv_v', JSON.stringify({ tab: V.tab, sub: V.sub }));
const P = { kind: null, tok: null, d: null, render: null, q: '' };
const set = () => (S.it.settings && S.it.settings.main) || {};
const items = s => Object.values(S.it[s] || {});
const title = (x, k) => x[k || 't'] || (lang === 'en' ? (x.en || x.fa) : (x.fa || x.en)) || '';
const coupleTxt = (st, l) => { const en = l === 'en'; const b = (en && st.brideEn) || st.bride || tl(l, 'brideW'), g = (en && st.groomEn) || st.groom || tl(l, 'groomW'); return en ? b + ' & ' + g : b + ' و ' + g; };
function namesH(st) {
  const en = lang === 'en'; const b = (en && st.brideEn) || st.bride || '', g = (en && st.groomEn) || st.groom || '';
  if (!b && !g) return esc(t('app'));
  return `${esc(b || t('brideW'))}<span class="amp">&amp;</span>${esc(g || t('groomW'))}`;
}
const dueOf = x => { const st = set(); return x.due || (isISO(st.date) && x.off != null ? addDays(st.date, -x.off) : null); };
const seat = g => (g.rsvp === 'n' ? 0 : g.rsvp === 'y' ? (g.rc || g.inv || 1) : (g.inv || 1));
function gst(gs) {
  const s = { n: gs.length, inv: 0, y: 0, yp: 0, no: 0, m: 0, mp: 0, nr: 0, nrp: 0, ci: 0, cip: 0 };
  gs.forEach(g => {
    const i = g.inv || 1; s.inv += i;
    if (g.rsvp === 'y') { s.y++; s.yp += g.rc || i; } else if (g.rsvp === 'n') s.no++; else if (g.rsvp === 'm') { s.m++; s.mp += g.rc || i; } else { s.nr++; s.nrp += i; }
    if (g.ci) { s.ci++; s.cip += g.cc || 0; }
  });
  return s;
}
const waNum = p => { let d = toLatin(p).replace(/[^\d+]/g, ''); if (d.indexOf('+') === 0) return d.slice(1).replace(/\D/g, ''); d = d.replace(/\D/g, ''); if (d.indexOf('00') === 0) return d.slice(2); if (d.indexOf('0') === 0) return ''; return d; };
const smsNum = p => toLatin(p).replace(/[^\d+]/g, '');

/* ---------- server ---------- */
async function api(m, p, data, auth) {
  const h = {};
  if (data != null) h['content-type'] = 'application/json';
  if (auth !== false && S.key) h.authorization = 'Bearer ' + S.key;
  let r;
  try { r = await fetch(p, { method: m, headers: h, body: data != null ? JSON.stringify(data) : undefined, cache: 'no-store' }); }
  catch (e) { const er = new Error('net'); er.net = 1; throw er; }
  let j = {}; try { j = await r.json(); } catch (e) {}
  if (!r.ok) { const er = new Error(j.e || 'http'); er.status = r.status; er.j = j; er.net = r.status >= 502 ? 1 : 0; throw er; }
  return j;
}
const SECS = { settings: 1, check: 1, appt: 1, sofreh: 1, budget: 1, vendor: 1, shop: 1, guest: 1, table: 1, program: 1, helper: 1, task: 1, mission: 1, gift: 1, mplayer: 1 };
const pk = (s, id) => s + '/' + id;
function ingest(rows, force) {
  let ch = false;
  (rows || []).forEach(r => {
    if (!r || !SECS[r.s]) return;
    if (!force && S.pend[pk(r.s, r.id)]) return;
    const box = S.it[r.s] || (S.it[r.s] = {});
    if (r.del) { if (box[r.id]) { delete box[r.id]; ch = true; } return; }
    let d; try { d = typeof r.d === 'string' ? JSON.parse(r.d) : Object.assign({}, r.d); } catch (e) { return; }
    if (!d || typeof d !== 'object') return;
    d.id = r.id; if (r.tok) d._tok = r.tok; d._u = r.u;
    const o = box[r.id];
    if (!o || o._u !== r.u || o._tok !== d._tok) { box[r.id] = d; ch = true; }
  });
  if (ch) cacheSoon();
  return ch;
}
function applyPatch(s, id, patch) {
  const box = S.it[s] || (S.it[s] = {});
  const x = box[id] || (box[id] = { id });
  Object.keys(patch).forEach(k => { if (patch[k] === null) delete x[k]; else x[k] = patch[k]; });
  return x;
}
let Q = jparse(LS.get('pv_q')) || [];
const qsave = () => LS.set('pv_q', JSON.stringify(Q));
const opKeys = op => (op.m === 'bulk' ? op.items.map(x => pk(op.s, x.id)) : [pk(op.s, op.id)]);
function hold(op, n) { opKeys(op).forEach(k => { S.pend[k] = (S.pend[k] || 0) + n; if (S.pend[k] <= 0) delete S.pend[k]; }); }
async function runOp(op) {
  if (op.m === 'put') { const r = await api('PUT', '/api/item', { s: op.s, id: op.id, d: op.d }); return [r.item]; }
  if (op.m === 'del') { await api('DELETE', '/api/item?s=' + enc(op.s) + '&id=' + enc(op.id)); return []; }
  if (op.m === 'bulk') { const r = await api('POST', '/api/bulk', { s: op.s, items: op.items }); return r.items; }
  return [];
}
function onApiErr(e) { if (e && e.status === 401) return signOut(true); if (e && e.status === 410) return expired(e.j); toast(t('err')); }
function expired(j) { S.exp = j || {}; closeModal(); render(); }
function renderExpired() {
  const c = (S.exp && S.exp.code) || (S.w && S.w.code) || '';
  app.innerHTML = `<main class="pub"><div class="card center"><div class="ok">🌙</div><h3>${t('expT')}</h3><p>${t('expMsg')}</p>${c ? `<p><b dir="ltr">${esc(c)}</b></p>` : ''}<button class="btn sm ghost" data-a="logout">${t('logout')}</button></div></main>`;
}
const isoOf = ms => new Date(ms).toISOString().slice(0, 10);
function endBanner() {
  const end = S.w && S.w.end; if (!end || end - Date.now() > 14 * 864e5) return '';
  return `<section class="card" style="border:1.5px solid #c9a24a;background:#fff8ea"><p style="margin:0">${esc(t('endSoon', { d: fmtD(isoOf(end)) }))}</p></section>`;
}
function exec(op) {
  hold(op, 1);
  if (Q.length) { Q.push(op); qsave(); flush(); return; }
  runOp(op).then(rows => { hold(op, -1); if (ingest(rows, true)) softRender(); })
    .catch(e => { if (e.net) { Q.push(op); qsave(); toast(t('offline')); } else { hold(op, -1); onApiErr(e); } });
}
let flushing = false;
async function flush() {
  if (flushing || !Q.length) return !Q.length;
  flushing = true;
  try {
    while (Q.length) {
      const op = Q[0];
      try { ingest(await runOp(op), true); } catch (e) { if (e.net) return false; if (e.status === 401 || e.status === 410) { onApiErr(e); return false; } }
      Q.shift(); qsave(); hold(op, -1);
    }
    softRender();
    return true;
  } finally { flushing = false; }
}
function save(s, id, patch) { applyPatch(s, id, patch); cacheSoon(); render(); exec({ m: 'put', s, id, d: patch }); }
function remove(s, id) { const b = S.it[s]; if (b) delete b[id]; cacheSoon(); render(); exec({ m: 'del', s, id }); }
function bulk(s, rows) { rows.forEach(r => applyPatch(s, r.id, r.d)); cacheSoon(); render(); for (let i = 0; i < rows.length; i += 500) exec({ m: 'bulk', s, items: rows.slice(i, i + 500) }); }
async function load() {
  try {
    const r = await api('GET', '/api/all');
    S.w = r.w; S.it = {}; S.srv = r.now || 0; S.loaded = true;
    ingest(r.items, true);
    Q.forEach(op => { if (op.m === 'del') { const b = S.it[op.s]; if (b) delete b[op.id]; } else if (op.m === 'put') applyPatch(op.s, op.id, op.d); else op.items.forEach(x => applyPatch(op.s, x.id, x.d)); });
    cacheSoon(); render(); flush();
  } catch (e) {
    if (e.status === 401) return signOut(true);
    if (e.status === 410) return expired(e.j);
    if (S.w) { toast(t(e.net ? 'offline' : 'err')); return; }
    app.innerHTML = `<main class="pub"><div class="card center"><p>${t(e.net ? 'net' : 'err')}</p><button class="btn" data-a="reload">${t('retry')}</button></div></main>`;
  }
}
let syncing = false;
async function sync() {
  if (!S.key || !S.loaded || syncing || document.hidden || P.kind || S.exp) return;
  syncing = true;
  try {
    await flush();
    const r = await api('GET', '/api/all?since=' + Math.max(0, S.srv - 5000));
    S.w = r.w || S.w; const ch = ingest(r.items); S.srv = r.now || S.srv;
    if (ch) softRender();
  } catch (e) { if (e.status === 401) signOut(true); else if (e.status === 410) expired(e.j); }
  finally { syncing = false; }
}
let cT = 0;
function cacheSoon() { clearTimeout(cT); cT = setTimeout(() => { if (S.key && S.w) LS.set('pv_c', JSON.stringify({ k: S.key.slice(0, 8), w: S.w, it: S.it })); }, 800); }
function signOut(bad) {
  S.exp = null; S.key = ''; S.w = null; S.it = {}; S.loaded = false; S.pend = {}; Q = [];
  ['pv_key', 'pv_c', 'pv_q'].forEach(k => LS.del(k));
  closeModal(); V.w = bad ? 'key' : null; render(); if (bad) toast(t('badKey'));
}

/* ---------- small UI pieces ---------- */
let toastN = 0;
function toast(m) { const el = $('#toast'); if (!el) return; el.innerHTML = ''; const d = document.createElement('div'); d.textContent = m; el.appendChild(d); const n = ++toastN; setTimeout(() => { if (n === toastN) el.innerHTML = ''; }, 2600); }
async function copy(s) {
  try { await navigator.clipboard.writeText(s); }
  catch (e) { const ta = document.createElement('textarea'); ta.value = s; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e2) {} ta.remove(); }
  toast(t('copied'));
}
function download(name, data, type) {
  const u = URL.createObjectURL(new Blob([data], { type }));
  const a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(u); a.remove(); }, 3000);
}
const busy = (el, on) => { if (el) { el.disabled = !!on; el.style.opacity = on ? '.6' : ''; } };
function sure(el) {
  if (el.dataset.sure === '1') return true;
  el.dataset.sure = '1'; const o = el.innerHTML; el.textContent = t('sure');
  setTimeout(() => { if (el.isConnected) { el.dataset.sure = ''; el.innerHTML = o; } }, 3000);
  return false;
}
const stat = (b, s) => `<div class="stat"><b>${b}</b><span>${esc(s)}</span></div>`;
const bar = (a, b) => `<div class="bar"><i style="width:${b > 0 ? Math.max(0, Math.min(100, Math.round(a / b * 100))) : 0}%"></i></div>`;
const empty = k => `<div class="card list-empty">${esc(t(k || 'empty'))}</div>`;
const langBtn = () => `<button class="ic lang" data-a="lang" aria-label="language">${lang === 'fa' ? 'EN' : 'فا'}</button>`;
function fold(k, label, fn) { return `<div class="grp" data-a="fold" data-k="${k}">${esc(label)} ${V.open[k] ? '▴' : '▾'}</div>` + (V.open[k] ? `<div class="card">${fn()}</div>` : ''); }
function row(s, x, f, b, sm, right) {
  const on = f && x[f];
  return `<div class="row${on ? ' dn' : ''}">${f ? `<button class="ck${on ? ' on' : ''}" data-a="ck" data-s="${s}" data-id="${esc(x.id)}" data-f="${f}" aria-label="✓"></button>` : ''}<div class="rm" data-a="edit" data-s="${s}" data-id="${esc(x.id)}"><b>${esc(b)}</b>${sm ? `<small>${esc(sm)}</small>` : ''}</div>${right || ''}</div>`;
}
function linkBox(url, rot, mk) {
  const msg = t(mk, { c: coupleTxt(set(), lang), l: url });
  return `<div class="qr">${qrSvg(url)}</div><div class="copy"><code>${esc(url)}</code><button class="ic" data-a="copy" data-v="${esc(url)}" aria-label="copy">${ic('copy')}</button></div><div class="btns"><a class="btn sm" href="https://wa.me/?text=${enc(msg)}" target="_blank" rel="noopener">WhatsApp</a><a class="btn sm ghost" href="${esc(url)}" target="_blank" rel="noopener">${t('openPage')}</a>${rot ? `<button class="btn sm ghost" data-a="rotate" data-w="${rot}">${ic('rot')} ${t('newLink')}</button>` : ''}</div>`;
}

/* ---------- modal + forms ---------- */
let MD = null;
function openModal(html, ctx) {
  MD = ctx || {};
  $('#modal').innerHTML = `<div class="bg" data-a="bgclose"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`;
  document.body.style.overflow = 'hidden';
  if (!('ontouchstart' in window)) { const f = $('#modal input:not([type=checkbox]),#modal textarea'); if (f) f.focus(); }
}
function closeModal() { const m = $('#modal'); if (m) m.innerHTML = ''; document.body.style.overflow = ''; MD = null; }
function fld(f, v) {
  v = v == null ? '' : v; let inp;
  if (f.type === 'area') inp = `<textarea name="${f.k}" dir="auto" maxlength="${f.max || 1000}">${esc(v)}</textarea>`;
  else if (f.type === 'sel') { const os = typeof f.opts === 'function' ? f.opts() : f.opts; inp = `<select name="${f.k}">${os.map(o => `<option value="${esc(o[0])}"${String(v) === String(o[0]) ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`; }
  else {
    const ty = { date: 'date', time: 'time', tel: 'tel', url: 'url' }[f.type] || 'text';
    const ltr = f.ltr || /^(tel|url|num|date|time)$/.test(f.type || '');
    inp = `<input name="${f.k}" type="${ty}" value="${esc(v)}"${f.type === 'num' ? ' inputmode="decimal"' : ''}${f.type === 'date' ? ` data-h="1" data-ht="${esc(f.hint ? t(f.hint) : '')}"` : ''} dir="${ltr ? 'ltr' : 'auto'}" maxlength="${f.max || 200}" autocomplete="off">`;
  }
  const hint = f.type === 'date' ? `<div class="hint">${esc(v ? fmtDual(v) : (f.hint ? t(f.hint) : ''))}</div>` : f.hint ? `<div class="hint">${esc(t(f.hint))}</div>` : '';
  return `<label class="f"><span>${esc(t(f.l || 'f_' + f.k))}</span>${inp}${hint}</label>`;
}
function collect(root, fs) {
  const o = {};
  fs.forEach(f => { const el = root.querySelector(`[name="${f.k}"]`); if (!el) return; let v = el.value.trim(); if (f.type === 'num') v = num(v); else if (v === '') v = null; o[f.k] = v; });
  return o;
}
const tableOpts = () => [['', t('noTable')]].concat(items('table').sort((a, b) => String(a.name).localeCompare(String(b.name), 'fa', { numeric: true })).map(x => [x.id, x.name]));
const helperOpts = () => [['', t('noHelperOpt')]].concat(items('helper').sort(byName).map(x => [x.id, x.name]));
const SETF = [
  { k: 'bride', l: 'bride' }, { k: 'groom', l: 'groom' }, { k: 'brideEn', l: 'brideEn', ltr: 1 }, { k: 'groomEn', l: 'groomEn', ltr: 1 },
  { k: 'date', l: 'wdate', type: 'date' }, { k: 'time', l: 'wtime', type: 'time' }, { k: 'venue', l: 'venue' }, { k: 'addr', l: 'addr' },
  { k: 'map', l: 'mapLink', type: 'url', hint: 'mapHint', max: 600 }, { k: 'rsvpBy', l: 'rsvpBy', type: 'date' },
  { k: 'msg', l: 'msgFa', type: 'area', hint: 'msgHint', max: 600 }, { k: 'msgEn', l: 'msgEn', type: 'area', max: 600 },
  { k: 'gl', l: 'defLang', type: 'sel', opts: LANGS }, { k: 'cur', l: 'cur', type: 'sel', opts: curOpts },
  { k: 'budget', l: 'totalBudget', type: 'num' }, { k: 'cost', l: 'perHead', type: 'num', hint: 'perHeadHint' },
  { k: 'album', l: 'album', type: 'url', hint: 'albumHint', max: 600 }
];
const CFG = {
  check: { n: 's_check', p: 'c', tk: 't', req: 't', f: [{ k: 't', l: 'f_title' }, { k: 'due', l: 'f_due', type: 'date', hint: 'dueHint' }, { k: 'note', l: 'f_note', type: 'area' }] },
  appt: { n: 's_appt', p: 'a', tk: 't', req: 't', f: [{ k: 't', l: 'f_title' }, { k: 'date', l: 'f_date', type: 'date' }, { k: 'time', l: 'f_time', type: 'time' }, { k: 'place', l: 'f_place' }, { k: 'note', l: 'f_note', type: 'area' }] },
  sofreh: { n: 's_sofreh', del: false, f: [{ k: 'who', l: 'f_who' }, { k: 'note', l: 'f_note', type: 'area' }] },
  budget: { n: 's_budget', p: 'b', tk: 'cat', req: 'cat', f: [{ k: 'cat', l: 'f_cat' }, { k: 'est', l: 'f_est', type: 'num' }, { k: 'act', l: 'f_act', type: 'num' }, { k: 'paid', l: 'f_paid', type: 'num' }, { k: 'note', l: 'f_note', type: 'area' }] },
  vendor: { n: 's_vendor', p: 'v', req: 'name', f: [{ k: 'name', l: 'f_name' }, { k: 'kind', l: 'f_kind' }, { k: 'phone', l: 'f_phone', type: 'tel' }, { k: 'price', l: 'f_price', type: 'num' }, { k: 'paid', l: 'f_paid', type: 'num' },
    { k: 'status', l: 'f_status', type: 'sel', opts: () => [['ask', t('st_ask')], ['book', t('st_book')], ['paid', t('st_paid')]] }, { k: 'date', l: 'f_date', type: 'date' }, { k: 'note', l: 'f_note', type: 'area' }] },
  shop: { n: 's_shop', p: 's', req: 't', f: [{ k: 't', l: 'f_item' }, { k: 'room', l: 'f_room', type: 'sel', opts: () => ROOMS.map(r => [r[0], L(r)]) }, { k: 'qty', l: 'f_qty', type: 'num' }, { k: 'price', l: 'f_price', type: 'num' }, { k: 'note', l: 'f_note', type: 'area' }] },
  gift: { n: 's_gift', p: 'f', req: 'from', f: [{ k: 'from', l: 'f_from' }, { k: 'kind', l: 'f_gkind', type: 'sel', opts: () => [['cash', t('g_cash')], ['gold', t('g_gold')], ['gift', t('g_gift')]] }, { k: 'amt', l: 'f_amt', type: 'num' }, { k: 'phone', l: 'f_phone', type: 'tel' }, { k: 'note', l: 'f_note', type: 'area' }] },
  guest: { n: 's_guest', p: 'g', req: 'name', f: [{ k: 'name', l: 'f_name' }, { k: 'phone', l: 'f_phone', type: 'tel', hint: 'phoneHint' }, { k: 'inv', l: 'f_inv', type: 'num', def: 1 },
    { k: 'side', l: 'f_side', type: 'sel', opts: () => [['', t('side_o')], ['b', t('side_b')], ['g', t('side_g')]] }, { k: 'gl', l: 'f_gl', type: 'sel', opts: LANGS, def: () => set().gl || lang },
    { k: 'table', l: 'f_table', type: 'sel', opts: tableOpts }, { k: 'rsvp', l: 'f_rsvp', type: 'sel', opts: () => [['', t('r_none')], ['y', t('r_y')], ['n', t('r_n')], ['m', t('r_m')]] },
    { k: 'rc', l: 'f_rc', type: 'num' }, { k: 'note', l: 'f_note', type: 'area' }] },
  table: { n: 's_table', p: 't', req: 'name', f: [{ k: 'name', l: 'f_tname' }, { k: 'cap', l: 'f_cap', type: 'num', def: 10 }, { k: 'note', l: 'f_note' }] },
  program: { n: 's_prog', p: 'p', tk: 't', req: 't', f: [{ k: 'time', l: 'f_time', type: 'time' }, { k: 't', l: 'f_title' }, { k: 'who', l: 'f_who' }, { k: 'note', l: 'f_note', type: 'area' }] },
  helper: { n: 's_helper', p: 'h', req: 'name', f: [{ k: 'name', l: 'f_name' }, { k: 'role', l: 'f_role' }, { k: 'phone', l: 'f_phone', type: 'tel', hint: 'phoneHint' }] },
  task: { n: 's_task', p: 'k', req: 't', f: [{ k: 't', l: 'f_task' }, { k: 'time', l: 'f_time', type: 'time' }, { k: 'helper', l: 'f_helper', type: 'sel', opts: helperOpts }] },
  mission: { n: 's_mission', p: 'm', tk: 't', req: 't', f: [{ k: 't', l: 'f_mission' }] },
  settings: { n: 'settings', del: false, f: SETF }
};
function editItem(s, id, pre) {
  const C = CFG[s]; if (!C) return;
  let x = id ? (S.it[s] || {})[id] : null;
  if (id && !x) { if (s === 'sofreh' || s === 'settings') x = { id }; else return; }
  const vals = {};
  C.f.forEach(f => { vals[f.k] = x ? (f.k === C.tk ? title(x, C.tk) : x[f.k]) : (pre && pre[f.k] != null ? pre[f.k] : (typeof f.def === 'function' ? f.def() : f.def)); });
  const head = s === 'sofreh' ? sofName(id) : s === 'settings' ? t('wInfo') : t(id ? 'edit' : 'add') + ' · ' + t(C.n);
  openModal(`<h3 class="h">${esc(head)}</h3>${C.f.map(f => fld(f, vals[f.k])).join('')}<div class="btns"><button class="btn" data-a="fsave">${t('save')}</button><button class="btn ghost" data-a="close">${t('cancel')}</button>${id && C.del !== false ? `<button class="btn ghost red" data-a="fdel" style="margin-inline-start:auto">${t('del')}</button>` : ''}</div>`, { s, id, x, C });
}

/* ---------- owner screens ---------- */
const TABS = [['home', 't_home', 'home'], ['tasks', 't_tasks', 'tasks'], ['guests', 't_guests', 'guests'], ['money', 't_money', 'money'], ['day', 't_day', 'day']];
const SUBS = {
  tasks: [['check', 's_check'], ['appt', 's_appt'], ['sofreh', 's_sofreh']],
  guests: [['list', 's_list'], ['tables', 's_tables'], ['door', 's_door']],
  money: [['budget', 's_budget'], ['vendor', 's_vendor'], ['shop', 's_shop'], ['gift', 's_gift']],
  day: [['prog', 's_prog'], ['help', 's_help'], ['mis', 's_mis']]
};
const FAB = { check: 'check', appt: 'appt', list: 'guest', tables: 'table', budget: 'budget', vendor: 'vendor', shop: 'shop', gift: 'gift', prog: 'program', help: 'helper', mis: 'mission' };
function viewKey() {
  if (V.tab === 'home' || V.tab === 'settings') return V.tab;
  if (!SUBS[V.tab]) { V.tab = 'home'; return 'home'; }
  const s = V.sub[V.tab];
  return SUBS[V.tab].some(x => x[0] === s) ? s : SUBS[V.tab][0][0];
}
function topBar() {
  const st = set(); const n = isISO(st.date) ? diffDays(st.date) : null;
  const sub = isISO(st.date) ? fmtD(st.date) + (n > 0 ? ' · ' + t('inDays', { n: N(n) }) : '') : t('tagline');
  return `<header class="top"><div class="brand" data-a="tab" data-t="home"><div class="names">${namesH(st)}</div><small>${esc(sub)}</small></div>${langBtn()}<button class="ic" data-a="tab" data-t="settings" aria-label="${esc(t('settings'))}">${ic('gear')}</button></header>`;
}
const subsBar = () => { const cur = viewKey(); return `<nav class="subs">${SUBS[V.tab].map(([k, l]) => `<button class="${cur === k ? 'on' : ''}" data-a="sub" data-t="${k}">${t(l)}</button>`).join('')}</nav>`; };
const tabBar = () => `<nav class="tabbar">${TABS.map(([k, l, i]) => `<button class="${V.tab === k ? 'on' : ''}" data-a="tab" data-t="${k}">${ic(i)}<span>${t(l)}</span></button>`).join('')}</nav>`;
function softRender() { const a = document.activeElement; if (a && app.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) { S.dirty = 1; return; } render(); }
function render() {
  S.dirty = 0;
  if (P.kind) { if (P.render) P.render(); return; }
  if (!S.key || V.w === 'show') return renderWelcome();
  if (S.exp) return renderExpired();
  if (!S.w) { app.innerHTML = '<div class="boot"></div>'; return; }
  const vk = viewKey(); const fs = FAB[vk];
  app.innerHTML = topBar() + (SUBS[V.tab] ? subsBar() : '') + `<main class="wrap">${(VIEWS[vk] || vHome)()}</main>` + (fs ? `<button class="fab" data-a="add" data-s="${fs}" aria-label="${esc(t('add'))}">+</button>` : '') + tabBar();
}

const chRow = x => { const d = dueOf(x); return row('check', x, 'done', title(x), [d ? fmtD(d) + (x.done || diffDays(d) < 0 ? '' : ' · ' + rel(d)) : '', x.note].filter(Boolean).join(' · ')); };
const apRow = x => row('appt', x, 'done', title(x), [isISO(x.date) ? fmtD(x.date) + (x.time ? ' · ' + T5(x.time) : '') + ' · ' + rel(x.date) : '', x.place].filter(Boolean).join(' · '));

function vHome() {
  const st = set(), n = isISO(st.date) ? diffDays(st.date) : null;
  const ch = items('check'), dn = ch.filter(x => x.done).length;
  const gs = items('guest'), g = gst(gs);
  const plan = sum(items('budget'), x => x.act || x.est || 0);
  let h = endBanner() + `<section class="heart"><div class="hn">${namesH(st)}</div><div class="hc">${n !== null ? `<b>${n === 0 ? '♥' : N(Math.abs(n))}</b><span>${t(n > 0 ? 'daysLeft' : n === 0 ? 'isToday' : 'daysPast')}</span><small>${esc(fmtD(st.date, 1))}${st.time ? ' · ' + T5(st.time) : ''}</small>` : `<span>${t('noDate')}</span><button class="btn sm" data-a="edit" data-s="settings" data-id="main">${t('setDate')}</button>`}</div></section>`;
  h += `<div class="stats">${stat(N(dn) + ' / ' + N(ch.length), t('s_check'))}${stat(N(g.yp) + ' / ' + N(g.inv), t('comingOfInvited'))}${stat(st.budget ? t('pct', { n: N(Math.round(plan / st.budget * 100)) }) : M(plan), t(st.budget ? 'budgetUsed' : 'planned'))}</div>`;
  const nx = ch.filter(x => !x.done).map(x => [x, dueOf(x) || '9999-12-31']).sort((a, b) => (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0)).slice(0, 5).map(a => a[0]);
  h += `<div class="grp">${t('nextUp')}</div><div class="card">${nx.length ? nx.map(chRow).join('') : `<div class="list-empty">${t('allDone')}</div>`}<div class="btns"><button class="btn sm ghost" data-a="go" data-t="tasks" data-s="check">${t('seeAll')}</button></div></div>`;
  const ap = items('appt').filter(x => !x.done && isISO(x.date) && x.date >= todayISO()).sort(byDT).slice(0, 3);
  if (ap.length) h += `<div class="grp">${t('upAppt')}</div><div class="card">${ap.map(apRow).join('')}</div>`;
  if (gs.length && g.nr) h += `<div class="card"><div class="sw"><div><b>${esc(t('noReplyN', { n: N(g.nr) }))}</b>${st.cost ? `<div class="tiny red">${esc(t('emptySeat', { n: N(g.nrp), m: M(g.nrp * st.cost) }))}</div>` : ''}</div><button class="btn sm" data-a="go" data-t="guests" data-s="list" data-f="nr">${t('remind')}</button></div></div>`;
  const qk = [['guests', 'list', 'send', 'sendInv'], ['guests', 'tables', 'guests', 's_tables'], ['tasks', 'sofreh', 'tasks', 's_sofreh'], ['day', 'prog', 'day', 's_prog'], ['guests', 'door', 'door', 's_door'], ['day', 'mis', 'cam', 's_mis']];
  h += `<div class="grp">${t('quick')}</div><div class="btns">${qk.map(q => `<button class="btn sm ghost" data-a="go" data-t="${q[0]}" data-s="${q[1]}">${ic(q[2])} ${t(q[3])}</button>`).join('')}</div>`;
  return h;
}

function vCheck() {
  const xs = items('check'), done = xs.filter(x => x.done);
  const G = { od: [], wk: [], mo: [], lt: [], nd: [] };
  xs.filter(x => !x.done).map(x => [x, dueOf(x)]).sort((a, b) => ((a[1] || '9999') < (b[1] || '9999') ? -1 : (a[1] || '9999') > (b[1] || '9999') ? 1 : byId(a[0], b[0])))
    .forEach(([x, d]) => { if (!d) G.nd.push(x); else { const n = diffDays(d); G[n < 0 ? 'od' : n <= 7 ? 'wk' : n <= 31 ? 'mo' : 'lt'].push(x); } });
  let h = `<div class="card"><div class="sw"><div><b>${N(done.length)} / ${N(xs.length)}</b> <span class="mute">${t('doneOf')}</span></div><button class="btn sm ghost" data-a="ics">${ic('cal')} ${t('toCal')}</button></div>${bar(done.length, xs.length)}${isISO(set().date) ? '' : `<div class="tiny">${t('needDate')}</div>`}</div>`;
  [['od', 'g_od', 1], ['wk', 'g_wk'], ['mo', 'g_mo'], ['lt', 'g_lt'], ['nd', 'g_nd']].forEach(([k, l, red]) => {
    if (G[k].length) h += `<div class="grp${red ? ' red' : ''}">${t(l)} · ${N(G[k].length)}</div><div class="card">${G[k].map(chRow).join('')}</div>`;
  });
  if (done.length) h += fold('cdone', t('g_done') + ' · ' + N(done.length), () => done.sort(byId).map(chRow).join(''));
  if (!xs.length) h += empty();
  return h;
}
function vAppt() {
  const xs = items('appt').sort(byDT), td = todayISO();
  const up = xs.filter(x => !isISO(x.date) || x.date >= td), past = xs.filter(x => isISO(x.date) && x.date < td);
  let h = `<div class="tools"><button class="btn sm ghost" data-a="ics">${ic('cal')} ${t('toCal')}</button></div>`;
  h += up.length ? `<div class="card">${up.map(apRow).join('')}</div>` : empty('emptyAppt');
  if (past.length) h += fold('apast', t('g_past') + ' · ' + N(past.length), () => past.map(apRow).join(''));
  return h;
}
function vSofreh() {
  const box = S.it.sofreh || {}; const n = SOF.filter(s => box[s[0]] && box[s[0]].done).length;
  let h = `<div class="phead"><img src="/img/sofreh.webp" alt=""></div><div class="card"><h3>${t('sofTitle')}</h3><p class="tiny">${t('sofIntro')}</p><b>${N(n)} / ${N(SOF.length)}</b>${bar(n, SOF.length)}</div><div class="card">`;
  h += SOF.map(s => { const x = Object.assign({ id: s[0] }, box[s[0]] || {}); return row('sofreh', x, 'done', L(s), [lang === 'en' ? s[4] : s[3], x.who ? t('f_who') + ': ' + x.who : '', x.note].filter(Boolean).join(' · ')); }).join('');
  return h + '</div>';
}

const GF = [['all', 'f_all'], ['y', 'r_y'], ['m', 'r_m'], ['n', 'r_n'], ['nr', 'r_none'], ['ns', 'notSent'], ['b', 'side_b'], ['g', 'side_g']];
const GFF = { y: x => x.rsvp === 'y', n: x => x.rsvp === 'n', m: x => x.rsvp === 'm', nr: x => !x.rsvp, ns: x => !x.sent && !x.rsvp, b: x => x.side === 'b', g: x => x.side === 'g' };
function vGuests() {
  const gs = items('guest'), g = gst(gs), st = set();
  let h = `<div class="card"><div class="stats">${stat(N(g.inv), t('invitedP'))}${stat(N(g.yp), t('r_y'))}${stat(N(g.mp), t('r_m'))}${stat(N(g.no), t('r_n'))}${stat(N(g.nrp), t('r_none'))}</div>`;
  h += `<p class="tiny" style="margin:10px 0 0">${esc(t('finalCount', { a: N(g.yp), b: N(g.yp + g.mp) }))}</p>`;
  if (st.cost && g.nrp) h += `<p class="tiny red" style="margin:4px 0 0">${esc(t('emptySeat', { n: N(g.nrp), m: M(g.nrp * st.cost) }))}</p>`;
  h += '</div>';
  h += `<div class="tools"><input id="gq" type="search" placeholder="${esc(t('search'))}" value="${esc(V.q)}" autocomplete="off"><button class="btn sm ghost" data-a="imp">${ic('up')} ${t('import')}</button><button class="btn sm ghost" data-a="csv">${ic('down')} ${t('export')}</button></div>`;
  h += `<nav class="subs in">${GF.map(([k, l]) => { const c = k === 'all' ? gs.length : gs.filter(GFF[k]).length; return `<button class="${V.f === k ? 'on' : ''}" data-a="gf" data-v="${k}">${t(l)} ${N(c)}</button>`; }).join('')}</nav>`;
  return h + `<div id="glist">${guestList()}</div>`;
}
function guestList() {
  const all = items('guest'); const q = norm2(V.q);
  let gs = all.filter(GFF[V.f] || (() => true));
  if (q) gs = gs.filter(x => norm2([x.name, x.phone, x.note, x.rm].join(' ')).indexOf(q) >= 0);
  if (!gs.length) return empty(all.length ? 'noMatch' : 'emptyGuests');
  return `<div class="card">${gs.sort(byName).map(gRow).join('')}</div>`;
}
function gRow(x) {
  const tb = x.table && S.it.table && S.it.table[x.table];
  const sm = [x.side ? t('side_' + x.side) : '', t('nPeople', { n: N(x.inv || 1) }), tb ? tb.name : '', x.rm ? '“' + x.rm + '”' : ''].filter(Boolean).join(' · ');
  const chip = x.rsvp ? `<span class="chip ${x.rsvp}">${t('r_' + x.rsvp)}${x.rsvp !== 'n' && x.rc ? ' ' + N(x.rc) : ''}</span>` : `<span class="chip${x.sent ? ' gold' : ''}">${t(x.sent ? 'sent' : 'notSent')}</span>`;
  return `<div class="row"><div class="rm" data-a="edit" data-s="guest" data-id="${esc(x.id)}"><b>${esc(x.name || '—')}</b><small>${esc(sm)}</small></div>${chip}<button class="ic" data-a="send" data-id="${esc(x.id)}" aria-label="${esc(t('send'))}">${ic('send')}</button></div>`;
}
function sendSheet(id) {
  const g = (S.it.guest || {})[id]; if (!g) return;
  if (!g._tok) { toast(t('wait')); sync(); return; }
  const url = location.origin + '/i/' + g._tok, gl = g.gl || set().gl || 'fa';
  const msg = tl(gl, g.sent && !g.rsvp ? 'remindMsg' : 'inviteMsg', { n: g.name || '', c: coupleTxt(set(), gl), l: url });
  openModal(`<h3 class="h">${esc(t('sendTo', { n: g.name }))}</h3><textarea id="smsg" dir="${gl === 'en' ? 'ltr' : 'rtl'}" style="min-height:150px">${esc(msg)}</textarea><div class="choice" style="margin-top:12px"><a class="btn" data-a="share" data-via="wa" data-id="${esc(id)}" href="#" target="_blank" rel="noopener">WhatsApp</a><a class="btn ghost" data-a="share" data-via="tg" data-id="${esc(id)}" href="#" target="_blank" rel="noopener">Telegram</a>${g.phone ? `<a class="btn ghost" data-a="share" data-via="sms" data-id="${esc(id)}" href="#">SMS</a>` : ''}<button class="btn ghost" data-a="copysent">${ic('copy')} ${t('copyText')}</button><a class="btn ghost" href="${esc(url)}" target="_blank" rel="noopener">${t('openPage')}</a></div><div class="btns"><button class="btn ghost" data-a="close">${t('close')}</button></div>`, { id, url, msg });
}
function markSent(id) { const g = (S.it.guest || {})[id]; if (g && !g.sent) save('guest', id, { sent: Date.now() }); }
function parseImp(txt) {
  return String(txt || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(l => {
    const p = l.split(/\t|,|،|;|؛/).map(s => s.trim()).filter(Boolean); const o = { name: (p[0] || '').slice(0, 80) };
    p.slice(1).forEach(s => { const d = toLatin(s).replace(/\D/g, ''); if (d.length >= 6) o.phone = s.slice(0, 30); else if (d && d.length <= 2 && +d > 0) o.inv = Math.min(50, +d); });
    return o;
  }).filter(o => o.name && !/^(name|نام)$/i.test(o.name));
}
function vTables() {
  const tbs = items('table').sort((a, b) => String(a.name).localeCompare(String(b.name), 'fa', { numeric: true })), gs = items('guest'), TB = S.it.table || {};
  const used = {}; gs.forEach(g => { if (g.table && TB[g.table]) used[g.table] = (used[g.table] || 0) + seat(g); });
  const un = gs.filter(g => g.rsvp !== 'n' && !(g.table && TB[g.table]));
  let h = `<div class="card"><div class="stats">${stat(N(tbs.length), t('s_tables'))}${stat(N(sum(tbs, x => x.cap || 0)), t('seats'))}${stat(N(sum(Object.keys(used), k => used[k])), t('seated'))}${stat(N(sum(un, seat)), t('unseated'))}</div><div class="btns"><button class="btn sm ghost" data-a="tblmany">${t('addMany')}</button></div></div>`;
  if (!tbs.length) return h + empty('emptyTables');
  return h + `<div class="tbl">${tbs.map(x => { const n = used[x.id] || 0, c = x.cap || 0; const nm = gs.filter(g => g.table === x.id).map(g => g.name).slice(0, 4).join('، '); return `<div class="tcard${c && n > c ? ' over' : ''}" data-a="tbl" data-id="${esc(x.id)}"><b>${esc(x.name)}</b><div class="tiny">${N(n)} / ${N(c)} ${t('people')}</div><div class="tiny">${esc(nm)}</div></div>`; }).join('')}</div>`;
}
function tableSheet(id) {
  const TB = S.it.table || {}, x = TB[id]; if (!x) return;
  const gs = items('guest').filter(g => g.rsvp !== 'n').sort(byName);
  const mine = gs.filter(g => g.table === id), free = gs.filter(g => !(g.table && TB[g.table])), other = gs.filter(g => g.table && g.table !== id && TB[g.table]);
  const li = (g, on) => `<label class="row"><input type="checkbox" value="${esc(g.id)}" data-n="${seat(g)}"${on ? ' checked' : ''}><div class="rm"><b>${esc(g.name)}</b><small>${esc(t('nPeople', { n: N(seat(g)) }) + (g.table && g.table !== id ? ' · ' + TB[g.table].name : ''))}</small></div></label>`;
  openModal(`<h3 class="h">${esc(x.name)}</h3><div class="sw"><span class="tiny" id="tbsum"></span><button class="btn sm ghost" data-a="edit" data-s="table" data-id="${esc(id)}">${t('edit')}</button></div><div id="tbl-g">${mine.map(g => li(g, 1)).join('')}${free.map(g => li(g, 0)).join('')}${other.length ? `<div class="grp">${t('otherTables')}</div>` + other.map(g => li(g, 0)).join('') : ''}${gs.length ? '' : `<div class="list-empty">${t('emptyGuests')}</div>`}</div><div class="btns"><button class="btn" data-a="tblsave">${t('save')}</button><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`, { tbl: id, before: mine.map(g => g.id), cap: x.cap || 0 });
  tbSum();
}
function tbSum() { const el = $('#tbsum'); if (!el || !MD) return; el.textContent = t('selN', { n: N(sum($$('#tbl-g input:checked'), i => +i.dataset.n)), c: N(MD.cap) }); }
function vDoor() {
  const st = set(), on = !!st.door, gs = items('guest'), g = gst(gs);
  let h = `<div class="card"><div class="sw"><div><b>${t('doorT')}</b><div class="tiny">${t('doorHelp')}</div></div><button class="tg${on ? ' on' : ''}" data-a="stg" data-k="door" aria-label="on/off"></button></div></div>`;
  if (!on || !S.w) return h;
  h += `<div class="card"><div class="stats">${stat(N(g.cip), t('arrivedP'))}${stat(N(g.yp), t('expectedP'))}${stat(N(g.ci), t('arrivedG'))}</div>${bar(g.cip, g.yp)}</div>`;
  h += `<div class="card"><h3>${t('doorLink')}</h3><p class="tiny">${t('doorLinkHelp')}</p>${linkBox(location.origin + '/d/' + S.w.door, 'door', 'doorMsg')}</div>`;
  const arr = gs.filter(x => x.ci).sort((a, b) => b.ci - a.ci).slice(0, 12);
  if (arr.length) h += `<div class="grp">${t('lastArrivals')}</div><div class="card">${arr.map(x => `<div class="row"><div class="rm"><b>${esc(x.name)}</b><small>${esc(t('nPeople', { n: N(x.cc || 0) }) + ' · ' + hm(x.ci))}</small></div></div>`).join('')}</div>`;
  return h;
}
function vBudget() {
  const xs = items('budget').sort(byId), st = set();
  const plan = sum(xs, x => x.act || x.est || 0), paid = sum(xs, x => x.paid || 0), due = sum(xs, x => Math.max(0, (x.act || x.est || 0) - (x.paid || 0)));
  let h = `<div class="card"><div class="stats">${st.budget ? stat(M(st.budget), t('totalBudget')) : ''}${stat(M(plan), t('planned'))}${stat(M(paid), t('f_paid'))}${stat(M(due), t('toPay'))}${st.budget ? stat(M(st.budget - plan), t('left')) : ''}</div>${st.budget ? bar(plan, st.budget) : `<div class="btns"><button class="btn sm ghost" data-a="edit" data-s="settings" data-id="main">${t('setBudget')}</button></div>`}${st.budget && plan > st.budget ? `<p class="tiny red" style="margin:6px 0 0">${esc(t('overBudget', { m: M(plan - st.budget) }))}</p>` : ''}</div>`;
  if (!xs.length) return h + empty();
  return h + `<div class="card">${xs.map(x => { const v = x.act || x.est || 0, lf = Math.max(0, v - (x.paid || 0)); const sm = [x.est ? t('f_est') + ' ' + M(x.est) : '', x.act ? t('f_act') + ' ' + M(x.act) : '', x.paid ? t('f_paid') + ' ' + M(x.paid) : ''].filter(Boolean).join(' · ') || t('tapToAdd'); return row('budget', x, null, title(x, 'cat'), sm, v ? `<span class="chip${lf ? '' : ' gold'}">${lf ? M(lf) : '✓'}</span>` : ''); }).join('')}</div>`;
}
function vVendor() {
  const xs = items('vendor').sort(byName); if (!xs.length) return empty('emptyVendor');
  const tot = sum(xs, x => x.price || 0), paid = sum(xs, x => x.paid || 0);
  return `<div class="card"><div class="stats">${stat(N(xs.filter(x => x.status === 'book' || x.status === 'paid').length) + ' / ' + N(xs.length), t('booked'))}${stat(M(tot), t('f_price'))}${stat(M(Math.max(0, tot - paid)), t('toPay'))}</div></div><div class="card">${xs.map(x => row('vendor', x, null, x.name, [x.kind, x.price ? M(x.price) : '', isISO(x.date) ? fmtD(x.date) : '', x.note].filter(Boolean).join(' · '), `<span class="chip${x.status === 'paid' ? ' gold' : x.status === 'book' ? ' y' : ''}">${t('st_' + (x.status || 'ask'))}</span>${x.phone ? `<a class="ic" href="tel:${esc(smsNum(x.phone))}" aria-label="call">${ic('phone')}</a>` : ''}`)).join('')}</div>`;
}
function vShop() {
  const xs = items('shop'), b = xs.filter(x => x.bought).length, cost = x => (x.price || 0) * (x.qty || 1);
  let h = `<div class="card"><div class="stats">${stat(N(b) + ' / ' + N(xs.length), t('bought'))}${stat(M(sum(xs, cost)), t('planned'))}${stat(M(sum(xs.filter(x => x.bought), cost)), t('spent'))}</div>${bar(b, xs.length)}</div>`;
  if (!xs.length) return h + empty('emptyShop');
  const rk = x => (ROOMS.some(r => r[0] === x.room) ? x.room : 'oth');
  ROOMS.forEach(r => { const g = xs.filter(x => rk(x) === r[0]).sort((a, c) => String(a.t || '').localeCompare(String(c.t || ''), 'fa')); if (g.length) h += `<div class="grp">${L(r)} · ${N(g.length)}</div><div class="card">${g.map(x => row('shop', x, 'bought', x.t, [x.qty > 1 ? '× ' + N(x.qty) : '', x.price ? M(x.price) : '', x.note].filter(Boolean).join(' · '))).join('')}</div>`; });
  return h;
}
function vGift() {
  const xs = items('gift').sort((a, b) => (b._u || 0) - (a._u || 0));
  let h = `<div class="card"><div class="stats">${stat(N(xs.length), t('s_gift'))}${stat(M(sum(xs.filter(x => x.kind !== 'gift'), x => x.amt || 0)), t('g_cashSum'))}${stat(N(xs.filter(x => x.thanked).length) + ' / ' + N(xs.length), t('thanked'))}</div></div>`;
  if (!xs.length) return h + empty('emptyGift');
  return h + `<div class="card">${xs.map(x => row('gift', x, 'thanked', x.from, [t('g_' + (x.kind || 'gift')), x.amt ? M(x.amt) : '', x.note].filter(Boolean).join(' · '), `<a class="ic" data-a="thank" data-id="${esc(x.id)}" href="#" target="_blank" rel="noopener" aria-label="${esc(t('sayThanks'))}">${ic('send')}</a>`)).join('')}</div>`;
}
const progRows = xs => xs.slice().sort(byTime).map(x => `<div class="row"><b class="time">${esc(T5(x.time) || '—')}</b><div class="rm"${x._own ? ` data-a="edit" data-s="program" data-id="${esc(x.id)}"` : ''}><b>${esc(title(x))}</b>${x.who || x.note ? `<small>${esc([x.who, x.note].filter(Boolean).join(' · '))}</small>` : ''}</div></div>`).join('');
function vProg() {
  const xs = items('program').map(x => Object.assign({ _own: 1 }, x));
  let h = xs.length ? `<div class="card">${progRows(xs)}</div>` : empty('emptyProg');
  if (S.w) h += `<div class="card"><h3>${t('teamLink')}</h3><p class="tiny">${t('teamHelp')}</p>${linkBox(location.origin + '/t/' + S.w.team, 'team', 'teamMsg')}</div>`;
  return h;
}
function vHelp() {
  const hs = items('helper').sort(byName), ts = items('task'), HB = S.it.helper || {};
  let h = `<p class="tiny">${t('helpIntro')}</p>`;
  hs.forEach(x => {
    const mine = ts.filter(k => k.helper === x.id).sort(byTime), url = x._tok ? location.origin + '/h/' + x._tok : '';
    h += `<div class="card"><div class="row"><div class="rm" data-a="edit" data-s="helper" data-id="${esc(x.id)}"><b>${esc(x.name)}</b><small>${esc([x.role, mine.length ? N(mine.filter(k => k.done).length) + ' / ' + N(mine.length) : ''].filter(Boolean).join(' · '))}</small></div>${url ? `<a class="ic" data-a="hsend" data-id="${esc(x.id)}" href="#" target="_blank" rel="noopener" aria-label="send">${ic('send')}</a>` : ''}</div>${mine.map(k => row('task', k, 'done', k.t, T5(k.time))).join('')}<div class="btns"><button class="btn sm ghost" data-a="add" data-s="task" data-helper="${esc(x.id)}">+ ${t('addTask')}</button>${url ? `<button class="btn sm ghost" data-a="copy" data-v="${esc(url)}">${ic('link')} ${t('copyLink')}</button>` : ''}</div></div>`;
  });
  const orphan = ts.filter(k => !(k.helper && HB[k.helper]));
  if (orphan.length) h += `<div class="grp">${t('noHelper')}</div><div class="card">${orphan.sort(byTime).map(k => row('task', k, 'done', k.t, T5(k.time))).join('')}</div>`;
  if (!hs.length) h += empty('emptyHelp');
  return h;
}
const boardLocal = () => items('guest').concat(items('mplayer')).filter(x => x.md && x.md.length).map(x => ({ name: x.name, n: x.md.length })).sort((a, b) => b.n - a.n).slice(0, 20);
const boardHTML = b => b.map((x, i) => `<div class="row"><b class="time">${i < 3 ? ['🥇', '🥈', '🥉'][i] : N(i + 1)}</b><div class="rm"><b>${esc(x.name)}</b></div><span class="chip gold">${N(x.n)}</span></div>`).join('');
function vMis() {
  const st = set(), on = !!st.mis, xs = items('mission').sort(byId);
  let h = `<div class="card"><div class="sw"><div><b>${t('misT')}</b><div class="tiny">${t('misHelp')}</div></div><button class="tg${on ? ' on' : ''}" data-a="stg" data-k="mis" aria-label="on/off"></button></div></div>`;
  if (on && S.w) {
    h += `<div class="card"><h3>${t('misLink')}</h3><p class="tiny">${t('misLinkHelp')}</p>${linkBox(location.origin + '/m/' + S.w.mis, 'mis', 'misMsg')}</div>`;
    h += `<div class="card"><div class="sw"><div style="min-width:0"><b>${t('album')}</b><div class="tiny" style="overflow-wrap:anywhere">${esc(st.album || t('albumHint'))}</div></div><button class="btn sm ghost" data-a="edit" data-s="settings" data-id="main">${t('edit')}</button></div></div>`;
    const bd = boardLocal(); if (bd.length) h += `<div class="grp">${t('board')}</div><div class="card">${boardHTML(bd)}</div>`;
  }
  return h + `<div class="grp">${t('s_mis')} · ${N(xs.length)}</div>` + (xs.length ? `<div class="card">${xs.map(x => row('mission', x, null, title(x), '')).join('')}</div>` : empty());
}
function showVal(f, v) {
  if (f.type === 'date') return fmtDual(v);
  if (f.type === 'time') return T5(v);
  if (f.type === 'sel') { const o = (typeof f.opts === 'function' ? f.opts() : f.opts).find(x => String(x[0]) === String(v)); return o ? o[1] : v; }
  if (f.k === 'budget' || f.k === 'cost') return M(v);
  return v;
}
function vSettings() {
  const st = set();
  let h = `<div class="card"><div class="sw"><h3 style="margin:0">${t('wInfo')}</h3><button class="btn sm" data-a="edit" data-s="settings" data-id="main">${t('edit')}</button></div>`;
  h += SETF.filter(f => st[f.k] != null && st[f.k] !== '').map(f => `<div class="row"><div class="rm"><small>${esc(t(f.l))}</small><b>${esc(showVal(f, st[f.k]))}</b></div></div>`).join('') + '</div>';
  h += `<div class="card"><h3>${t('keyTitle')}</h3><p class="tiny">${t('keyNote')}</p><div class="keybox">${esc(fmtKey(S.key))}</div><div class="btns"><button class="btn sm ghost" data-a="copy" data-v="${esc(fmtKey(S.key))}">${ic('copy')} ${t('copyKey')}</button><button class="btn sm ghost" data-a="other">${t('otherPhone')}</button></div></div>`;
  h += `<div class="card"><h3>${t('more')}</h3><div class="row"><div class="rm"><small>${t('wcode')}</small><b dir="ltr">${esc(S.w ? S.w.code : '')}</b></div></div>${S.w && S.w.end ? `<div class="row"><div class="rm"><small>${t('endsOn')}</small><b>${esc(fmtD(isoOf(S.w.end)))}</b></div></div>` : ''}<div class="btns"><button class="btn sm ghost" data-a="backup">${ic('down')} ${t('backup')}</button><button class="btn sm ghost red" data-a="logout">${t('logout')}</button></div></div>`;
  return h;
}
const VIEWS = { home: vHome, settings: vSettings, check: vCheck, appt: vAppt, sofreh: vSofreh, list: vGuests, tables: vTables, door: vDoor, budget: vBudget, vendor: vVendor, shop: vShop, gift: vGift, prog: vProg, help: vHelp, mis: vMis };

/* ---------- calendar files ---------- */
const icsEsc = s => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
function icsFold(line) {
  const te = new TextEncoder(); if (te.encode(line).length <= 74) return line;
  let out = '', cur = '', n = 0;
  for (const ch of line) { const b = te.encode(ch).length; if (n + b > 73) { out += cur + '\r\n '; cur = ''; n = 1; } cur += ch; n += b; }
  return out + cur;
}
function ics(evts) {
  const d8 = s => s.replace(/-/g, ''), stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const Lx = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Peyvand//Wedding Planner//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  evts.forEach(e => {
    Lx.push('BEGIN:VEVENT', 'UID:' + e.uid + '@peyvand', 'DTSTAMP:' + stamp);
    if (e.time) Lx.push('DTSTART:' + d8(e.date) + 'T' + toLatin(e.time).replace(':', '').slice(0, 4) + '00', 'DURATION:PT' + (e.dur || 60) + 'M');
    else Lx.push('DTSTART;VALUE=DATE:' + d8(e.date), 'DTEND;VALUE=DATE:' + d8(addDays(e.date, 1)));
    Lx.push('SUMMARY:' + icsEsc(e.title));
    if (e.loc) Lx.push('LOCATION:' + icsEsc(e.loc));
    if (e.desc) Lx.push('DESCRIPTION:' + icsEsc(e.desc));
    Lx.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(e.title), 'TRIGGER:' + (e.time ? '-PT2H' : '-PT15H'), 'END:VALARM', 'END:VEVENT');
  });
  Lx.push('END:VCALENDAR');
  return Lx.map(icsFold).join('\r\n') + '\r\n';
}

/* ---------- welcome ---------- */
const WF = [{ k: 'pc', l: 'pc', hint: 'pcHint', ltr: 1 }, { k: 'bride', l: 'bride' }, { k: 'groom', l: 'groom' }, { k: 'date', l: 'wdate', type: 'date' }, { k: 'cur', l: 'cur', type: 'sel', opts: curOpts }];
function renderWelcome() {
  const w = V.w || 'start';
  let h = `<header class="top"><div class="brand"><div class="names">${esc(t('app'))}</div><small>${esc(t('tagline'))}</small></div>${langBtn()}</header><main class="pub">`;
  if (w === 'new') h += `<div class="card"><h3>${t('new')}</h3>${WF.map(f => fld(f, f.k === 'cur' ? 'USD' : '')).join('')}<div class="btns"><button class="btn" data-a="create">${t('create')}</button><button class="btn ghost" data-a="w" data-v="start">${t('back')}</button></div></div>`;
  else if (w === 'key') h += `<div class="card"><h3>${t('haveKey')}</h3><label class="f"><span>${t('key')}</span><input id="kin" dir="ltr" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX"></label><div class="hint">${t('keyHint')}</div><div class="btns"><button class="btn" data-a="enterkey">${t('enter')}</button><button class="btn ghost" data-a="w" data-v="start">${t('back')}</button></div></div>`;
  else if (w === 'show') { const u = location.origin + '/#k=' + S.key; h += `<div class="card center"><div class="ok">🔑</div><h3>${t('keyTitle')}</h3><p class="mute">${t('keyNote')}</p><div class="keybox">${esc(fmtKey(S.key))}</div><div class="btns" style="justify-content:center"><button class="btn sm ghost" data-a="copy" data-v="${esc(fmtKey(S.key))}">${ic('copy')} ${t('copyKey')}</button></div><p class="tiny">${t('scanOther')}</p><div class="qr">${qrSvg(u)}</div><button class="btn full" data-a="cont">${t('cont')}</button></div>`; }
  else h += `<div class="whero"><img src="/img/couple.webp" alt=""><div class="wt"><div class="names">${esc(t('app'))}</div><div class="sub">THE PERSIAN WEDDING PLANNER</div></div></div><div class="card hero"><p class="mute" style="margin-top:0">${t('welcomeTxt')}</p>${orn()}<ul class="feat">${['feat1', 'feat2', 'feat3', 'feat4'].map(k => `<li>${t(k)}</li>`).join('')}</ul><div class="choice"><button class="btn" data-a="w" data-v="new">${t('new')}</button><button class="btn ghost" data-a="w" data-v="key">${t('haveKey')}</button></div></div>`;
  app.innerHTML = h + '</main>';
}
function seedOf(v) {
  const st = { cur: v.cur || 'USD', gl: lang, door: 0, mis: 0 };
  ['bride', 'groom', 'date'].forEach(k => { if (v[k]) st[k] = v[k]; });
  const out = [{ s: 'settings', id: 'main', d: st }];
  CHECK.forEach((c, i) => out.push({ s: 'check', id: 'c' + pad(i), d: { off: c[0], fa: c[1], en: c[2] } }));
  BUD.forEach((b, i) => out.push({ s: 'budget', id: 'b' + pad(i), d: { fa: b[0], en: b[1] } }));
  MIS.forEach((m, i) => out.push({ s: 'mission', id: 'm' + pad(i), d: { fa: m[0], en: m[1] } }));
  PROG.forEach((p, i) => out.push({ s: 'program', id: 'p' + pad(i), d: { time: p[0], fa: p[1], en: p[2] } }));
  return out;
}

/* ---------- guest-facing pages ---------- */
function pubShell(st, body, ttl) {
  const sub = st && isISO(st.date) ? fmtD(st.date) : '';
  app.innerHTML = `<header class="top"><div class="brand"><div class="names">${ttl ? esc(ttl) : namesH(st || {})}</div>${sub ? `<small>${esc(sub)}</small>` : ''}</div>${langBtn()}</header><main class="pub">${body}</main>`;
}
function pubErr(e) {
  const k = e && e.status === 404 ? 'linkBad' : e && e.status === 403 ? 'off' : e && e.status === 410 ? 'pubExp' : e && e.net ? 'net' : 'err';
  P.render = () => pubShell((e && e.j && e.j.set) || {}, `<div class="card center"><div class="ok">🌙</div><p>${t(k)}</p>${k === 'net' || k === 'err' ? `<button class="btn" data-a="reload">${t('retry')}</button>` : ''}</div>`);
  P.render();
}
const mapUrl = st => safeUrl(st.map) || 'https://www.google.com/maps/search/?api=1&query=' + enc(st.addr || st.venue || '');
function venueCard(st) {
  if (!st.venue && !st.addr) return '';
  return `<div class="card center"><b>${esc(st.venue || '')}</b>${st.addr ? `<div class="mute">${esc(st.addr)}</div>` : ''}<div class="btns" style="justify-content:center"><a class="btn sm" href="${esc(mapUrl(st))}" target="_blank" rel="noopener">${ic('pin')} ${t('map')}</a><a class="btn sm ghost" href="https://waze.com/ul?q=${enc(st.addr || st.venue)}" target="_blank" rel="noopener">Waze</a></div></div>`;
}
const progCard = prog => (prog && prog.length ? `<div class="grp">${t('dayPlan')}</div><div class="card">${progRows(prog)}</div>` : '');
const missionsCard = (mis, md, act, album) => `<div class="card"><h3>${t('misT')} 📸</h3><p class="tiny">${t('misGuest')}</p>${mis.slice().sort(byId).map(x => { const on = md.indexOf(x.id) >= 0; return `<div class="row${on ? ' dn' : ''}"><button class="ck${on ? ' on' : ''}" data-a="${act}" data-id="${esc(x.id)}" aria-label="✓"></button><div class="rm"><b>${esc(title(x))}</b></div></div>`; }).join('')}${safeUrl(album) ? `<a class="btn full" style="margin-top:12px" href="${esc(safeUrl(album))}" target="_blank" rel="noopener">${ic('cam')} ${t('uploadPhotos')}</a>` : ''}</div>`;

async function guestPage() {
  P.render = rGuest;
  try { P.d = await api('GET', '/api/g/' + P.tok, null, false); } catch (e) { return pubErr(e); }
  const g = P.d.g;
  if (!LS.get('pv_lang') && (g.gl === 'en' || g.gl === 'fa')) setLang(g.gl, true);
  P.rv = g.rsvp || null; P.rc = g.rc || g.inv || 1; P.edit = !g.rsvp; P.rm = null;
  render();
}
function cover(st, th, gname) {
  const C = TH[th], b = C.b;
  return `<section class="cover" style="aspect-ratio:${C.r};--s:${C.s}"><img src="/img/t-${th}-cv.webp" alt=""><div class="cvt" style="top:${b[0]}%;right:${b[1]}%;bottom:${b[2]}%;left:${b[3]}%"><div class="k">${t('youInvited')}</div><div class="nm">${namesH(st)}</div>${gname ? `<div class="g">${esc(t('dearX', { n: gname }))}</div>` : ''}${isISO(st.date) ? `<div class="d">${esc(fmtD(st.date, 1))}</div><div class="d2">${esc(fmtD2(st.date))}</div>` : ''}${st.time ? `<div class="d">${esc(t('atTime', { t: T5(st.time) }))}</div>` : ''}</div></section>`;
}
function rGuest() {
  const st = P.d.set || {}, g = P.d.g, n = isISO(st.date) ? diffDays(st.date) : null, th = 'velvet';
  const txt = (lang === 'en' ? st.msgEn : st.msg) || t('defInv');
  let h = cover(st, th, g.name) + `<section class="card center"><p class="mute" style="white-space:pre-line;margin-top:0">${esc(txt)}</p>${n > 0 ? `<div class="big">${N(n)}</div><div class="tiny">${t('daysLeft')}</div>` : ''}`;
  if (st.venue || st.addr) h += `<p><b>${esc(st.venue || '')}</b>${st.addr ? `<br><span class="mute">${esc(st.addr)}</span>` : ''}</p>`;
  h += `<div class="btns" style="justify-content:center">${st.map || st.addr || st.venue ? `<a class="btn sm" href="${esc(mapUrl(st))}" target="_blank" rel="noopener">${ic('pin')} ${t('map')}</a>` : ''}${st.addr || st.venue ? `<a class="btn sm ghost" href="https://waze.com/ul?q=${enc(st.addr || st.venue)}" target="_blank" rel="noopener">Waze</a>` : ''}${n !== null ? `<button class="btn sm ghost" data-a="gics">${ic('cal')} ${t('addCal')}</button>` : ''}</div></section><section class="card">`;
  if (!P.edit && g.rsvp) {
    h += `<div class="ok">${g.rsvp === 'y' ? '💐' : g.rsvp === 'm' ? '🤍' : '🌙'}</div><h3 class="center">${t(g.rsvp === 'n' ? 'thanksNo' : 'thanksYes')}</h3><p class="center mute">${t('yourAns')}: <b>${t('r_' + g.rsvp)}</b>${g.rsvp !== 'n' ? ' · ' + esc(t('nPeople', { n: N(g.rc || 1) })) : ''}</p>${g.table ? `<p class="center">${t('yourTable')}: <b>${esc(g.table)}</b></p>` : ''}<div class="btns" style="justify-content:center"><button class="btn sm ghost" data-a="redit">${t('change')}</button></div>`;
  } else {
    h += `<h3>${t('rsvpQ')}</h3>${isISO(st.rsvpBy) ? `<p class="tiny">${esc(t('rsvpBy2', { d: fmtD(st.rsvpBy) }))}</p>` : ''}<div class="choice">${['y', 'n', 'm'].map(v => `<button class="${P.rv === v ? 'on' : ''}" data-a="rv" data-v="${v}">${t('ans_' + v)}</button>`).join('')}</div>`;
    if (P.rv && P.rv !== 'n' && (g.inv || 1) > 1) h += `<p class="center mute" style="margin:14px 0 0">${esc(t('howMany', { n: N(g.inv) }))}</p><div class="step"><button data-a="st" data-v="-1" aria-label="-">−</button><b>${N(P.rc)}</b><button data-a="st" data-v="1" aria-label="+">+</button></div>`;
    h += `<label class="f"><span>${t('msgCouple')}</span><textarea id="rm" maxlength="500" dir="auto">${esc(P.rm != null ? P.rm : g.rm || '')}</textarea></label><button class="btn full" data-a="rsend"${P.rv ? '' : ' disabled'}>${t('sendAns')}</button>`;
  }
  h += '</section>';
  if (st.door && g.rsvp === 'y') h += `<section class="card center"><h3>${t('entryQR')}</h3><p class="tiny">${t('entryHelp')}</p><div class="qr">${qrSvg(location.origin + '/c/' + P.tok)}</div></section>`;
  if (st.mis && P.d.mis && P.d.mis.length) h += missionsCard(P.d.mis, g.md || [], 'gmis', st.album);
  pubShell(st, h);
}
async function helperPage() { P.render = rHelper; try { P.d = await api('GET', '/api/h/' + P.tok, null, false); } catch (e) { return pubErr(e); } render(); }
function rHelper() {
  const st = P.d.set || {}, hp = P.d.h || {}, ts = (P.d.tasks || []).slice().sort(byTime);
  let h = `<section class="card hero"><div class="tiny">${t('helperHi')}</div><div class="names">${esc(hp.name)}</div>${hp.role ? `<div class="mute">${esc(hp.role)}</div>` : ''}${orn()}<div class="tiny">${esc(fmtDual(st.date))}${st.time ? ' · ' + T5(st.time) : ''}</div></section>`;
  h += `<div class="grp">${t('yourTasks')} · ${N(ts.filter(x => x.done).length)} / ${N(ts.length)}</div><div class="card">${ts.length ? ts.map(x => `<div class="row${x.done ? ' dn' : ''}"><button class="ck${x.done ? ' on' : ''}" data-a="hck" data-id="${esc(x.id)}" aria-label="✓"></button><div class="rm"><b>${esc(x.t || '')}</b>${x.time ? `<small>${T5(x.time)}</small>` : ''}</div></div>`).join('') : `<div class="list-empty">${t('noTasks')}</div>`}</div>`;
  pubShell(st, h + progCard(P.d.prog) + venueCard(st));
}
let pollT = 0;
async function teamPage(soft) {
  P.render = rTeam;
  try { P.d = await api('GET', '/api/t/' + P.tok, null, false); } catch (e) { if (!soft) pubErr(e); return; }
  render();
  if (!pollT) pollT = setInterval(() => { if (!document.hidden) teamPage(true); }, 60000);
}
function rTeam() {
  const st = P.d.set || {}, ts = P.d.tasks || [];
  let h = `<section class="card hero"><div class="tiny">${t('dayPlan')}</div><div class="names">${namesH(st)}</div>${orn()}<div class="tiny">${esc(fmtDual(st.date))}${st.time ? ' · ' + T5(st.time) : ''}</div></section>${progCard(P.d.prog)}`;
  if (ts.length) h += `<div class="grp">${t('allTasks')}</div><div class="card">${ts.slice().sort(byTime).map(x => `<div class="row${x.done ? ' dn' : ''}"><span class="ck${x.done ? ' on' : ''}" aria-hidden="true"></span><div class="rm"><b>${esc(x.t)}</b><small>${esc([T5(x.time), x.who].filter(Boolean).join(' · '))}</small></div></div>`).join('')}</div>`;
  pubShell(st, h + venueCard(st));
}
const dStatH = () => { const s = { exp: 0, cip: 0, ci: 0 }, gs = P.d.guests || []; gs.forEach(g => { if (g.rsvp === 'y') s.exp += g.rc || g.inv || 1; if (g.ci) { s.ci++; s.cip += g.cc || 0; } }); return `<div class="stats">${stat(N(s.cip), t('arrivedP'))}${stat(N(s.exp), t('expectedP'))}${stat(N(s.ci) + ' / ' + N(gs.length), t('arrivedG'))}</div>${bar(s.cip, s.exp)}`; };
function doorList() {
  const q = norm2(P.q); let gs = (P.d.guests || []).slice();
  if (q) gs = gs.filter(g => norm2(g.name + ' ' + (g.table || '')).indexOf(q) >= 0);
  gs.sort((a, b) => (a.ci ? 1 : 0) - (b.ci ? 1 : 0) || (a.rsvp === 'n' ? 1 : 0) - (b.rsvp === 'n' ? 1 : 0) || String(a.name).localeCompare(String(b.name), 'fa'));
  if (!gs.length) return `<div class="card list-empty">${t('noMatch')}</div>`;
  return `<div class="card">${gs.slice(0, 400).map(g => `<div class="row"><div class="rm" data-a="dopen" data-id="${esc(g.id)}"><b>${esc(g.name)}</b><small>${esc([g.table, g.side ? t('side_' + g.side) : '', t('nPeople', { n: N(g.rsvp === 'y' && g.rc ? g.rc : g.inv || 1) })].filter(Boolean).join(' · '))}</small></div>${g.ci ? `<span class="chip y">✓ ${N(g.cc)}</span>` : `<span class="chip${g.rsvp === 'y' ? ' gold' : ''}">${t(g.rsvp ? 'r_' + g.rsvp : 'r_none')}</span>`}</div>`).join('')}</div>`;
}
async function dLoad(soft) {
  try { P.d = await api('GET', '/api/d/' + P.tok, null, false); } catch (e) { if (!soft) pubErr(e); return; }
  if (soft && $('#dlist')) { $('#dlist').innerHTML = doorList(); const s = $('#dstat'); if (s) s.innerHTML = dStatH(); } else render();
}
async function doorPage() {
  LS.set('pv_door', P.tok); P.render = rDoor; await dLoad();
  setInterval(() => { if (!document.hidden && !$('#modal').innerHTML) dLoad(true); }, 20000);
}
function rDoor() {
  pubShell(P.d.set || {}, `<div class="card"><h3>${t('doorT')}</h3><div id="dstat">${dStatH()}</div><p class="tiny" style="margin:8px 0 0">${t('doorScan')}</p></div><div class="tools"><input id="dq" type="search" placeholder="${esc(t('searchName'))}" value="${esc(P.q)}" autocomplete="off"></div><div id="dlist">${doorList()}</div>`);
}
function dModal() {
  const g = (P.d.guests || []).find(x => x.id === P.m.id); if (!g) return;
  openModal(`<div class="res"><div class="nm">${esc(g.name)}</div><p class="mute">${esc([g.table ? t('f_table') + ': ' + g.table : '', t('invitedN', { n: N(g.inv || 1) })].filter(Boolean).join(' · '))}</p>${g.ci ? `<p><span class="chip y">✓ ${esc(t('arrivedAt', { t: hm(g.ci) }))}</span></p>` : ''}<div class="step"><button data-a="dst" data-v="-1" aria-label="-">−</button><b id="dcc">${N(P.m.cc)}</b><button data-a="dst" data-v="1" aria-label="+">+</button></div></div><div class="choice"><button class="btn" data-a="dci">${t(g.ci ? 'updCount' : 'checkIn')}</button>${g.ci ? `<button class="btn ghost" data-a="dundo">${t('undo')}</button>` : ''}<button class="btn ghost" data-a="close">${t('close')}</button></div>`, { door: 1 });
}
async function checkinPage() {
  const dt = LS.get('pv_door');
  if (!dt || !/^[A-Z2-9]{16}$/.test(dt)) { location.replace('/i/' + P.tok); return; }
  P.dt = dt; P.render = rCheck;
  try { P.d = await api('POST', '/api/d/' + dt, { gt: P.tok }, false); } catch (e) { return pubErr(e); }
  P.cc = P.d.g.cc || 1; P.undone = false; render();
}
function rCheck() {
  const g = P.d.g;
  let h = `<section class="card res">`;
  if (P.undone) h += `<div class="ok">↩︎</div><div class="nm">${esc(g.name)}</div><p class="mute">${t('undone')}</p>`;
  else h += `<div class="ok">${g.already ? '⚠️' : '✅'}</div><div class="nm">${esc(g.name)}</div><p class="mute">${t(g.already ? 'already' : 'checkedIn')}</p>${g.table ? `<p>${t('f_table')}: <b>${esc(g.table)}</b></p>` : ''}<div class="step"><button data-a="cst" data-v="-1" aria-label="-">−</button><b>${N(P.cc)}</b><button data-a="cst" data-v="1" aria-label="+">+</button></div><div class="tiny">${esc(t('invitedN', { n: N(g.inv || 1) }))}</div><div class="btns" style="justify-content:center"><button class="btn sm" data-a="csave">${t('saveCount')}</button><button class="btn sm ghost" data-a="cundo">${t('undo')}</button></div>`;
  pubShell({}, h + `</section><a class="btn ghost full" href="/d/${esc(P.dt)}">${t('backList')}</a>`, t('doorT'));
}
async function missionPage() {
  P.render = rMis; P.pt = LS.get('pv_mp_' + P.tok) || ''; P.md = jparse(LS.get('pv_mpmd_' + P.tok)) || [];
  try { P.d = await api('GET', '/api/m/' + P.tok, null, false); } catch (e) { return pubErr(e); }
  render();
}
function rMis() {
  const st = P.d.set || {};
  let h = `<section class="card hero">${orn()}<div class="tiny">${t('misT')}</div><div class="names">${namesH(st)}</div>${orn()}<p class="mute">${t('misIntroG')}</p></section>`;
  if (!P.pt) h += `<div class="card"><label class="f"><span>${t('yourName')}</span><input id="mpn" maxlength="40" autocomplete="name"></label><button class="btn full" data-a="mstart">${t('start')}</button></div>`;
  h += missionsCard(P.d.mis || [], P.md, 'mck', st.album);
  if (P.d.board && P.d.board.length) h += `<div class="grp">${t('board')}</div><div class="card">${boardHTML(P.d.board)}</div>`;
  pubShell(st, h);
}
async function misPost(body, el) {
  busy(el, 1);
  try {
    const r = await api('POST', '/api/m/' + P.tok, Object.assign({ pt: P.pt }, body), false);
    P.pt = r.pt; P.md = r.md || []; P.d.board = r.board || [];
    LS.set('pv_mp_' + P.tok, P.pt); LS.set('pv_mpmd_' + P.tok, JSON.stringify(P.md)); render();
  } catch (e) { busy(el, 0); toast(t(e.net ? 'net' : 'err')); }
}

/* ---------- actions ---------- */
const A = {};
A.bgclose = () => closeModal();
A.close = () => closeModal();
A.reload = () => location.reload();
A.lang = () => { setLang(lang === 'fa' ? 'en' : 'fa'); render(); };
A.tab = el => { V.tab = el.dataset.t; saveV(); render(); scrollTo(0, 0); };
A.sub = el => { V.sub[V.tab] = el.dataset.t; saveV(); render(); scrollTo(0, 0); };
A.go = el => { V.tab = el.dataset.t; if (el.dataset.s) V.sub[V.tab] = el.dataset.s; V.f = el.dataset.f || 'all'; saveV(); render(); scrollTo(0, 0); };
A.ck = el => { const { s, id, f } = el.dataset, x = (S.it[s] || {})[id], p = {}; p[f] = x && x[f] ? 0 : 1; save(s, id, p); };
A.edit = el => editItem(el.dataset.s, el.dataset.id);
A.add = el => editItem(el.dataset.s, null, el.dataset.helper ? { helper: el.dataset.helper } : null);
A.fold = el => { V.open[el.dataset.k] = !V.open[el.dataset.k]; render(); };
A.gf = el => { V.f = el.dataset.v; render(); };
A.copy = el => copy(el.dataset.v);
A.stg = el => { const k = el.dataset.k, p = {}; p[k] = set()[k] ? 0 : 1; save('settings', 'main', p); };
A.fsave = () => {
  if (!MD || !MD.C) return;
  const { s, id, x, C } = MD, v = collect($('#modal .sheet'), C.f);
  if (C.req && !v[C.req]) return toast(t('req'));
  const patch = {};
  C.f.forEach(f => {
    const nv = v[f.k] === undefined ? null : v[f.k];
    if (x) { let cur = f.k === C.tk ? title(x, C.tk) : x[f.k]; if (cur === undefined || cur === '') cur = null; if (String(nv == null ? '' : nv) !== String(cur == null ? '' : cur)) patch[f.k] = nv; }
    else if (nv != null) patch[f.k] = nv;
  });
  if (s === 'guest' && 'rsvp' in patch) { const g = Object.assign({}, x || {}, patch); if (g.rsvp === 'n') patch.rc = 0; else if (g.rsvp && !g.rc) patch.rc = g.inv || 1; }
  closeModal();
  if (Object.keys(patch).length) save(s, id || newId(C.p || 'x'), patch);
};
A.fdel = el => { if (!MD || !sure(el)) return; const { s, id } = MD; closeModal(); remove(s, id); };
A.rotate = async el => {
  if (!sure(el)) return;
  try { const r = await api('POST', '/api/rotate', { which: el.dataset.w }); S.w[el.dataset.w] = r.tok; cacheSoon(); render(); toast(t('linkChanged')); } catch (e) { onApiErr(e); }
};
A.send = el => sendSheet(el.dataset.id);
A.share = el => {
  const g = (S.it.guest || {})[el.dataset.id]; if (!g || !MD) return;
  const msg = ($('#smsg') || {}).value || MD.msg, url = MD.url, via = el.dataset.via;
  el.href = via === 'wa' ? 'https://wa.me/' + waNum(g.phone) + '?text=' + enc(msg)
    : via === 'tg' ? 'https://t.me/share/url?url=' + enc(url) + '&text=' + enc(msg.replace(url, '').trim())
    : 'sms:' + smsNum(g.phone) + '?&body=' + enc(msg);
  markSent(el.dataset.id);
};
A.copysent = () => { if (!MD) return; copy(($('#smsg') || {}).value || MD.msg); markSent(MD.id); };
A.thank = el => {
  const x = (S.it.gift || {})[el.dataset.id]; if (!x) return;
  el.href = 'https://wa.me/' + waNum(x.phone) + '?text=' + enc(t('thankMsg', { n: x.from || '', c: coupleTxt(set(), lang) }));
  if (!x.thanked) save('gift', x.id, { thanked: 1 });
};
A.hsend = el => {
  const x = (S.it.helper || {})[el.dataset.id]; if (!x || !x._tok) return;
  el.href = 'https://wa.me/' + waNum(x.phone) + '?text=' + enc(t('helperMsg', { n: x.name || '', c: coupleTxt(set(), lang), l: location.origin + '/h/' + x._tok }));
};
A.imp = () => openModal(`<h3 class="h">${t('importT')}</h3><p class="tiny">${t('importHelp')}</p><textarea id="imp" style="min-height:170px" dir="auto" placeholder="${esc(t('importPh'))}"></textarea><div class="hint" id="imph"></div>${fld({ k: 'side', l: 'f_side', type: 'sel', opts: CFG.guest.f[3].opts }, '')}${fld({ k: 'gl', l: 'f_gl', type: 'sel', opts: LANGS }, set().gl || lang)}<div class="btns"><button class="btn" data-a="impgo">${t('import')}</button><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`);
A.impgo = () => {
  const rows = parseImp($('#imp').value); if (!rows.length) return toast(t('importNone'));
  const side = $('#modal [name=side]').value, gl = $('#modal [name=gl]').value;
  const list = rows.map(r => { const d = Object.assign({ inv: 1, gl }, r); if (side) d.side = side; return { id: newId('g'), d }; });
  closeModal(); bulk('guest', list); toast(t('imported', { n: N(list.length) }));
};
A.csv = () => {
  const TB = S.it.table || {}, q = c => '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"';
  const rows = [['Name', 'Phone', 'Side', 'Invited', 'Reply', 'Coming', 'Table', 'Message', 'Invite sent', 'Checked in', 'Note']];
  items('guest').sort(byName).forEach(g => rows.push([g.name, g.phone, g.side === 'b' ? 'Bride' : g.side === 'g' ? 'Groom' : '', g.inv || 1, { y: 'Yes', n: 'No', m: 'Maybe' }[g.rsvp] || '', g.rsvp === 'n' ? 0 : (g.rc || ''), g.table && TB[g.table] ? TB[g.table].name : '', g.rm, g.sent ? iso(new Date(g.sent)) : '', g.ci ? (g.cc || '') : '', g.note]));
  download('guests.csv', '\ufeff' + rows.map(r => r.map(q).join(',')).join('\r\n'), 'text/csv;charset=utf-8');
};
A.tbl = el => tableSheet(el.dataset.id);
A.tblsave = () => {
  if (!MD || !MD.tbl) return;
  const id = MD.tbl, on = $$('#tbl-g input:checked').map(i => i.value);
  const rows = on.filter(g => MD.before.indexOf(g) < 0).map(g => ({ id: g, d: { table: id } })).concat(MD.before.filter(g => on.indexOf(g) < 0).map(g => ({ id: g, d: { table: null } })));
  closeModal(); if (rows.length) bulk('guest', rows);
};
A.tblmany = () => openModal(`<h3 class="h">${t('addMany')}</h3>${fld({ k: 'n', l: 'tCount', type: 'num' }, 10)}${fld({ k: 'cap', l: 'f_cap', type: 'num' }, 10)}${fld({ k: 'pre', l: 'f_tname' }, t('tableWord'))}<div class="btns"><button class="btn" data-a="tblmanygo">${t('add')}</button><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`);
A.tblmanygo = () => {
  const v = collect($('#modal .sheet'), [{ k: 'n', type: 'num' }, { k: 'cap', type: 'num' }, { k: 'pre' }]);
  const n = Math.min(80, Math.max(1, Math.round(v.n || 1))), start = items('table').length + 1, rows = [];
  for (let i = 0; i < n; i++) rows.push({ id: newId('t'), d: { name: (v.pre || t('tableWord')) + ' ' + fd(String(start + i)), cap: Math.max(1, Math.round(v.cap || 10)) } });
  closeModal(); bulk('table', rows);
};
A.ics = () => {
  const st = set(), ev = [], code = S.w ? S.w.code : 'pv';
  if (isISO(st.date)) ev.push({ uid: code + '-wedding', title: t('icsWedding', { c: coupleTxt(st, lang) }), date: st.date, time: st.time, dur: 300, loc: [st.venue, st.addr].filter(Boolean).join(', ') });
  items('check').filter(x => !x.done).forEach(x => { const d = dueOf(x); if (d) ev.push({ uid: code + '-c-' + x.id, title: title(x), date: d, desc: x.note }); });
  items('appt').filter(x => !x.done && isISO(x.date)).forEach(x => ev.push({ uid: code + '-a-' + x.id, title: title(x), date: x.date, time: x.time, loc: x.place, desc: x.note }));
  if (!ev.length) return toast(t('nothingCal'));
  download('peyvand.ics', ics(ev), 'text/calendar;charset=utf-8');
};
A.other = () => { const u = location.origin + '/#k=' + S.key; openModal(`<h3 class="h">${t('otherPhone')}</h3><p class="tiny">${t('otherNote')}</p><div class="qr">${qrSvg(u)}</div><div class="copy"><code>${esc(u)}</code><button class="ic" data-a="copy" data-v="${esc(u)}" aria-label="copy">${ic('copy')}</button></div><div class="btns"><button class="btn ghost" data-a="close">${t('close')}</button></div>`); };
A.backup = () => { const out = { app: 'peyvand', code: S.w && S.w.code, at: new Date().toISOString(), items: {} }; Object.keys(S.it).forEach(s => { out.items[s] = items(s).map(x => { const o = Object.assign({}, x); delete o._tok; delete o._u; return o; }); }); download('peyvand-backup-' + todayISO() + '.json', JSON.stringify(out, null, 1), 'application/json'); };
A.logout = el => { if (sure(el)) signOut(false); };
A.w = el => { V.w = el.dataset.v; renderWelcome(); };
A.create = async el => {
  const v = collect(app, WF);
  if (!v.pc) return toast(t('needPc'));
  busy(el, 1);
  try {
    const r = await api('POST', '/api/create', { pc: v.pc, seed: seedOf(v) }, false);
    S.key = r.key; LS.set('pv_key', r.key); V.w = 'show'; renderWelcome(); scrollTo(0, 0);
  } catch (e) { busy(el, 0); toast(t(e.status === 403 ? 'badPc' : e.status === 429 ? 'busy' : e.net ? 'net' : 'err')); }
};
A.enterkey = async el => {
  const k = normKey(($('#kin') || {}).value || ''); if (k.length < 20) return toast(t('badKey'));
  busy(el, 1); const old = S.key; S.key = k;
  try {
    const r = await api('GET', '/api/all');
    LS.set('pv_key', k); V.w = null; S.w = r.w; S.it = {}; S.srv = r.now || 0; S.loaded = true; ingest(r.items, true); render();
  } catch (e) { S.key = old; busy(el, 0); toast(t(e.status === 401 ? 'badKey' : e.net ? 'net' : 'err')); }
};
A.cont = () => { V.w = null; S.loaded = false; S.w = null; render(); load(); };
A.rv = el => { P.rm = ($('#rm') || {}).value; P.rv = el.dataset.v; render(); };
A.st = el => { P.rm = ($('#rm') || {}).value; P.rc = Math.min(Math.max(1, P.d.g.inv || 1), Math.max(1, P.rc + Number(el.dataset.v))); render(); };
A.rsend = async el => {
  if (!P.rv) return;
  busy(el, 1);
  try { P.d = await api('POST', '/api/g/' + P.tok, { rsvp: P.rv, rc: P.rv === 'n' ? 0 : P.rc, rm: ($('#rm') || {}).value || '' }, false); P.edit = false; P.rm = null; render(); scrollTo(0, 0); toast(t('saved')); }
  catch (e) { busy(el, 0); toast(t(e.net ? 'net' : 'err')); }
};
A.redit = () => { const g = P.d.g; P.edit = true; P.rv = g.rsvp; P.rc = g.rc || g.inv || 1; P.rm = null; render(); };
A.gmis = async el => { const id = el.dataset.id, md = P.d.g.md || []; try { P.d = await api('POST', '/api/g/' + P.tok, { mis: id, done: md.indexOf(id) < 0 }, false); render(); } catch (e) { toast(t('net')); } };
A.gics = () => { const st = P.d.set || {}; download('wedding.ics', ics([{ uid: 'wedding-' + P.tok, title: t('icsWedding', { c: coupleTxt(st, lang) }), date: st.date, time: st.time, dur: 300, loc: [st.venue, st.addr].filter(Boolean).join(', ') }]), 'text/calendar;charset=utf-8'); };
A.hck = async el => {
  const id = el.dataset.id, x = (P.d.tasks || []).find(k => k.id === id); if (!x) return;
  const done = x.done ? 0 : 1; x.done = done; render();
  try { P.d = await api('POST', '/api/h/' + P.tok, { task: id, done }, false); render(); } catch (e) { x.done = done ? 0 : 1; render(); toast(t('net')); }
};
A.dopen = el => { const g = (P.d.guests || []).find(x => x.id === el.dataset.id); if (!g) return; P.m = { id: g.id, cc: g.ci ? (g.cc || 1) : (g.rsvp === 'y' && g.rc ? g.rc : g.inv || 1) }; dModal(); };
A.dst = el => { P.m.cc = Math.min(50, Math.max(1, P.m.cc + Number(el.dataset.v))); const b = $('#dcc'); if (b) b.textContent = N(P.m.cc); };
A.dci = async el => { busy(el, 1); try { const r = await api('POST', '/api/d/' + P.tok, { gid: P.m.id, cc: P.m.cc }, false); closeModal(); toast(t('welcomeIn', { n: r.g.name })); dLoad(true); } catch (e) { busy(el, 0); toast(t(e.net ? 'net' : 'err')); } };
A.dundo = async el => { if (!sure(el)) return; try { await api('POST', '/api/d/' + P.tok, { gid: P.m.id, undo: 1 }, false); closeModal(); toast(t('undone')); dLoad(true); } catch (e) { toast(t('net')); } };
A.cst = el => { P.cc = Math.min(50, Math.max(1, P.cc + Number(el.dataset.v))); render(); };
A.csave = async el => { busy(el, 1); try { P.d = await api('POST', '/api/d/' + P.dt, { gt: P.tok, cc: P.cc }, false); P.d.g.already = false; render(); toast(t('saved')); } catch (e) { busy(el, 0); toast(t('net')); } };
A.cundo = async el => { if (!sure(el)) return; try { P.d = await api('POST', '/api/d/' + P.dt, { gt: P.tok, undo: 1 }, false); P.undone = true; render(); } catch (e) { toast(t('net')); } };
A.mstart = el => { const n = (($('#mpn') || {}).value || '').trim(); if (!n) return toast(t('nameFirst')); misPost({ name: n }, el); };
A.mck = el => { if (!P.pt) { toast(t('nameFirst')); const i = $('#mpn'); if (i) i.focus(); return; } const id = el.dataset.id; misPost({ mis: id, done: P.md.indexOf(id) < 0 }, null); };

A.envopen = () => { P.open = true; document.body.style.overflow = ''; const el = $('#intro'); if (el) { el.classList.add('go'); setTimeout(() => el.remove(), 950); } };
A.theme = () => openModal(`<h3 class="h">${t('themePick')}</h3><p class="tiny">${t('themeHelp')}</p><div class="thg">${THEMES.map(([k, l]) => `<button class="tho${themeOf(set()) === k ? ' on' : ''}" data-a="thset" data-k="${k}"><span><img src="/img/t-${k}-in.webp" alt="" loading="lazy"><img src="/img/t-${k}-cv.webp" alt="" loading="lazy"></span><b>${t(l)}</b></button>`).join('')}</div><div class="btns"><button class="btn ghost" data-a="close">${t('close')}</button></div>`);
A.thset = el => { save('settings', 'main', { theme: el.dataset.k }); closeModal(); toast(t('saved')); };

/* ---------- events + start ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const f = A[el.dataset.a]; if (!f) return;
  if (el.dataset.a === 'bgclose' && e.target !== el) return;
  if (el.tagName === 'A' && el.getAttribute('href') === '#' && !/^(share|thank|hsend)$/.test(el.dataset.a)) e.preventDefault();
  f(el, e);
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'gq') { V.q = el.value; const b = $('#glist'); if (b) b.innerHTML = guestList(); }
  else if (el.id === 'dq') { P.q = el.value; const b = $('#dlist'); if (b) b.innerHTML = doorList(); }
  else if (el.id === 'imp') { const h = $('#imph'); if (h) h.textContent = t('importCount', { n: N(parseImp(el.value).length) }); }
  else if (el.dataset && el.dataset.h) { const h = el.parentNode.querySelector('.hint'); if (h) h.textContent = el.value ? fmtDual(el.value) : (el.dataset.ht || ''); }
});
document.addEventListener('change', e => { if (e.target.closest && e.target.closest('#tbl-g')) tbSum(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#modal').innerHTML) closeModal();
  if (e.key === 'Enter' && e.target.id === 'kin') A.enterkey($('[data-a=enterkey]'));
  if (e.key === 'Enter' && e.target.id === 'mpn') A.mstart($('[data-a=mstart]'));
});
document.addEventListener('focusout', () => setTimeout(() => { if (S.dirty) softRender(); }, 80));

function boot() {
  setLang(lang, true);
  const m = location.pathname.match(/^\/([ihtdcm])\/([A-Z2-9]{16})$/);
  if (m) { P.kind = m[1]; P.tok = m[2]; ({ i: guestPage, h: helperPage, t: teamPage, d: doorPage, c: checkinPage, m: missionPage })[m[1]](); return; }
  const hk = location.hash.match(/k=([A-Za-z0-9-]{20,40})/);
  if (hk) { S.key = normKey(hk[1]); LS.set('pv_key', S.key); history.replaceState(null, '', '/'); }
  setInterval(sync, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
  window.addEventListener('online', () => { flush().then(sync); });
  if (!S.key) return renderWelcome();
  const c = jparse(LS.get('pv_c'));
  if (c && c.k === S.key.slice(0, 8) && c.w) { S.w = c.w; S.it = c.it || {}; }
  Q.forEach(op => hold(op, 1));
  render(); load();
}
boot();
})();
