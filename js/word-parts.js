// Tab 2 «Состав слова»: mark prefix, root, suffix, ending and stem.
BOOT.push(() => {
  {
    // ===== Состав слова =====
    const $ = (id) => document.getElementById(id);
    const K = {
      end: { n: 'Окончание', g: 'окончания', d: 'Изменяемая часть слова. Обводим рамкой.' },
      base: { n: 'Основа', g: 'основы', d: 'Слово без окончания. Подчёркиваем снизу скобкой.' },
      root: { n: 'Корень', g: 'корня', d: 'Общая часть родственных слов. Отмечаем дугой.' },
      pre: { n: 'Приставка', g: 'приставки', d: 'Стоит перед корнем. Отмечаем уголком.' },
      suf: { n: 'Суффикс', g: 'суффикса', d: 'Стоит после корня. Отмечаем «домиком».' },
    };
    const W = [
      {
        m: [
          ['под', 'pre'],
          ['снеж', 'root'],
          ['ник', 'suf'],
          ['', 'end'],
        ],
        rel: 'снег, снежок',
        ch: 'подснежники, подснежника',
      },
      {
        m: [
          ['берёз', 'root'],
          ['к', 'suf'],
          ['а', 'end'],
        ],
        rel: 'берёза, берёзовый',
        ch: 'берёзки, берёзкой',
      },
      {
        m: [
          ['дом', 'root'],
          ['ик', 'suf'],
          ['и', 'end'],
        ],
        rel: 'дом, домашний',
        ch: 'домиков, домиками',
      },
      {
        m: [
          ['пере', 'pre'],
          ['ход', 'root'],
          ['', 'end'],
        ],
        rel: 'ходить, выход',
        ch: 'перехода, переходом',
      },
      {
        m: [
          ['лес', 'root'],
          ['н', 'suf'],
          ['ой', 'end'],
        ],
        rel: 'лес, лесник',
        ch: 'лесная, лесного',
      },
      {
        m: [
          ['при', 'pre'],
          ['мор', 'root'],
          ['ск', 'suf'],
          ['ий', 'end'],
        ],
        rel: 'море, морской',
        ch: 'приморская, приморского',
      },
      {
        m: [
          ['по', 'pre'],
          ['езд', 'root'],
          ['к', 'suf'],
          ['а', 'end'],
        ],
        rel: 'ездить, проезд',
        ch: 'поездки, поездкой',
      },
      {
        m: [
          ['лёт', 'root'],
          ['чик', 'suf'],
          ['', 'end'],
        ],
        rel: 'лететь, полёт',
        ch: 'лётчика, лётчиком',
      },
    ];
    const SV =
      '<svg viewBox="0 0 100 20" preserveAspectRatio="none"><polyline points="1,19 50,2 99,19" fill="none" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>';
    const mk = (k, x, y, w, h) =>
      `<span class="mk ${k}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${k == 'suf' ? SV : ''}</span>`;
    function geo(k, l, r, t, h) {
      const w = r - l;
      if (k == 'pre') return mk(k, l + 2, t - 12, w - 4, 12);
      if (k == 'root') return mk(k, l + 1, t - 16, w - 2, 32);
      if (k == 'suf') return mk(k, l + 3, t - 16, w - 6, 14);
      if (k == 'end') return mk(k, l - 1, t + 2, w + 2, h - 2);
      return mk(k, l + 2, t + h + 4, w - 4, 10);
    }
    function render(el, word, marks, slot) {
      el.innerHTML = `<span class="wb">${[...word].map((c, i) => `<span class="lt" data-i="${i}">${c}</span>`).join('')}${slot ? `<span class="lt slot" data-i="${word.length}"></span>` : ''}</span>`;
      const wb = el.firstChild,
        ls = [...wb.children];
      let s = '';
      for (const m of marks) {
        const A = ls[m.a],
          B = ls[m.b];
        if (A && B) s += geo(m.k, A.offsetLeft, B.offsetLeft + B.offsetWidth, A.offsetTop, A.offsetHeight);
      }
      wb.insertAdjacentHTML('beforeend', s);
    }
    function expect(w) {
      let i = 0,
        word = '';
      const r = [];
      for (const [s, k] of w.m) {
        r.push({ k, a: i, b: i + Math.max(s.length, 1) - 1 });
        i += s.length;
        word += s;
      }
      const e = r.find((x) => x.k == 'end');
      r.push({ k: 'base', a: 0, b: e.a - 1 });
      return { word, r };
    }
    const glyph = (k) => `<span class="tg">${geo(k, 8, 52, 14, 22)}</span>`;
    let list = [],
      idx = 0,
      marks = [],
      tool = 'end',
      stars = 0,
      tries = 0,
      done = false,
      sel = null;
    const shuf = (a) =>
      a
        .map((x) => [Math.random(), x])
        .sort((a, b) => a[0] - b[0])
        .map((x) => x[1]);
    function start() {
      list = shuf(W);
      idx = 0;
      stars = 0;
      tool = 'end';
      load();
    }
    function save(n = idx) {
      const cur = n == idx;
      ST.set('B', {
        ord: list.map((x) => W.indexOf(x)),
        i: n,
        stars,
        marks: cur ? marks : [],
        tries: cur ? tries : 0,
      });
    }
    function load(r) {
      marks =
        r && Array.isArray(r.marks)
          ? r.marks.filter((m) => m && K[m.k] && Number.isInteger(m.a) && Number.isInteger(m.b))
          : [];
      tries = r ? r.tries | 0 : 0;
      done = false;
      save();
      $('goB').textContent = idx > 0 ? `Продолжить — ${idx + 1} из ${list.length}` : 'Я понял — играть!';
      $('nextB').hidden = true;
      $('checkB').hidden = $('showB').hidden = $('clearB').hidden = false;
      msg('', '');
      draw();
    }
    function msg(c, t) {
      $('msgB').className = 'msg ' + c;
      $('msgB').textContent = t;
    }
    function draw() {
      const e = expect(list[idx]);
      if (!done) save();
      $('progB').textContent = `Слово ${idx + 1} из ${list.length}`;
      $('scoreB').textContent = stars;
      $('barB').style.width = (idx / list.length) * 100 + '%';
      render($('mword'), e.word, done ? e.r : marks, true);
      $('toolsB').innerHTML =
        Object.keys(K)
          .map(
            (k) => `<button class="t ${tool == k ? 'on' : ''}" data-t="${k}">${K[k].n}${glyph(k)}</button>`,
          )
          .join('') +
        `<button class="t ${tool == 'erase' ? 'on' : ''}" data-t="erase">Ластик<span class="tg"></span></button>`;
    }
    function paintSel() {
      const a = Math.min(...sel),
        b = Math.max(...sel);
      $('mword')
        .querySelectorAll('.lt')
        .forEach((l) => l.classList.toggle('sel', +l.dataset.i >= a && +l.dataset.i <= b));
    }
    function apply(a, b) {
      if (tool == 'erase') {
        const hit = (m) => !(m.b < a || m.a > b),
          top = marks.filter((m) => m.k !== 'base' && hit(m));
        marks = top.length
          ? marks.filter((m) => !top.includes(m))
          : marks.filter((m) => m.k !== 'base' || !hit(m));
      } else if (tool == 'base') marks = marks.filter((m) => m.k != 'base').concat({ k: 'base', a, b });
      else marks = marks.filter((m) => m.k == 'base' || m.b < a || m.a > b).concat({ k: tool, a, b });
      msg('', '');
      draw();
    }
    $('mword').addEventListener('pointerdown', (e) => {
      const l = e.target.closest('.lt');
      if (!l || done || !$('mword').contains(l)) return;
      e.preventDefault();
      sel = [+l.dataset.i, +l.dataset.i];
      paintSel();
    });
    document.addEventListener('pointermove', (e) => {
      if (!sel) return;
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const l = el && el.closest('#mword .lt');
      if (l) {
        sel[1] = +l.dataset.i;
        paintSel();
      }
    });
    document.addEventListener('pointerup', () => {
      if (!sel) return;
      const a = Math.min(...sel),
        b = Math.max(...sel);
      sel = null;
      apply(a, b);
    });
    document.addEventListener('pointercancel', () => {
      if (sel) {
        sel = null;
        draw();
      }
    });
    $('toolsB').addEventListener('click', (e) => {
      const b = e.target.closest('.t');
      if (b) {
        tool = b.dataset.t;
        draw();
      }
    });
    function finish(t) {
      save(idx + 1);
      done = true;
      draw();
      msg('ok', t);
      $('checkB').hidden = $('showB').hidden = $('clearB').hidden = true;
      $('nextB').hidden = false;
      $('nextB').focus({ preventScroll: true, focusVisible: false });
    }
    $('checkB').onclick = () => {
      const w = list[idx],
        ex = expect(w).r,
        key = (a) =>
          a
            .map((m) => m.a + '-' + m.b)
            .sort()
            .join();
      for (const k of ['end', 'base', 'root', 'pre', 'suf']) {
        const E = ex.filter((m) => m.k == k),
          U = marks.filter((m) => m.k == k);
        if (key(E) == key(U)) continue;
        tries++;
        $('mword').classList.remove('shake');
        void $('mword').offsetWidth;
        $('mword').classList.add('shake');
        let h;
        if (!E.length) h = `В этом слове нет ${K[k].g}. Сотри лишний значок ластиком.`;
        else if (k == 'end')
          h = `Найди окончание: измени слово — ${w.ch}. Если окончания не слышно, обведи пустую клеточку после слова.`;
        else if (k == 'base') h = 'Основа — это всё слово без окончания. Подчеркни её снизу.';
        else if (k == 'root') h = `Подбери родственные слова: ${w.rel}. Их общая часть — корень.`;
        else if (k == 'pre') h = 'Приставка стоит перед корнем.';
        else h = 'Суффикс стоит после корня, перед окончанием.';
        msg('no', 'Почти! ' + (U.length || !E.length ? '' : `Не хватает: ${K[k].n.toLowerCase()}. `) + h);
        return;
      }
      if (tries == 0) stars++;
      finish(tries == 0 ? 'Молодец! Всё верно! ★' : 'Верно! Хорошая работа!');
    };
    $('showB').onclick = () => finish('Вот правильный разбор. Сравни со своим.');
    $('clearB').onclick = () => {
      marks = [];
      msg('', '');
      draw();
    };
    $('nextB').onclick = () => {
      idx++;
      if (idx < list.length) {
        load();
        return;
      }
      $('mword').innerHTML =
        `<div class="end"><div class="big">${'★'.repeat(stars) || '☆'}</div><div style="font-size:20px">Ты получил ${stars} из ${list.length} звёзд!</div><div class="rec">Твой рекорд: ${ST.best('B', stars)} ★</div></div>`;
      ST.set('B', null);
      $('goB').textContent = 'Я понял — играть!';
      $('toolsB').innerHTML = '';
      $('progB').textContent = 'Игра пройдена!';
      $('barB').style.width = '100%';
      msg('', '');
      $('nextB').hidden = true;
      const again = document.createElement('button');
      again.className = 'b';
      again.textContent = 'Играть ещё раз';
      again.onclick = () => {
        again.remove();
        start();
      };
      $('nextB').after(again);
      DIPLOMA('B', stars, list.length, again);
    };
    function legend() {
      render(
        $('exB'),
        'перелески',
        [
          { k: 'pre', a: 0, b: 3 },
          { k: 'root', a: 4, b: 6 },
          { k: 'suf', a: 7, b: 7 },
          { k: 'end', a: 8, b: 8 },
          { k: 'base', a: 0, b: 7 },
        ],
        false,
      );
      const L = [
        ['pre', 'переход', [0, 3]],
        ['root', 'лесной', [0, 2]],
        ['suf', 'домики', [3, 4]],
        ['end', 'берёзка', [6, 6]],
        ['base', 'берёзка', [0, 5]],
      ];
      $('rlB').innerHTML =
        L.map(
          ([k]) =>
            `<div class="r"><b>${K[k].n}</b><div class="mini" id="lg-${k}"></div><p>${K[k].d}</p></div>`,
        ).join('') +
        `<div class="r"><b>Нулевое окончание</b><div class="mini" id="lg-zero"></div><p>Окончания не слышно, но оно есть. Обводим пустую клеточку.</p></div>`;
      L.forEach(([k, w, [a, b]]) => render($('lg-' + k), w, [{ k, a, b }], false));
      render($('lg-zero'), 'переход', [{ k: 'end', a: 7, b: 7 }], true);
      document.querySelectorAll('#theoryB .mx').forEach((el) =>
        render(
          el,
          el.dataset.w,
          el.dataset.m.split(',').map((x) => {
            const [k, a, b] = x.split(':');
            return { k, a: +a, b: +b };
          }),
          el.dataset.slot === '1',
        ),
      );
    }
    const showB = (g) => {
      $('theoryB').hidden = g;
      $('gameB').hidden = !g;
      $('sub').textContent = g
        ? 'Выбери значок и проведи по буквам.'
        : 'Сначала повторим правило, потом поиграем!';
      if (g) {
        if (!list.length) start();
        else draw();
      } else legend();
      scrollTo(0, 0);
    };
    {
      const sv = ST.get('B');
      const l = sv && Array.isArray(sv.ord) ? sv.ord.map((j) => W[j]) : [];
      if (l.length && l.every(Boolean) && sv.i < l.length) {
        list = l;
        idx = sv.i;
        stars = sv.stars | 0;
        load(sv);
      }
    }
    $('goB').onclick = () => showB(true);
    $('backB').onclick = () => showB(false);
    const redraw = () => {
      if ($('modeB').hidden) return;
      if (!$('gameB').hidden) {
        if (list.length && idx < list.length) draw();
      } else legend();
    };
    addEventListener('resize', redraw);
    if (document.fonts) document.fonts.ready.then(redraw);
  }
});
