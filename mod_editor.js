// @file: mod_editor.js
window.addEventListener('load', () => {
  if (typeof DICTIONARY_ENTRIES === 'undefined') return;
  const wrap = document.querySelector('.wrap');
  if (!wrap) return;

  if (window.INTOS_LEARNED) {
    const cur = JSON.parse(localStorage.getItem('intos_learned') || '{}');
    localStorage.setItem('intos_learned', JSON.stringify({ ...window.INTOS_LEARNED, ...cur }));
  }

  const box = document.createElement('div');
  box.className = 'card';
  box.style.marginTop = '18px';

  const title = document.createElement('div');
  title.className = 'lbl';
  title.textContent = '➕ Добавить новый код в словарь (с проверкой дубликатов и советом свободных цифр)';

  const row = document.createElement('div');
  row.className = 'row';

  const inCode = document.createElement('input');
  inCode.placeholder = 'Код (напр. 315)';
  inCode.style.width = '140px';
  inCode.style.fontFamily = 'monospace';
  inCode.style.fontWeight = '700';

  const inRu = document.createElement('input');
  inRu.placeholder = 'Русский (meaning)';
  inRu.style.flex = '1';

  const inAz = document.createElement('input');
  inAz.placeholder = 'AZ';
  inAz.style.width = '120px';

  const inTr = document.createElement('input');
  inTr.placeholder = 'TR';
  inTr.style.width = '120px';

  const inEn = document.createElement('input');
  inEn.placeholder = 'EN';
  inEn.style.width = '120px';

  const inEs = document.createElement('input');
  inEs.placeholder = 'ES';
  inEs.style.width = '120px';

  const inNote = document.createElement('input');
  inNote.placeholder = 'Примечание';
  inNote.style.width = '160px';

  const btnAdd = document.createElement('button');
  btnAdd.className = 'btn';
  btnAdd.textContent = 'Добавить в словарь';

  const status = document.createElement('div');
  status.style.marginTop = '10px';
  status.style.fontSize = '13px';

  const suggestBar = document.createElement('div');
  suggestBar.className = 'tags';

  row.append(inCode, inRu, inAz, inTr, inEn, inEs, inNote, btnAdd);
  box.append(title, row, status, suggestBar);
  wrap.insertBefore(box, wrap.children[1]);

  const getUsed = () => new Set(DICTIONARY_ENTRIES.map(x => String(x.code).trim()));

  function findFreeCodes(prefixStr, count = 8) {
    const used = getUsed(), free = [];
    const cls = prefixStr ? prefixStr[0] : '3';
    const num = parseInt(prefixStr, 10);
    if (!isNaN(num)) {
      for (let d = 1; d <= 500 && free.length < count; d++) {
        for (const cand of [String(num + d), String(num - d)]) {
          if (cand.startsWith(cls) && Number(cand) > 0 && !used.has(cand) && !free.includes(cand)) {
            free.push(cand);
            if (free.length >= count) break;
          }
        }
      }
    }
    for (let i = 0; i <= 999 && free.length < count; i++) {
      const cand = i === 0 ? cls : cls + String(i).padStart(i < 10 ? 1 : 2, '0');
      if (!used.has(cand) && !free.includes(cand)) free.push(cand);
    }
    return free;
  }

  function checkCode() {
    const c = inCode.value.trim();
    suggestBar.replaceChildren();
    if (!c) { status.textContent = ''; btnAdd.disabled = false; return; }
    const existing = DICTIONARY_ENTRIES.find(x => String(x.code).trim() === c);
    if (existing) {
      btnAdd.disabled = true;
      btnAdd.style.opacity = '0.5';
      const word = existing.meaning || existing.ru || '(без названия)';
      status.style.color = '#fca5a5';
      status.textContent = '❌ Ошибка: цифра ' + c + ' уже есть в базе («' + word + '», Класс ' + (existing.class ?? c[0]) + '). Совет — выберите свободный код (нажмите на любой):';
      findFreeCodes(c, 8).forEach(fc => {
        const chip = document.createElement('span');
        chip.className = 'tag';
        chip.style.cursor = 'pointer';
        chip.style.borderColor = '#22c55e';
        chip.style.color = '#86efac';
        chip.textContent = fc;
        chip.onclick = () => { inCode.value = fc; checkCode(); };
        suggestBar.appendChild(chip);
      });
    } else {
      btnAdd.disabled = false;
      btnAdd.style.opacity = '1';
      status.style.color = '#86efac';
      status.textContent = '✅ Код ' + c + ' свободен (Класс ' + c[0] + '). Можно добавлять!';
    }
  }

  inCode.oninput = checkCode;

  btnAdd.onclick = async () => {
    const c = inCode.value.trim(), ru = inRu.value.trim();
    if (!c || !ru) return alert('Укажите хотя бы «Код» и «Русский»!');
    if (getUsed().has(c)) return checkCode();

    DICTIONARY_ENTRIES.push({
      code: c, class: Number(c[0]) || 0, meaning: ru,
      az: inAz.value.trim(), tr: inTr.value.trim(), en: inEn.value.trim(), es: inEs.value.trim(),
      notes: inNote.value.trim()
    });
    DICTIONARY_ENTRIES.sort((a, b) => String(a.code).localeCompare(String(b.code), undefined, { numeric: true }));

    const cntEl = document.querySelector('.pill b');
    if (cntEl) cntEl.textContent = DICTIONARY_ENTRIES.length;
    const srchEl = document.querySelector('input[placeholder*="Поиск"]');
    if (srchEl && srchEl.oninput) srchEl.oninput();

    const r = await fetch('/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: 'dict-v2.2.js', content: 'const DICTIONARY_ENTRIES = ' + JSON.stringify(DICTIONARY_ENTRIES, null, 2) + ';\n' })
    });
    if (r.ok) {
      status.style.color = '#22c55e';
      status.textContent = '✅ Код ' + c + ' («' + ru + '») добавлен и сохранён в dict-v2.2.js!';
      inCode.value = ''; inRu.value = ''; inAz.value = ''; inTr.value = ''; inEn.value = ''; inEs.value = ''; inNote.value = '';
      suggestBar.replaceChildren();
    }
  };
});
