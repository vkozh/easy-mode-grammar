// Tab 3 «Части речи»: label words сущ./прил./гл./мест./предл.
BOOT.push(() => {
  {
    // ===== Части речи =====
    const $ = (id) => document.getElementById(id);
    const P = {
      n: { n: 'Существительное', a: 'сущ.', h: 'Отвечает на вопрос кто? или что? Обозначает предмет.' },
      adj: {
        n: 'Прилагательное',
        a: 'прил.',
        h: 'Отвечает на вопрос какой? какая? какое? какие? Обозначает признак предмета.',
      },
      v: {
        n: 'Глагол',
        a: 'гл.',
        h: 'Отвечает на вопрос что делать? что делает? что сделал? Обозначает действие.',
      },
      pr: {
        n: 'Местоимение',
        a: 'мест.',
        h: 'Указывает на предмет, но не называет его: я, ты, он, она, оно, мы, вы, они.',
      },
      p: {
        n: 'Предлог',
        a: 'предл.',
        h: 'Маленькое слово: в, на, по, с, над, под. Пишется отдельно от других слов.',
      },
    };
    const S = [
      [
        ['Маленький', 'adj'],
        ['котёнок', 'n'],
        ['играет', 'v'],
        ['с', 'p'],
        ['мячиком', 'n'],
      ],
      [
        ['Мы', 'pr'],
        ['гуляли', 'v'],
        ['в', 'p'],
        ['зимнем', 'adj'],
        ['лесу', 'n'],
      ],
      [
        ['Рыжая', 'adj'],
        ['лиса', 'n'],
        ['бежит', 'v'],
        ['по', 'p'],
        ['снегу', 'n'],
      ],
      [
        ['Он', 'pr'],
        ['читает', 'v'],
        ['интересную', 'adj'],
        ['книгу', 'n'],
      ],
      [
        ['На', 'p'],
        ['ветке', 'n'],
        ['сидит', 'v'],
        ['красный', 'adj'],
        ['снегирь', 'n'],
      ],
      [
        ['Она', 'pr'],
        ['рисует', 'v'],
        ['яркие', 'adj'],
        ['цветы', 'n'],
      ],
      [
        ['Весёлые', 'adj'],
        ['дети', 'n'],
        ['лепят', 'v'],
        ['снеговика', 'n'],
      ],
      [
        ['Над', 'p'],
        ['рекой', 'n'],
        ['летают', 'v'],
        ['белые', 'adj'],
        ['чайки', 'n'],
      ],
    ];
    let list = [],
      i = 0,
      marks = [],
      tool = 'n',
      stars = 0,
      tries = 0,
      done = false,
      drag = null,
      skip = false;
    const shuf = (a) =>
      a
        .map((x) => [Math.random(), x])
        .sort((a, b) => a[0] - b[0])
        .map((x) => x[1]);
    const pill = (k) => `<span class="pos pc-${k}">${P[k].a}</span>`;
    function start() {
      list = shuf(S);
      i = 0;
      stars = 0;
      tool = 'n';
      load();
    }
    function save(n = i) {
      const cur = n == i;
      ST.set('C', {
        ord: list.map((x) => S.indexOf(x)),
        i: n,
        stars,
        marks: cur ? marks : [],
        tries: cur ? tries : 0,
      });
    }
    function load(r) {
      marks =
        r && Array.isArray(r.marks) && r.marks.length == list[i].length
          ? r.marks.map((m) => (P[m] ? m : ''))
          : list[i].map(() => '');
      tries = r ? r.tries | 0 : 0;
      done = false;
      save();
      $('goC').textContent = i > 0 ? `Продолжить — ${i + 1} из ${list.length}` : 'Я понял — играть!';
      $('nextC').hidden = true;
      $('checkC').hidden = $('showC').hidden = $('clearC').hidden = false;
      msg('', '');
      draw();
    }
    function msg(c, t) {
      $('msgC').className = 'msg ' + c;
      $('msgC').textContent = t;
    }
    function draw() {
      const s = list[i];
      if (!done) save();
      $('progC').textContent = `Предложение ${i + 1} из ${list.length}`;
      $('scoreC').textContent = stars;
      $('barC').style.width = (i / list.length) * 100 + '%';
      $('sentC').innerHTML =
        s
          .map(
            (w, k) =>
              `<button class="w ${done ? 'good' : ''}" data-k="${k}">${marks[k] ? pill(marks[k]) : ''}${w[0]}</button>`,
          )
          .join('') + '<span class="dot">.</span>';
      $('toolsC').innerHTML =
        Object.keys(P)
          .map(
            (k) =>
              `<button class="t ${tool == k ? 'on' : ''}" data-t="${k}">${P[k].n}<span class="ab pc-${k}">${P[k].a}</span></button>`,
          )
          .join('') +
        `<button class="t ${tool == 'erase' ? 'on' : ''}" data-t="erase">Ластик<small>стереть</small></button>`;
    }
    const wordAt = (x, y) => {
      const el = document.elementFromPoint(x, y);
      return el && el.closest('#sentC .w');
    };
    document.addEventListener('pointerdown', (e) => {
      if (done) return;
      const t = e.target.closest('#toolsC .t'),
        w = e.target.closest('#sentC .w');
      let k = null,
        from = null;
      if (t && t.dataset.t !== 'erase') k = t.dataset.t;
      else if (w && marks[+w.dataset.k]) {
        k = marks[+w.dataset.k];
        from = +w.dataset.k;
      }
      if (k) drag = { k, from, x: e.clientX, y: e.clientY, g: null, over: null };
    });
    document.addEventListener('pointermove', (e) => {
      if (!drag) return;
      if (!drag.g) {
        if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
        drag.g = document.createElement('div');
        drag.g.className = 'ghost';
        drag.g.innerHTML = `<span class="ab pc-${drag.k}" style="font-weight:900">${P[drag.k].a}</span>${P[drag.k].n}`;
        document.body.appendChild(drag.g);
      }
      e.preventDefault();
      drag.g.style.left = e.clientX + 'px';
      drag.g.style.top = e.clientY + 'px';
      const w = wordAt(e.clientX, e.clientY);
      if (drag.over && drag.over !== w) drag.over.classList.remove('over');
      if (w) {
        w.classList.add('over');
        drag.over = w;
      } else drag.over = null;
    });
    const endDrag = (e) => {
      if (!drag) return;
      const d = drag;
      drag = null;
      if (!d.g) return;
      d.g.remove();
      skip = true;
      setTimeout(() => (skip = false), 0);
      if (e.type === 'pointercancel') {
        draw();
        return;
      }
      const w = wordAt(e.clientX, e.clientY);
      if (d.from != null) marks[d.from] = '';
      if (w) marks[+w.dataset.k] = d.k;
      if (d.from == null) tool = d.k;
      msg('', '');
      draw();
    };
    document.addEventListener('pointerup', endDrag);
    document.addEventListener('pointercancel', endDrag);
    $('sentC').addEventListener('click', (e) => {
      const b = e.target.closest('.w');
      if (!b || done || skip) return;
      const k = +b.dataset.k;
      marks[k] = tool == 'erase' || marks[k] == tool ? '' : tool;
      msg('', '');
      draw();
    });
    $('toolsC').addEventListener('click', (e) => {
      const b = e.target.closest('.t');
      if (!b || skip) return;
      tool = b.dataset.t;
      draw();
    });
    function finish(t) {
      save(i + 1);
      done = true;
      marks = list[i].map((w) => w[1]);
      draw();
      msg('ok', t);
      $('checkC').hidden = $('showC').hidden = $('clearC').hidden = true;
      $('nextC').hidden = false;
      $('nextC').focus({ preventScroll: true, focusVisible: false });
    }
    $('checkC').onclick = () => {
      const s = list[i];
      const bad = s.findIndex((w, k) => w[1] !== marks[k]);
      if (bad < 0) {
        if (tries == 0) stars++;
        finish(tries == 0 ? 'Молодец! Всё верно! ★' : 'Верно! Хорошая работа!');
        return;
      }
      tries++;
      draw();
      const el = document.querySelector(`#sentC .w[data-k="${bad}"]`);
      el.classList.add('bad');
      const w = s[bad];
      msg(
        'no',
        marks[bad]
          ? `Почти! Проверь слово «${w[0]}». Задай к нему вопрос. ${P[w[1]].h}`
          : `Почти! Слову «${w[0]}» тоже нужна подпись. ${P[w[1]].h}`,
      );
    };
    $('showC').onclick = () => finish('Вот правильный ответ. Сравни со своим.');
    $('clearC').onclick = () => {
      marks = marks.map(() => '');
      msg('', '');
      draw();
    };
    $('nextC').onclick = () => {
      i++;
      if (i < list.length) {
        load();
        return;
      }
      $('sentC').innerHTML =
        `<div class="end" style="width:100%"><div class="big">${'★'.repeat(stars) || '☆'}</div><div>Ты получил ${stars} из ${list.length} звёзд!</div><div class="rec">Твой рекорд: ${ST.best('C', stars)} ★</div></div>`;
      ST.set('C', null);
      $('goC').textContent = 'Я понял — играть!';
      $('toolsC').innerHTML = '';
      $('progC').textContent = 'Игра пройдена!';
      $('barC').style.width = '100%';
      msg('', '');
      $('nextC').hidden = true;
      const again = document.createElement('button');
      again.className = 'b';
      again.textContent = 'Играть ещё раз';
      again.onclick = () => {
        again.remove();
        start();
      };
      $('nextC').after(again);
      DIPLOMA('C', stars, list.length, again);
    };
    $('exC').innerHTML =
      [
        ['Мы', 'pr'],
        ['видим', 'v'],
        ['на', 'p'],
        ['ветке', 'n'],
        ['красного', 'adj'],
        ['снегиря', 'n'],
      ]
        .map((w) => `<span class="w">${pill(w[1])}${w[0]}</span>`)
        .join('') + '<span class="dot">.</span>';
    document.querySelectorAll('#theoryC .pxs').forEach((el) => {
      const t = el.dataset.s.split('|');
      el.innerHTML = t
        .map((x, i) => {
          const [w, k] = x.split(':');
          return `<span class="w">${k ? pill(k) : ''}${w}${i == t.length - 1 && el.dataset.end ? `<span class="pn">${el.dataset.end}</span>` : ''}</span>`;
        })
        .join('');
    });
    $('rlC').innerHTML = Object.keys(P)
      .map(
        (k) =>
          `<div class="r"><b>${P[k].n} <span class="ab pc-${k}" style="display:inline-block;font-size:15px;padding:0 8px;border-radius:999px;border:2px solid;margin-left:4px">${P[k].a}</span></b><p style="margin-top:6px">${P[k].h}</p></div>`,
      )
      .join('');
    const showC = (g) => {
      $('theoryC').hidden = g;
      $('gameC').hidden = !g;
      $('sub').textContent = g
        ? 'Перетащи часть речи на слово — или выбери её и нажми на слово.'
        : 'Сначала повторим правило, потом поиграем!';
      if (g) {
        if (!list.length) start();
        else draw();
      }
      scrollTo(0, 0);
    };
    {
      const sv = ST.get('C');
      const l = sv && Array.isArray(sv.ord) ? sv.ord.map((j) => S[j]) : [];
      if (l.length && l.every(Boolean) && sv.i < l.length) {
        list = l;
        i = sv.i;
        stars = sv.stars | 0;
        load(sv);
      }
    }
    $('goC').onclick = () => showC(true);
    $('backC').onclick = () => showC(false);
  }
});
