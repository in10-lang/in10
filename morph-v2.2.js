window.addEventListener('load', () => {
  if (typeof DICTIONARY_ENTRIES === 'undefined') return;

  // Автопоиск базового кода по русской лемме из вашего dict-v2.2.js
  const byRu = new Map();
  DICTIONARY_ENTRIES.forEach(it => {
    const ru = (it.meaning || it.ru || '').toLowerCase().trim();
    if (ru && !byRu.has(ru)) byRu.set(ru, String(it.code).trim());
  });
  const codeOf = (...words) => {
    for (const w of words) if (byRu.has(w)) return byRu.get(w);
    return null;
  };

  // Супплетивные формы (меняющие корень) с привязкой к реальным кодам вашей базы
  const SUPP = [];
  const addForms = (lemmas, tense, forms) => {
    const c = codeOf(...lemmas);
    if (c) forms.forEach(f => SUPP.push([f, c, tense]));
  };

  addForms(['идти', 'ходить'], 'present', ['иду','идёшь','идёт','идет','идём','идёте','идут','хожу','ходишь','ходит','gedirəm','gedirsən','gedir','gidiyorum','gidiyor','go','goes','going','voy','vas','va']);
  addForms(['идти', 'ходить'], 'past', ['шёл','шла','шло','шли','пошёл','пошла','пошли','ходил','ходила','getdim','getdin','getdi','getdik','gittim','gitti','went','fui','fue']);
  addForms(['идти', 'ходить'], 'future', ['пойду','пойдёшь','пойдёт','пойдём','пойдут','gedəcəyəm','gedəcəksən','gedəcək','gideceğim','gidecek','iré','irá']);
  addForms(['брать', 'взять'], 'present', ['беру','берёшь','берёт','берут','alıram','alır','alıyorum','take','takes','taking','tomo','toma']);
  addForms(['брать', 'взять'], 'past', ['брал','брала','взял','взяла','взяли','aldım','aldı','aldıq','aldım','aldı','took','tomé','tomó']);
  addForms(['брать', 'взять'], 'future', ['возьму','возьмёшь','возьмёт','возьмут','alacağam','alacaq','alacağım','alacak','tomaré','tomará']);
  addForms(['давать', 'дать'], 'present', ['даю','даёшь','даёт','дают','verirəm','verir','veriyorum','give','gives','giving','doy','da']);
  addForms(['давать', 'дать'], 'past', ['дал','дала','дали','давал','verdim','verdi','verdim','verdi','gave','di','dio']);
  addForms(['давать', 'дать'], 'future', ['дам','дашь','даст','дадим','дадут','verəcəyəm','verəcək','vereceğim','verecek','daré','dará']);
  addForms(['видеть'], 'present', ['вижу','видишь','видит','видят','görürəm','görür','görüyorum','see','sees','seeing','veo','ve']);
  addForms(['видеть'], 'past', ['видел','видела','видели','увидел','gördüm','gördü','gördüm','gördü','saw','vi','vio']);
  addForms(['видеть'], 'future', ['увижу','увидишь','увидит','увидят','görəcəyəm','görəcək','göreceğim','görecek','veré','verá']);
  addForms(['есть', 'кушать'], 'present', ['ем','ешь','ест','едим','едят','yeyirəm','yeyir','yiyorum','eat','eats','eating','como','come']);
  addForms(['есть', 'кушать'], 'past', ['ел','ела','ели','съел','съела','yedim','yedi','yedim','yedi','ate','comí','comió']);
  addForms(['есть', 'кушать'], 'future', ['съем','съешь','съест','съедим','съедят','yeyəcəyəm','yeyəcək','yiyeceğim','yiyecek','comeré','comerá']);
  addForms(['пить'], 'present', ['пью','пьёшь','пьёт','пьют','içirəm','içir','içiyorum','drink','drinks','drinking','bebo','bebe']);
  addForms(['пить'], 'past', ['пил','пила','пили','выпил','выпила','içdim','içdi','içtim','içti','drank','bebí','bebió']);
  addForms(['пить'], 'future', ['выпью','выпьешь','выпьет','выпьют','içəcəyəm','içəcək','içeceğim','içececek','beberé','beberá']);
  addForms(['дом'], 'present', ['домой','дома','дому','домом','evə','evdə','evdən','evi','eve','evde','evden','home','casa']);
  addForms(['работа'], 'present', ['работу','работе','работой','işə','işdə','işdən','işe','işte','işten','work','trabajo']);
  addForms(['школа'], 'present', ['школу','школе','школой','məktəbə','məktəbdə','okula','okulda','school','escuela']);

  const suppMap = new Map(SUPP.map(([f, c, t]) => [f, { c, t }]));

  // Расширенный лемматизатор (падежи существительных + отрицательные глаголы AZ/TR/EN)
  function lemmatizeCandidates(w) {
    const out = new Set([w]);
    let tense = 'present', neg = false;

    // Отрицания AZ/TR (-mı/-mi/-mu/-mü, -ma/-mə)
    const azNeg = w.match(/^(.+?)(m[ıiuü]r|m[ıiuü]yor|mad[ıiuü]|mədi|mayaca[qğ]|məyəcə[ky]|mayacağ|meyece[kğ])(.*)$/);
    if (azNeg && azNeg[1].length >= 2) {
      neg = true;
      const root = azNeg[1];
      if (/mad|məd/.test(azNeg[2])) tense = 'past';
      else if (/yac|yəc/.test(azNeg[2])) tense = 'future';
      ['maq','mək','mak','mek',''].forEach(sf => out.add(root + sf));
    }

    // Падежные окончания существительных RU
    if (/[а-яё]/i.test(w) && w.length > 3) {
      const stem = w.replace(/(ами|ями|ах|ях|ом|ем|ой|ей|ою|ею|у|ю|а|я|е|и|ы)$/, '');
      if (stem.length >= 3) ['', 'а', 'я', 'о', 'е', 'ь'].forEach(sf => out.add(stem + sf));
    }

    // Падежные окончания AZ/TR (-da/-də, -dan/-dən, -a/-ə, -ı/-i/-u/-ü, -lar/-lər)
    if (/[a-zəğıöüşç]/i.test(w) && w.length > 3) {
      const stem = w.replace(/(lardan|lərdən|larda|lərdə|lara|lərə|lar|lər|dan|dən|tan|tən|da|də|ta|tə|ya|yə|na|nə|a|ə|ı|i|u|ü)$/, '');
      if (stem.length >= 2) out.add(stem);
    }

    // EN -ed / -ing / -s
    if (/^[a-z]+$/.test(w) && w.length > 3) {
      if (w.endsWith('ed')) { tense = 'past'; out.add(w.slice(0, -2)); out.add(w.slice(0, -1)); }
      if (w.endsWith('ing')) { out.add(w.slice(0, -3)); out.add(w.slice(0, -3) + 'e'); }
      if (w.endsWith('s') && !w.endsWith('ss')) out.add(w.slice(0, -1));
    }

    return { cands: [...out], tense, neg };
  }

  // Набор стресс-тестов (проверка простых фраз на 5 языках)
  const TESTS = [
    { lang: 'ru', text: 'я иду домой', desc: 'RU: глагол движения + направление' },
    { lang: 'ru', text: 'я пошёл домой', desc: 'RU: прошедшее время (супплетив)' },
    { lang: 'ru', text: 'я пойду на работу', desc: 'RU: будущее время + предлог' },
    { lang: 'ru', text: 'я не покупаю хлеб', desc: 'RU: отрицание + настоящее' },
    { lang: 'ru', text: 'ты купил горячий кофе', desc: 'RU: прошедшее + признак' },
    { lang: 'az', text: 'mən evə gedirəm', desc: 'AZ: движение + дательный падеж' },
    { lang: 'az', text: 'mən evə getmirəm', desc: 'AZ: отрицательный глагол (-mirəm)' },
    { lang: 'az', text: 'mən çörək alacağam', desc: 'AZ: будущее время (-acağam)' },
    { lang: 'tr', text: 'ben eve gidiyorum', desc: 'TR: движение + направление' },
    { lang: 'tr', text: 'ben ekmek aldım', desc: 'TR: прошедшее время (-dım)' },
    { lang: 'en', text: 'I go home', desc: 'EN: настоящее + направление' },
    { lang: 'en', text: 'I went home', desc: 'EN: прошедшее время (went)' },
    { lang: 'en', text: 'I will buy bread', desc: 'EN: будущее (will + verb)' },
    { lang: 'es', text: 'yo voy a casa', desc: 'ES: движение + предлог' },
    { lang: 'es', text: 'yo compré pan', desc: 'ES: прошедшее время' }
  ];

  // Встраиваем панель авто-тестов в интерфейс
  const wrap = document.querySelector('.wrap');
  const tin = document.querySelectorAll('textarea')[1];
  const selLang = document.querySelector('select');
  if (!wrap || !tin || !selLang) return;

  // Перехват ввода в поле «Текст → Коды» для поддержки супплетивов и расширенной морфологии
  const origHandler = tin.oninput;
  const tout = document.querySelectorAll('.out')[1];
  const ttok = document.querySelectorAll('.tags')[1];

  const byAnyLang = new Map();
  DICTIONARY_ENTRIES.forEach(it => {
    const c = String(it.code).trim();
    const cls = String(it.class ?? c[0]);
    ['meaning','ru','az','tr','en','es'].forEach(k => {
      const val = (it[k] || '').toLowerCase().trim();
      if (val && !byAnyLang.has(val)) byAnyLang.set(val, { c, cls });
    });
  });

  function smartTranslateText(raw) {
    const words = raw.trim().split(/\s+/).filter(Boolean);
    const outCodes = [], badges = [];
    let nextFuture = false, nextNeg = false;

    for (const orig of words) {
      const w = orig.toLowerCase().replace(/[.,!?;:"'«»(){}؟،]/g, '').trim();
      if (!w) continue;
      if (['will','shall','буду','будешь','будет','будем','будете','будут'].includes(w)) { nextFuture = true; badges.push(orig + ' → (+)'); continue; }
      if (['не','нет','not','deyil','değil','no'].includes(w)) { outCodes.push('0'); badges.push('0 ' + orig); continue; }
      if (["don't","didn't","won't"].includes(w)) { outCodes.push('0'); if (w === "won't") nextFuture = true; badges.push('0 ' + orig); continue; }
      if (/^\d+$/.test(w)) { outCodes.push('.' + w); badges.push('.' + w); continue; }

      if (suppMap.has(w)) {
        const s = suppMap.get(w);
        const cls = String((DICTIONARY_ENTRIES.find(x => String(x.code) === s.c)?.class) ?? s.c[0]);
        let fc = s.c;
        const t = nextFuture ? 'future' : s.t;
        if (cls === '2' && t === 'past') fc = '-' + fc;
        if (cls === '2' && t === 'future') fc = fc + '+';
        nextFuture = false;
        outCodes.push(fc); badges.push(fc + ' ' + orig);
        continue;
      }

      const { cands, tense, neg } = lemmatizeCandidates(w);
      if (neg) { outCodes.push('0'); badges.push('0 (отриц.)'); }
      let hit = null;
      for (const c of cands) if (byAnyLang.has(c)) { hit = byAnyLang.get(c); break; }

      if (hit) {
        let fc = hit.c;
        const isV = hit.cls === '2' && !['2', '20'].includes(hit.c);
        const t = nextFuture ? 'future' : tense;
        if (isV && t === 'past') fc = '-' + fc;
        if (isV && t === 'future') fc = fc + '+';
        if (isV) nextFuture = false;
        outCodes.push(fc); badges.push(fc + ' ' + orig);
      } else {
        outCodes.push('000 ' + orig + ' 000'); badges.push(orig + '?');
      }
    }
    return { code: outCodes.join(' '), badges, unknownCount: badges.filter(b => b.endsWith('?')).length };
  }

  tin.oninput = () => {
    const raw = tin.value.trim();
    if (!raw) { tout.textContent = '—'; ttok.innerHTML = ''; return; }
    const res = smartTranslateText(raw);
    tout.textContent = res.code;
    ttok.innerHTML = res.badges.map(b => `<span class="tag" style="${b.endsWith('?') ? 'border-color:#ef4444;color:#fca5a5' : 'border-color:#166534;color:#86efac'}">${b}</span>`).join('');
  };
  tin.oninput();
  const tc = document.createElement('div');
  tc.className = 'card';
  tc.style.marginTop = '18px';

  const hd = document.createElement('div');
  hd.className = 'row';
  hd.style.justifyContent = 'space-between';
  hd.style.marginBottom = '10px';

  const sc = document.createElement('b');
  sc.style.color = '#22c55e';
  sc.textContent = 'нажмите «Запустить»';

  const lb = document.createElement('div');
  lb.className = 'lbl';
  lb.style.margin = '0';
  lb.append('🧪 Стресс-тесты простых фраз (5 языков) — ', sc);

  const bt = document.createElement('button');
  bt.className = 'btn';
  bt.textContent = '▶ Запустить 15 базовых стресс-тестов';

  const ls = document.createElement('div');
  ls.className = 'list';
  ls.style.maxHeight = '260px';

  hd.append(lb, bt);
  tc.append(hd, ls);
  wrap.appendChild(tc);

  bt.onclick = () => {
    let okN = 0;
    ls.replaceChildren();
    TESTS.forEach(t => {
      const r = smartTranslateText(t.text);
      const ok = r.unknownCount === 0;
      if (ok) okN++;
      const row = document.createElement('div');
      row.className = 'crow';
      row.style.gridTemplateColumns = '220px 1fr 1fr';
      const s1 = document.createElement('span');
      s1.style.color = '#94a3b8';
      s1.style.fontSize = '12px';
      s1.textContent = t.desc;
      const s2 = document.createElement('span');
      s2.textContent = t.text;
      const s3 = document.createElement('b');
      s3.style.fontFamily = 'monospace';
      s3.style.color = ok ? '#22c55e' : '#ef4444';
      s3.textContent = r.code + (ok ? ' ✓' : ' ✗');
      row.append(s1, s2, s3);
      ls.appendChild(row);
    });
    sc.textContent = 'Пройдено: ' + okN + ' из ' + TESTS.length;
  };
  const learned = JSON.parse(localStorage.getItem('intos_learned') || '{}');
  Object.entries(learned).forEach(([w, info]) => suppMap.set(w, info));

  const saveDiskBtn = document.createElement('button');
  saveDiskBtn.className = 'btn';
  saveDiskBtn.style.background = '#16a34a';
  saveDiskBtn.style.borderColor = '#22c55e';
  saveDiskBtn.textContent = '💾 Сохранить правила на диск';
  document.querySelector('.top .row').appendChild(saveDiskBtn);

  saveDiskBtn.onclick = async () => {
    const dump = 'window.INTOS_LEARNED = ' + JSON.stringify(learned, null, 2) + ';\n';
    try {
      const r = await fetch('/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: 'learned-v2.2.js', content: dump })
      });
      if (r.ok) { saveDiskBtn.textContent = '✅ Сохранено в learned-v2.2.js!'; setTimeout(() => saveDiskBtn.textContent = '💾 Сохранить правила на диск', 2500); }
    } catch (e) {
      alert('Запустите программу через двойной клик по run.bat, чтобы включить запись на диск!');
    }
  };

  ttok.onclick = e => {
    const tag = e.target.closest('.tag');
    if (!tag || !tag.textContent.endsWith('?')) return;
    const word = tag.textContent.slice(0, -1).toLowerCase();
    const rawCode = prompt('Введите код Интос для слова «' + word + '» (например: 29 или -26 или 29+):');
    if (!rawCode) return;
    let c = rawCode.trim(), t = 'present';
    if (c.startsWith('-')) { t = 'past'; c = c.slice(1); }
    else if (c.endsWith('+')) { t = 'future'; c = c.slice(0, -1); }
    learned[word] = { c, t };
    suppMap.set(word, { c, t });
    localStorage.setItem('intos_learned', JSON.stringify(learned));
    tin.oninput();
  };
});
