// Diploma after each finished round: name, stars, date, download.
{
  // ===== Diploma =====
  const $ = (id) => document.getElementById(id);
  const T = {
    A: ['Члены предложения', 'img/badges/sentence-parts.webp'],
    At: ['Хитрые предложения', 'img/badges/sentence-parts.webp'],
    B: ['Состав слова', 'img/badges/word-parts.webp'],
    C: ['Части речи', 'img/badges/parts-of-speech.webp'],
    D: ['Синтаксический разбор', 'img/badges/sentence-analysis.webp'],
  };
  let cur = null;
  const today = () => {
    const d = new Date();
    return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  };
  function open(k, stars, max) {
    const t = T[k] || T.A;
    cur = { k, stars, max, date: today() };
    $('dTopic').textContent = '«' + t[0] + '»';
    $('dTopic').style.fontSize = t[0].length > 16 ? '2.9cqw' : '';
    $('dBadge').src = t[1];
    $('dStars').textContent = '★ ' + stars + ' из ' + max;
    $('dDate').textContent = cur.date;
    $('dName').value = ST.get('name') || '';
    $('dMsg').textContent = '';
    $('dSave').hidden = false;
    $('dipl').hidden = false;
    setTimeout(() => {
      ($('dName').value ? $('dClose') : $('dName')).focus({ preventScroll: true });
    }, 50);
  }
  window.DIPLOMA = (k, stars, max, after) => {
    // count finished topics in GoatCounter (event, no personal data)
    if (window.goatcounter && window.goatcounter.count)
      window.goatcounter.count({ path: 'diploma-' + k, title: 'Диплом: ' + ((T[k] || T.A)[0]), event: true });
    const done = ST.get('diplomas') || {};
    done[k] = { stars, max, date: today() };
    ST.set('diplomas', done);
    const b = document.createElement('button');
    b.className = 'b alt dopen';
    b.textContent = 'Мой диплом';
    b.onclick = () => open(k, stars, max);
    if (after) {
      after.after(b);
      const again = after,
        orig = again.onclick;
      again.onclick = (e) => {
        b.remove();
        orig && orig.call(again, e);
      };
    }
    open(k, stars, max);
  };
  $('dName').addEventListener('input', () => ST.set('name', $('dName').value.trim()));
  const close = () => {
    $('dipl').hidden = true;
  };
  $('dClose').onclick = close;
  $('dipl').addEventListener('click', (e) => {
    if (e.target === $('dipl')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('dipl').hidden) close();
  });
  async function render() {
    const bg = $('dBg'),
      W = bg.naturalWidth * 2,
      H = bg.naturalHeight * 2,
      c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const x = c.getContext('2d');
    x.drawImage(bg, 0, 0, W, H);
    try {
      await Promise.all(
        ["700 40px 'Balsamiq Sans'", '700 20px Nunito', '800 20px Nunito'].map((f) => document.fonts.load(f)),
      );
    } catch (e) {}
    const cx = W * 0.53,
      txt = (t, font, y, col, cxx = cx) => {
        x.font = font;
        x.fillStyle = col;
        x.textAlign = 'center';
        x.textBaseline = 'top';
        x.fillText(t, cxx, y);
      };
    {
      const k = W / 1024,
        P0 = [300 * k, 197 * k],
        C = [512 * k, 143 * k],
        P1 = [724 * k, 197 * k],
        q = (t) => [
          (1 - t) * (1 - t) * P0[0] + 2 * (1 - t) * t * C[0] + t * t * P1[0],
          (1 - t) * (1 - t) * P0[1] + 2 * (1 - t) * t * C[1] + t * t * P1[1],
        ];
      const N = 400,
        pts = [],
        len = [0];
      for (let i = 0; i <= N; i++) {
        pts.push(q(i / N));
        if (i) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      }
      const at = (sx) => {
        let i = len.findIndex((l) => l >= sx);
        if (i < 1) i = 1;
        const a = pts[i - 1],
          b = pts[i];
        return [a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0])];
      };
      x.font = `700 ${57 * k}px 'Balsamiq Sans', Nunito, sans-serif`;
      x.fillStyle = '#3f2f73';
      x.textAlign = 'center';
      x.textBaseline = 'alphabetic';
      const word = 'ДИПЛОМ',
        sp = 4 * k,
        ws = [...word].map((ch) => x.measureText(ch).width),
        tot = ws.reduce((a, b) => a + b, 0) + sp * (word.length - 1);
      let s = len[N] / 2 - tot / 2;
      [...word].forEach((ch, i) => {
        const [px, py, ang] = at(s + ws[i] / 2);
        x.save();
        x.translate(px, py);
        x.rotate(ang);
        x.fillText(ch, 0, 0);
        x.restore();
        s += ws[i] + sp;
      });
    }
    const b = $('dBadge');
    if (b.complete) {
      const bw = W * 0.11,
        bh = (bw * b.naturalHeight) / b.naturalWidth;
      x.drawImage(b, cx - bw / 2, H * 0.265, bw, bh);
    }
    txt('награждается', `700 ${W * 0.023}px Nunito, sans-serif`, H * 0.44, '#66708a');
    const nm = $('dName').value.trim();
    if (nm) txt(nm, `700 ${W * 0.042}px 'Balsamiq Sans', Nunito, sans-serif`, H * 0.49, '#2a55a8');
    x.strokeStyle = '#9aa6c4';
    x.lineWidth = W * 0.003;
    x.setLineDash(nm ? [] : [W * 0.01, W * 0.008]);
    x.beginPath();
    x.moveTo(cx - W * 0.18, H * 0.555);
    x.lineTo(cx + W * 0.18, H * 0.555);
    x.stroke();
    x.setLineDash([]);
    txt('за прохождение темы', `700 ${W * 0.023}px Nunito, sans-serif`, H * 0.6, '#66708a');
    {
      let fs = W * 0.036;
      const tt = $('dTopic').textContent;
      x.font = `700 ${fs}px 'Balsamiq Sans', Nunito, sans-serif`;
      while (x.measureText(tt).width > W * 0.4 && fs > W * 0.02) {
        fs -= W * 0.001;
        x.font = `700 ${fs}px 'Balsamiq Sans', Nunito, sans-serif`;
      }
      txt(tt, `700 ${fs}px 'Balsamiq Sans', Nunito, sans-serif`, H * 0.65 + (W * 0.036 - fs) / 2, '#23324a');
    }
    txt($('dStars').textContent, `800 ${W * 0.028}px Nunito, sans-serif`, H * 0.73, '#b8860b');
    txt($('dDate').textContent, `700 ${W * 0.019}px Nunito, sans-serif`, H * 0.8, '#66708a');
    return new Promise((r) => c.toBlob(r, 'image/png'));
  }
  $('dSave').onclick = async () => {
    $('dMsg').textContent = '';
    try {
      const blob = await render();
      const t = (T[cur.k] || T.A)[0],
        filename = 'Диплом - ' + t + '.png';
      const dl =
        window.claude && typeof window.claude.use === 'function'
          ? await window.claude.use('downloads')
          : null;
      if (dl) await dl.save({ filename, data: blob });
      else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      }
      $('dMsg').textContent = 'Диплом сохранён!';
    } catch (e) {
      const code = e && e.code;
      $('dMsg').textContent =
        code === 'declined'
          ? 'Скачивание отменено.'
          : code === 'rate_limited'
            ? 'Подожди немного и попробуй ещё раз.'
            : 'Не получилось скачать. Попробуй открыть игру в браузере на компьютере.';
    }
  };
}
