// Theory decks: turn each tab's rules into swipeable cards.
BOOT.push(() => {
  {
    // ===== Теория карточками =====
    const $ = (id) => document.getElementById(id);
    function deck(sec, goId, slides) {
      const S = $(sec);
      const dk = document.createElement('div');
      dk.className = 'deck';
      const tr = document.createElement('div');
      tr.className = 'track';
      tr.tabIndex = -1;
      slides.forEach((nodes) => {
        const sl = document.createElement('div');
        sl.className = 'slide';
        nodes.forEach((n) => n && sl.appendChild(n));
        tr.appendChild(sl);
      });
      dk.appendChild(tr);
      const nav = document.createElement('div');
      nav.className = 'dnav';
      nav.innerHTML =
        '<button class="b alt pv">← Назад</button><div class="dots"></div><button class="b nx">Далее →</button>';
      const cnt = document.createElement('div');
      cnt.className = 'cnt';
      const skip = document.createElement('button');
      skip.className = 'skip';
      skip.textContent = 'Пропустить правило — сразу играть';
      nav.querySelector('.dots').after(cnt);
      dk.append(nav, skip);
      const go = $(goId);
      S.innerHTML = '';
      S.appendChild(dk);
      go.hidden = true;
      S.appendChild(go);
      const sls = [...tr.children],
        n = sls.length,
        pv = nav.querySelector('.pv'),
        nx = nav.querySelector('.nx'),
        dots = nav.querySelector('.dots');
      dots.innerHTML = sls.map((_, k) => `<button aria-label="Карточка ${k + 1}"></button>`).join('');
      let cur = 0;
      const fit = () => {
        const sl = sls[cur];
        const h = sl && sl.scrollHeight;
        if (h) tr.style.height = h + 'px';
      };
      const ui = () => {
        [...dots.children].forEach((d, k) => d.classList.toggle('on', k == cur));
        pv.style.visibility = cur ? 'visible' : 'hidden';
        const last = cur == n - 1;
        nx.textContent = last
          ? go.textContent.startsWith('Продолжить')
            ? go.textContent + ' →'
            : 'Играть! →'
          : 'Далее →';
        cnt.textContent = `${cur + 1} / ${n}`;
        skip.style.display = last ? 'none' : 'block';
        fit();
      };
      const to = (k, smooth = true) => {
        k = Math.max(0, Math.min(n - 1, k));
        tr.scrollTo({ left: k * tr.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
        cur = k;
        ui();
      };
      let raf = 0;
      tr.addEventListener('scroll', () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const k = Math.max(0, Math.min(n - 1, Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth))));
          if (k != cur) {
            cur = k;
            ui();
          }
        });
      });
      pv.onclick = () => to(cur - 1);
      nx.onclick = () => {
        if (cur == n - 1) go.click();
        else to(cur + 1);
      };
      dots.onclick = (e) => {
        const b = e.target.closest('button');
        if (b) to([...dots.children].indexOf(b));
      };
      skip.onclick = () => go.click();
      new ResizeObserver(fit).observe(tr);
      sls.forEach((sl) =>
        new ResizeObserver(() => {
          if (sl === sls[cur]) fit();
        }).observe(sl),
      );
      document.addEventListener('keydown', (e) => {
        if (S.offsetParent === null || e.target.closest('input,textarea')) return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          to(cur + 1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          to(cur - 1);
        }
      });
      ui();
      return {
        reset: () => {
          requestAnimationFrame(() => to(0, false));
        },
        ui,
      };
    }
    const pick = (sec, sel) => [...$(sec).querySelectorAll(sel)];
    document.querySelectorAll('.ms').forEach((m) => {
      m.innerHTML = m.dataset.s
        .split('|')
        .map((t) => {
          const [w, k, q] = t.split(':');
          return `<span class="w">${q ? `<span class="q">${q}</span>` : ''}${w}${k ? `<span class="ln ${k}"></span>` : ''}</span>`;
        })
        .join('');
      const ws = m.querySelectorAll('.w'),
        lw = ws[ws.length - 1];
      lw.insertAdjacentHTML('beforeend', '<span class="pn">.</span>');
    });
    // --- A
    {
      const H = pick('theory', ':scope>h2'),
        P = pick('theory', ':scope>p')[0],
        EX = pick('theory', ':scope>.ex')[0];
      const steps = pick('theory', '.steps li'),
        tricky = pick('theory', ':scope>.rl:not(#rl) .r'),
        rl = $('rl'),
        goT = $('goT');
      const ol = (items, start) => {
        const o = document.createElement('ol');
        o.className = 'steps';
        o.style.counterReset = 's ' + start;
        items.forEach((i) => o.appendChild(i));
        return o;
      };
      const grid = (items) => {
        const g = document.createElement('div');
        g.className = 'rl';
        items.forEach((i) => g.appendChild(i));
        return g;
      };
      const h = (t) => {
        const e = document.createElement('h2');
        e.textContent = t;
        return e;
      };
      const tw = document.createElement('div');
      tw.className = 'acts extra';
      tw.appendChild(goT);
      goT.classList.remove('go');
      const d = deck('theory', 'go', [
        [H[0], P, EX],
        [h('Как найти? (1)'), ol(steps.slice(0, 2), 0)],
        [h('Как найти? (2)'), ol(steps.slice(2), 2)],
        [H[3], rl],
        [h('Хитрые случаи ★ (1)'), grid(tricky.slice(0, 2))],
        [h('Хитрые случаи ★ (2)'), grid(tricky.slice(2, 4))],
        [h('Хитрые случаи ★ (3)'), grid(tricky.slice(4)), tw],
      ]);
      $('back').addEventListener('click', d.reset);
      $('go').addEventListener('click', () => {});
      new MutationObserver(d.ui).observe($('go'), { childList: true, characterData: true, subtree: true });
    }
    // --- B
    {
      const H = pick('theoryB', ':scope>h2'),
        P = pick('theoryB', ':scope>p')[0],
        EX = pick('theoryB', ':scope>.ex')[0],
        steps = pick('theoryB', '.steps li');
      const ol = (items, start) => {
        const o = document.createElement('ol');
        o.className = 'steps';
        o.style.counterReset = 's ' + start;
        items.forEach((i) => o.appendChild(i));
        return o;
      };
      const h = (t) => {
        const e = document.createElement('h2');
        e.textContent = t;
        return e;
      };
      const d = deck('theoryB', 'goB', [
        [H[0], P, EX],
        [$('partEnd')],
        [$('partBase')],
        [$('partRoot')],
        [$('partPre')],
        [$('partSuf')],
        [h('Повторим'), $('rlB')],
        [
          H[1],
          (() => {
            const g = document.createElement('div');
            g.className = 'two';
            g.append(ol(steps, 0), $('howBex'));
            return g;
          })(),
        ],
      ]);
      $('backB').addEventListener('click', d.reset);
      new MutationObserver(d.ui).observe($('goB'), { childList: true, characterData: true, subtree: true });
    }
    // --- D
    {
      const H = pick('theoryD', ':scope>h2'),
        P = pick('theoryD', ':scope>p')[0],
        EX = pick('theoryD', ':scope>.paper:not(#combEx)')[0],
        OL = pick('theoryD', ':scope>ol:not(#incD)')[0];
      const d = deck('theoryD', 'goD', [
        [H[0], P, EX],
        [H[1], $('pInc'), $('incD'), $('pIncEnd')],
        [H[2], $('pGoal'), $('goalD')],
        [H[3], $('pInt'), $('intD')],
        [H[4], $('pRasp'), $('raspD')],
        [H[5], $('pComb'), $('combEx')],
        [H[6], OL],
      ]);
      $('backD').addEventListener('click', d.reset);
      new MutationObserver(d.ui).observe($('goD'), { childList: true, characterData: true, subtree: true });
    }
    // --- C
    {
      const H = pick('theoryC', ':scope>h2'),
        P = pick('theoryC', ':scope>p')[0],
        EX = pick('theoryC', ':scope>.ex')[0],
        cards = pick('theoryC', '#rlC .r');
      const grid = (items) => {
        const g = document.createElement('div');
        g.className = 'rl';
        items.forEach((i) => g.appendChild(i));
        return g;
      };
      const h = (t) => {
        const e = document.createElement('h2');
        e.textContent = t;
        return e;
      };
      const d = deck('theoryC', 'goC', [
        [H[0], P, EX],
        [$('posN')],
        [$('posAdj')],
        [$('posV')],
        [$('posPr')],
        [$('posP')],
        [h('Повторим'), grid(cards)],
      ]);
      $('backC').addEventListener('click', d.reset);
      new MutationObserver(d.ui).observe($('goC'), { childList: true, characterData: true, subtree: true });
    }
  }
});
