// @file: mod_fix_learned.js
window.addEventListener('load', () => {
  const learned = JSON.parse(localStorage.getItem('intos_learned') || '{}');
  learned['куплю'] = { c: '29', t: 'future' };
  localStorage.setItem('intos_learned', JSON.stringify(learned));

  fetch('/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      filename: 'learned-v2.2.js',
      content: 'window.INTOS_LEARNED = ' + JSON.stringify(learned, null, 2) + ';\n'
    })
  });

  const tin = document.querySelectorAll('textarea')[1];
  const ttok = document.querySelectorAll('.tags')[1];
  if (tin && tin.oninput) tin.oninput();

  // Разрешаем кликать по ЛЮБОЙ плашке (и красной, и зелёной) для исправления кода слова
  if (ttok) {
    ttok.onclick = e => {
      const tag = e.target.closest('.tag');
      if (!tag) return;
      const txt = tag.textContent.trim();
      let word = '';
      if (txt.endsWith('?')) {
        word = txt.slice(0, -1).toLowerCase();
      } else {
        const parts = txt.split(/\s+/);
        if (parts.length < 2) return;
        word = parts.slice(1).join(' ').toLowerCase();
      }
      const rawCode = prompt('Укажите точный код Интос для слова «' + word + '» (напр. 29, -29, 29+):');
      if (!rawCode) return;
      let c = rawCode.trim(), t = 'present';
      if (c.startsWith('-')) { t = 'past'; c = c.slice(1); }
      else if (c.endsWith('+')) { t = 'future'; c = c.slice(0, -1); }

      const cur = JSON.parse(localStorage.getItem('intos_learned') || '{}');
      cur[word] = { c, t };
      localStorage.setItem('intos_learned', JSON.stringify(cur));

      // Обновляем в памяти и перезапускаем перевод
      window.INTOS_LEARNED = cur;
      fetch('/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: 'learned-v2.2.js',
          content: 'window.INTOS_LEARNED = ' + JSON.stringify(cur, null, 2) + ';\n'
        })
      }).then(() => location.reload());
    };
  }
});
