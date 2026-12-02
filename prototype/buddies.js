/* =========================================================
   히스토리아 '역사 친구들' 캐릭터 (독자 디자인)
   사용법: <span data-buddy="guide"></span> 를 HTML에 넣으면 자동으로 그려져요.
   종류: guide(시간 안내인) · gogu(고구려) · baek(백제) · silla(신라) · gaya(가야) · dex(도감) · board(게시판)
   모션: 숨쉬기 · 기울기 · 커서 따라 보기 · 깜빡임 · 표정 변화 · 가끔 깡충 · 올리면 웃음 · 누르면 점프
   data-mood="happy" 를 주면 늘 웃는 얼굴이에요.
   ========================================================= */
(() => {
  if (window.Buddies) return;
  const css = `.hb{display:inline-block;width:48px;height:48px;flex:none;vertical-align:middle;cursor:pointer;-webkit-tap-highlight-color:transparent}
.hb svg{width:100%;height:100%;overflow:visible;display:block}
.hb .hb-arc{fill:none;stroke-linecap:round;stroke-width:4.2}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const SHAPES = {
    // 시간 안내인: 동그란 몸 + 새싹
    guide: { name: '시간 안내인', color: 'var(--brand,#2F4A3E)', body: '<circle cx="60" cy="66" r="44"/>', extra: '<path class="hb-leaf" d="M60 23 C58 14 52 10 44 11 C46 19 52 23 60 23Z" fill="#7fb08f"/><path class="hb-leaf" d="M60 23 C62 13 69 8 78 9 C76 18 69 23 60 23Z" fill="#9cc7a6"/>', eyes: [47, 64, 73, 64] },
    // 고구려: 투구 볏이 솟은 몸
    gogu: { name: '고구려', color: 'var(--goguryeo,#d9534f)', body: '<path d="M18 54 Q18 30 44 26 L60 10 L76 26 Q102 30 102 54 L102 88 Q102 108 82 108 L38 108 Q18 108 18 88 Z"/>', eyes: [47, 66, 73, 66] },
    // 백제: 둥근 지붕 + 꼭지
    baek: { name: '백제', color: 'var(--baekje,#4f8fd6)', body: '<path d="M16 98 Q16 34 60 26 Q104 34 104 98 Q104 108 94 108 L26 108 Q16 108 16 98 Z"/><circle cx="60" cy="22" r="10"/>', eyes: [47, 72, 73, 72] },
    // 신라: 솟은 세 봉우리
    silla: { name: '신라', color: 'var(--silla,#f2b705)', body: '<rect x="16" y="44" width="88" height="64" rx="24"/><rect x="24" y="22" width="18" height="44" rx="9"/><rect x="51" y="12" width="18" height="50" rx="9"/><rect x="78" y="22" width="18" height="44" rx="9"/>', eyes: [46, 78, 74, 78] },
    // 가야: 넓은 사다리꼴
    gaya: { name: '가야', color: 'var(--gaya,#4caf7a)', body: '<path d="M12 42 Q12 30 25 30 L95 30 Q108 30 108 42 L99 96 Q97 108 84 108 L36 108 Q23 108 21 96 Z"/><rect x="44" y="20" width="32" height="16" rx="8"/>', eyes: [47, 68, 73, 68] },
    // 도감: 펼친 책 모양
    dex: { name: '도감', color: 'var(--accent,#B8733D)', body: '<path d="M14 34 Q14 22 27 23 Q46 25 60 34 Q74 25 93 23 Q106 22 106 34 L106 92 Q106 104 93 104 Q74 104 60 110 Q46 104 27 104 Q14 104 14 92 Z"/>', eyes: [44, 64, 76, 64] },
    // 게시판: 말풍선
    board: { name: '게시판', color: 'var(--war,#8b5cf6)', body: '<ellipse cx="62" cy="58" rx="48" ry="40"/><path d="M28 84 L16 110 L50 94 Z"/>', eyes: [49, 58, 75, 58] },
  };
  const EXPR = { pill: { w: 8.5, h: 17 }, dot: { w: 10.5, h: 10.5 }, wide: { w: 11, h: 20 } };
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]cap=1/.test(location.search);
  const list = [];
  let mouse = { x: innerWidth / 2, y: innerHeight / 3, t: 0 };
  let uid = 0;
  const R = Math.random;

  function mount(el) {
    if (el.__hb) return;
    const k = el.dataset.buddy, S = SHAPES[k]; if (!S) return;
    const id = 'hb' + (uid++);
    el.classList.add('hb');
    if (!el.hasAttribute('role')) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', S.name + ' 친구'); }
    el.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs><clipPath id="${id}c">${S.body}</clipPath></defs>
      <g class="hb-mv"><g class="hb-bd" style="color:${S.color}">
        ${S.extra || ''}<g fill="currentColor">${S.body}</g>
        <g clip-path="url(#${id}c)">
          <ellipse class="hb-ck0" fill="#ff8fa3" rx="6" ry="3.6" opacity="0"/><ellipse class="hb-ck1" fill="#ff8fa3" rx="6" ry="3.6" opacity="0"/>
          <rect class="hb-e0" fill="#fff"/><rect class="hb-e1" fill="#fff"/>
          <path class="hb-arc hb-h0" stroke="#fff" opacity="0"/><path class="hb-arc hb-h1" stroke="#fff" opacity="0"/>
        </g>
      </g></g></svg>`;
    const q = (s) => el.querySelector(s);
    const b = {
      el, S, mv: q('.hb-mv'), bd: q('.hb-bd'),
      e: [q('.hb-e0'), q('.hb-e1')], h: [q('.hb-h0'), q('.hb-h1')], ck: [q('.hb-ck0'), q('.hb-ck1')],
      phase: R() * Math.PI * 2, speed: .9 + R() * .5,
      lx: 0, ly: 0, tilt: 0, vt: 0, ttilt: (R() - .5) * 8, nextPose: 0,
      sq: 1, vs: 0, hop: 0, vh: 0,
      ew: EXPR.pill.w, eh: EXPR.pill.h, expr: R() < .5 ? 'pill' : 'dot', nextExpr: 0, happy: el.dataset.mood === 'happy' ? 1 : 0,
      blinkAt: performance.now() + 1500 + R() * 3000, blinkStart: 0, blinkTwice: 0,
      nextIdle: performance.now() + 1200 + R() * 2500, idleLook: null, hover: false, surprise: 0,
      nextHop: performance.now() + 4000 + R() * 8000,
    };
    el.__hb = b;
    el.addEventListener('mouseenter', () => { b.hover = true; b.vh += 1.6; b.vs -= .07; });
    el.addEventListener('mouseleave', () => { b.hover = false; });
    el.addEventListener('click', () => { jump(b, 1); });
    list.push(b);
    // 모션 줄이기·캡처 모드: 한 번만 그려요 (화면 밖에 있어도 눈이 보이게)
    if (REDUCED) draw(b, performance.now(), true, 1, true);
  }
  function jump(b, s = 1) { b.vh += 3.6 * s; b.vs += .16 * s; b.vt += (R() < .5 ? -1 : 1) * 9 * s; b.surprise = performance.now() + 380; }

  function spring(x, v, target, k, d, dt) { const a = (target - x) * k - v * d; v += a * dt; x += v * dt; return [x, v]; }

  function draw(b, now, still, dt = 1, force = false) {
    const rect = b.el.getBoundingClientRect();
    if (!force && (!rect.width || rect.bottom < -60 || rect.top > innerHeight + 60)) return;
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    // 1) 보는 방향: 커서를 따라 보다가, 커서가 멈추면 가끔 다른 데를 봐요
    const dx = mouse.x - cx, dy = mouse.y - cy;
    if (still) { if (now > b.nextIdle) { b.idleLook = R() < .35 ? null : { x: (R() - .5) * 2, y: (R() - .5) * 1.4 }; b.nextIdle = now + 900 + R() * 2200; } } else b.idleLook = null;
    let tx, ty;
    if (b.idleLook && still) { tx = b.idleLook.x * 9; ty = b.idleLook.y * 6; }
    else { const d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 320); tx = dx / d * 9 * m; ty = dy / d * 6.5 * m; }
    b.lx += (tx - b.lx) * .14 * dt; b.ly += (ty - b.ly) * .14 * dt;
    // 2) 기울기
    if (now > b.nextPose) { b.ttilt = (R() - .5) * 14; b.nextPose = now + 1600 + R() * 2600; if (R() < .4) b.vs += .05; }
    [b.tilt, b.vt] = spring(b.tilt, b.vt, b.ttilt + b.lx * .55, .045, .32, dt);
    // 3) 가끔 혼자 깡충
    if (now > b.nextHop) { b.vh += 1.4 + R(); b.vs += .06; b.nextHop = now + 5000 + R() * 9000; }
    [b.hop, b.vh] = spring(b.hop, b.vh, 0, .09, .28, dt);
    [b.sq, b.vs] = spring(b.sq, b.vs, 1, .16, .34, dt);
    // 4) 표정
    if (now > b.nextExpr) { b.expr = R() < .55 ? 'pill' : 'dot'; b.nextExpr = now + 2200 + R() * 3800; }
    const surprised = now < b.surprise;
    const want = surprised ? EXPR.wide : EXPR[b.expr];
    b.ew += (want.w - b.ew) * .2 * dt; b.eh += (want.h - b.eh) * .2 * dt;
    const fixed = b.el.dataset.mood === 'happy';
    b.happy += (((b.hover || fixed) && !surprised ? 1 : 0) - b.happy) * .18 * dt;
    // 5) 깜빡임
    if (now > b.blinkAt) { b.blinkStart = now; b.blinkAt = now + 2400 + R() * 3600; if (R() < .25) b.blinkTwice = now + 260; }
    if (b.blinkTwice && now > b.blinkTwice) { b.blinkStart = now; b.blinkTwice = 0; }
    const bt = b.blinkStart ? (now - b.blinkStart) / 150 : 9;
    const blink = bt < 1 ? Math.sin(bt * Math.PI) : 0;
    // 숨쉬기
    const breath = REDUCED ? 0 : Math.sin(now / 1000 * b.speed * 2 + b.phase);
    const bob = breath * 2.2 - b.hop * 6;
    const sy = b.sq * (1 + breath * .012), sx = 1 / Math.sqrt(sy);
    b.mv.setAttribute('transform', `translate(0 ${bob.toFixed(2)})`);
    b.bd.setAttribute('transform', `rotate(${b.tilt.toFixed(2)} 60 108) translate(60 108) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(-60 -108)`);
    // 눈·볼
    const [ax, ay, bx, by] = b.S.eyes;
    const ew = b.ew, eh = Math.max(2.2, b.eh * (1 - blink * .88) * (1 - b.happy * .85));
    [[ax, ay], [bx, by]].forEach(([x, y], i) => {
      const px = x + b.lx, py = y + b.ly;
      const E = b.e[i];
      E.setAttribute('x', (px - ew / 2).toFixed(2)); E.setAttribute('y', (py - eh / 2).toFixed(2));
      E.setAttribute('width', ew.toFixed(2)); E.setAttribute('height', eh.toFixed(2)); E.setAttribute('rx', (Math.min(ew, eh) / 2).toFixed(2));
      E.setAttribute('opacity', (1 - b.happy).toFixed(2));
      const H = b.h[i];
      H.setAttribute('d', `M${(px - 5.5).toFixed(1)} ${(py + 2.5).toFixed(1)} Q${px.toFixed(1)} ${(py - 5.5).toFixed(1)} ${(px + 5.5).toFixed(1)} ${(py + 2.5).toFixed(1)}`);
      H.setAttribute('opacity', b.happy.toFixed(2));
      const C = b.ck[i];
      C.setAttribute('cx', (px + (i ? 7 : -7)).toFixed(1)); C.setAttribute('cy', (py + 12).toFixed(1));
      C.setAttribute('opacity', (b.happy * .75).toFixed(2));
    });
  }

  let last = 0;
  function tick(now) {
    const dt = Math.min(.033, (now - (last || now)) / 1000) * 60; last = now;
    const still = now - mouse.t > 2200;
    for (let i = list.length - 1; i >= 0; i--) {
      const b = list[i];
      if (!b.el.isConnected) { list.splice(i, 1); continue; }
      draw(b, now, still, dt);
    }
    requestAnimationFrame(tick);
  }

  const scan = (root = document) => { if (root.querySelectorAll) root.querySelectorAll('[data-buddy]').forEach(mount); };
  addEventListener('mousemove', (e) => { mouse = { x: e.clientX, y: e.clientY, t: performance.now() }; }, { passive: true });
  addEventListener('touchstart', (e) => { const t = e.touches[0]; mouse = { x: t.clientX, y: t.clientY, t: performance.now() }; }, { passive: true });
  new MutationObserver((ms) => { for (const m of ms) m.addedNodes.forEach((n) => { if (n.nodeType !== 1) return; if (n.dataset && n.dataset.buddy) mount(n); scan(n); }); })
    .observe(document.documentElement, { childList: true, subtree: true });
  const start = () => { scan(); if (!REDUCED) requestAnimationFrame(tick); };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', start) : start();

  window.Buddies = {
    SHAPES,
    /* 한 요소(또는 그 안의 모든 친구)를 깡충 뛰게 해요. 여러 명이면 차례로 뛰어요 */
    cheer(target, gap = 90) {
      const els = !target ? [] : target.__hb ? [target] : [...target.querySelectorAll('[data-buddy]')];
      els.forEach((el, i) => setTimeout(() => { if (el.__hb) { el.__hb.vh += 2.2; el.__hb.vs += .12; } }, i * gap));
    },
    jump(el) { if (el && el.__hb) jump(el.__hb); },
    /* <span data-buddy> 태그 문자열을 만들어 줘요 */
    tag: (k, cls = '', attrs = '') => `<span data-buddy="${k}" class="${cls}" ${attrs}></span>`,
  };
})();
