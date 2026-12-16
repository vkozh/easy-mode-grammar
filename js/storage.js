// Progress storage: localStorage cache + private claude.ai db sync (when available). Defines ST and BOOT.
window.BOOT = [];
(() => {
  const P = 'podch:';
  let MEM = {};
  try {
    MEM = JSON.parse(localStorage.getItem(P + 'all')) || {};
  } catch (e) {}
  let ref = null,
    busy = false,
    again = false,
    tm = 0;
  const local = () => {
    try {
      localStorage.setItem(P + 'all', JSON.stringify(MEM));
    } catch (e) {}
  };
  const push = async () => {
    if (!ref) return;
    if (busy) {
      again = true;
      return;
    }
    busy = true;
    try {
      await ref.set({ json: JSON.stringify(MEM), ts: MEM.ts || 0 });
    } catch (e) {}
    busy = false;
    if (again) {
      again = false;
      push();
    }
  };
  const sched = () => {
    clearTimeout(tm);
    tm = setTimeout(push, 600);
  };
  const copy = (v) => (v == null ? null : JSON.parse(JSON.stringify(v)));
  window.ST = {
    get: (k) => copy(MEM[k]),
    set(k, v) {
      if (v == null) delete MEM[k];
      else MEM[k] = copy(v);
      MEM.ts = Date.now();
      local();
      sched();
    },
    best(k, n) {
      const b = ST.get('best') || {};
      b[k] = Math.max(b[k] || 0, n);
      ST.set('best', b);
      return b[k];
    },
    clear() {
      MEM = { ts: Date.now() };
      local();
      sched();
    },
    async boot() {
      try {
        if (!(window.claude && typeof window.claude.use === 'function')) return;
        const work = (async () => {
          const db = await claude.use('db');
          const u = await claude.use('user');
          if (!db || !u) return null;
          const id = await u.id();
          if (!id) return null;
          const r = db.doc('data/users/' + id + '/progress');
          const snap = await r.get();
          return { r, d: snap.exists ? snap.data() : null };
        })();
        const apply = (o) => {
          if (!o) return;
          ref = o.r;
          let rts = 0;
          if (o.d && typeof o.d.json === 'string') {
            try {
              const rd = JSON.parse(o.d.json);
              rts = rd.ts || 0;
              if (rts > (MEM.ts || 0)) {
                MEM = rd;
                local();
                return;
              }
            } catch (e) {}
          }
          if ((MEM.ts || 0) > rts) sched();
        };
        const res = await Promise.race([
          work.catch(() => null),
          new Promise((r) => setTimeout(() => r('slow'), 4000)),
        ]);
        if (res === 'slow') {
          work.then(apply).catch(() => {});
          return;
        }
        apply(res);
      } catch (e) {}
    },
  };
})();
