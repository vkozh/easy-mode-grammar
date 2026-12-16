// Tab 1 «Члены предложения»: underline sentence parts (normal + tricky sets).
BOOT.push(() => {
  {
    const R = {
      subj: {
        n: 'Подлежащее',
        l: 'одна черта',
        q: 'кто? что?',
        h: 'Подлежащее показывает, о ком или о чём говорится. Вопрос: кто? или что?',
      },
      pred: {
        n: 'Сказуемое',
        l: 'две черты',
        q: 'что делает? что сделал?',
        h: 'Сказуемое говорит, что делает подлежащее. Вопрос: что делает? что сделал?',
      },
      attr: {
        n: 'Определение',
        l: 'волнистая',
        q: 'какой? чей?',
        h: 'Определение отвечает на вопрос какой? какая? какое? какие?',
      },
      obj: {
        n: 'Дополнение',
        l: 'пунктир',
        q: 'кого? что? чем? кому?',
        h: 'Дополнение отвечает на вопросы кого? что? чему? чем? о чём? (не кто? что? в начале!)',
      },
      adv: {
        n: 'Обстоятельство',
        l: 'точка-тире',
        q: 'где? когда? куда? как?',
        h: 'Обстоятельство отвечает на вопрос где? когда? куда? откуда? как?',
      },
    };
    // [слово, роль, вопрос]
    const L1 = [
      [['Птицы', 'subj', 'кто?'], ['улетели', 'pred', 'что сделали?'], ['на юг']],
      [['Зимой'], ['выпал', 'pred', 'что сделал?'], ['пушистый'], ['снег', 'subj', 'что?']],
      [['По небу'], ['плывут', 'pred', 'что делают?'], ['облака', 'subj', 'что?']],
      [['Мальчик', 'subj', 'кто?'], ['читает', 'pred', 'что делает?'], ['интересную'], ['книгу']],
      [['Ночью'], ['в саду'], ['пел', 'pred', 'что делал?'], ['соловей', 'subj', 'кто?']],
      [['Весело'], ['журчат', 'pred', 'что делают?'], ['ручьи', 'subj', 'что?']],
      [['Ветер', 'subj', 'что?'], ['качает', 'pred', 'что делает?'], ['деревья']],
      [['Вечером'], ['мы', 'subj', 'кто?'], ['гуляли', 'pred', 'что делали?'], ['в парке']],
    ];
    const L2 = [
      [
        ['Рыжая', 'attr', 'какая?'],
        ['белка', 'subj', 'кто?'],
        ['грызёт', 'pred', 'что делает?'],
        ['орешки', 'obj', 'что?'],
      ],
      [
        ['Утром', 'adv', 'когда?'],
        ['Маша', 'subj', 'кто?'],
        ['поливает', 'pred', 'что делает?'],
        ['цветы', 'obj', 'что?'],
      ],
      [
        ['Маленький', 'attr', 'какой?'],
        ['котёнок', 'subj', 'кто?'],
        ['спит', 'pred', 'что делает?'],
        ['на диване', 'adv', 'где?'],
      ],
      [
        ['Старый', 'attr', 'какой?'],
        ['дуб', 'subj', 'что?'],
        ['растёт', 'pred', 'что делает?'],
        ['в лесу', 'adv', 'где?'],
      ],
      [
        ['Мама', 'subj', 'кто?'],
        ['купила', 'pred', 'что сделала?'],
        ['вкусный', 'attr', 'какой?'],
        ['торт', 'obj', 'что?'],
      ],
      [
        ['Яркое', 'attr', 'какое?'],
        ['солнце', 'subj', 'что?'],
        ['светит', 'pred', 'что делает?'],
        ['весело', 'adv', 'как?'],
      ],
      [
        ['Первые', 'attr', 'какие?'],
        ['снежинки', 'subj', 'что?'],
        ['тихо', 'adv', 'как?'],
        ['падают', 'pred', 'что делают?'],
        ['на землю', 'adv', 'куда?'],
      ],
      [
        ['Бабушка', 'subj', 'кто?'],
        ['вяжет', 'pred', 'что делает?'],
        ['тёплые', 'attr', 'какие?'],
        ['носки', 'obj', 'что?'],
      ],
    ];
    const tip = (a, t) => ((a.tip = t), a);
    const L3 = [
      tip(
        [
          ['Над лесом', 'adv', 'где?'],
          ['поднялось', 'pred', 'что сделало?'],
          ['яркое', 'attr', 'какое?'],
          ['солнце', 'subj', 'что?'],
        ],
        'Подлежащее стоит в конце предложения. Спроси от сказуемого: поднялось (что?) солнце.',
      ),
      tip(
        [
          ['Вечером', 'adv', 'когда?'],
          ['к нам', 'obj', 'к кому?'],
          ['пришли', 'pred', 'что сделали?'],
          ['гости', 'subj', 'кто?'],
        ],
        'Подлежащее «гости» стоит в самом конце. «К нам» — не подлежащее, у подлежащего не бывает предлога.',
      ),
      tip(
        [
          ['Ветер', 'subj', 'что?'],
          ['гонит', 'pred', 'что делает?'],
          ['серые', 'attr', 'какие?'],
          ['тучи', 'obj', 'что?'],
        ],
        'Тут два слова отвечают на вопрос «что?». Подлежащее — тот, кто делает: ветер гонит. А тучи — то, что гонят (дополнение).',
      ),
      tip(
        [
          ['Собака', 'subj', 'кто?'],
          ['не боится', 'pred', 'что делает?'],
          ['кошки', 'obj', 'кого?'],
        ],
        'Частицу «не» подчёркиваем вместе со сказуемым: не боится. Не боится (кого?) кошки — дополнение.',
      ),
      tip(
        [
          ['Ночью', 'adv', 'когда?'],
          ['не спит', 'pred', 'что делает?'],
          ['сова', 'subj', 'кто?'],
        ],
        'Частицу «не» подчёркиваем вместе со сказуемым: не спит. А подлежащее «сова» стоит в конце.',
      ),
      tip(
        [
          ['Мама', 'subj', 'кто?'],
          ['и'],
          ['папа', 'subj', 'кто?'],
          ['ушли', 'pred', 'что сделали?'],
          ['в театр', 'adv', 'куда?'],
        ],
        'Здесь два подлежащих: мама и папа. Союз «и» не подчёркиваем.',
      ),
      tip(
        [
          ['Дети', 'subj', 'кто?'],
          ['катались', 'pred', 'что делали?'],
          ['и'],
          ['смеялись', 'pred', 'что делали?'],
        ],
        'Здесь два сказуемых: катались и смеялись. Союз «и» не подчёркиваем.',
      ),
      tip(
        [
          ['В небе', 'adv', 'где?'],
          ['кружат', 'pred', 'что делают?'],
          ['и'],
          ['кричат', 'pred', 'что делают?'],
          ['чайки', 'subj', 'кто?'],
        ],
        'Два сказуемых стоят впереди, а подлежащее «чайки» — в самом конце.',
      ),
      tip(
        [
          ['Тропинки', 'obj', 'что?'],
          ['замело', 'pred', 'что сделало?'],
          ['снегом', 'obj', 'чем?'],
        ],
        'Здесь нет подлежащего! Нельзя спросить «кто замело?». «Тропинки» отвечает на вопрос замело (что?) — это дополнение.',
      ),
      tip(
        [
          ['Лодку', 'obj', 'что?'],
          ['унесло', 'pred', 'что сделало?'],
          ['течением', 'obj', 'чем?'],
        ],
        'Здесь нет подлежащего! «Лодку» — не подлежащее: унесло (что?) лодку.',
      ),
      tip(
        [
          ['Ночью', 'adv', 'когда?'],
          ['поле', 'obj', 'что?'],
          ['засыпало', 'pred', 'что сделало?'],
          ['снегом', 'obj', 'чем?'],
        ],
        'Здесь нет подлежащего! «Поле» похоже на подлежащее, но засыпало (что?) поле — это дополнение. Снег засыпал поле — а тут снега-подлежащего нет.',
      ),
    ];
    const LE = [
      [
        ['Солнце', 'subj', 'что?'],
        ['светит', 'pred', 'что делает?'],
      ],
      [
        ['Птицы', 'subj', 'кто?'],
        ['поют', 'pred', 'что делают?'],
      ],
      [
        ['Падает', 'pred', 'что делает?'],
        ['снег', 'subj', 'что?'],
      ],
      [
        ['Белая', 'attr', 'какая?'],
        ['кошка', 'subj', 'кто?'],
        ['спит', 'pred', 'что делает?'],
      ],
      [
        ['Мальчик', 'subj', 'кто?'],
        ['рисует', 'pred', 'что делает?'],
        ['дом', 'obj', 'что?'],
      ],
      [
        ['Утром', 'adv', 'когда?'],
        ['прилетели', 'pred', 'что сделали?'],
        ['грачи', 'subj', 'кто?'],
      ],
    ];
    const LH = [
      [
        ['Маленькая', 'attr', 'какая?'],
        ['девочка', 'subj', 'кто?'],
        ['читает', 'pred', 'что делает?'],
        ['интересную', 'attr', 'какую?'],
        ['книгу', 'obj', 'что?'],
        ['вечером', 'adv', 'когда?'],
      ],
      [
        ['Весной', 'adv', 'когда?'],
        ['в саду', 'adv', 'где?'],
        ['расцвели', 'pred', 'что сделали?'],
        ['красивые', 'attr', 'какие?'],
        ['яблони', 'subj', 'что?'],
      ],
      [
        ['Утром', 'adv', 'когда?'],
        ['старый', 'attr', 'какой?'],
        ['рыбак', 'subj', 'кто?'],
        ['ловит', 'pred', 'что делает?'],
        ['рыбу', 'obj', 'что?'],
        ['в реке', 'adv', 'где?'],
      ],
      [
        ['Весёлые', 'attr', 'какие?'],
        ['ребята', 'subj', 'кто?'],
        ['быстро', 'adv', 'как?'],
        ['катаются', 'pred', 'что делают?'],
        ['с горки', 'adv', 'откуда?'],
      ],
      [
        ['Мама', 'subj', 'кто?'],
        ['испекла', 'pred', 'что сделала?'],
        ['вкусные', 'attr', 'какие?'],
        ['пирожки', 'obj', 'что?'],
        ['для гостей', 'obj', 'для кого?'],
      ],
      [
        ['Зимой', 'adv', 'когда?'],
        ['дети', 'subj', 'кто?'],
        ['кормят', 'pred', 'что делают?'],
        ['голодных', 'attr', 'каких?'],
        ['птиц', 'obj', 'кого?'],
      ],
      [
        ['Яркое', 'attr', 'какое?'],
        ['осеннее', 'attr', 'какое?'],
        ['солнце', 'subj', 'что?'],
        ['освещает', 'pred', 'что делает?'],
        ['лесную', 'attr', 'какую?'],
        ['поляну', 'obj', 'что?'],
      ],
      [
        ['Пушистый', 'attr', 'какой?'],
        ['рыжий', 'attr', 'какой?'],
        ['кот', 'subj', 'кто?'],
        ['тихо', 'adv', 'как?'],
        ['крадётся', 'pred', 'что делает?'],
        ['по траве', 'adv', 'где?'],
      ],
    ];
    LE.forEach((a) => (a.t = 'Лёгкое'));
    L2.forEach((a) => (a.t = 'Среднее'));
    LH.forEach((a) => (a.t = 'Сложное'));
    L3.forEach((a, k) => (a.t = k < 5 ? 'Хитрое' : k < 8 ? 'Очень хитрое' : 'Самое хитрое'));
    const ALL2 = [...LE, ...L2, ...LH];
    const worth = (x) => ({ Хитрое: 2, 'Очень хитрое': 3, 'Самое хитрое': 4 })[x && x.t] || 1;
    const bump = () => {
      const e = document.getElementById('score');
      e.classList.remove('bump');
      void e.offsetWidth;
      e.classList.add('bump');
    };
    const $ = (id) => document.getElementById(id);
    const line = (k) => `<span class="ln ${k}"></span>`;
    let lvl = 1,
      list = [],
      i = 0,
      marks = [],
      tool = 'subj',
      stars = 0,
      tries = 0,
      done = false;
    const shuf = (a) =>
      a
        .map((x) => [Math.random(), x])
        .sort((a, b) => a[0] - b[0])
        .map((x) => x[1]);
    function start(n) {
      lvl = n;
      list = n == 3 ? L3.slice() : [...shuf(LE), ...shuf(L2), ...shuf(LH)];
      i = 0;
      stars = 0;
      tool = 'subj';
      ST.set('Aset', n);
      document.querySelectorAll('#game .acts .b:not([id])').forEach((b) => b.remove());
      $('setN').classList.toggle('on', n != 3);
      $('setT').classList.toggle('on', n == 3);
      load();
    }
    function save(n = i) {
      const src = lvl == 3 ? L3 : ALL2,
        cur = n == i;
      ST.set('A_' + lvl, {
        ord: list.map((x) => src.indexOf(x)),
        i: n,
        stars,
        marks: cur ? marks : [],
        tries: cur ? tries : 0,
      });
    }
    function load(r) {
      marks =
        r && Array.isArray(r.marks) && r.marks.length == list[i].length
          ? r.marks.map((m) => (R[m] ? m : ''))
          : list[i].map(() => '');
      tries = r ? r.tries | 0 : 0;
      done = false;
      save();
      $('go').textContent = i > 0 ? `Продолжить — ${i + 1} из ${list.length}` : 'Я понял — играть!';
      $('next').hidden = true;
      $('check').hidden = false;
      $('show').hidden = false;
      $('clear').hidden = false;
      $('msg').className = 'msg';
      $('msg').textContent = '';
      draw();
    }
    function draw(reveal) {
      const s = list[i];
      if (!done) save();
      $('prog').innerHTML =
        `Предложение ${i + 1} из ${list.length} <span class="tier t${['Лёгкое', 'Среднее', 'Сложное', 'Хитрое', 'Очень хитрое', 'Самое хитрое'].indexOf(s.t)}">${s.t || ''}${worth(s) > 1 ? ` · за верный ответ +${worth(s)} ★` : ''}</span>`;
      $('score').textContent = stars;
      $('barA').style.width = (i / list.length) * 100 + '%';
      $('sent').innerHTML =
        s
          .map((w, k) => {
            const m = marks[k];
            const q = reveal && w[2] ? `<span class="q">${w[2]}</span>` : '';
            return `<button class="w" data-k="${k}">${q}${w[0]}${m ? line(m) : ''}</button>`;
          })
          .join('') + '<span class="dot">.</span>';
      const ks = lvl == 1 ? ['subj', 'pred'] : ['subj', 'pred', 'attr', 'obj', 'adv'];
      $('tools').innerHTML =
        ks
          .map(
            (k) =>
              `<button class="t ${tool == k ? 'on' : ''}" data-t="${k}">${R[k].n}<span class="s">${line(k)}</span><small>${R[k].q}</small></button>`,
          )
          .join('') +
        `<button class="t ${tool == 'erase' ? 'on' : ''}" data-t="erase">Ластик<span class="s"></span><small>стереть линию</small></button>`;
    }
    let drag = null,
      skip = false;
    const wordAt = (x, y) => {
      const el = document.elementFromPoint(x, y);
      return el && el.closest('#sent .w');
    };
    document.addEventListener('pointerdown', (e) => {
      if (done) return;
      const t = e.target.closest('#tools .t'),
        w = e.target.closest('#sent .w');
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
        drag.g.innerHTML = `<span class="s">${line(drag.k)}</span>${R[drag.k].n}`;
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
      $('msg').className = 'msg';
      $('msg').textContent = '';
      draw();
    };
    document.addEventListener('pointerup', endDrag);
    document.addEventListener('pointercancel', endDrag);
    $('sent').addEventListener('click', (e) => {
      const b = e.target.closest('.w');
      if (!b || done || skip) return;
      const k = +b.dataset.k;
      marks[k] = tool == 'erase' || marks[k] == tool ? '' : tool;
      $('msg').className = 'msg';
      $('msg').textContent = '';
      draw();
    });
    $('tools').addEventListener('click', (e) => {
      const b = e.target.closest('.t');
      if (!b || skip) return;
      tool = b.dataset.t;
      draw();
    });
    function finish(text, win) {
      save(i + 1);
      done = true;
      draw(true);
      list[i].forEach((w, k) => {
        if (w[1]) document.querySelector(`#sent .w[data-k="${k}"]`).classList.add('good');
      });
      $('msg').className = 'msg ok';
      $('msg').textContent = text + (list[i].tip ? ' ' + list[i].tip : '');
      $('check').hidden = true;
      $('show').hidden = true;
      $('clear').hidden = true;
      $('next').hidden = false;
      $('next').focus({ preventScroll: true, focusVisible: false });
    }
    $('check').onclick = () => {
      const s = list[i];
      let bad = -1;
      s.forEach((w, k) => {
        if ((w[1] || '') !== marks[k] && bad < 0) bad = k;
      });
      if (bad < 0) {
        const w = worth(s),
          got = tries == 0 ? w : w > 1 ? 1 : 0;
        stars += got;
        bump();
        finish(
          tries == 0
            ? w > 1
              ? `Ура! Ты разгадал хитрое предложение! +${w} ★`
              : 'Молодец! Всё верно! +1 ★'
            : got
              ? 'Верно! Хорошая работа! +1 ★'
              : 'Верно! Хорошая работа!',
          true,
        );
        return;
      }
      tries++;
      draw();
      const el = document.querySelector(`#sent .w[data-k="${bad}"]`);
      el.classList.add('bad');
      const w = s[bad];
      let h;
      if (!w[1])
        h =
          w[0] == 'и'
            ? 'Союз «и» не член предложения — его не подчёркиваем.'
            : `Слово «${w[0]}» не входит в грамматическую основу — его здесь не подчёркиваем.`;
      else if (w[1] != 'subj' && marks[bad] == 'subj')
        h = `«${w[0]}» — не подлежащее. Подлежащее отвечает на вопрос кто? или что? и стоит в начальной форме, без предлога. ${R[w[1]].h}`;
      else if (!marks[bad]) h = `Слово «${w[0]}» тоже нужно подчеркнуть. ${R[w[1]].h}`;
      else h = `Проверь слово «${w[0]}». Задай к нему вопрос! ${R[w[1]].h}`;
      if (lvl == 1 && w[1] && marks.filter(Boolean).length < 2)
        h = `Найди и подлежащее, и сказуемое. ${R[w[1]].h}`;
      if (tries >= 2 && s.tip) h += ' Подсказка: ' + s.tip;
      $('msg').className = 'msg no';
      $('msg').textContent = 'Почти! ' + h;
    };
    $('show').onclick = () => {
      marks = list[i].map((w) => w[1] || '');
      finish('Вот правильный ответ. Посмотри на вопросы над словами.', false);
    };
    $('clear').onclick = () => {
      marks = marks.map(() => '');
      $('msg').textContent = '';
      $('msg').className = 'msg';
      draw();
    };
    $('next').onclick = () => {
      i++;
      if (i < list.length) {
        load();
        return;
      }
      const mx = list.reduce((a, x) => a + worth(x), 0);
      const cheer =
        stars == mx
          ? 'Ты настоящий знаток!'
          : stars >= mx / 2
            ? 'Отлично получается!'
            : 'Попробуй ещё раз — получится!';
      $('sent').innerHTML =
        `<div class="end" style="width:100%"><div class="big">${stars > 12 ? '★ ' + stars : '★'.repeat(stars) || '☆'}</div><div>Ты получил ${stars} из ${mx} звёзд. ${cheer}</div><div class="rec">Твой рекорд: ${ST.best('A' + lvl, stars)} ★</div></div>`;
      ST.set('A_' + lvl, null);
      $('go').textContent = 'Я понял — играть!';
      $('tools').innerHTML = '';
      $('prog').textContent = 'Игра пройдена!';
      $('barA').style.width = '100%';
      $('msg').textContent = '';
      $('msg').className = 'msg';
      $('next').hidden = true;
      const again = document.createElement('button');
      again.className = 'b';
      again.textContent = 'Играть ещё раз';
      again.onclick = () => {
        again.remove();
        start(lvl);
      };
      $('next').after(again);
      DIPLOMA(lvl == 3 ? 'At' : 'A', stars, mx, again);
      if (lvl != 3) {
        const tr = document.createElement('button');
        tr.className = 'b alt';
        tr.textContent = 'Хитрые предложения ★';
        tr.onclick = () => openSet(3);
        again.after(tr);
      }
    };
    $('rl').innerHTML = Object.keys(R)
      .map(
        (k) =>
          `<div class="r ${k == 'subj' || k == 'pred' ? 'main' : ''}"><b>${R[k].n} — ${R[k].l}</b><span class="s">${line(k)}</span><p>${R[k].h}</p></div>`,
      )
      .join('');
    const EX = [
      ['Маленький', 'attr', 'какой?'],
      ['котёнок', 'subj', 'кто?'],
      ['весело', 'adv', 'как?'],
      ['играет', 'pred', 'что делает?'],
      ['с мячиком', 'obj', 'с чем?'],
    ];
    $('exs').innerHTML =
      EX.map((w) => `<span class="w"><span class="q">${w[2]}</span>${w[0]}${line(w[1])}</span>`).join('') +
      '<span class="dot">.</span>';
    const show = (g) => {
      $('theory').hidden = g;
      $('game').hidden = !g;
      $('sub').textContent = g
        ? 'Перетащи нужный карандаш на слово — или выбери карандаш и нажми на слово.'
        : 'Сначала повторим правило, потом поиграем!';
      scrollTo(0, 0);
    };
    $('go').onclick = () => show(true);
    $('back').onclick = () => show(false);
    function openSet(n) {
      document.querySelectorAll('#game .acts .b:not([id])').forEach((b) => b.remove());
      const sv = ST.get('A_' + n),
        src = n == 3 ? L3 : ALL2;
      const l = sv && Array.isArray(sv.ord) ? sv.ord.map((j) => src[j]) : [];
      ST.set('Aset', n);
      if (l.length && l.every(Boolean) && sv.i < l.length) {
        lvl = n;
        list = l;
        i = sv.i;
        stars = sv.stars | 0;
        $('setN').classList.toggle('on', n != 3);
        $('setT').classList.toggle('on', n == 3);
        load(sv);
      } else start(n);
    }
    $('setN').onclick = () => openSet(2);
    $('setT').onclick = () => openSet(3);
    $('goT').onclick = () => {
      show(true);
      openSet(3);
    };
    openSet(ST.get('Aset') == 3 ? 3 : 2);
  }
});
