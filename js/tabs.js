// Tab switching, remembering which tab and view were open, reset.
BOOT.push(() => {
  {
    // ===== Вкладки =====
    const $ = (id) => document.getElementById(id);
    const M = {
      D: {
        back: 'backD',
        go: 'goD',
        th: 'theoryD',
        gm: 'gameD',
        sub: 'Разбери предложение по плану — шаг за шагом.',
      },
      A: {
        back: 'back',
        go: 'go',
        th: 'theory',
        gm: 'game',
        sub: 'Перетащи нужный карандаш на слово — или выбери карандаш и нажми на слово.',
      },
      B: { back: 'backB', go: 'goB', th: 'theoryB', gm: 'gameB', sub: 'Выбери значок и проведи по буквам.' },
      C: {
        back: 'backC',
        go: 'goC',
        th: 'theoryC',
        gm: 'gameC',
        sub: 'Перетащи часть речи на слово — или выбери её и нажми на слово.',
      },
    };
    const view = ST.get('view') || {};
    const keep = () => ST.set('view', view);
    Object.entries(M).forEach(([x, m]) => {
      $(m.go).addEventListener('click', () => {
        view[x] = 'game';
        keep();
      });
      if (x === 'A')
        $('goT').addEventListener('click', () => {
          view.A = 'game';
          keep();
        });
      $(m.back).addEventListener('click', () => {
        view[x] = 'theory';
        keep();
      });
    });
    let first = true;
    const open = (x) => {
      Object.keys(M).forEach((y) => {
        $('mode' + y).hidden = y !== x;
        $('tab' + y).classList.toggle('on', y === x);
      });
      const m = M[x];
      if (!$(m.gm).hidden) {
        // game already open: just come back to it
        $('sub').textContent = m.sub;
        dispatchEvent(new Event('resize'));
      } else if (first || !$(m.th).dataset.ready) {
        // first visit: prepare theory
        $(m.th).dataset.ready = 1;
        $(m.back).click();
      } else {
        $('sub').textContent = 'Сначала повторим правило, потом поиграем!';
        dispatchEvent(new Event('resize'));
      }
      ST.set('tab', x);
    };
    Object.keys(M).forEach(
      (x) =>
        ($('tab' + x).onclick = () => {
          first = false;
          open(x);
        }),
    );
    // restore games that were open before reload
    Object.entries(M).forEach(([x, m]) => {
      if (view[x] === 'game') {
        $('mode' + x).hidden = false;
        $(m.go).click();
        if (x !== 'A') $('mode' + x).hidden = true;
      }
    });
    $('theory').dataset.ready = 1;
    const t = ST.get('tab');
    open(t && M[t] ? t : 'A');
    first = false;
    $('reset').onclick = () => {
      $('resetQ').hidden = false;
      $('reset').hidden = true;
    };
    $('resetNo').onclick = () => {
      $('resetQ').hidden = true;
      $('reset').hidden = false;
    };
    $('resetYes').onclick = () => {
      ST.clear();
      location.reload();
    };
  }
});
