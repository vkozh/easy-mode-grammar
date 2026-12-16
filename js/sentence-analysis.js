// Tab 4 «Разбор предложения»: 7-step syntactic analysis.
BOOT.push(() => {
  {
    // ===== Разбор предложения =====
    const $ = (id) => document.getElementById(id);
    const RM = {
      subj: ['Подлежащее', 'одна черта'],
      pred: ['Сказуемое', 'две черты'],
      attr: ['Определение', 'волнистая'],
      obj: ['Дополнение', 'пунктир'],
      adv: ['Обстоятельство', 'точка-тире'],
    };
    const RH = {
      subj: 'Подлежащее отвечает на вопрос кто? или что?',
      pred: 'Сказуемое отвечает на вопрос что делает? что сделал?',
      attr: 'Определение отвечает на вопрос какой? какая? какие?',
      obj: 'Дополнение отвечает на вопросы кого? что? кому? чем? к кому?',
      adv: 'Обстоятельство отвечает на вопрос где? когда? куда? как?',
    };
    const PS = {
      n: ['Существительное', 'сущ.', 'кто? что?'],
      adj: ['Прилагательное', 'прил.', 'какой? какая? какие?'],
      v: ['Глагол', 'гл.', 'что делает? что сделал?'],
      pr: ['Местоимение', 'мест.', 'я, ты, он, мы, вы, они, мне, нам…'],
      p: ['Предлог', 'предл.', 'в, на, к, по, с…'],
    };
    const CH = {
      goal: {
        pov: ['Повествовательное', 'повеств.'],
        vop: ['Вопросительное', 'вопр.'],
        pob: ['Побудительное', 'побуд.'],
      },
      int: { vos: ['Восклицательное', 'воскл.'], nev: ['Невосклицательное', 'невоскл.'] },
      rasp: { ras: ['Распространённое', 'распр.'], ner: ['Нераспространённое', 'нераспр.'] },
    };
    const STEPS = [
      ['goal', 'Цель'],
      ['int', 'Интонация'],
      ['base', 'Основа'],
      ['sec', 'Второстепенные'],
      ['rasp', 'Распространённость'],
      ['pos', 'Части речи'],
      ['comb', 'Словосочетания'],
    ];
    const MAIN = ['subj', 'pred'],
      SEC = ['attr', 'obj', 'adv'];
    // word: text:member:pos:question:head[:+ = joined with next word]
    const RAW = [
      ['pov', 'nev', '.', 'Ручьи:subj:n:что?|звенят:pred:v:что делают?'],
      ['pov', 'vos', '!', 'Зима:subj:n:что?|наступила:pred:v:что сделала?'],
      [
        'pov',
        'nev',
        '.',
        'Рыжая:attr:adj:какая?:белка|белка:subj:n:кто?|грызёт:pred:v:что делает?|орехи:obj:n:что?:грызёт',
      ],
      [
        'pov',
        'nev',
        '.',
        'Птицы:subj:n:кто?|улетели:pred:v:что сделали?|на:adv:p:куда?:улетели:+|юг:adv:n:куда?:улетели',
      ],
      [
        'pov',
        'nev',
        '.',
        'Дети:subj:n:кто?|гуляют:pred:v:что делают?|в:adv:p:где?:гуляют:+|парке:adv:n:где?:гуляют',
      ],
      ['vop', 'nev', '?', 'Вы:subj:pr:кто?|видели:pred:v:что делали?|снегиря:obj:n:кого?:видели'],
      [
        'pov',
        'vos',
        '!',
        'Мы:subj:pr:кто?|любим:pred:v:что делаем?|зимние:attr:adj:какие?:каникулы|каникулы:obj:n:что?:любим',
      ],
      [
        'vop',
        'nev',
        '?',
        'Ты:subj:pr:кто?|видел:pred:v:что делал?|зимний:attr:adj:какой?:лес|лес:obj:n:что?:видел',
      ],
      [
        'pov',
        'vos',
        '!',
        'Наступила:pred:v:что сделала?|тёплая:attr:adj:какая?:весна|весна:subj:n:что?',
        'Подлежащее «весна» стоит в конце. Сначала найди сказуемое, потом спроси: наступила (что?) весна.',
      ],
      [
        'vop',
        'nev',
        '?',
        'Ты:subj:pr:кто?|придёшь:pred:v:что сделаешь?|к:obj:p:к кому?:придёшь:+|нам:obj:pr:к кому?:придёшь',
        '«К нам» подчёркиваем вместе: придёшь (к кому?) к нам — дополнение.',
      ],
      [
        'pob',
        'nev',
        '.',
        'Принеси:pred:v:что сделай?|мне:obj:pr:кому?:принеси|книгу:obj:n:что?:принеси',
        'Это просьба — значит, предложение побудительное. Подлежащего нет, оно подразумевается (ты).',
      ],
      [
        'pob',
        'vos',
        '!',
        'Береги:pred:v:что делай?|родную:attr:adj:какую?:природу|природу:obj:n:что?:береги',
        'Это призыв — предложение побудительное. Подлежащего нет, оно подразумевается (ты).',
      ],
    ];
    const SENT = RAW.map((r) => {
      const W = r[3].split('|').map((x) => {
        const f = x.split(':');
        return { w: f[0], m: f[1], p: f[2], q: f[3] || '', h: f[4] || '', j: f[5] === '+' };
      });
      let g = 0;
      W.forEach((x) => {
        x.g = g;
        if (!x.j) g++;
      });
      const G = [...Array(g)].map((_, k) => {
        const ws = W.map((x, i) => [x, i]).filter(([x]) => x.g == k),
          last = ws[ws.length - 1][0];
        const head = last.h ? W.findIndex((x) => x.w.toLowerCase() === last.h.toLowerCase()) : -1;
        return {
          m: last.m,
          q: last.q,
          text: ws.map(([x]) => x.w).join(' '),
          idx: ws.map(([, i]) => i),
          head,
        };
      });
      return {
        goal: r[0],
        int: r[1],
        end: r[2],
        W,
        G,
        ng: g,
        rasp: G.some((x) => SEC.includes(x.m)) ? 'ras' : 'ner',
        tip: r[4] || '',
      };
    });
    const line = (k) => `<span class="ln ${k}"></span>`;
    const pill = (k) => `<span class="pos pc-${k}">${PS[k][1]}</span>`;
    const lc = (t) => t.toLowerCase();
    function render(el, s, mm, mp, cls, showQ) {
      let h = '';
      s.G.forEach((G, g) => {
        h +=
          `<span class="grp" data-g="${g}">` +
          G.idx
            .map((k) => {
              const x = s.W[k];
              return `<span class="wd" data-w="${k}">${mp[k] ? pill(mp[k]) : ''}${x.w}${k == s.W.length - 1 ? `<span class="pn">${s.end}</span>` : ''}</span>`;
            })
            .join('') +
          (mm[g] ? line(mm[g]) : '') +
          (showQ && G.q ? `<span class="gq">${G.q}</span>` : '') +
          '</span>';
      });
      el.innerHTML = h;
      el.className = 'sent sx' + (cls ? ' ' + cls : '') + (showQ ? ' withq' : '');
    }
    const combRows = (s) => s.G.map((G, g) => [G, g]).filter(([G]) => SEC.includes(G.m) && G.head >= 0);
    const combText = (s, G) =>
      `${lc(s.W[G.head].w, G.head)} (${G.q}) ${G.idx.map((k) => lc(s.W[k].w, k)).join(' ')}`;
    function combList(el, s, solved) {
      const rows = combRows(s).filter(([, g]) => solved[g]);
      el.innerHTML = rows.length
        ? '<b>Словосочетания:</b> ' + rows.map(([G]) => `<span class="cb">${combText(s, G)}</span>`).join('')
        : '';
    }
    const full = (s) => [s.G.map((G) => G.m), s.W.map((x) => x.p)];
    const resText = (s, a) => {
      const p = [a.goal && CH.goal[a.goal][1], a.int && CH.int[a.int][1], a.rasp && CH.rasp[a.rasp][1]];
      return p.some(Boolean) ? '(' + p.map((x) => x || '…').join(', ') + ')' : '';
    };
    let list = [],
      i = 0,
      step = 0,
      mm = [],
      mp = [],
      cb = [],
      ans = {},
      stars = 0,
      tries = 0,
      done = false,
      tool = 'subj',
      ptool = 'n';
    const isDone = () => step >= STEPS.length;
    const key = () => (isDone() ? '' : STEPS[step][0]);
    function save(next) {
      const ord = list.map((x) => SENT.indexOf(x));
      if (next) ST.set('D2', { ord, i: i + 1, stars, step: 0, mm: [], mp: [], cb: [], ans: {}, tries: 0 });
      else ST.set('D2', { ord, i, stars, step, mm, mp, cb, ans, tries });
    }
    function start() {
      list = SENT.slice();
      i = 0;
      stars = 0;
      load();
    }
    function load(r) {
      const s = list[i];
      step = r ? Math.min(r.step | 0, STEPS.length) : 0;
      mm =
        r && Array.isArray(r.mm) && r.mm.length == s.ng
          ? r.mm.map((m) => (RM[m] ? m : ''))
          : Array(s.ng).fill('');
      mp =
        r && Array.isArray(r.mp) && r.mp.length == s.W.length
          ? r.mp.map((m) => (PS[m] ? m : ''))
          : s.W.map(() => '');
      cb = r && Array.isArray(r.cb) && r.cb.length == s.ng ? r.cb.map(Boolean) : Array(s.ng).fill(false);
      ans =
        r && r.ans && typeof r.ans === 'object'
          ? {
              goal: CH.goal[r.ans.goal] ? r.ans.goal : '',
              int: CH.int[r.ans.int] ? r.ans.int : '',
              rasp: CH.rasp[r.ans.rasp] ? r.ans.rasp : '',
            }
          : {};
      tries = r ? r.tries | 0 : 0;
      done = false;
      tool = key() == 'sec' ? 'attr' : 'subj';
      $('goD').textContent =
        i > 0 || step > 0 ? `Продолжить — ${i + 1} из ${list.length}` : 'Я понял — играть!';
      msg('', '');
      draw();
    }
    function msg(c, t) {
      $('msgD').className = 'msg ' + c;
      $('msgD').textContent = t;
    }
    const bump = () => {
      const e = $('scoreD');
      e.classList.remove('bump');
      void e.offsetWidth;
      e.classList.add('bump');
    };
    const Q = {
      goal: 'Какое это предложение по цели высказывания?',
      int: 'Какое оно по интонации?',
      base: 'Найди основу: подлежащее и сказуемое.',
      sec: 'Найди второстепенные члены: задай вопросы от слов основы.',
      rasp: 'Распространённое или нераспространённое?',
      pos: 'Подпиши над словами части речи.',
      comb: 'Составь словосочетания: от какого слова задаём вопрос?',
    };
    const T = {
      goal: 'Сообщает? Спрашивает? Просит или приказывает?',
      int: 'Посмотри на знак в конце предложения.',
      base: 'Сначала спроси: о ком или о чём говорится? Потом: что он делает?',
      sec: 'Если второстепенных членов нет — просто нажми «Проверить».',
      rasp: 'Есть ли второстепенные члены?',
      pos: 'Выбери часть речи и нажми на слово.',
      comb: 'Для каждого зависимого слова выбери главное слово.',
    };
    function draw() {
      const s = list[i],
        k = key(),
        si = STEPS.findIndex((x) => x[0] == 'sec');
      if (!done) save(false);
      $('progD').textContent = `Предложение ${i + 1} из ${list.length}`;
      $('scoreD').textContent = stars;
      $('scoreD').className = '';
      $('barD').style.width = ((i + step / STEPS.length) / list.length) * 100 + '%';
      $('stepsD').innerHTML = STEPS.map(
        (x, n) => `<span class="st ${n < step ? 'ok' : n == step ? 'on' : ''}">${n + 1}. ${x[1]}</span>`,
      ).join('');
      render($('sentD'), s, mm, mp, k == 'base' || k == 'sec' ? 'cg' : k == 'pos' ? 'cw' : '', step > si);
      $('resD').textContent = resText(s, ans);
      combList($('combD'), s, cb);
      $('qD').textContent = k ? Q[k] : 'Молодец! Разбор закончен.';
      $('tipD').textContent = k ? T[k] : '';
      let t = '';
      if (CH[k])
        t = Object.entries(CH[k])
          .map(([c, v]) => `<button class="t ch" data-c="${c}">${v[0]}</button>`)
          .join('');
      else if (k == 'base' || k == 'sec') {
        const ks = k == 'base' ? MAIN : SEC;
        t =
          ks
            .map(
              (m) =>
                `<button class="t ${tool == m ? 'on' : ''}" data-t="${m}">${RM[m][0]}<span class="s">${line(m)}</span></button>`,
            )
            .join('') +
          `<button class="t ${tool == 'erase' ? 'on' : ''}" data-t="erase">Ластик<span class="s"></span></button>`;
      } else if (k == 'pos')
        t =
          Object.keys(PS)
            .map(
              (m) =>
                `<button class="t ${ptool == m ? 'on' : ''}" data-t="${m}">${PS[m][0]}<span class="ab pc-${m}">${PS[m][1]}</span></button>`,
            )
            .join('') +
          `<button class="t ${ptool == 'erase' ? 'on' : ''}" data-t="erase">Ластик<small>стереть</small></button>`;
      else if (k == 'comb') {
        const rows = combRows(s);
        if (!rows.length)
          t = `<div class="crow none">В этом предложении нет словосочетаний: основа — не словосочетание.</div><button class="t ch" data-ok="1">Понятно →</button>`;
        else
          t = rows
            .map(([G, g]) => {
              if (cb[g])
                return `<div class="crow ok"><span class="cmain">${lc(s.W[G.head].w, G.head)}</span><span class="cq">(${G.q})</span><span class="cdep">${G.idx.map((n) => lc(s.W[n].w, n)).join(' ')}</span></div>`;
              const cands = s.W.map((x, n) => [x, n]).filter(([x, n]) => x.g !== g && x.p !== 'p');
              return `<div class="crow" data-g="${g}"><span class="cmain">?</span><span class="cq">(?)</span><span class="cdep">${G.idx.map((n) => lc(s.W[n].w, n)).join(' ')}</span><span class="cands">${cands.map(([x, n]) => `<button class="cand" data-g="${g}" data-w="${n}">${lc(x.w, n)}</button>`).join('')}</span></div>`;
            })
            .join('');
      }
      const tl = $('toolsD');
      tl.innerHTML = t;
      tl.classList.toggle('combmode', k == 'comb');
      $('checkD').hidden = !(k == 'base' || k == 'sec' || k == 'pos');
      const noComb = k == 'comb' && !combRows(s).length;
      $('showD').hidden = !k || noComb;
      if (noComb) $('tipD').textContent = '';
      $('nextD').hidden = !!k;
    }
    function advance(text, ok) {
      step++;
      tries = 0;
      if (key() == 'sec') tool = 'attr';
      if (isDone()) {
        const s = list[i];
        done = true;
        save(true);
        draw();
        msg('ok', [text, s.tip].filter(Boolean).join(' '));
        $('nextD').focus({ preventScroll: true, focusVisible: false });
        return;
      }
      draw();
      msg(ok ? 'ok' : '', text || '');
    }
    function award() {
      const n = tries == 0 ? 1 : 0;
      stars += n;
      if (n) bump();
      return n;
    }
    const good = (n) => (n ? 'Верно! +1 ★' : 'Верно!');
    $('toolsD').addEventListener('click', (e) => {
      if (isDone()) return;
      const k = key(),
        s = list[i];
      const cand = e.target.closest('.cand');
      if (cand) {
        const g = +cand.dataset.g,
          w = +cand.dataset.w,
          G = s.G[g];
        if (w === G.head) {
          cb[g] = true;
          if (combRows(s).every(([, gg]) => cb[gg])) {
            const n = award();
            advance(good(n), true);
          } else {
            msg('ok', `Верно: ${combText(s, G)}.`);
            draw();
          }
          return;
        }
        tries++;
        cand.classList.remove('bad');
        void cand.offsetWidth;
        cand.classList.add('bad');
        const dep = G.idx.map((n) => lc(s.W[n].w, n)).join(' ');
        msg(
          'no',
          `Почти! Попробуй сказать: «${lc(s.W[w].w, w)} (${G.q}) ${dep}» — звучит по смыслу? Найди слово, к которому «${dep}» относится.` +
            (tries >= 2 ? ` Подсказка: вопрос «${G.q}» задаём от слова «${lc(s.W[G.head].w, G.head)}».` : ''),
        );
        save(false);
        return;
      }
      const b = e.target.closest('.t');
      if (!b) return;
      if (b.dataset.ok) {
        advance('', false);
        return;
      }
      if (CH[k]) {
        const exp = s[k],
          c = b.dataset.c;
        if (c === exp) {
          const n = award();
          ans[k] = c;
          advance(good(n), true);
          return;
        }
        tries++;
        b.classList.remove('bad');
        void b.offsetWidth;
        b.classList.add('bad');
        const H = {
          goal: 'Подумай: предложение что-то сообщает, о чём-то спрашивает или просит что-то сделать?',
          int: 'Посмотри на знак в конце: «!» — восклицательное, точка или «?» — невосклицательное.',
          rasp: 'Посмотри, есть ли в предложении второстепенные члены. Если есть — распространённое.',
        };
        msg('no', 'Почти! ' + H[k] + (tries >= 2 && s.tip && k == 'goal' ? ' Подсказка: ' + s.tip : ''));
        save(false);
        return;
      }
      if (k == 'pos') ptool = b.dataset.t;
      else tool = b.dataset.t;
      draw();
    });
    $('sentD').addEventListener('click', (e) => {
      if (isDone()) return;
      const k = key();
      if (k == 'base' || k == 'sec') {
        const g = e.target.closest('.grp');
        if (!g) return;
        const n = +g.dataset.g;
        if (tool !== 'erase' && k == 'sec' && MAIN.includes(mm[n])) {
          msg('no', 'Это слово уже в основе. Ищи другие слова.');
          return;
        }
        if (tool === 'erase' && k == 'sec' && MAIN.includes(mm[n])) return;
        mm[n] = tool == 'erase' || mm[n] == tool ? '' : tool;
        msg('', '');
        draw();
      } else if (k == 'pos') {
        const w = e.target.closest('.wd');
        if (!w) return;
        const n = +w.dataset.w;
        mp[n] = ptool == 'erase' || mp[n] == ptool ? '' : ptool;
        msg('', '');
        draw();
      }
    });
    $('checkD').onclick = () => {
      const s = list[i],
        k = key();
      if (k == 'base' || k == 'sec') {
        const want = (g) => (k == 'base' ? (MAIN.includes(s.G[g].m) ? s.G[g].m : '') : s.G[g].m);
        const have = (g) => (k == 'base' ? (MAIN.includes(mm[g]) ? mm[g] : '') : mm[g]);
        const bad = s.G.findIndex((_, g) => have(g) !== want(g));
        if (bad < 0) {
          const n = award();
          const none = k == 'sec' && !s.G.some((G) => SEC.includes(G.m));
          advance(
            none
              ? n
                ? 'Верно! Второстепенных членов нет. +1 ★'
                : 'Верно! Второстепенных членов нет.'
              : good(n),
            true,
          );
          return;
        }
        tries++;
        draw();
        $('sentD').querySelector(`.grp[data-g="${bad}"]`).classList.add('bad');
        const G = s.G[bad],
          w = want(bad);
        let h;
        if (!w)
          h =
            k == 'base'
              ? `«${G.text}» — не главный член. Основа — это только подлежащее и сказуемое.`
              : `«${G.text}» — лишняя линия. Сотри её ластиком.`;
        else if (!have(bad)) h = `«${G.text}» тоже нужно подчеркнуть. ${RH[w]}`;
        else h = `Проверь «${G.text}». Задай вопрос! ${RH[w]}`;
        if (tries >= 2 && s.tip) h += ' Подсказка: ' + s.tip;
        msg('no', 'Почти! ' + h);
        save(false);
      } else {
        const bad = s.W.findIndex((x, n) => mp[n] !== x.p);
        if (bad < 0) {
          const n = award();
          advance(good(n), true);
          return;
        }
        tries++;
        draw();
        $('sentD').querySelector(`.wd[data-w="${bad}"]`).classList.add('bad');
        const x = s.W[bad];
        msg('no', `Почти! Проверь слово «${x.w}». ${PS[x.p][0]}: ${PS[x.p][2]}`);
        save(false);
      }
    };
    $('showD').onclick = () => {
      const s = list[i],
        k = key();
      tries = 1;
      if (CH[k]) ans[k] = s[k];
      else if (k == 'base') mm = s.G.map((G, g) => (MAIN.includes(G.m) ? G.m : ''));
      else if (k == 'sec') mm = full(s)[0];
      else if (k == 'pos') mp = full(s)[1];
      else if (k == 'comb') cb = s.G.map(() => true);
      advance('Вот правильный ответ для этого шага.', false);
    };
    $('nextD').onclick = () => {
      i++;
      if (i < list.length) {
        load();
        return;
      }
      const mx = list.length * STEPS.length;
      $('sentD').innerHTML =
        `<div class="end" style="width:100%"><div class="big">★ ${stars}</div><div>Ты получил ${stars} из ${mx} звёзд!</div><div class="rec">Твой рекорд: ${ST.best('D', stars)} ★</div></div>`;
      $('sentD').className = 'sent';
      ST.set('D2', null);
      $('goD').textContent = 'Я понял — играть!';
      ['stepsD', 'toolsD', 'resD', 'qD', 'tipD', 'combD'].forEach((id) => ($(id).innerHTML = ''));
      $('progD').textContent = 'Игра пройдена!';
      $('barD').style.width = '100%';
      msg('', '');
      $('nextD').hidden = true;
      $('showD').hidden = true;
      $('checkD').hidden = true;
      const again = document.createElement('button');
      again.className = 'b';
      again.textContent = 'Играть ещё раз';
      again.onclick = () => {
        again.remove();
        start();
      };
      $('nextD').after(again);
      DIPLOMA('D', stars, mx, again);
    };
    // theory examples
    {
      const s = SENT[2],
        [a, b] = full(s);
      render($('exD'), s, a, b, '', true);
      $('exDr').textContent = resText(s, { goal: s.goal, int: s.int, rasp: s.rasp });
      combList(
        $('exDc'),
        s,
        s.G.map(() => true),
      );
    }
    {
      const s = SENT[0],
        [a] = full(s);
      render($('exR1'), s, a, [], 'small');
    }
    {
      const s = SENT[2],
        [a] = full(s);
      render($('exR2'), s, a, [], 'small');
    }
    {
      const s = SENT[6],
        [a] = full(s);
      render($('exCb'), s, a, [], 'small', true);
      combList(
        $('exCbc'),
        s,
        s.G.map(() => true),
      );
    }
    const showD = (g) => {
      $('theoryD').hidden = g;
      $('gameD').hidden = !g;
      $('sub').textContent = g
        ? 'Разбери предложение по плану — шаг за шагом.'
        : 'Сначала повторим правило, потом поиграем!';
      if (g) {
        if (!list.length) start();
        else if (i < list.length) draw();
      }
      scrollTo(0, 0);
    };
    $('goD').onclick = () => showD(true);
    $('backD').onclick = () => showD(false);
    {
      const sv = ST.get('D2');
      const l = sv && Array.isArray(sv.ord) ? sv.ord.map((j) => SENT[j]) : [];
      if (l.length && l.every(Boolean) && sv.i < l.length) {
        list = l;
        i = sv.i;
        stars = sv.stars | 0;
        load(sv);
      }
    }
  }
});
