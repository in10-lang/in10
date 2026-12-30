// @file: mod_fix_button_and_sync.js
window.addEventListener('load', () => {
  // 1. Исправляем текст на фиолетовой кнопке (убираем кракозябры кодировки)
  const allBtns = Array.from(document.querySelectorAll('button'));
  const purpleBtn = allBtns.find(b => b.style && b.style.background && (b.style.background.includes('124, 58, 237') || b.style.background.includes('7c3aed')));
  if (purpleBtn) {
    purpleBtn.textContent = '⚡ Вставить обновление из буфера';
  }

  const bar = document.querySelector('.top .row');
  if (!bar) return;

  // 2. Добавляем панель онлайн-апдейта с сохранением в локальную папку
  const syncBtn = document.createElement('button');
  syncBtn.className = 'btn';
  syncBtn.style.background = '#0369a1';
  syncBtn.style.borderColor = '#38bdf8';
  syncBtn.textContent = '☁️ Онлайн-апдейт';
  bar.appendChild(syncBtn);

  const panel = document.createElement('div');
  panel.className = 'card';
  panel.style.display = 'none';
  panel.style.marginBottom = '18px';
  panel.style.borderColor = '#38bdf8';

  const lbl = document.createElement('div');
  lbl.className = 'lbl';
  lbl.textContent = '☁️ Онлайн-синхронизация и обновление модулей / словаря с сохранением на диск (через run.bat)';

  const row = document.createElement('div');
  row.className = 'row';

  const urlInput = document.createElement('input');
  urlInput.placeholder = 'URL обновления (напр. https://.../mod_update.js или dict-v2.2.js)';
  urlInput.style.flex = '1';
  urlInput.value = localStorage.getItem('intos_remote_url') || '';

  const autoChkLabel = document.createElement('label');
  autoChkLabel.style.display = 'flex';
  autoChkLabel.style.alignItems = 'center';
  autoChkLabel.style.gap = '6px';
  autoChkLabel.style.fontSize = '13px';
  autoChkLabel.style.cursor = 'pointer';

  const autoChk = document.createElement('input');
  autoChk.type = 'checkbox';
  autoChk.checked = localStorage.getItem('intos_auto_sync') === '1';
  autoChkLabel.append(autoChk, 'Авто-проверка при запуске');

  const pullBtn = document.createElement('button');
  pullBtn.className = 'btn';
  pullBtn.style.background = '#16a34a';
  pullBtn.style.borderColor = '#22c55e';
  pullBtn.textContent = '⬇ Скачать и сохранить локально';

  const syncStatus = document.createElement('div');
  syncStatus.style.marginTop = '8px';
  syncStatus.style.fontSize = '13px';
  syncStatus.style.color = '#94a3b8';

  row.append(urlInput, autoChkLabel, pullBtn);
  panel.append(lbl, row, syncStatus);

  const wrap = document.querySelector('.wrap');
  if (wrap) wrap.insertBefore(panel, wrap.children[1]);

  syncBtn.onclick = () => {
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
  };

  autoChk.onchange = () => {
    localStorage.setItem('intos_auto_sync', autoChk.checked ? '1' : '0');
  };

  async function runOnlineUpdate(silent = false) {
    const remoteUrl = urlInput.value.trim();
    if (!remoteUrl) {
      if (!silent) syncStatus.textContent = '⚠ Укажите прямую ссылку (URL) на .js файл обновления или словаря.';
      return;
    }
    localStorage.setItem('intos_remote_url', remoteUrl);
    if (!silent) {
      syncStatus.style.color = '#38bdf8';
      syncStatus.textContent = '⏳ Загрузка обновления с ' + remoteUrl + '...';
    }

    try {
      const resp = await fetch(remoteUrl + (remoteUrl.includes('?') ? '&' : '?') + '_t=' + Date.now());
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const text = await resp.text();
      if (!text.trim()) throw new Error('Пустой ответ сервера');

      // Определяем имя локального файла из заголовка // @file: или из конца URL
      const headerMatch = text.match(/^\/\/\s*@file:\s*([a-zA-Z0-9_.-]+\.js)/m);
      const urlName = remoteUrl.split('?')[0].split('/').pop();
      const filename = headerMatch ? headerMatch[1] : (urlName && urlName.endsWith('.js') ? urlName : 'mod_online.js');

      const oldHash = localStorage.getItem('intos_hash_' + filename);
      const newHash = String(text.length) + '_' + text.slice(0, 64) + '_' + text.slice(-64);

      if (silent && oldHash === newHash) return;

      const saveResp = await fetch('/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename, content: text })
      });

      if (saveResp.ok) {
        localStorage.setItem('intos_hash_' + filename, newHash);
        syncStatus.style.color = '#22c55e';
        syncStatus.textContent = '✅ Файл ' + filename + ' обновлён с сервера и сохранён локально! Перезагрузка...';
        setTimeout(() => location.reload(), 800);
      } else {
        throw new Error('Локальный сервер run.bat не ответил');
      }
    } catch (err) {
      if (!silent) {
        syncStatus.style.color = '#fca5a5';
        syncStatus.textContent = '❌ Ошибка обновления: ' + err.message;
      }
    }
  }

  pullBtn.onclick = () => runOnlineUpdate(false);

  // Автоматическая синхронизация при открытии страницы, если включена галочка
  if (autoChk.checked && urlInput.value.trim()) {
    runOnlineUpdate(true);
  }
});
