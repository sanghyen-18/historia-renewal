/* Historia 스토리보드용 프로토타입 — 화면 33개. 주소: index.html#화면코드  (예: #L-04)
   ?cap=1 을 붙이면 애니메이션을 마지막 상태로 고정(캡처용) */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = 'assets/img/';
const CAP = /[?&]cap=1/.test(location.search);
if (CAP) document.documentElement.classList.add('cap');
const wait = (ms) => new Promise((r) => setTimeout(r, CAP ? 0 : ms));

/* ---------- 공통 조각 ---------- */
const NAV = [['learn', '학습공간', 'L-01'], ['map', '땅따먹기', 'M-01'], ['board', '보드게임', 'B-01'], ['feed', '게시판', 'P-01'], ['dex', '도감', 'D-01']];
const header = (on) => `
<header class="hd">
  <a class="logo" href="#H-02"><img src="${IMG}logo.png" alt="Historia"></a>
  <nav>${NAV.map(([k, t, h]) => `<a href="#${h}" class="${k === on ? 'on' : ''}">${t}</a>`).join('')}</nav>
  <div class="right">
    <div class="prog">전체 진행률 <span class="bar"><i style="width:83%"></i></span><b>83%</b></div>
    <div class="me"><img src="${IMG}av_face.jpg" alt="">하늘</div>
    <a class="mode" href="../index.html">로그아웃</a>
  </div>
</header>`;
const theader = (on) => `
<header class="hd teacher">
  <a class="logo" href="#T-01"><img src="${IMG}logo.png" alt="Historia" style="display:inline;height:26px"><span class="tbadge">교사용</span></a>
  <nav>${[['dash', '학습 통계', 'T-01'], ['stu', '학생별 현황', 'T-02'], ['fb', '자기성찰 피드백', 'T-03'], ['b', '게시판 관리', 'P-01']].map(([k, t, h]) => `<a href="#${h}" class="${k === on ? 'on' : ''}">${t}</a>`).join('')}</nav>
  <div class="right"><span>3학년 2반 · 24명</span><a class="mode" href="../index.html">로그아웃</a><div class="me"><img src="${IMG}teacher-face.jpg" alt="" style="border-color:var(--ink)">김 선생님</div></div>
</header>`;
const gheader = () => `<header class="hd lg-hd"><a class="logo" href="../index.html"><img src="${IMG}logo.png" alt="Historia"></a><nav></nav><div class="right"><a class="mode" href="#H-00">로그인</a></div></header>`;
const fab = () => `<button class="fab" onclick="location.hash='C-01'"><span data-buddy="guide" data-mood="happy"></span>AI 챗봇에게 물어보기</button>`;
/* 역사 친구들 (buddies.js) */
const bud = (k, cls = '', attrs = '') => `<span data-buddy="${k}" class="${cls}" ${attrs}></span>`;
const ttl = (k, h1, sub = '', cls = 'a-up') => `<div class="ttl ${cls}">${bud(k)}<div class="tx"><h1 class="h1">${h1}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}</div></div>`;
/* 아이콘: 이모지 대신 쓰는 단순한 선 아이콘 (한 세트로 통일) */
const ICONS = {
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  chat: '<path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4 3v-3H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/>',
  home: '<path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z"/>',
  user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  unlock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 6.8-1.2"/>',
  book: '<path d="M4 5.5c2.5-1 5.5-1 8 .5 2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z"/><path d="M12 6v13.5"/>',
  camera: '<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.5-2h5L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="12.5" r="3.2"/>',
  alert: '<path d="M12 4.5l8.5 15h-17z"/><path d="M12 10v4M12 17h.01"/>',
  bulb: '<path d="M9.5 20h5M12 4a5.5 5.5 0 0 0-3.2 10c.5.4.7.9.7 1.5v.5h5v-.5c0-.6.2-1.1.7-1.5A5.5 5.5 0 0 0 12 4z"/>',
  mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5v3"/>',
  coin: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/>',
  help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.4M12 16.8h.01"/>',
  toll: '<rect x="3.5" y="6.5" width="17" height="11" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5h.01M17.5 14.5h.01"/>',
  flag: '<path d="M5.5 21V4.5M5.5 5h11l-2 3.5 2 3.5h-11"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  timer: '<circle cx="12" cy="13" r="7.5"/><path d="M12 13V9.5M10 3h4"/>',
  trophy: '<path d="M7.5 4.5h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6.5H5a2.5 2.5 0 0 0 2.6 3.5M16.5 6.5H19a2.5 2.5 0 0 1-2.6 3.5M12 14v3.5M8.5 20h7"/>',
  flame: '<path d="M12 21c3.6 0 6-2.4 6-5.8 0-3.7-2.8-5.6-3.6-9.7-1.9 1.3-3 3.2-3 5.2-1-.6-1.6-1.6-1.8-2.7C7.4 9.7 6 12.1 6 15.2 6 18.6 8.4 21 12 21z"/>',
  sparkle: '<path d="M11 3.5l1.9 5.1 5.1 1.9-5.1 1.9-1.9 5.1-1.9-5.1L4 10.5l5.1-1.9z"/><path d="M18.5 15.5v5M16 18h5"/>',
  grad: '<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2v-4M21.5 9.5v5"/>',
  film: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M3.5 9.5h17M8 5.5l-1.5 4M13 5.5l-1.5 4M18 5.5l-1.5 4"/>',
  branch: '<path d="M4 7h3.5c4.5 0 4.5 10 9 10H20M4 17h3.5c1.6 0 2.6-1.3 3.4-3M14.1 10c.8-1.7 1.8-3 3.4-3H20M17.5 4.5 20 7l-2.5 2.5M17.5 14.5 20 17l-2.5 2.5"/>',
  map: '<path d="M3.5 6.5l5-2 7 2.5 5-2v13l-5 2-7-2.5-5 2z"/><path d="M8.5 4.5v13M15.5 7v13"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><path d="M8.5 8.5h.01M12 12h.01M15.5 15.5h.01" stroke-width="2.6"/>',
  crown: '<path d="M4 8l4 3.5L12 5l4 6.5L20 8l-1.5 10h-13z"/>',
  sword: '<path d="M19.5 4.5 9 15M19.5 4.5h-4M19.5 4.5v4M7 13l4 4M7.8 16.2 4.5 19.5"/>',
  gate: '<path d="M3.5 10.5Q12 6 20.5 10.5M5 10v9.5h14V10M10 19.5v-4a2 2 0 0 1 4 0v4M8 8.2 12 4l4 4.2"/>',
  laugh: '<circle cx="12" cy="12" r="8.5"/><path d="M8 13.5h8a4 4 0 0 1-8 0zM8.5 9.5l1.5 1M15.5 9.5l-1.5 1"/>',
  smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4.2 4.2 0 0 0 7 0M9 9.8h.01M15 9.8h.01" />',
  grin: '<circle cx="12" cy="12" r="8.5"/><path d="M8 13h8a4 4 0 0 1-8 0zM9 9.8h.01M15 9.8h.01"/>',
  wink: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4.2 4.2 0 0 0 7 0M9 9.8h.01M13.8 9.8h2.4"/>',
  wow: '<circle cx="12" cy="12" r="8.5"/><path d="M9 9.8h.01M15 9.8h.01"/><circle cx="12" cy="15" r="1.8"/>',
  ban: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
  glasses: '<circle cx="7" cy="14" r="3.5"/><circle cx="17" cy="14" r="3.5"/><path d="M10.5 14h3M3.5 13 5 8.5M20.5 13 19 8.5"/>',
  bow: '<path d="M12 12 4.5 7.5v9zM12 12l7.5-4.5v9z"/><circle cx="12" cy="12" r="1.6"/>',
  hat: '<path d="M5 15.5a7 7 0 0 1 14 0zM19 15.5h2.5M12 8.5V7"/>',
  bag: '<rect x="5.5" y="7" width="13" height="13.5" rx="3"/><path d="M9.5 7V5.5a2.5 2.5 0 0 1 5 0V7M8.5 14h7v6.5h-7z"/>',
  hourglass: '<path d="M6.5 3.5h11M6.5 20.5h11M7.5 3.5c0 4 4.5 5.5 4.5 8.5s-4.5 4.5-4.5 8.5M16.5 3.5c0 4-4.5 5.5-4.5 8.5s4.5 4.5 4.5 8.5"/>',
  peace: '<path d="M9 13V5.5a1.2 1.2 0 0 1 2.4 0V12M11.4 12l1.8-6.5a1.2 1.2 0 0 1 2.3.6L13.8 13M9 13c-1-.6-2.5-.3-2.5 1.2 0 3.6 2.4 6.3 5.5 6.3 3 0 5-2.3 5-5.3v-2.4"/>',
  cheer: '<circle cx="12" cy="6" r="2.2"/><path d="M5 4.5l4 6h6l4-6M9 10.5v4l-1.5 6M15 10.5v4l1.5 6"/>',
  salute: '<circle cx="11" cy="6.5" r="2.3"/><path d="M8 20.5v-6.5a3 3 0 0 1 6 0v6.5M14 12l3.5-5.5-2.5-1"/>',
  igheart: '<path d="M12 20C12 20 3 14.6 3 8.8 3 6.1 5.1 4 7.7 4c1.8 0 3.4 1 4.3 2.5C12.9 5 14.5 4 16.3 4 18.9 4 21 6.1 21 8.8 21 14.6 12 20 12 20z"/>',
  igchat: '<path d="M4.2 4h15.6c.7 0 1.2.5 1.2 1.2v10.6c0 .7-.5 1.2-1.2 1.2H11l-4 3v-3H4.2C3.5 17 3 16.5 3 15.8V5.2C3 4.5 3.5 4 4.2 4z"/>',
  igsend: '<path d="M21 4 10.6 13.4M21 4l-5.8 16-4.6-6.6L3 9.6z"/>',
  igbm: '<path d="M6.5 4h11v16L12 15.6 6.5 20z"/>',
  send: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>',
  bookmark: '<path d="M6.5 3.5h11v17L12 16l-5.5 4.5z"/>',
  more: '<circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/>',
  plussq: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M12 8v8M8 12h8"/>',
  hash: '<path d="M9.5 4 7.5 20M16.5 4l-2 16M4.5 9h15M3.5 15h15"/>',
  chevr: '<path d="M10 6l6 6-6 6"/>',
  chevl: '<path d="M14 6l-6 6 6 6"/>',
};
const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const say = (k, who, t) => `<div class="say2">${bud(k)}<div class="bb"><small>${who}</small>${t}</div></div>`;
const ph = (name, cls = '') => `<div class="ph-person ${cls}"><span class="lb">${name} 일러스트 자리</span><svg viewBox="0 0 120 120"><path fill="#9c8656" d="M60 18l7 10 9-8 2 12H42l2-12 9 8z"/><circle cx="60" cy="48" r="16" fill="#9c8656"/><path fill="#9c8656" d="M22 120c2-28 18-44 38-44s36 16 38 44z"/></svg></div>`;
const guideAv = `${IMG}guide-face.jpg`;
/* ---------- 아바타 (0차시에 만든 캐릭터) ---------- */

let HQ = new URLSearchParams(location.search);
const qp = (k) => HQ.get(k);

/* ---------- 지도 ---------- */
const GATES = ['황산벌', '사비', '기벌포'];
function mapSVG({ gates = GATES, own = 'all', fillAnim = [], labels = true, vb = '430 330 1080 780', allOwn = false } = {}) {
  const M = window.MAP;
  const rs = M.regions.map((r) => {
    const isGate = gates.includes(r.name) && !allOwn;
    const cls = ['rg', isGate ? 'gate keep-blink' : 'own', fillAnim.includes(r.name) ? 'fill' : ''].join(' ');
    return `<path class="${cls}" data-n="${r.name}" d="${r.d}"/>`;
  }).join('');
  const show = ['평양', '국내성', '한성', '경주', '매소성', '관산성', '고령', '김해', '요동성', '하슬라', '영산강', '완산', '국원성'];
  const lb = labels ? M.regions.filter((r) => show.includes(r.name) && !GATES.includes(r.name)).map((r) => `<circle cx="${r.cx}" cy="${r.cy}" r="3.5" fill="#6b5200" opacity=".55"/><text class="mlbl" x="${r.cx + 7}" y="${r.cy + 4}">${r.name}</text>`).join('') : '';
  const gs = allOwn ? '' : M.regions.filter((r) => gates.includes(r.name)).map((r) => {
    const off = { '사비': [-62, -14], '황산벌': [16, 6], '기벌포': [-70, 24] }[r.name];
    return `<g class="gstar" data-gate="${r.name}" onclick="location.hash='${{ '황산벌': 'M-02', '사비': 'M-03', '기벌포': 'M-04' }[r.name]}'">
      <circle class="halo" cx="${r.cx}" cy="${r.cy}" r="9"/><circle cx="${r.cx}" cy="${r.cy}" r="9" fill="#fff" stroke="#d79b00" stroke-width="2.5"/>
      <text x="${r.cx}" y="${r.cy + 4.5}" text-anchor="middle" font-size="12" fill="#d79b00" font-weight="900">★</text>
      <text class="mlbl" x="${r.cx + off[0]}" y="${r.cy + off[1]}" style="font-size:14px;fill:#8a6500">${r.name}</text></g>`;
  }).join('');
  const sea = Object.entries(M.labels).filter(([k]) => k === '황해' || k === '동해').map(([k, [x, y]]) => `<text class="sea" x="${x}" y="${y}" text-anchor="middle">${k}</text>`).join('');
  return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice"><rect x="0" y="0" width="${M.w}" height="${M.h}" fill="#e6edf3"/><path class="ctx" d="${M.context}"/>${sea}${rs}${lb}${gs}</svg>`;
}
const ph3 = (i, st = '') => `<i style="background-image:url(${IMG}${i === 0 ? 'av_face' : 'cut' + (i % 3 + 1)}.jpg);${st}"></i>`;
const mapPanel = (extra = {}) => {
  const n = extra.n ?? 21, cuts = extra.cuts ?? 5;
  const cutImgs = ['cut1', 'cut2', 'cut3', 'cut1', 'cut2', 'cut3'];
  return `<aside class="panel">
    <div class="pcard sel a-up"><div class="lb">선택한 나라</div><div class="big" style="display:flex;align-items:center;gap:10px">${bud('silla')}신라</div><div class="lb" style="margin-top:4px">1차시에 경주에서 출발했어요</div></div>
    <div class="pcard a-up d1"><div class="lb">정복한 지역</div><div class="big">${n} <small>/ 24</small></div><div class="pbar"><i style="width:${n / 24 * 100}%"></i></div><div class="lb" style="margin-top:8px;display:flex;gap:12px"><span>● 정복</span><span>○ 미정복</span><span style="color:#8a6500">★ 통일 관문</span></div></div>
    <div class="pcard a-up d2"><div class="grid2"><div><div class="lb">정답률(첫 시도)</div><div class="big" style="font-size:24px">85%</div></div><div><div class="lb">학급 순위 ${ic('lock')}</div><div class="big" style="font-size:24px">3위 <small style="font-size:14px">/ 24명</small></div></div></div><div class="lb" style="margin-top:6px">순위는 나만 볼 수 있어요 · 상위 5명만 공개</div></div>
    <div class="pcard a-up d3"><div style="display:flex;justify-content:space-between" class="lb"><span>모은 인생네컷</span><b style="color:var(--ink)">${cuts} / 6</b></div>
      <div class="cuts">${cutImgs.map((c, i) => i < cuts ? `<div style="background-image:url(${IMG}${c}.jpg)"></div>` : `<div class="empty">통일 관문을<br>정복하면<br>열려요</div>`).join('')}</div></div>
  </aside>`;
};

/* ---------- 화면들 ---------- */
const S = {};

/* 00 로그인 (2026-12 추가) — 프로토타입이라 실제 인증은 하지 않고, 누르면 다음 화면으로 넘어가요 */
S['H-00'] = {
  html: () => {
    const t = qp('role') === 't';
    const ne = '<svg class="ne" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5"/></svg>';
    return `<header class="hd lg-hd"><a class="logo" href="../index.html"><img src="${IMG}logo.png" alt="Historia"></a><nav></nav><div class="right"><a class="homel" href="../index.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11 12 3.8l8.5 7.2"/><path d="M5.8 9.2V20h12.4V9.2"/><path d="M10 20v-5.2h4V20"/></svg>처음 화면으로</a></div></header>
  <div class="lg2">
    <div class="lg2-crew a-up" id="lgCrew">${['gogu', 'baek', 'guide', 'silla', 'gaya'].map((k) => bud(k)).join('')}</div>
    <h1 class="lg2-h a-up d1">${t ? '선생님, 히스토리아에<br>로그인하세요' : '히스토리아에 로그인하세요'}</h1>
    <div class="lg2-role a-up d1" role="tablist"><a class="${t ? '' : 'on'}" href="#H-00" role="tab">학생</a><a class="${t ? 'on' : ''}" href="#H-00?role=t" role="tab">교사</a></div>
    <form id="lgForm" class="lg2-form a-up d2" autocomplete="off">
      <div class="lg2-box" id="lgBox">
        <label class="lg2-f"><input id="lgId" placeholder=" "><span>${t ? '교사 아이디' : '학번 또는 아이디'}</span></label>
        <label class="lg2-f pw"><input id="lgPw" type="password" placeholder=" " tabindex="-1"><span>비밀번호</span></label>
        <button class="lg2-go" type="submit" aria-label="로그인"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 7l5 5-5 5"/></svg></button>
      </div>
      <label class="lg2-keep"><input type="checkbox"> 로그인 상태 유지</label>
    </form>
    <div class="lg2-links a-up d3">
      <a href="#H-00${t ? '?role=t' : ''}">비밀번호를 잊으셨나요? ${ne}</a>
      ${t ? `<p>학급 코드가 있나요? <a href="#T-01">학급 코드로 들어가기 ${ne}</a></p>` : `<p>처음이에요? <a href="#A-01">0차시 아바타 만들기 ${ne}</a></p>`}
    </div>
    <div class="lg2-note a-up d4">${say('guide', '시간 안내인', '시간여행을 시작해볼까~?')}</div>
  </div>`;
  },
  init() {
    const t = qp('role') === 't';
    const box = $('#lgBox');
    $('#lgForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!box.classList.contains('step2')) { box.classList.add('step2'); $('#lgPw').tabIndex = 0; setTimeout(() => $('#lgPw').focus(), CAP ? 0 : 260); return; }
      if (window.Buddies) Buddies.cheer($('#lgCrew'), 70);
      setTimeout(() => { location.hash = t ? 'T-01' : 'H-02'; }, CAP ? 0 : 650);
    });
    const shy = (on) => $$('#lgCrew [data-buddy]').forEach((el) => { el.dataset.mood = on ? 'happy' : ''; });
    $('#lgPw').addEventListener('focus', () => shy(true));
    $('#lgPw').addEventListener('blur', () => shy(false));
    $('#lgId').addEventListener('input', () => { const els = $$('#lgCrew [data-buddy]'); if (window.Buddies && Math.random() < .35) Buddies.cheer(els[Math.floor(Math.random() * els.length)]); });
    if (qp('step') === '2') box.classList.add('step2');
  }
};

/* 01 홈 — 역사 친구들 (2026-12 개편) */
const HM_FEATS = [
  ['L-01', '대화형 스토리', 'silla', '인물과 대화하며 선택지를 골라요. 실제 역사와 다른 선택을 하면 시간 안내인이 다시 알려 줘요.',
    `<div class="hm-img"><img src="${IMG}palace.jpg" alt=""></div><div class="hm-lb">648년 · 김춘추</div><div class="hm-ch"><div class="on"><em>1</em>당으로 건너가 동맹을 맺는다</div><div><em>2</em>다른 나라의 도움 없이 혼자 싸운다</div></div>`],
  ['M-01', '땅따먹기', 'gogu', '퀴즈를 맞힐 때마다 내 나라의 땅이 넓어져요. 통일 관문을 정복하면 인생네컷도 받아요.',
    `<div class="hm-lb">내 나라 · 신라</div><div class="hm-kv"><span>정복한 지역</span><b>21 / 24</b></div><div class="hm-bar"><i style="--w:87%"></i></div><div class="hm-kv"><span>정답률(첫 시도)</span><b>85%</b></div><div class="hm-bar"><i style="--w:85%;background:var(--accent)"></i></div><span class="hm-chip"><i></i>남은 통일 관문 · 황산벌 · 사비 · 기벌포</span>`],
  ['B-01', '팀 대항 보드게임', 'baek', '실시간 쌍방향 수업이 시작되면 열려요. 팀과 함께 말판을 돌며 문제를 풀어요.',
    `<div class="hm-lb">실시간 순위</div><div class="hm-teams"><div class="me"><i style="background:#e5484d"></i>2팀 (우리 팀)<b>980냥</b></div><div><i style="background:#2b3a67"></i>1팀<b>870냥</b></div><div><i style="background:#12a594"></i>3팀<b>870냥</b></div><div><i style="background:#8b5cf6"></i>4팀<b>700냥</b></div></div>`],
  ['D-02', '역사도감', 'dex', '이야기에서 만난 인물·사건·유물이 도감에 모여요.',
    `<div class="hm-img" style="height:150px;background:#f3ede0"><img src="${IMG}stele.jpg" alt="" style="object-fit:contain"></div><div class="hm-lb">유물·유적 · 414년</div><b style="font-size:15px">광개토대왕릉비</b>`],
  ['P-01', '게시판 · 인생네컷', 'board', '모은 인생네컷과 스토리 장면을 꾸며 반 친구들과 나눠요.',
    `<div class="hm-img" style="height:160px"><img src="${IMG}cut2.jpg" alt="" style="object-position:center 25%"></div><div class="hm-lb">하늘 · 방금 전</div>문무왕이랑 기벌포에서 한 컷!`],
  ['R-01', '자기성찰', 'gaya', '틀린 문제를 다시 보고, 오늘 이해한 점과 다시 볼 점을 한두 줄로 정리해요.',
    `<div class="hm-lb">한두 줄 성찰</div><div class="hm-ref" id="hmRef"></div><span class="hm-chip"><i></i>제출하면 선생님이 피드백을 남겨요</span>`],
];
const HM_TILES = [['guide', '시간 안내인', 'H-02'], ['gogu', '고구려', 'L-01'], ['silla', '신라', 'L-01']];
const HM_LIST = [['baek', '백제', '황산벌 이야기가 준비됐어요', 'L-01'], ['gaya', '가야', '자기성찰 한 줄, 같이 써 볼까요?', 'R-01'], ['dex', '도감', '새 유물 카드가 들어왔어요', 'D-02'], ['board', '게시판', '바람 님이 인생네컷을 올렸어요', 'P-01']];
const HM_CHAT = [
  ['g', '하늘 님, 오늘은 <b>6차시</b>예요! 삼국 통일의 과정을 정리하는 날이에요.'],
  ['me', '좋아요! 어디부터 하면 돼요?'],
  ['g', '먼저 대화형 스토리로 <b>648년</b>의 김춘추를 만나 봐요. 당과 동맹을 맺으러 가는 장면이에요.'],
  ['ck', '<div>✓ <b>대화형 스토리</b> 10분</div><div>✓ <b>땅따먹기</b> 5분</div><div>✓ <b>팀 대항 보드게임</b> 40분 (실시간)</div><div>✓ <b>자기성찰</b> 5분</div>'],
  ['card', `<img src="${IMG}kimchunchu.jpg" alt=""><div><small>신라편 · 대화형 스토리</small><b>김춘추가 기다리고 있어요</b></div><a class="go" href="#L-01">이야기 시작 →</a>`],
  ['me', '보드게임은 <span class="tag">@2팀</span>이랑 같이 하는 거죠?'],
  ['g', '맞아요. 실시간 수업이 시작되면 열리고, 팀이 함께 말판을 돌려요. 그 전에 스토리부터 끝내 둬요!'],
];
S['H-01'] = {
  nav: '', html: () => `${gheader()}
  <div class="hm">
  <section class="hm-hero">
    <div class="hm-top">
      <h1 class="hm-h1 hm-rv">역사 친구들과<br>삼국 시대로 떠나요.</h1>
      <p class="hm-side hm-rv"><b>읽고 외우는 역사 대신,</b> 인물과 대화하고 지도를 넓히고 팀과 겨루며 삼국 통일의 과정을 스스로 정리해요.</p>
    </div>
    <div class="hm-btns hm-rv"><a class="btn" href="#H-00">로그인하고 시작하기</a><a class="btn line" href="#A-01">0차시 · 내 아바타 만들기</a></div>
    <div class="hm-win hm-rv">
      <aside class="hm-sb">
        <div class="hm-tb"><div class="hm-dots"><i></i><i></i><i></i></div><div class="hm-ic"><span>⌕</span><span>＋</span></div></div>
        <div class="hm-tiles">${HM_TILES.map(([k, n, h], i) => `<a class="hm-tile ${i ? '' : 'on'}" href="#${h}" data-k="${k}" data-n="${n}">${bud(k)}${n}</a>`).join('')}</div>
        <div class="hm-list">${HM_LIST.map(([k, n, t, h]) => `<a class="hm-bi" href="#${h}">${bud(k)}<div><b>${n}</b><span>${t}</span></div></a>`).join('')}</div>
      </aside>
      <div class="hm-chat">
        <div class="hm-chd"><span class="hm-chipn" id="hmChip">${bud('guide', '', 'id="hmChipBot"')}<span id="hmChipName">시간 안내인</span></span></div>
        <div class="hm-day">6차시 · 실시간 쌍방향 수업</div>
        <div class="hm-msgs" id="hmMsgs"></div>
        <a class="hm-in" href="#C-01">시간 안내인에게 물어보기…<span>↑</span></a>
      </div>
    </div>
  </section>
  <section class="hm-sec">
    <div class="hm-st"><h2 class="hm-h2 hm-rv">역사 친구들과<br>함께 배워요.</h2><p class="hm-lead hm-rv"><b>나라마다, 활동마다 친구가 있어요.</b> 내가 고른 나라의 친구가 이야기를 이끌고, 도감과 게시판 친구가 배운 것을 모아 줘요. 마우스를 움직이거나 눌러 보세요.</p></div>
    <div class="hm-row" id="hmRow">${[['guide', '시간 안내인', -10], ['gogu', '고구려', 24], ['baek', '백제', -4], ['silla', '신라', 30], ['gaya', '가야', 2], ['dex', '도감', 36], ['board', '게시판', 8]].map(([k, n, y], i) => `<div class="hm-rb" style="--y:${y}px"><div class="hm-lift" style="transition-delay:${i * .05}s">${bud(k)}</div><span>${n}</span></div>`).join('')}</div>
  </section>
  <section class="hm-sec" id="feat">
    <div class="hm-st"><h2 class="hm-h2 hm-rv">한 차시,<br>네 가지 활동.</h2><p class="hm-lead hm-rv"><b>6차시 수업은 60분이에요.</b> 대화형 스토리 10분, 땅따먹기 5분, 팀 대항 보드게임 40분, 자기성찰 5분으로 이어져요.</p></div>
    <div class="hm-grid">${HM_FEATS.map(([h, t, k, d, ui]) => `<a class="hm-fc hm-rv" href="#${h}"><div class="hm-t"><h3>${t}</h3>${bud(k)}</div><p>${d}</p><div class="hm-ui"><div class="hm-mini">${ui}</div></div></a>`).join('')}</div>
  </section>
  <section class="hm-cta">
    <h2 class="hm-h2 hm-rv">오늘의 시간 여행,<br>지금 시작해요.</h2>
    <div class="hm-btns hm-rv" style="justify-content:center"><a class="btn" href="#H-00">로그인하고 시작하기</a><a class="btn line" href="#A-01">0차시 · 내 아바타 만들기</a></div>
    <div class="hm-peek">${[['gogu', 14, -28], ['baek', 30, -24], ['guide', 44, -30], ['silla', 60, -18], ['gaya', 75, -26]].map(([k, l, b]) => bud(k, '', `style="left:${l}%;bottom:${b}px${k === 'guide' ? ';width:150px;height:150px' : ''}"`)).join('')}</div>
  </section>
  </div>`,
  init() {
    const root = $('.hm');
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target);
      if (e.target.id === 'hmRow') { setTimeout(() => window.Buddies && Buddies.cheer(e.target), 380); setTimeout(() => e.target.classList.add('named'), 1400); }
      if (e.target.querySelector && e.target.querySelector('#hmRef')) typeRef();
    }), { threshold: .18 });
    $$('.hm-rv, #hmRow', root).forEach((el) => io.observe(el));
    $$('.hm-hero .hm-rv', root).forEach((el, i) => { el.style.transitionDelay = i * .08 + 's'; });
    if (CAP) $$('.hm-rv, #hmRow', root).forEach((el) => el.classList.add('in', 'named'));
    const alive = () => document.body.contains(root);
    // 채팅 데모
    const box = $('#hmMsgs'); let si = 0;
    const step = () => {
      if (!alive()) return;
      if (si >= HM_CHAT.length) { setTimeout(() => { if (!alive()) return; box.innerHTML = ''; si = 0; step(); }, 4200); return; }
      const [who, html] = HM_CHAT[si++];
      const put = () => {
        if (!alive()) return;
        const d = document.createElement('div'); d.className = 'hm-m ' + (who === 'g' ? '' : who); d.innerHTML = html; box.appendChild(d);
        while (box.scrollHeight > box.clientHeight && box.children.length > 1) box.removeChild(box.firstChild);
        if (who !== 'me' && window.Buddies) Buddies.cheer($('#hmChipBot'));
        setTimeout(step, who === 'me' ? 900 : 1500);
      };
      if (who !== 'me' && !CAP) { const t = document.createElement('div'); t.className = 'hm-m typing'; t.innerHTML = '<i></i><i></i><i></i>'; box.appendChild(t); setTimeout(() => { t.remove(); put(); }, 900); } else put();
    };
    if (CAP) HM_CHAT.slice(0, 5).forEach(([who, html]) => { const d = document.createElement('div'); d.className = 'hm-m ' + (who === 'g' ? '' : who); d.innerHTML = html; box.appendChild(d); });
    else setTimeout(step, 900);
    // 친구 고르기 (사이드바 위 3명): 누르면 이름표만 바뀌고, 두 번째 누르면 이동해요
    $$('.hm-tile', root).forEach((t) => t.addEventListener('click', (ev) => {
      if (!t.classList.contains('on')) ev.preventDefault();
      $$('.hm-tile', root).forEach((x) => x.classList.toggle('on', x === t));
      $('#hmChipBot').remove();
      $('#hmChip').insertAdjacentHTML('afterbegin', bud(t.dataset.k, '', 'id="hmChipBot"'));
      $('#hmChipName').textContent = t.dataset.n;
      setTimeout(() => window.Buddies && Buddies.cheer($('#hmChipBot')), 30);
    }));
    // 자기성찰 타이핑
    const REF = '나는 <u>나당 동맹부터 삼국 통일까지의 순서</u>를 잘 이해했다. 나는 <u>근초고왕과 장수왕의 업적</u>을 다시 확인해야겠다.';
    function typeRef() {
      const ref = $('#hmRef'); const plain = REF.replace(/<[^>]+>/g, ''); let n = CAP ? plain.length - 1 : 0;
      const go = () => {
        if (!alive()) return; n++; let c = 0, out = '', inTag = false;
        for (const ch of REF) { if (ch === '<') inTag = true; if (inTag) { out += ch; if (ch === '>') inTag = false; continue; } if (c >= n) break; out += ch; c++; }
        if ((out.match(/<u>/g) || []).length > (out.match(/<\/u>/g) || []).length) out += '</u>';
        ref.innerHTML = out + '<span class="caret"></span>';
        if (CAP) return;
        if (n < plain.length) setTimeout(go, 55); else setTimeout(typeRef, 3500);
      }; go();
    }
  }
};

/* 00 아바타 만들기 (0차시) */
const AVOUT = ['교복', '니트 조끼', '후드티', '데님 재킷', '한복', '트레이닝복'];
const AVPRE = { g: { 0: 'avm_g_uni', 1: 'avm_g_knit' }, b: { 4: 'avm_b_hanbok' } };
const AVHAIR = { g: ['긴 웨이브', '단발', '포니테일', '숏컷', '긴 생머리', '똥머리'], b: ['곱슬 짧은 머리'] };
const HCOL = ['#2f2f33', '#3f2c24', '#6b4a33', '#8a5a35', '#b08a6a', '#d6b996'];
const TABS = [['face', '얼굴', '<circle cx="12" cy="12" r="8.5"/><path d="M9 14.5c1.6 1.4 4.4 1.4 6 0"/>'], ['hair', '헤어', '<path d="M5 19c-1-6 1-13 7-13s8 7 7 13M8 10c2 1 6 1 8-2"/>'], ['outfit', '의상', '<path d="M8 4l-4 3 2 4 2-1v10h8V10l2 1 2-4-4-3c-1 2-2.5 3-4 3S9 6 8 4z"/>'], ['acc', '소품', '<circle cx="7" cy="13" r="3.5"/><circle cx="17" cy="13" r="3.5"/><path d="M10.5 13h3"/>'], ['emo', '표정', '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c1.8 2 5.2 2 7 0M9 9.5h.01M15 9.5h.01"/>']];
S['A-01'] = {
  html: () => `${header('')}<div class="page avpage">
    <div class="a-up"><span class="pill dark">0차시 · 오리엔테이션</span></div>
    <h1 class="h1 a-up d1" style="margin-top:10px">${bud('guide', 'h1b')}시간 여행에 함께할 내 아바타를 만들어요</h1>
    <p class="sub a-up d1">나만의 아바타를 꾸미고, 이름을 정해요.</p>
    <div class="avmk">
      <div class="avpv a-up d2"><span class="pvtag">미리보기</span><img id="avbig" src="${IMG}avm_g_knit.jpg" alt="아바타 미리보기"><div class="rot"><button aria-label="왼쪽으로 돌리기">↺</button><button aria-label="오른쪽으로 돌리기">↻</button></div><div class="pvnm" id="avnk">하늘</div></div>
      <div class="avpanel a-up d3">
        <div class="base"><b>기본 아바타</b><button class="on" data-c="g">여자<i>✓</i></button><button data-c="b">남자<i>✓</i></button></div>
        <div class="avtabs">${TABS.map(([k, t, ic]) => `<button data-t="${k}" class="${k === 'outfit' ? 'on' : ''}"><svg viewBox="0 0 24 24">${ic}</svg>${t}</button>`).join('')}</div>
        <div class="avbody" id="avbody"></div>
        <div class="nmrow"><b>이름</b><div class="nmin"><input id="nk" value="하늘" maxlength="8" placeholder="실명이나 닉네임"><span id="nkc">2/8</span></div></div>
        <p class="nmnote">실명이나 닉네임 모두 쓸 수 있어요 · 게시판·보드게임·교사 화면에 이 이름으로 표시돼요</p>
        <div class="avbtns"><button class="btn line" id="avreset">초기화</button><a class="btn green" href="#H-02">아바타 저장</a></div>
      </div>
    </div></div>${fab()}`,
  init() {
    const st = { c: 'g', tab: 'outfit', out: 1, hair: 0, hc: 3, skin: 1, acc: 0, emo: 0 };
    const pv = () => { const k = (AVPRE[st.c] || {})[st.out]; if (k) { const im = $('#avbig'); if (!im.src.endsWith(k + '.jpg')) { im.classList.remove('pop'); void im.offsetWidth; im.src = IMG + k + '.jpg'; im.classList.add('pop'); } } };
    const tile = (img, t, on, attr) => `<button class="tile ${on ? 'on' : ''}" ${attr}>${img ? `<img src="${IMG}${img}.jpg" alt="">` : ''}<span>${t}</span><i>✓</i></button>`;
    const body = () => {
      const c = st.c, b = $('#avbody');
      if (st.tab === 'outfit') b.innerHTML = `<h4>의상 선택</h4><div class="tgrid3">${AVOUT.map((t, i) => tile(`avo_${c}${i}`, t, st.out === i, `data-o="${i}"`)).join('')}</div>`;
      else if (st.tab === 'hair') b.innerHTML = `<h4>헤어스타일</h4><div class="tgrid3 hair">${AVHAIR[c].map((t, i) => tile(`avh_${c}${i}`, t, st.hair === i, `data-h="${i}"`)).join('')}</div><div class="colrow"><b>머리 색상</b>${HCOL.map((x, i) => `<button class="sw2 ${st.hc === i ? 'on' : ''}" data-hc="${i}" style="background:${x}"></button>`).join('')}</div>`;
      else if (st.tab === 'face') b.innerHTML = `<h4>피부 톤</h4><div class="colrow">${['#f8e1cf', '#f1d1b5', '#e5bb97', '#d09f78', '#a97856'].map((x, i) => `<button class="sw2 ${st.skin === i ? 'on' : ''}" data-sk="${i}" style="background:${x}"></button>`).join('')}</div><h4 style="margin-top:18px">눈 모양</h4><div class="chips2">${['동그란 눈', '반달 눈', '또렷한 눈', '처진 눈'].map((t, i) => `<button class="${i === 0 ? 'on' : ''}">${t}</button>`).join('')}</div>`;
      else if (st.tab === 'acc') b.innerHTML = `<h4>소품 선택</h4><div class="chips2 big">${[['ban', '없음'], ['glasses', '안경'], ['bow', '머리핀'], ['hat', '모자'], ['bag', '책가방'], ['hourglass', '모래시계']].map(([e, t], i) => `<button class="${st.acc === i ? 'on' : ''}" data-a="${i}"><em>${ic(e)}</em>${t}</button>`).join('')}</div>`;
      else b.innerHTML = `<h4>표정 선택</h4><div class="chips2 big">${[['smile', '미소'], ['grin', '활짝'], ['wink', '윙크'], ['wow', '놀람']].map(([e, t], i) => `<button class="${st.emo === i ? 'on' : ''}" data-e="${i}"><em>${ic(e)}</em>${t}</button>`).join('')}</div>`;
      $$('[data-o]', b).forEach((x) => x.onclick = () => { st.out = +x.dataset.o; body(); pv(); });
      $$('[data-h]', b).forEach((x) => x.onclick = () => { st.hair = +x.dataset.h; body(); });
      $$('[data-hc]', b).forEach((x) => x.onclick = () => { st.hc = +x.dataset.hc; body(); });
      $$('[data-sk]', b).forEach((x) => x.onclick = () => { st.skin = +x.dataset.sk; body(); });
      $$('[data-a]', b).forEach((x) => x.onclick = () => { st.acc = +x.dataset.a; body(); });
      $$('[data-e]', b).forEach((x) => x.onclick = () => { st.emo = +x.dataset.e; body(); });
      $$('.chips2:not(.big) button', b).forEach((x) => x.onclick = () => $$('.chips2 button', b).forEach((y) => y.classList.toggle('on', y === x)));
    };
    $$('.avtabs button').forEach((x) => x.onclick = () => { st.tab = x.dataset.t; $$('.avtabs button').forEach((y) => y.classList.toggle('on', y === x)); body(); });
    $$('.base button').forEach((x) => x.onclick = () => { st.c = x.dataset.c; st.out = st.c === 'g' ? 1 : 4; st.hair = 0; $$('.base button').forEach((y) => y.classList.toggle('on', y === x)); body(); pv(); });
    $('#nk').oninput = (e) => { $('#avnk').textContent = e.target.value || '이름'; $('#nkc').textContent = `${e.target.value.length}/8`; };
    $('#avreset').onclick = () => { $$('.base button')[0].click(); $$('.avtabs button')[2].click(); };
    body(); if (qp('t')) $(`.avtabs [data-t="${qp('t')}"]`).click(); if (qp('c') === 'b') $$('.base button')[1].click();
    window.__demoAvatar = async () => { const tb = (k) => $(`.avtabs [data-t="${k}"]`).click(); $$('[data-o]')[0].click(); await wait(1100); $$('[data-o]')[1].click(); await wait(900); tb('hair'); await wait(800); $$('[data-h]')[2].click(); await wait(500); $$('[data-hc]')[1].click(); await wait(700); tb('outfit'); await wait(500); $$('.base button')[1].click(); await wait(1300); $$('.base button')[0].click(); await wait(700); };
  }
};

/* 02 오늘의 학습 */
const WEEKS = [['0차시', '아바타 만들기', '10/19', '완료', ''], ['1차시', '삼국과 가야의 형성', '10/26', '완료', ''], ['2차시', '중앙 집권 체제의 정비', '11/2', '완료', ''], ['3차시', '백제·고구려의 세력 확대', '11/9', '지각 제출', 'late'], ['4차시', '새로운 강자 신라', '11/16', '완료', ''], ['5차시', '수·당과 고구려', '11/23', '완료', ''], ['6차시', '삼국 통일의 과정', '11/30', '오늘<i class="live">LIVE</i>', 'now']];
const LM_TODAY = [
  ['1', '대화형 스토리', '10분 · 역사 인물과 대화하며 선택지를 골라요', 'silla', 'L-01'],
  ['2', '땅따먹기', '5분 · 스토리를 마치면 열려요', 'gogu', ''],
  ['3', '팀 대항 보드게임', '40분 · 실시간 수업이 시작되면 모든 팀이 함께 시작해요', 'baek', ''],
  ['4', '자기성찰', '5분 · 오늘 이해한 점과 다시 볼 점을 정리해요', 'gaya', ''],
];
const LM_ANY = [
  ['역사도감', '이야기에서 만난 인물·사건·유물 카드', 'dex', 'D-01'],
  ['게시판 · 인생네컷', '모은 인생네컷을 꾸며 반 친구들과 나눠요', 'board', 'P-01'],
  ['내 아바타', '0차시에 만든 아바타를 다시 꾸며요', 'guide', 'A-01'],
];
S['H-02'] = {
  html: () => `${header('')}
  <div class="lm">
    <aside class="lm-sb a-up">
      <div class="lm-me"><img src="${IMG}av_face.jpg" alt=""><div><b>하늘</b><span>3학년 2반 · 신라</span></div></div>
      <div class="lm-prog"><svg class="lm-clk lm-clk2" viewBox="0 0 100 100" aria-hidden="true"><g class="crown"><rect x="47.5" y="-1.6" width="5" height="3.4" rx="0.8"/><rect x="45" y="-5.2" width="10" height="4" rx="1.6"/></g><circle class="bezel" cx="50" cy="50" r="47.5"/><circle class="face" cx="50" cy="50" r="44"/><defs><clipPath id="clkW"><path d="M50 50 L50 3 A47 47 0 1 1 8.79 27.36 Z"/></clipPath></defs><circle class="trk" cx="50" cy="50" r="44.8"/><circle class="arc" cx="50" cy="50" r="22.4" style="--c:140.74;--o:23.93" transform="rotate(-90 50 50)"/><g class="tk"><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(0 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(6 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(12 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(18 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(24 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(30 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(36 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(42 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(48 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(54 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(60 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(66 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(72 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(78 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(84 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(90 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(96 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(102 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(108 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(114 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(120 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(126 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(132 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(138 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(144 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(150 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(156 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(162 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(168 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(174 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(180 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(186 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(192 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(198 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(204 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(210 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(216 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(222 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(228 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(234 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(240 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(246 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(252 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(258 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(264 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(270 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(276 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(282 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(288 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(294 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(300 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(306 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(312 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(318 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(324 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(330 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(336 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(342 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(348 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(354 50 50)"/></g><g class="num"><text x="50.0" y="20.2">12</text><text x="83.0" y="53.2">3</text><text x="50.0" y="86.2">6</text><text x="17.0" y="53.2">9</text></g><g class="onfill" clip-path="url(#clkW)"><g class="tk"><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(0 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(6 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(12 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(18 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(24 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(30 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(36 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(42 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(48 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(54 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(60 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(66 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(72 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(78 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(84 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(90 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(96 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(102 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(108 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(114 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(120 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(126 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(132 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(138 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(144 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(150 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(156 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(162 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(168 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(174 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(180 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(186 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(192 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(198 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(204 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(210 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(216 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(222 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(228 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(234 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(240 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(246 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(252 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(258 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(264 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(270 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(276 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(282 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(288 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(294 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(300 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(306 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(312 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(318 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(324 50 50)"/><line class="hr" x1="50" y1="6.5" x2="50" y2="11.5" transform="rotate(330 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(336 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(342 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(348 50 50)"/><line class="mn" x1="50" y1="6.8" x2="50" y2="9" transform="rotate(354 50 50)"/></g><g class="num"><text x="50.0" y="20.2">12</text><text x="83.0" y="53.2">3</text><text x="50.0" y="86.2">6</text><text x="17.0" y="53.2">9</text></g></g><g class="hand" style="--a:298.8deg"><path d="M50 56.5 L48.3 50 L50 21 L51.7 50 Z"/></g><g class="sec"><line x1="50" y1="57" x2="50" y2="12"/></g><circle class="pin" cx="50" cy="50" r="3.2"/><circle class="pin2" cx="50" cy="50" r="1.2"/></svg><div class="lm-pt"><span>전체 진행률</span><b>83%</b><small>오늘 6차시만 남았어요</small></div></div>
      <div class="lm-h">나의 차시</div>
      <div class="lm-wk">${WEEKS.map(([n, t, d, st, c]) => `<div class="${c}"><small>${n} · ${d}</small><b>${t}</b><em>${st}</em></div>`).join('')}</div>
      <p class="lm-tip">주 1차시를 권장해요. 기간이 지나도 학습할 수 있고, 지각 제출로 기록돼요.</p>
    </aside>
    <main class="lm-main">
      <section class="lm-ban a-up d1">
        <img src="${IMG}hwangsan.jpg" alt="">
        <div class="lm-bx">
          <small>6차시 · 11월 30일(월) · 실시간 쌍방향 60분</small>
          <h1>삼국 통일의 과정 – 마지막 복습</h1>
          <p>648년 나당 동맹부터 676년 삼국 통일까지 정리해요.</p>
        </div>
      </section>
      <div class="lm-sh a-up d2"><h2>오늘 할 활동</h2><span>순서대로 열려요</span></div>
      <div class="lm-list">
      ${LM_TODAY.map(([n, t, m, k, h], i) => `<${h ? `a href="#${h}"` : 'div'} class="lm-row a-up d${i + 2} ${h ? 'open' : 'lock'}">
        <span class="lm-n">${n}</span>${bud(k, '', h ? 'data-mood="happy"' : '')}
        <div class="lm-tx"><b>${t}</b><small>${m}</small></div>
        ${h ? '<span class="tl">시작하기</span>' : `<span class="lm-lock">${ic('lock')}잠김</span>`}
      </${h ? 'a' : 'div'}>`).join('')}
      </div>
      <div class="lm-sh a-up d4"><h2>언제든 볼 수 있어요</h2></div>
      <div class="lm-list">
      ${LM_ANY.map(([t, m, k, h], i) => `<a href="#${h}" class="lm-row open a-up d${i + 4}">${bud(k)}<div class="lm-tx"><b>${t}</b><small>${m}</small></div><span class="tl">열기</span></a>`).join('')}
      </div>
    </main>
  </div>${fab()}`
};

/* 03 이야기 고르기 */
S['L-01'] = {
  html: () => `${header('learn')}
  <div class="page">
    <p class="kicker a-up">6차시 · 삼국 통일의 순간들 (마지막 여행)</p>
    <h1 class="h1 a-up d1" style="margin-top:12px">${bud('guide', 'h1b')}어떤 이야기를 시작할까요?</h1>
    <p class="sub a-up d2">시간 여행자가 되어 삼국 통일의 순간을 지켜 주세요.</p>
    <p class="sub a-up d2" style="margin-top:10px;color:var(--ink2);font-weight:600">ⓘ 오늘 수업에서는 한 편만 골라 끝까지 진행해요. 다른 나라 이야기는 수업이 끝난 뒤 언제든 열어 볼 수 있어요.</p>
    <div class="stories">
      ${[['goguryeo', '고구려', '흔들리는 고구려', '연개소문과 남생을 만나요', 'yeongaesomun'], ['baekje', '백제', '황산벌의 결사대', '계백과 의자왕을 만나요', 'gyebaek'], ['silla', '신라', '삼국 통일의 길', '김춘추·김유신·문무왕을 만나요', 'kimchunchu']].map(([k, n, t, d, im], i) => `
      <div class="story a-up d${i + 2} ${k === 'silla' ? 'sel' : ''}">
        <div class="ph" style="background-image:url(${IMG}${im}.jpg)"></div>
        <div class="bd"><span class="pill ${k}"><span class="dot"></span>${n}편</span><div class="st-h"><h3>${t}</h3>${bud({ goguryeo: 'gogu', baekje: 'baek', silla: 'silla' }[k])}</div><p class="muted" style="font-size:13px">${d}</p>
        <div class="meta"><span>시작 전</span><span>0%</span></div><div class="pb"><i style="width:0"></i></div>
        <a class="btn ${k === 'silla' ? '' : 'ghost'}" href="#L-02">이야기 시작하기${k === 'silla' ? '' : ''}</a></div>
      </div>`).join('')}
    </div>
    <p class="locktxt a-up d5">${ic('lock')}대화형 스토리를 마치면 오늘의 땅따먹기가 열려요</p>
    <h3 class="a-up d6" style="margin-top:24px;font-size:16px">지난 이야기</h3>
    <div class="past a-up d6">${['삼국과 가야의 형성', '중앙 집권 체제의 정비', '백제와 고구려의 세력 확대', '새로운 강자 신라', '수·당의 침략을 막아 낸 고구려'].map((t, i) => `<div class="it"><small>${i + 1}차시</small><div style="font-weight:700;margin-top:2px">${t}</div><div class="r"><span>학습 완료 100%</span><b style="color:var(--ink)">다시 보기</b></div></div>`).join('')}</div>
  </div>${fab()}`
};

/* 04 미션 */
const gear = `<svg viewBox="0 0 100 100" fill="none" stroke="#fff" stroke-width="1.2"><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="8"/>${Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<rect x="47" y="10" width="6" height="12" transform="rotate(${a * 180 / Math.PI} 50 50)"/>`; }).join('')}<path d="M50 50 L50 28 M50 50 L66 58"/></svg>`;
S['L-02'] = {
  html: () => `${header('learn')}
  <div class="page" style="padding-top:12px">
    <div class="mission">
      <div class="gear">${gear}</div><div class="gear g2">${gear}</div><div class="rift"></div>
      <div class="inner">
        <div class="gd">${bud('guide', '', 'data-mood="happy"')}</div>
        <div class="say"><span style="font-size:14px;font-weight:700;opacity:.7;display:block;margin-bottom:6px">시간 안내인</span>마지막 <em>시간의 틈</em>이 열렸어!<br>삼국이 하나가 되기까지의 역사가<br>바뀌지 않도록 지켜 줘.</div>
        <div class="mcard"><div class="lb">MISSION</div><b>실제 역사와 같은 선택을 하세요. 틀린 선택을 하면 역사가 흔들려요.</b>
          <ul><li>${ic('branch')}중요한 순간마다 두 개의 선택지가 나와요</li><li>${ic('book')}만난 인물과 사건은 도감에 자동으로 모여요</li><li>${ic('map')}이야기를 마치면 오늘의 땅따먹기가 열려요</li></ul></div>
        <a class="btn" href="#L-03">648년으로 출발</a>
      </div>
    </div>
  </div>`
};

/* 05~08 대화 장면 */
const stageTop = (n) => `<div class="top"><span class="pill silla">신라편</span><span class="pill">인물 ${n} / 3 <span class="pdots">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span></span><span class="pill">648년 · 당 장안</span></div>`;
const guideBub = (t) => `<div class="guidebub"><div class="bub">${t}</div><div class="av">${bud('guide')}</div><span class="tag">시간 안내인</span></div>`;
const stage = (inner, n = 1, extra = '') => `<div class="stage ${extra}" id="stg"><div class="bgimg" style="background-image:url(${IMG}palace.jpg)"></div><div class="chr"><img src="${IMG}kimchunchu.jpg" alt="김춘추"></div>${stageTop(n)}${inner}</div>`;
const dlg = (name, text, id = 'dl') => `<div class="dlg"><span class="nm">${name}</span><p id="${id}" data-t="${text}">${CAP ? text : ''}</p><span class="nx">클릭해서 계속 ▼</span></div>`;
async function typeIt(el, speed = 32) {
  if (!el || CAP) return;
  const t = el.dataset.t; el.textContent = '';
  let skip = false; el.closest('.dlg').addEventListener('click', () => { skip = true; }, { once: true });
  for (let i = 0; i < t.length; i++) { if (skip) { el.innerHTML = t; return; } el.innerHTML = t.slice(0, i + 1); await new Promise((r) => setTimeout(r, speed)); }
}
S['L-03'] = {
  html: () => `${header('learn')}<div class="page" style="padding-top:16px">
    <h1 class="h1 a-up" style="font-size:24px">${bud('silla', 'h1b')}신라의 김춘추가 그대에게 묻는다</h1>
    ${stage(`${guideBub('김춘추가 지금 어디에 와 있는지 살펴봐!')}${dlg('김춘추', '나는 신라의 김춘추라 하오. 백제가 우리 성을 잇달아 빼앗고 있소.<br>고구려에도 도움을 청해 보았지만 뜻을 이루지 못했다오.')}`)}
  </div>${fab()}`,
  init() { typeIt($('#dl')); $('.dlg').addEventListener('dblclick', () => location.hash = 'L-04'); }
};
const choicesHTML = (state) => `<div class="choices" id="chs">
  <button class="choice ${state === 'ok' ? 'ok' : state === 'bad' ? 'dim' : ''}" data-a="1"><span class="k">1</span>당으로 건너가 동맹을 맺는다</button>
  <button class="choice ${state === 'bad' ? 'bad' : state === 'ok' ? 'dim' : ''}" data-a="2"><span class="k">2</span>다른 나라의 도움 없이 혼자 싸운다</button></div>`;
S['L-04'] = {
  html: () => `${header('learn')}<div class="page" style="padding-top:16px">
    <h1 class="h1 a-up" style="font-size:24px">${bud('silla', 'h1b')}신라의 김춘추가 그대에게 묻는다</h1>
    ${stage(`${choicesHTML()}${guideBub('실제 역사와 같은 선택을 골라야 해!')}${dlg('김춘추', '신라 혼자 힘으로는 백제와 고구려를 함께 상대하기 어렵다.<br>그대라면 어찌하겠는가?')}`)}
  </div>${fab()}`,
  init() {
    typeIt($('#dl'));
    $$('.choice').forEach((b) => b.addEventListener('click', async () => {
      const ok = b.dataset.a === '1';
      b.classList.add(ok ? 'ok' : 'bad'); $$('.choice').forEach((x) => x !== b && x.classList.add('dim'));
      await wait(ok ? 700 : 650); location.hash = ok ? 'L-06' : 'L-05';
    }));
  }
};
S['L-05'] = {
  html: () => `${header('learn')}<div class="page" style="padding-top:16px">
    <h1 class="h1" style="font-size:24px">${bud('silla', 'h1b')}신라의 김춘추가 그대에게 묻는다</h1>
    ${stage(`${choicesHTML('bad')}${dlg('김춘추', '신라 혼자 힘으로는 백제와 고구려를 함께 상대하기 어렵다.<br>그대라면 어찌하겠는가?', 'dlx')}<div class="redge"></div>
    <div class="warn"><div class="t"><span>${ic('alert')}</span>역사가 바뀌려 하고 있어!</div>
      <p>김춘추가 혼자 싸우기로 하면 삼국 통일로 이어지는 역사가 달라져요.</p>
      <div class="ex"><b>실제 역사</b><br>김춘추는 648년 당에 건너가 당 태종과 동맹을 맺었어요(나당 동맹). 신라 혼자서는 백제와 고구려를 함께 막기 어려웠기 때문이에요.</div>
      <div class="ft"><a class="lnk" href="#D-01">${ic('book')}도감에서 '나당 동맹' 보기</a><a class="btn" href="#L-04">다시 고르기</a></div></div>`, 1, 'shake')}
  </div>`
};
S['L-06'] = {
  html: () => `${header('learn')}<div class="page" style="padding-top:16px">
    <h1 class="h1" style="font-size:24px">${bud('silla', 'h1b')}신라의 김춘추가 그대에게 묻는다</h1>
    ${stage(`<div class="okflash"></div>${choicesHTML('ok')}${guideBub('정답! 실제 역사와 같은 선택이야.')}${dlg('김춘추', '옳소! 당의 황제를 만나 함께 백제와 고구려를 치기로 약속하겠소.')}`, 2)}
  </div>
  <div class="toast"><span class="ic">${ic('book')}</span><div>도감에 새로 등록됐어요 · <b>김춘추</b>(인물) · <b>나당 동맹</b>(사건)</div></div>${fab()}`,
  init() { typeIt($('#dl')); sparkle($('#stg'), $('.choice.ok')); }
};
function sparkle(box, from) {
  if (CAP || !box || !from) return;
  const br = box.getBoundingClientRect(), fr = from.getBoundingClientRect();
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('i'); s.className = 'sparkle';
    const x = fr.left - br.left + fr.width / 2, y = fr.top - br.top + fr.height / 2;
    s.style.left = x + 'px'; s.style.top = y + 'px'; box.appendChild(s);
    const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 120;
    s.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(.2)`, opacity: 0 }], { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
  }
}

/* 09 공통 마지막 장면 */
S['L-07'] = {
  html: () => `${header('learn')}<div class="page" style="padding-top:16px">
    <h1 class="h1 a-up" style="font-size:24px">${bud('silla', 'h1b')}삼국 통일의 마지막 순간</h1>
    <div class="recap">
      <div class="side">
        <div class="gnote a-up">${bud('guide')}네가 고르지 않은 이야기도<br>잠깐 보고 가자!</div>
        <div class="rcard d2"><div class="im" style="background-image:url(${IMG}gyebaek.jpg)"></div><div><span class="pill baekje">백제편 · 660년</span><h4>황산벌의 결사대</h4><p>계백의 결사대 5,000명이 끝까지 싸웠지만 패했고, 사비성이 함락되어 의자왕이 항복했어요.</p></div></div>
        <div class="rcard d4"><div class="im" style="background-image:url(${IMG}yeongaesomun.jpg)"></div><div><span class="pill goguryeo">고구려편 · 668년</span><h4>흔들리는 고구려</h4><p>연개소문이 죽은 뒤 남생과 동생 남건·남산이 다투었고, 남생은 당에 항복했어요. 668년 평양성이 함락되었어요.</p></div></div>
      </div>
      <div class="stage" style="margin-top:0;height:100%">
        <div class="bgimg" style="background-image:url(${IMG}palace.jpg);filter:saturate(.8) brightness(.85)"></div>
        <div class="chr" style="height:94%"><img src="${IMG}munmu.jpg" alt="문무왕"></div>
        <div class="top"><span class="pill silla">신라편</span><span class="pill">인물 3 / 3 <span class="pdots"><i class="on"></i><i class="on"></i><i class="on"></i></span></span><span class="pill">675~676년 · 나당 전쟁</span></div>
        <div class="choices" style="width:80%"><button class="choice"><span class="k">1</span>당과 맞서 싸운다</button><button class="choice"><span class="k">2</span>당의 지배를 받아들인다</button></div>
        <div class="dlg" style="width:80%"><span class="nm">문무왕</span><p id="dl" data-t="당이 백제와 고구려의 옛 땅을 차지하더니, 이제 우리 신라까지 다스리려 하는구나.<br>어찌하면 좋겠는가?">${CAP ? '당이 백제와 고구려의 옛 땅을 차지하더니, 이제 우리 신라까지 다스리려 하는구나.<br>어찌하면 좋겠는가?' : ''}</p><span class="nx">클릭해서 계속 ▼</span></div>
      </div>
    </div>
  </div>${fab()}`,
  init() { typeIt($('#dl')); $$('.choice')[0].addEventListener('click', (e) => { e.currentTarget.classList.add('ok'); setTimeout(() => location.hash = 'L-08', 700); }); }
};
/* 10 통일 완료 */
S['L-08'] = {
  html: () => `${header('learn')}<div class="page" style="padding-top:16px">
    <div class="unify">
      <div class="mapbox" style="height:640px;min-height:0" id="umap">${mapSVG({ allOwn: true, labels: false, vb: '560 250 820 900' })}</div>
      <div>
        <span class="pill silla a-up">676년 · 나당 전쟁 종료</span>
        <h1 class="h1 a-up d1" style="margin-top:12px;font-size:34px">676년, 신라가<br>삼국 통일을 이루었어요</h1>
        <p class="sub a-up d2" style="font-size:15px">675년 매소성에서 당의 육군을, 676년 기벌포에서 당의 수군을 물리쳤어요.</p>
        <div class="gsay a-up d3" style="position:static;margin-top:18px;box-shadow:none;background:var(--soft)">${bud('guide')}역사를 지켜 줘서 고마워! 오늘 만난 다섯 인물을 다시 볼까?</div>
        <div class="people">
          ${[['김춘추', '나당 동맹 (648)', `${IMG}kimchunchu.jpg`], ['김유신', '황산벌 전투 (660)', `${IMG}kimyusin.jpg`], ['계백', '황산벌 전투 (660)', `${IMG}gyebaek.jpg`], ['남생', '고구려의 내분', `${IMG}namsaeng.jpg`], ['문무왕', '매소성·기벌포 (675·676)', `${IMG}munmu.jpg`]].map(([n, e, im], i) => `<div class="person d${i + 3}">${im ? `<div class="im" style="background-image:url(${im})"></div>` : `<div class="im">${ph(n).replace('ph-person', 'ph-person" style="height:100%')}</div>`}<div class="tx"><b>${n}</b>${e}</div></div>`).join('')}
        </div>
        <div class="unlock a-up d8"><span class="ic">${ic('unlock')}</span><div>오늘의 땅따먹기가 열렸어요!<br><span class="muted" style="font-weight:500;font-size:13px">통일 관문 3곳을 정복해 지도를 완성해 보세요.</span></div><a class="btn" href="#M-01" style="margin-left:auto">땅따먹기 하러 가기</a></div>
      </div>
    </div>
  </div>${fab()}`,
  init() {
    if (CAP) return;
    // 세 나라 색 → 하나로
    const col = { g: '#e8a0a0', b: '#9ec5e8', s: '#f2b705', k: '#a8d5a2' };
    const paths = $$('#umap .rg');
    paths.forEach((p) => { const r = window.MAP.regions.find((x) => x.name === p.dataset.n); p.style.transition = 'none'; p.style.fill = col[r.home]; });
    setTimeout(() => paths.forEach((p, i) => { const r = window.MAP.regions.find((x) => x.name === p.dataset.n); p.style.transition = `fill .8s ease ${r.home === 's' ? 0 : 0.3 + (i % 8) * 0.12}s`; p.style.fill = '#f2b705'; }), 900);
  }
};

/* 11 땅따먹기 지도 */
S['M-01'] = {
  html: () => `${header('map')}<div class="page" style="padding-top:16px">
    <h1 class="h1 a-up" style="font-size:26px">${bud('silla', 'h1b')}내 나라로 삼국을 통일하라!</h1>
    <div class="mapwrap">
      <div class="mapbox a-fade">${mapSVG()}
        <div class="mapnote">★ 마지막 관문 3곳을 정복하면 내 나라로 삼국 통일! 관문을 눌러 문제를 풀어요</div>
        <div class="legend"><span><i style="background:var(--silla)"></i>내 영토(신라)</span><span><i style="background:#fbfbf9;border:1px solid #b9c0c8"></i>미정복</span><span><i style="background:#fff3cc;border:1.5px dashed #d79b00"></i>통일 관문</span></div>
        <div class="zoomhint"><button>＋</button><button>－</button></div>
      </div>
      ${mapPanel()}
    </div>
  </div>${fab()}`
};
const mapBack = (o = {}) => `${header('map')}<div class="page" style="padding-top:16px"><h1 class="h1" style="font-size:26px">${bud('silla', 'h1b')}내 나라로 삼국을 통일하라!</h1><div class="mapwrap"><div class="mapbox">${mapSVG(o)}</div>${mapPanel(o)}</div></div><div class="scrim"></div>`;

/* 12 관문① 클릭형 */
S['M-02'] = {
  html: () => `${mapBack()}<div class="modal">
    <button class="x" onclick="location.hash='M-01'">✕</button>
    <span class="pill silla">★ 통일 관문 1/3 · 황산벌(충남 논산) · 클릭형</span>
    <h3>황산벌에서 계백의 결사대가 패한 뒤,<br>같은 해(660년)에 일어난 일은?</h3>
    <p class="q">알맞은 답을 하나 골라 주세요.</p>
    <div class="opts">${['평양성 함락', '사비성 함락과 백제 멸망', '나당 동맹 체결', '매소성 전투'].map((t, i) => `<button class="opt ${i === 1 ? 'on' : ''}" data-i="${i}"><span class="k">${i + 1}</span>${t}</button>`).join('')}</div>
    <div class="mfoot"><span class="muted">관문 문제는 일반 지역보다 조금 더 어려워요 · 첫 시도로 정답률을 계산해요</span><button class="btn" id="sb">정답 확인</button></div>
  </div>`,
  init() {
    $$('.opt').forEach((o) => o.addEventListener('click', () => { $$('.opt').forEach((x) => x.classList.remove('on')); o.classList.add('on'); }));
    $('#sb').addEventListener('click', () => { const on = $('.opt.on'); if (on.dataset.i === '1') { on.classList.add('ok'); setTimeout(() => location.hash = 'M-03', 700); } else { on.style.animation = 'shake .5s'; } });
  }
};

/* 13 관문② 순서 배열 */
const EVENTS = [['나당 동맹 체결', '김춘추 · 당 태종'], ['황산벌 전투와 사비성 함락', '계백 · 김유신 · 의자왕'], ['연개소문 사후 고구려 내분', '남생 · 남건 · 남산'], ['평양성 함락', '나당 연합군'], ['매소성·기벌포 전투', '문무왕 · 나당 전쟁']];
const ecard = (i) => `<div class="ecard" draggable="true" data-e="${i}"><i>사건</i>${EVENTS[i][0]}<i>${EVENTS[i][1]}</i></div>`;
function orderModal(state) {
  // state: 'empty' | 'mid' | 'wrong'
  const placed = state === 'wrong' ? [0, 1, 3, 2, 4] : state === 'mid' ? [0, 1, null, null, null] : [null, null, null, null, null];
  const pool = [4, 0, 3, 1, 2].filter((i) => !placed.includes(i));
  const cls = (k) => state !== 'wrong' ? '' : (placed[k] === k ? 'ok' : 'bad');
  return `<div class="modal wide ${state === 'wrong' ? '' : ''}">
    <button class="x" onclick="location.hash='M-01'">✕</button>
    <span class="pill silla">★ 통일 관문 2/3 · 사비(충남 부여) · 끌어다 놓기</span>
    <h3>다섯 사건 카드를 일어난 순서대로 놓아 보세요.</h3>
    <p class="q">카드를 끌어다 놓거나, 카드를 누른 뒤 빈칸을 눌러도 돼요.</p>
    <div class="slots">${placed.map((p, k) => `<div class="slot ${cls(k)}" data-s="${k}"><span class="no">${k + 1}</span>${p == null ? '' : ecard(p)}</div>`).join('')}</div>
    ${state === 'wrong' ? `<div class="feed bad"><b>아쉬워요! 3번째와 4번째 사건의 순서를 다시 생각해 보세요.</b><br>연개소문이 죽은 뒤 아들들이 다투면서 고구려가 약해졌고, 그 틈에 668년 평양성이 함락되었어요. 내분이 먼저, 평양성 함락이 나중이에요.</div>
      <div class="mfoot"><div style="display:flex;gap:8px"><a class="lnk" href="#D-01">${ic('book')}평양성 함락</a><a class="lnk" href="#D-01">${ic('book')}연개소문</a></div><a class="btn" href="#M-03">다시 풀기</a></div>
      <p class="muted" style="font-size:12px;margin-top:10px">틀린 문제는 자기성찰 때 다시 볼 수 있게 저장돼요. 정답률은 첫 시도로만 계산돼요.</p>`
    : `<div class="pool" id="pool">${pool.map(ecard).join('')}</div>
      <div class="mfoot"><span class="muted">5칸이 모두 차면 정답 확인을 누를 수 있어요</span><button class="btn" id="sb" ${state === 'full' ? '' : 'disabled'}>정답 확인</button></div>`}
  </div>`;
}
S['M-03'] = {
  html: () => `${mapBack({ gates: ['사비', '기벌포'], n: 22 })}${orderModal(qp('s') || 'mid')}`,
  init() {
    let picked = null;
    const check = () => { const full = $$('.slot').every((s) => s.querySelector('.ecard')); const b = $('#sb'); if (b) b.disabled = !full; };
    const place = (card, slot) => {
      const old = slot.querySelector('.ecard'); if (old) $('#pool').appendChild(old);
      slot.appendChild(card); card.classList.remove('picked'); picked = null; check();
    };
    const bind = () => {
      $$('.ecard').forEach((c) => {
        c.ondragstart = (e) => { e.dataTransfer.setData('t', c.dataset.e); c.classList.add('drag'); };
        c.ondragend = () => c.classList.remove('drag');
        c.onclick = () => { $$('.ecard').forEach((x) => x.classList.remove('picked')); picked = c; c.classList.add('picked'); };
      });
    };
    bind();
    $$('.slot').forEach((s) => {
      s.ondragover = (e) => { e.preventDefault(); s.classList.add('hot'); };
      s.ondragleave = () => s.classList.remove('hot');
      s.ondrop = (e) => { e.preventDefault(); s.classList.remove('hot'); place($(`.ecard[data-e="${e.dataTransfer.getData('t')}"]`), s); };
      s.onclick = () => { if (picked) place(picked, s); };
    });
    const sb = $('#sb');
    if (sb) sb.onclick = () => {
      const order = $$('.slot').map((s) => +s.querySelector('.ecard').dataset.e);
      const ok = order.every((v, i) => v === i);
      $$('.slot').forEach((s, i) => s.classList.add(order[i] === i ? 'ok' : 'bad'));
      setTimeout(() => { location.hash = ok ? 'M-04' : 'M-05'; }, 900);
    };
    window.__demoOrder = async (seq) => { // 녹화용: 카드를 차례로 이동
      for (const [e, s] of seq) { const c = $(`.ecard[data-e="${e}"]`); const sl = $$('.slot')[s]; await flyTo(c, sl); place(c, sl); await wait(350); }
    };
  }
};
async function flyTo(card, slot) {
  if (CAP) return;
  const a = card.getBoundingClientRect(), b = slot.getBoundingClientRect();
  const ghost = card.cloneNode(true); Object.assign(ghost.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', zIndex: 99, margin: 0, pointerEvents: 'none', boxShadow: '0 20px 40px rgba(0,0,0,.25)' });
  document.body.appendChild(ghost); card.style.visibility = 'hidden';
  await ghost.animate([{ transform: 'translate(0,0) rotate(0)' }, { transform: `translate(${(b.left - a.left) * .5}px,${(b.top - a.top) * .5 - 40}px) rotate(-4deg) scale(1.06)` }, { transform: `translate(${b.left - a.left + 6}px,${b.top - a.top + 6}px) rotate(0) scale(1)` }], { duration: 650, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' }).finished;
  ghost.remove(); card.style.visibility = '';
}

/* 14 관문③ 줄긋기 */
const CAUSE = [['나당 동맹 체결', '648년'], ['연개소문 사후 형제들의 다툼', '665년 무렵 이후'], ['매소성·기벌포 전투 승리', '675·676년']];
const EFFECT = [['남생의 항복과 평양성 함락', '668년'], ['나당 전쟁 종료와 삼국 통일', '676년'], ['나당 연합군의 백제 공격', '660년']];
S['M-04'] = {
  html: () => `${mapBack({ gates: ['기벌포'], n: 23 })}<div class="modal wide" style="width:820px">
    <button class="x" onclick="location.hash='M-01'">✕</button>
    <span class="pill silla">★ 통일 관문 3/3 · 기벌포(금강 하구) · 줄긋기</span>
    <h3>원인과 결과를 알맞게 이어 보세요.</h3>
    <p class="q">왼쪽 원인을 누른 뒤 오른쪽 결과를 누르면 선이 이어져요.</p>
    <div class="lines" id="ln"><svg id="lsvg"></svg>
      <div class="col l">${CAUSE.map(([t, y], i) => `<div class="node" data-l="${i}"><small>원인 ${'ABC'[i]}</small>${t}<span class="pin"></span></div>`).join('')}</div><div></div>
      <div class="col r">${EFFECT.map(([t, y], i) => `<div class="node" data-r="${i}"><small>결과 ${'가나다'[i]}</small>${t}<span class="pin"></span></div>`).join('')}</div>
    </div>
    <div class="mfoot"><span class="muted">선을 다시 누르면 지울 수 있어요</span><button class="btn" id="sb">정답 확인</button></div>
  </div>`,
  init() {
    const ans = { 0: 2, 1: 0, 2: 1 }, links = {};
    let cur = null;
    const draw = () => {
      const box = $('#ln').getBoundingClientRect(); const svg = $('#lsvg');
      svg.innerHTML = Object.entries(links).map(([l, r]) => {
        const a = $(`.node[data-l="${l}"] .pin`).getBoundingClientRect(), b = $(`.node[data-r="${r}"] .pin`).getBoundingClientRect();
        const x1 = a.left - box.left + 7, y1 = a.top - box.top + 7, x2 = b.left - box.left + 7, y2 = b.top - box.top + 7;
        return `<path d="M${x1},${y1} C${x1 + 70},${y1} ${x2 - 70},${y2} ${x2},${y2}"/>`;
      }).join('');
      $$('.node').forEach((n) => n.classList.toggle('done', n.dataset.l in links || Object.values(links).map(String).includes(n.dataset.r)));
    };
    $$('.node[data-l]').forEach((n) => n.onclick = () => { $$('.node').forEach((x) => x.classList.remove('on')); cur = n.dataset.l; n.classList.add('on'); });
    $$('.node[data-r]').forEach((n) => n.onclick = () => { if (cur == null) return; Object.keys(links).forEach((k) => { if (links[k] == n.dataset.r) delete links[k]; }); links[cur] = +n.dataset.r; cur = null; $$('.node').forEach((x) => x.classList.remove('on')); draw(); });
    const pre = qp('s');
    if (pre === 'done' || CAP) { Object.assign(links, ans); requestAnimationFrame(() => requestAnimationFrame(draw)); }
    $('#sb').onclick = () => { const ok = Object.keys(ans).every((k) => links[k] === ans[k]); if (ok) location.hash = 'M-06'; else $('#ln').style.animation = 'shake .5s'; };
    window.__demoLines = async () => { for (const [l, r] of [[0, 2], [1, 0], [2, 1]]) { $(`.node[data-l="${l}"]`).click(); await wait(500); $(`.node[data-r="${r}"]`).click(); await wait(800); } };
  }
};
/* 15 오답 */
S['M-05'] = { html: () => `${mapBack({ gates: ['사비', '기벌포'], n: 22 })}${orderModal('wrong')}` };
/* 16 정답 · 인생네컷 */
S['M-06'] = {
  html: () => {
    const shot = qp('s') === 'shot';
    const poses = [['v', 'peace', '브이'], ['cheer', 'cheer', '만세'], ['heart', 'heart', '하트'], ['salute', 'salute', '경례']];
    return `${header('map')}<div class="page" style="padding-top:16px"><h1 class="h1" style="font-size:26px">${bud('silla', 'h1b')}내 나라로 삼국을 통일하라!</h1><div class="mapwrap"><div class="mapbox">${mapSVG({ gates: [], fillAnim: ['기벌포'] })}</div>${mapPanel({ n: 24, cuts: 5 })}</div></div><div class="scrim" style="animation-delay:1s"></div>
  <div class="modal pose" style="width:880px;animation-delay:1.1s">
    <span class="pill silla">★ 통일 관문 3/3 정복 · 인생네컷 6 / 6</span>
    <h3 style="font-size:24px">통일 관문 '기벌포' 정복! 문무왕과 인생네컷을 찍어요</h3>
    <div class="posewrap">
      <div><div class="q" style="margin:0 0 10px">1. 포즈를 골라 주세요</div>
        <div class="poses">${poses.map(([k, e, t], n) => `<button class="pz ${n === 0 ? 'on' : ''}" data-p="${k}"><span class="pe">${ic(e)}</span>${t}</button>`).join('')}</div>
        <div class="q" style="margin:16px 0 8px">2. 함께 찍을 인물</div>
        <div class="figrow"><span class="fg on" style="background-image:url(${IMG}munmu.jpg)"></span><span class="fg lock" style="background-image:url(${IMG}kimyusin.jpg)"></span><span class="fg lock" style="background-image:url(${IMG}kimchunchu.jpg)"></span><span class="muted" style="font-size:12px">기벌포에서는 문무왕과 찍어요</span></div>
        <button class="btn" id="shoot" style="width:100%;margin-top:20px">${ic('camera')}찰칵! 인생네컷 찍기</button>
        <p class="muted" style="font-size:12px;margin-top:10px">인생네컷은 캐릭터 그림으로 만들어요. 실제 사진은 쓰지 않아요.</p>
      </div>
      <div class="shotbox ${shot ? 'shot' : ''}" id="strip"><div class="ready">${ic('camera')}<br>포즈를 고르고<br>찰칵!</div><div class="cutflip"><div class="cd"><img src="${IMG}cut2.jpg" alt="문무왕과 하늘의 인생네컷 그림"><div class="cp">문무왕 × 하늘 · 기벌포에서</div></div></div></div></div>
    </div>
    ${shot ? '<a class="btn" href="#M-07" style="width:100%;margin-top:16px">지도로 돌아가기</a>' : ''}
  </div>`;
  },
  init() {
    const setPose = (k) => { $$('.pz').forEach((b) => b.classList.toggle('on', b.dataset.p === k)); };
    $$('.pz').forEach((b) => b.onclick = () => setPose(b.dataset.p));
    $('#shoot').onclick = async () => {
      const st = $('#strip'); st.classList.remove('shot'); void st.offsetWidth; st.classList.add('flash');
      await wait(600); st.classList.add('shot'); confetti(60); await wait(1600); location.hash = 'M-07';
    };
    window.__demoPose = async () => { for (const k of ['cheer', 'heart', 'v']) { setPose(k); await wait(700); } $('#shoot').click(); };
  }
};
function confetti(n) {
  const c = document.createElement('div'); c.className = 'confetti'; document.body.appendChild(c);
  const cols = ['#f2b705', '#e5484d', '#4f8fd6', '#17a35b', '#8b5cf6', '#16191f'];
  for (let i = 0; i < n; i++) { const p = document.createElement('i'); p.style.left = Math.random() * 100 + '%'; p.style.background = cols[i % cols.length]; p.style.animationDelay = Math.random() * .8 + 's'; p.style.animationDuration = 2 + Math.random() * 1.5 + 's'; c.appendChild(p); }
  setTimeout(() => c.remove(), 4500);
}
/* 17 통일 완성 */
S['M-07'] = {
  html: () => `${header('map')}<div class="page" style="padding-top:16px"><h1 class="h1" style="font-size:26px">${bud('silla', 'h1b')}내 나라로 삼국을 통일하라!</h1><div class="mapwrap">
    <div class="mapbox" id="m7">${mapSVG({ gates: [] })}
      <div class="banner">${ic('sparkle')}축하해요! <span>신라</span>로 삼국을 통일했어요</div>
      <div class="gsay">${bud('guide')}<div>게임에서는 네가 고른 나라가 통일했지만,<br><em>실제 역사에서는 신라가 676년에 삼국 통일</em>을 이루었어!</div><a class="btn" href="#M-08" style="margin-left:auto">수료증 받기</a></div>
    </div>${mapPanel({ n: 24, cuts: 6 })}</div></div>${fab()}`,
  init() {
    if (CAP) return;
    const ps = $$('#m7 .rg'); ps.forEach((p) => { p.style.transition = 'none'; p.style.fill = '#fbfbf9'; });
    const order = [...ps].sort((a, b) => { const A = window.MAP.regions.find((r) => r.name === a.dataset.n), B = window.MAP.regions.find((r) => r.name === b.dataset.n); return Math.hypot(A.cx - 1238, A.cy - 966) - Math.hypot(B.cx - 1238, B.cy - 966); });
    setTimeout(() => order.forEach((p, i) => { p.style.transition = `fill .5s ease ${i * 0.05}s`; p.style.fill = '#f2b705'; }), 300);
    setTimeout(() => confetti(80), 1500);
  }
};
/* 18 수료증 */
S['M-08'] = {
  html: () => `${mapBack({ gates: [], n: 24, cuts: 6 })}<div class="modal cert">
    <button class="x" onclick="location.hash='M-07'">✕</button>
    <span class="pill dark">1~6차시 시간 여행 완료</span>
    <div class="certbox">
      <div class="paper">
        <div class="tt">CERTIFICATE</div><h2>Historia 시간 여행 수료증</h2>
        <p><b>하늘</b> 님은 1~6차시 시간 여행을 마치고<br>삼국 통일의 순간을 지켜 냈습니다.</p>
        <div class="cuts6">${['cut1', 'cut2', 'cut3', 'cut1', 'cut3', 'cut2'].map((c, i) => `<div class="d${i + 2}" style="background-image:url(${IMG}${c}.jpg)"></div>`).join('')}</div>
        <div class="dt">2026년 11월 30일 · Historia</div><div class="seal">Historia<br>수료</div>
      </div>
      <div class="rank">
        <div class="me2"><b style="font-size:15px">나의 결과</b><div class="grid3"><div>정답률(첫 시도)<b>85%</b></div><div>정복한 지역<b>24/24</b></div><div>학급 순위 ${ic('lock')}<b>3위</b></div></div><p class="muted" style="font-size:12px;margin-top:8px">내 순위는 나와 선생님만 볼 수 있어요.</p></div>
        <div class="top5"><b style="font-size:15px">우리 반 상위 5명</b><span class="muted" style="font-size:12px;margin-left:6px">수업 전 공지된 방식</span><ul style="margin-top:8px">${['별빛', '바람', '하늘', '새벽', '구름'].map((n, i) => `<li><span class="n">${i + 1}</span>${n}${n === '하늘' ? ' <span class="pill silla" style="padding:2px 8px">나</span>' : ''}</li>`).join('')}</ul></div>
        <div style="display:flex;gap:10px"><button class="btn line" style="flex:1">게시판에 올리기</button><a class="btn" href="#B-01" style="flex:1">보드게임 대기실로</a></div>
      </div>
    </div>
  </div>`
};

/* ---------- 보드게임 ---------- */
const CELLS = [['출발', 'sp', '+200냥'], ['소수림왕', 'goguryeo'], ['광개토대왕', 'goguryeo'], ['장수왕', 'goguryeo'], ['광개토대왕릉비', 'goguryeo'], ['가야의 철', 'gaya'], ['대가야', 'gaya'], ['근초고왕', 'baekje'], ['칠지도', 'baekje'], ['나제 동맹', 'baekje'], ['성왕', 'baekje'], ['쉬어 가기', 'sp', '도감 보기'], ['진흥왕', 'silla'], ['북한산 순수비', 'silla'], ['신라 금관', 'silla'], ['나당 동맹', 'war'], ['황산벌 전투', 'war'], ['사비성 함락', 'war'], ['평양성 함락', 'war'], ['매소성 전투', 'war'], ['기벌포 전투', 'war'], ['쉬어 가기', 'sp', '도감 보기']];
const POS = (() => { const p = []; for (let c = 7; c >= 1; c--) p.push([c, 6]); for (let r = 5; r >= 1; r--) p.push([1, r]); for (let c = 2; c <= 7; c++) p.push([c, 1]); for (let r = 2; r <= 5; r++) p.push([7, r]); return p; })();
const TEAMS = [['1팀', '#2b3a67'], ['2팀', '#e5484d'], ['3팀', '#12a594'], ['4팀', '#8b5cf6']];
const OWN = { 1: 0, 2: 0, 4: 2, 7: 0, 8: 1, 9: 2, 12: 1, 13: 1, 16: 0, 18: 3, 19: 1, 20: 2, 10: 1 };
/* 말: 동상 모양 (홀수 팀 장군 · 짝수 팀 신하). 받침대 띠와 투구 깃은 팀 색 */
const statue = (t) => {
  const c = TEAMS[t][1];
  const base = `<ellipse cx="20" cy="62" rx="15" ry="3" fill="rgba(0,0,0,.22)"/><path d="M5 52h30l-2.5 9h-25z" fill="#d8d0bf"/><path d="M20 52h15l-2.5 9H20z" fill="#bdb4a2"/><rect x="8" y="48.5" width="24" height="5" rx="1.2" fill="${c}"/>`;
  const general = `<rect x="29.2" y="7" width="1.8" height="42" fill="#4f391c"/><path d="M30.1 1.5l3 7h-6z" fill="#4f391c"/>
    <path d="M13 49 L15 30 Q20 26 25 30 L27 49Z" fill="#8b6a3e"/><path d="M20 27 Q25 28 25 30 L27 49 H20Z" fill="#6d5130"/>
    <path d="M11.5 33 Q20 26.5 28.5 33 L29.5 38.5 Q20 34 10.5 38.5Z" fill="#76582f"/><rect x="27.5" y="33" width="3.6" height="4" rx="1.5" fill="#6d5130"/>
    <ellipse cx="12.5" cy="39" rx="4.2" ry="6.4" fill="#5f4520"/><circle cx="12.5" cy="39" r="1.3" fill="#b08a55"/>
    <circle cx="20" cy="22.5" r="4.8" fill="#9a7745"/><path d="M14.6 22 Q20 12.5 25.4 22Z" fill="#6d5130"/><path d="M13.6 22.4h12.8" stroke="#5a4120" stroke-width="1.6"/>
    <path d="M20 14 q1.5-6 6-7 q-1 4.5-4 8z" fill="${c}"/>`;
  const official = `<path d="M11.5 49 Q12.5 34 16 30 Q20 27 24 30 Q27.5 34 28.5 49Z" fill="#8b6a3e"/><path d="M20 28 Q24 28.5 24 30 Q27.5 34 28.5 49 H20Z" fill="#6d5130"/>
    <path d="M13 33 Q20 41 27 33 L28 40.5 Q20 45.5 12 40.5Z" fill="#76582f"/><rect x="19" y="31" width="2.2" height="11" rx="1" fill="#e9dfc6"/>
    <circle cx="20" cy="23" r="4.8" fill="#9a7745"/><rect x="15.6" y="14.5" width="8.8" height="6.4" rx="2" fill="#3a2a16"/><rect x="10" y="17" width="20" height="1.8" rx=".9" fill="#3a2a16"/>
    <path d="M13.5 49h13" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 40 66" aria-hidden="true">${base}${t % 2 ? official : general}</svg>`;
};
/* 칸 위 랜드마크 (입체 그림) */
const LMK = {
  stele: `<path d="M16 56h28l-3 5H19z" fill="#c9c0ae"/><path d="M23 56V13l7-5 7 5v43z" fill="#a39d91"/><path d="M30 8l7 5v43h-7z" fill="#857f74"/><path d="M26 18v32M29 18v32M33 18v32" stroke="#6f695f" stroke-width=".9" opacity=".7"/>`,
  tomb: `<ellipse cx="30" cy="57" rx="27" ry="4" fill="rgba(0,0,0,.18)"/><path d="M4 56 Q30 14 56 56Z" fill="#86ad70"/><path d="M30 20 Q46 30 56 56H30Z" fill="#6f9a5c"/><path d="M14 46 Q30 34 46 46" stroke="#a7c792" stroke-width="1.4" fill="none"/>`,
  crown: `<path d="M12 50h36l-2 7H14z" fill="#b98a14"/><path d="M14 50V30l4 4V22l4 6v-6l4 4V16l4 6 4-6v12l4-4v6l4-6v12l4-4v20z" fill="#e3b425"/><path d="M30 16l4 6v28h-4z" fill="#c99a16"/><g fill="#5fae7a"><circle cx="18" cy="36" r="1.6"/><circle cx="24" cy="40" r="1.6"/><circle cx="36" cy="40" r="1.6"/><circle cx="42" cy="36" r="1.6"/><circle cx="30" cy="44" r="1.6"/></g>`,
  gate: `<rect x="3" y="34" width="54" height="23" fill="#cbbfa8"/><rect x="30" y="34" width="27" height="23" fill="#b3a68d"/><path d="M3 34h54" stroke="#9c8f77" stroke-width="2"/><path d="M24 57V46a6 6 0 0 1 12 0v11z" fill="#4a3f33"/>
    <rect x="13" y="24" width="34" height="10" fill="#8E2F27"/><path d="M17 24v10M25 24v10M35 24v10M43 24v10" stroke="#6b221c" stroke-width="1.4"/>
    <path d="M5 26 Q30 15 55 26 L51 21 Q30 9 9 21Z" fill="#3e4248"/><path d="M30 9 Q42 13 51 21 L55 26 Q44 21 30 20Z" fill="#2f3237"/>`,
  fort: `<ellipse cx="30" cy="57" rx="28" ry="4" fill="rgba(0,0,0,.16)"/><path d="M2 57 Q30 14 58 57Z" fill="#8fb07a"/><path d="M30 22 Q46 32 58 57H30Z" fill="#79a065"/>
    <path d="M9 46 L19 35 L30 30 L41 35 L51 46" stroke="#d6ccb6" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M9 42 L19 31 L30 26 L41 31 L51 42" stroke="#d6ccb6" stroke-width="3" stroke-dasharray="3 3" fill="none"/>`,
};
const LMK_AT = { 4: 'stele', 6: 'tomb', 13: 'stele', 14: 'crown', 17: 'gate', 18: 'gate', 19: 'fort' };
function boardHTML({ tok = [3, 12, 9, 20], own = OWN, hl = null } = {}) {
  const at = (ci) => { const [c, r] = POS[ci]; return `left:${(c - .5) / 7 * 100}%;top:${(r - .5) / 6 * 100}%`; };
  const cells = CELLS.map(([n, k, s], i) => { const [c, r] = POS[i]; return `<div class="cell ${k === 'sp' ? 'special' : k} ${hl === i ? 'hl' : ''}" style="grid-column:${c};grid-row:${r}">${k === 'sp' ? `<b style="font-size:12px">${n}</b><small style="font-size:9px;font-weight:600;color:var(--mute)">${s}</small>` : `<span class="band"></span>${n}`}${own[i] != null ? `<span class="flag" style="background:${TEAMS[own[i]][1]}"></span>` : ''}</div>`; }).join('');
  const lmks = Object.entries(LMK_AT).map(([ci, k]) => `<div class="lmk" style="${at(+ci)}"><svg viewBox="0 0 60 62" aria-hidden="true">${LMK[k]}</svg></div>`).join('');
  const toks = tok.map((ci, t) => { const [c, r] = POS[ci]; const off = [[-12, -10], [12, -10], [-12, 12], [12, 12]][t]; return `<div class="token" id="tk${t}" title="${TEAMS[t][0]} 말" style="left:calc(${(c - .5) / 7 * 100}% + ${off[0]}px);top:calc(${(r - .5) / 6 * 100}% + ${off[1]}px)">${statue(t)}</div>`; }).join('');
  return `<div class="board3d"><div class="board">${cells}<div class="center"><div class="logo3d">HISTORIA</div></div></div>${lmks}${toks}</div>`;
}
/* 배경: 기와집 · 성문 · 산성 */
const giwa = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="28" rx="52" ry="6" fill="rgba(60,45,20,.12)"/><rect x="-42" y="19" width="84" height="7" fill="#cdbfa4"/><rect x="-34" y="-6" width="68" height="25" fill="#f4eddd"/><path d="M-34 -6h68v25h-68z" fill="none" stroke="#8a6b4a" stroke-width="1.5"/>${[-31, -11, 8, 27].map((cx) => `<rect x="${cx}" y="-6" width="4" height="25" fill="#7a5636"/>`).join('')}<rect x="-6" y="2" width="12" height="17" fill="#a98a62"/><path d="M-52 -3 Q-41 -7 -37 -22 L37 -22 Q41 -7 52 -3 Q0 -11 -52 -3Z" fill="#4b5058"/><path d="M-37 -22 L-21 -34 H21 L37 -22Z" fill="#5d636d"/><path d="M-23 -34 H23" stroke="#3a3e45" stroke-width="3" stroke-linecap="round"/></g>`;
const gateBg = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-110" y="0" width="220" height="60" fill="#d3c7ae"/><rect x="0" y="0" width="110" height="60" fill="#c2b59a"/><path d="M-110 0h220" stroke="#a89a7f" stroke-width="3"/>${Array.from({ length: 11 }, (_, i) => `<rect x="${-108 + i * 20}" y="-10" width="12" height="10" fill="#d3c7ae"/>`).join('')}<path d="M-18 60V30a18 18 0 0 1 36 0v30z" fill="#4a3f33"/><rect x="-56" y="-34" width="112" height="24" fill="#8E2F27"/>${[-48, -24, 0, 24, 48].map((cx) => `<rect x="${cx - 2}" y="-34" width="4" height="24" fill="#6b221c"/>`).join('')}<path d="M-82 -30 Q-60 -36 -54 -52 L54 -52 Q60 -36 82 -30 Q0 -42 -82 -30Z" fill="#3e4248"/><path d="M-54 -52 L-34 -68 H34 L54 -52Z" fill="#50555d"/></g>`;
const scenery = () => `<svg class="scn" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <path d="M0 300 L110 240 L230 285 L370 190 L520 270 L650 215 L800 275 L960 195 L1100 260 L1250 205 L1400 270 L1600 225 V430 H0Z" fill="#e2d9c1"/>
  <path d="M370 190 L520 270 L650 215 L800 275 L960 195 L1100 260" fill="none" stroke="#c4b897" stroke-width="7" stroke-linejoin="round"/>
  <path d="M370 182 L520 262 L650 207 L800 267 L960 187 L1100 252" fill="none" stroke="#c4b897" stroke-width="5" stroke-dasharray="7 7" stroke-linejoin="round"/>
  <path d="M0 360 L160 300 L330 350 L500 290 L700 345 L900 300 L1080 350 L1260 295 L1440 345 L1600 310 V460 H0Z" fill="#d6cdb1"/>
  ${gateBg(800, 248, .55)}
  ${giwa(130, 520, 1.15)}${giwa(250, 560, .9)}${giwa(1480, 520, 1.1)}${giwa(1370, 565, .85)}
  ${giwa(110, 840, 1.4)}${giwa(300, 870, 1.1)}${giwa(1290, 860, 1.2)}${giwa(1490, 830, 1.35)}
</svg>`;
const teamCard = (t, coin, land, pos, now = false, extra = '') => `<div class="team ${now ? 'now' : ''}" style="${pos};--tc:${TEAMS[t][1]}"><div class="h"><span class="tphoto" title="팀 사진은 나중에 넣어요">팀 사진<br>추가 예정</span><span class="tn">${TEAMS[t][0]}${t === 1 ? ' <small style="font-size:11px;color:var(--mute);font-weight:700">우리 팀</small>' : ''}</span>${now ? '<span class="tag">차례</span>' : ''}</div><div class="s"><div>보유 코인<b>${coin}냥</b></div><div>차지한 땅<b>${land}칸</b></div></div>${extra}</div>`;
const boardScreen = ({ coins = [1250, 980, 870, 700], lands = [4, 4, 3, 2], now = 1, tok, own, hl, hud = true, dice = ic('dice') } = {}) => `${header('board')}<div class="bg-wrap">${scenery()}
  ${boardHTML({ tok, own, hl })}
  ${teamCard(0, coins[0], lands[0], 'left:32px;top:96px', now === 0)}${teamCard(1, coins[1], lands[1], 'right:32px;top:96px', now === 1)}${teamCard(2, coins[2], lands[2], 'left:32px;bottom:32px', now === 2)}${teamCard(3, coins[3], lands[3], 'right:32px;bottom:32px', now === 3)}
  ${hud ? `<div class="hud"><div class="tm">남은 시간<b id="clk">25:00</b></div><div class="turn"><i style="width:14px;height:14px;border-radius:50%;background:${TEAMS[now][1]}"></i>${TEAMS[now][0]} 차례예요</div><div style="display:flex;gap:10px;justify-content:center;align-items:center"><span class="dice" id="dc">${dice}</span><button class="btn" id="roll">주사위 굴리기</button></div><div class="muted" style="font-size:11px;margin-top:10px">이번 차례: 하늘 (2팀 3번째)</div></div>` : ''}
</div>`;

S['B-00'] = {
  html: () => `${header('board')}<div class="lockp"><div>
    <div class="lk">${ic('lock')}</div>
    <h1>보드게임은 실시간 쌍방향 수업이 시작되면 열려요</h1>
    <p class="muted" style="margin-top:10px;line-height:1.7">6차시 실시간 수업 · 11월 30일(월) 15:00 시작<br>그동안 대화형 스토리와 땅따먹기를 먼저 마쳐 두세요.</p>
    <div class="ct"><div>수업 시작까지<b>00:14:52</b></div><div>우리 팀<b style="display:flex;align-items:center;gap:8px"><i style="width:16px;height:16px;border-radius:50%;background:${TEAMS[1][1]}"></i>2팀 · 6명</b></div><div>오늘 할 일<b>스토리 → 땅따먹기</b></div></div>
    <div style="display:flex;gap:10px;justify-content:center;margin-top:24px"><a class="btn" href="#L-01">대화형 스토리 하러 가기</a><a class="btn ghost" href="#D-01">도감 둘러보기</a></div>
  </div></div>${fab()}`
};
S['B-01'] = {
  html: () => {
    const locked = qp('s') === 'lock';
    return `${header('board')}<div class="page">
    <p class="kicker2 a-up">실시간 수업이 시작되어 보드게임이 열렸어요</p>
    <h1 class="h1 a-up d1" style="margin-top:12px">${bud('baek', 'h1b')}팀 대항 삼국 부루마블</h1>
    <p class="sub a-up d2">1~6차시에 배운 삼국 시대 전체를 팀과 함께 복습해요.</p>
    <div class="lobby">
      <div class="card a-up d2" style="padding:24px">
        <div class="boxh">우리 팀 <span style="display:flex;align-items:center;gap:8px"><i style="width:14px;height:14px;border-radius:50%;background:${TEAMS[1][1]};display:inline-block"></i>2팀</span><span style="margin-left:auto;display:flex;gap:8px"><span class="lb-st ok">${ic('mic')}팀 마이크 켜짐</span><span class="lb-st">${ic('chat')}팀 채팅</span></span></div>
        <div class="mem">${['하늘', '별빛', '도윤', '서아', '지호', '민준'].map((n, i) => `<div class="${n === '하늘' ? 'me3' : ''}"><i style="background-image:url(${IMG}${['cut1', 'cut2', 'cut3'][i % 3]}.jpg)"></i>${n}<span class="muted" style="margin-left:auto;font-size:11px">${i + 1}번</span></div>`).join('')}</div>
        <p class="muted" style="font-size:13px;margin-top:12px">주사위는 팀원이 번호 순서대로 돌아가며 굴려요. 오늘 하늘 님은 <b style="color:var(--ink)">3번째</b>예요.</p>
        <div class="boxh" style="margin-top:22px">게임 규칙</div>
        <div class="rules">${[['coin', '팀마다 <b>1,000냥</b>으로 시작해요'], ['help', '주인 없는 땅에 도착하면 <b>퀴즈</b>를 맞혀 땅을 차지해요 (30초)'], ['toll', '다른 팀 땅에 도착하면 <b>통행료</b>를 내요'], ['flag', '판을 한 바퀴 돌 때마다 <b>+200냥</b>'], ['eye', '코인을 모두 잃으면 <b>관전 퀴즈</b> 3개 연속 정답으로 복귀']].map(([i, t]) => `<div><span class="ri">${ic(i)}</span><span>${t}</span></div>`).join('')}</div>
      </div>
      <div class="card a-up d3 ${locked ? '' : ''}" style="padding:24px;display:flex;flex-direction:column">
        ${locked ? `<div style="flex:1;display:grid;place-items:center;text-align:center"><div><div style="font-size:54px">${ic('lock')}</div><h3 style="font-size:22px;margin-top:10px">보드게임은 선생님이 열어 줘요</h3><p class="muted" style="margin-top:8px;line-height:1.6">그동안 도감을 둘러보거나<br>지난 이야기를 다시 볼 수 있어요.</p><div style="display:flex;gap:8px;justify-content:center;margin-top:18px"><a class="btn ghost sm" href="#D-01">도감 둘러보기</a><a class="btn ghost sm" href="#L-01">지난 이야기</a></div></div></div>`
        : `<div class="boxh">선생님이 게임을 열었어요 <span class="lb-st ok"><i class="dot"></i>4팀 모두 입장</span></div>
        <div style="flex:1;display:grid;place-items:center"><div style="text-align:center"><div class="muted" style="font-size:14px;font-weight:700">모든 팀이 함께 시작해요</div><div class="count" id="cnt">00:12</div><div class="muted" style="font-size:13px">제한 시간 25분, 시간이 끝나면 코인 순으로 순위를 정해요</div></div></div>
        <div class="lb-teams">${TEAMS.map(([n, c], i) => `<div><i style="display:block;width:22px;height:22px;border-radius:50%;background:${c};margin:0 auto 6px"></i>${n}<small style="display:block;color:var(--ok);font-size:11px">준비 완료</small></div>`).join('')}</div>
        <a class="btn" href="#B-02" style="margin-top:16px">준비 완료</a>`}
      </div>
    </div></div>${fab()}`;
  },
  init() { if (CAP || !$('#cnt')) return; let s = 12; const t = setInterval(() => { if (!$('#cnt')) return clearInterval(t); s = Math.max(0, s - 1); $('#cnt').textContent = '00:' + String(s).padStart(2, '0'); }, 1000); }
};
S['B-02'] = {
  html: () => boardScreen(),
  init() {
    let clk = 25 * 60; const ti = setInterval(() => { if (!$('#clk')) return clearInterval(ti); clk--; $('#clk').textContent = `${String(Math.floor(clk / 60)).padStart(2, '0')}:${String(clk % 60).padStart(2, '0')}`; }, 1000);
    $('#roll').onclick = async () => {
      const d = $('#dc'); d.classList.add('roll');
      for (let i = 0; i < 8; i++) { d.textContent = 1 + Math.floor(Math.random() * 6); await wait(80); }
      d.textContent = 3; d.classList.remove('roll'); await wait(300);
      let at = 12; const tk = $('#tk1');
      for (let s = 0; s < 3; s++) { at++; const [c, r] = POS[at]; tk.style.left = `calc(${(c - .5) / 7 * 100}% + 12px)`; tk.style.top = `calc(${(r - .5) / 6 * 100}% - 10px)`; tk.classList.remove('hop'); void tk.offsetWidth; tk.classList.add('hop'); await wait(380); }
      $$('.cell')[15].classList.add('hl'); await wait(600); location.hash = 'B-03';
    };
  }
};
S['B-03'] = {
  html: () => `${boardScreen({ tok: [3, 15, 9, 20], hl: 15, dice: 3 })}<div class="scrim"></div>
  <div class="modal" style="left:calc(50% - 160px);width:540px">
    <span class="pill war">● 통일 전쟁 칸 · 나당 동맹</span>
    <h3>648년 당 태종과 동맹을 맺은<br>신라의 인물은?</h3>
    <div class="timer"><span style="font-size:13px;font-weight:800;color:var(--bad)">${ic('timer')}30초</span><div class="tb"><i></i></div></div>
    <input class="inp" id="ans" placeholder="정답을 입력해 주세요" value="${CAP ? '김춘추' : ''}">
    <button class="btn" id="sb" style="width:100%;margin-top:12px">정답 확인</button>
    <p class="muted" style="font-size:12px;margin-top:12px;text-align:center">팀원과 상의해서 풀어요 · 마이크와 채팅은 우리 팀끼리만 연결돼요</p>
  </div>
  <div class="chat"><div class="h">${ic('chat')}2팀 채팅<span class="mic">${ic('mic')}팀 마이크 ON</span></div><div class="b">
    <div class="msg" style="animation-delay:.4s"><small>별빛</small>나당 동맹이면 김춘추 아님?</div>
    <div class="msg" style="animation-delay:1.2s"><small>도윤</small>ㅇㅇ 648 나당동맹 김춘추 맞음</div>
    <div class="msg mine" style="animation-delay:2s"><small>하늘</small>입력할게!</div>
  </div><div class="f"><div>팀원에게 메시지 보내기…</div></div></div>`,
  init() {
    const go = () => { const v = $('#ans').value.replace(/\s/g, ''); location.hash = v === '김춘추' ? 'B-04' : 'B-04?s=bad'; };
    $('#sb').onclick = go; $('#ans').onkeydown = (e) => e.key === 'Enter' && go();
    window.__demoType = async () => { const i = $('#ans'); i.focus(); for (const ch of '김춘추') { i.value += ch; await wait(260); } await wait(500); go(); };
  }
};
S['B-04'] = {
  html: () => {
    const s = qp('s') || 'ok';
    const own2 = { ...OWN, 15: 1 };
    const body = s === 'ok' ? `<span class="pill" style="background:#ecfbf2;color:var(--ok)">✓ 정답</span><h3>정답! '나당 동맹' 땅을 차지했어요</h3>
      <div class="feed ok">김춘추는 648년 당에 건너가 당 태종과 동맹을 맺었어요. 2팀의 땅이 <b>5칸</b>이 되었어요.</div>`
      : s === 'bad' ? `<span class="pill" style="background:#fff0f0;color:var(--bad)">✕ 오답</span><h3>아쉬워요. 정답은 '김춘추'예요</h3><div class="feed bad">김춘추는 648년 당에 건너가 당 태종과 동맹을 맺었어요.</div><p class="muted" style="font-size:13px;margin-top:10px">차례가 3팀으로 넘어가요.</p>`
      : `<span class="pill" style="background:#fff4cf;color:#8a6500">${ic('toll')}통행료</span><h3>1팀의 '황산벌 전투' 땅이에요</h3><div class="feed" style="background:var(--soft)">1팀에게 통행료 <b>100냥</b>을 냈어요. (2팀 980냥 → 880냥)</div>`;
    return `${boardScreen({ tok: [3, 15, 9, 20], own: s === 'ok' ? own2 : OWN, hl: 15, dice: 3, lands: [4, s === 'ok' ? 5 : 4, 3, 2] })}<div class="scrim" style="background:rgba(18,22,30,.25)"></div>
    <div class="modal" style="width:500px;text-align:center">${body}<button class="btn" style="width:100%;margin-top:18px" onclick="location.hash='B-05'">확인</button></div>`;
  }
};
S['B-05'] = {
  html: () => `${boardScreen({ coins: [1480, 1120, 870, 0], lands: [6, 5, 3, 0], now: 2, tok: [6, 15, 11, 20] })}
  <div class="modal" style="left:auto;right:28px;top:auto;bottom:24px;transform:none;width:430px;animation:up .6s var(--ease) both">
    <span class="pill" style="background:#efe8ff;color:#6b3fd4">${ic('eye')}관전 퀴즈 · 4팀</span>
    <h3 style="font-size:19px">4팀은 코인을 모두 잃었어요.<br>관전 퀴즈 3개를 연속으로 맞히면<br>300냥을 받고 돌아올 수 있어요!</h3>
    <div style="display:flex;gap:6px;margin-top:14px;align-items:center;font-size:13px;font-weight:700">연속 정답 <span style="display:flex;gap:4px">${[1, 1, 0].map((o) => `<i style="width:28px;height:8px;border-radius:var(--r);background:${o ? 'var(--ok)' : 'var(--soft2)'}"></i>`).join('')}</span> 2 / 3</div>
    <div style="margin-top:16px;padding:16px;border-radius:var(--r);background:var(--soft);font-size:16px;font-weight:800;line-height:1.5">고구려가 나당 연합군에 멸망한 해는 668년이다.</div>
    <div class="opts" style="margin-top:12px"><button class="opt" style="justify-content:center;font-size:24px;color:var(--ok)">O</button><button class="opt" style="justify-content:center;font-size:24px;color:var(--bad)">X</button></div>
    <p class="muted" style="font-size:12px;margin-top:10px">관전 퀴즈 점수는 순위에 들어가지 않아요 · 도감을 보면서 풀어도 돼요</p>
  </div>`
};
S['B-06'] = {
  html: () => `${header('board')}<div class="page" style="text-align:center">
    <span class="pill dark a-up">게임 종료 · 25:00</span>
    <h1 class="h1 a-up d1" style="margin-top:12px;font-size:36px">${bud('baek', 'h1b')}게임 종료! 모두 수고했어요</h1>
    <div class="podium">
      <div class="pod p2"><div class="who"><i style="background:${TEAMS[0][1]}"></i>1팀<small>1,250냥 · 땅 6칸</small></div><div class="bl">2</div></div>
      <div class="pod p1"><div class="who"><i style="background:${TEAMS[1][1]}"></i>2팀 <span class="pill silla" style="padding:2px 8px">우리 팀</span><small>1,480냥 · 땅 7칸</small></div><div class="bl">${ic('trophy')}<span style="font-size:22px">1</span></div></div>
      <div class="pod p3"><div class="who"><i style="background:${TEAMS[2][1]}"></i>3팀<small>870냥 · 땅 4칸</small></div><div class="bl">3</div></div>
    </div>
    <div style="display:flex;gap:16px;justify-content:center;margin-top:22px">
      <div class="card a-up d6" style="padding:18px 22px;text-align:left;width:340px"><div class="muted" style="font-size:12px;font-weight:700">4위</div><b style="font-size:16px">4팀 · 700냥 · 땅 2칸</b></div>
      <div class="card a-up d7" style="padding:18px 22px;text-align:left;width:340px"><div class="muted" style="font-size:12px;font-weight:700">우리 팀 퀴즈 결과</div><b style="font-size:16px">2팀 정답률 78% (14문제 중 11개)</b></div>
    </div>
    <div class="gsay a-up d8" style="position:static;max-width:700px;margin:22px auto 0;background:var(--soft);box-shadow:none;text-align:left">${bud('guide')}모두 수고했어! 이제 지금까지 틀린 문제를 돌아볼 시간이야.<a class="btn" href="#R-01" style="margin-left:auto">자기성찰 하러 가기</a></div>
  </div>`,
  init() { if (!CAP) setTimeout(() => confetti(70), 900); }
};

/* ---------- 자기성찰 ---------- */
const stepper = (n) => `<div class="stepper">${['틀린 문제 보기', '체크리스트', '한두 줄 성찰'].map((t, i) => `<span class="${i < n ? 'done' : i === n ? 'on' : ''}"><b>${i < n ? '✓' : i + 1}</b>${t}</span>${i < 2 ? '<i></i>' : ''}`).join('')}</div>`;
const WQ = [
  ['3차시 · ★주요 거점', '427년 도읍을 평양으로 옮긴 고구려의 왕은?', '광개토대왕', '장수왕', '광개토대왕의 아들 장수왕이 427년 국내성에서 평양으로 도읍을 옮기고 남진 정책을 폈어요.', true],
  ['3차시', '371년 평양성을 공격해 고국원왕을 전사시킨 백제의 왕은?', '성왕', '근초고왕', '근초고왕은 371년 평양성을 공격했어요. 성왕은 538년 사비로 도읍을 옮긴 왕이에요.'],
  ['4차시', '562년 대가야를 정복한 신라의 왕은?', '법흥왕', '진흥왕', '진흥왕은 562년 대가야를 정복해 가야 땅을 모두 차지했어요.'],
  ['6차시 · ★통일 관문', '사건 순서 배열 – 3·4번째 순서', '평양성 함락 → 고구려 내분', '고구려 내분 → 평양성 함락', '연개소문이 죽은 뒤 내분이 일어나 고구려가 약해졌고, 그 뒤 668년 평양성이 함락되었어요.', true],
  ['2차시 · 2번 틀림', '372년 불교를 받아들이고 태학을 세운 고구려의 왕은?', '미천왕', '소수림왕', '소수림왕은 372년 불교를 받아들이고 태학을 세웠어요.']];
S['R-01'] = {
  html: () => `${header('')}<div class="page">
    <div style="display:flex;justify-content:space-between;align-items:center" class="a-up">${stepper(0)}<span class="pill">${ic('lock')}나와 선생님만 볼 수 있어요</span></div>
    <h1 class="h1 a-up d1" style="margin-top:16px">${bud('gaya', 'h1b')}지금까지 틀린 문제를 다시 볼까요?</h1>
    <p class="sub a-up d2">1~6차시 땅따먹기에서 틀린 문제 8개 중 5개를 골랐어요(주요 거점·여러 번 틀린 문제 먼저). 나머지 3개는 수업 후 복습함에 있어요.</p>
    <div class="rf"><div class="wq">${WQ.map(([m, q, a, r, ex, star], i) => `<div class="wqi d${i + 2}"><div class="n ${star ? 'star' : ''}">${star ? '★' : i + 1}</div><div><div class="meta">${m}</div><h4>${q}</h4><div class="ans"><span class="mine">내 답: ${a}</span><span class="right">정답: ${r}</span></div><div class="ex">${ex}</div></div><a class="lnk" href="#D-01" style="white-space:nowrap">${ic('book')}도감</a></div>`).join('')}</div>
    <div><div class="card a-up d3" style="padding:22px"><b style="font-size:16px">나의 땅따먹기 기록</b><div class="kpis" style="grid-template-columns:1fr 1fr;margin-top:12px"><div class="kpi"><small>전체 문제</small><b>54</b></div><div class="kpi"><small>정답률(첫 시도)</small><b>85%</b></div><div class="kpi"><small>틀린 문제</small><b>8</b></div><div class="kpi"><small>다시 풀어 맞힘</small><b>8</b></div></div>
      <p class="muted" style="font-size:13px;margin-top:14px;line-height:1.6">문제마다 내 답과 정답, 해설을 살펴본 뒤 체크리스트로 넘어가요.</p><a class="btn" href="#R-02" style="width:100%;margin-top:14px">체크리스트 하러 가기</a></div></div></div>
  </div>${fab()}`
};
const reasons = ['시기 혼동', '인물 혼동', '원인과 결과 혼동', '기타'];
S['R-02'] = {
  html: () => `${header('')}<div class="page">
    <div style="display:flex;justify-content:space-between;align-items:center">${stepper(1)}<span class="pill">${ic('lock')}나와 선생님만 볼 수 있어요</span></div>
    <h1 class="h1 a-up" style="margin-top:16px">${bud('gaya', 'h1b')}스스로 점검해 볼까요?</h1>
    <div class="rf">
      <div class="wq">${WQ.slice(0, 4).map(([m, q, a, r, ex, star], i) => { const und = i === 3 || i === 2; const why = [1, 1, -1, -1][i]; return `<div class="wqi d${i + 1}" style="grid-template-columns:1fr auto"><div><div class="meta">${m}</div><h4>${q} <span class="muted" style="font-weight:600">→ ${r}</span></h4>${und ? '' : `<div class="chk">${reasons.map((t, k) => `<label class="${k === why ? 'on' : ''}"><span class="bx">${k === why ? '✓' : ''}</span>${t}</label>`).join('')}</div>`}</div><div class="seg"><button class="${und ? 'on' : ''}">이제 이해함</button><button class="${und ? '' : 'on warn2'}">아직 헷갈림</button></div></div>`; }).join('')}
        <p class="muted a-up d6" style="font-size:12.5px">'아직 헷갈림'을 고른 문제는 관련 도감 항목으로 이어져요.</p>
      </div>
      <div class="goal a-up d3"><b style="font-size:15px">하위목표별 점검</b>${[['나는 김춘추·김유신·계백·남생·문무왕이 한 일을 통일 과정의 사건과 연결할 수 있다.', 0], ['나는 삼국의 성장부터 통일까지 주요 인물·사건·유물에 관한 질문에 답할 수 있다.', 1], ['나는 나당 동맹부터 676년 삼국 통일까지 다섯 사건을 순서와 원인·결과에 맞게 정리할 수 있다.', 0]].map(([t, v]) => `<div style="padding:12px;border-radius:var(--r);background:#fff"><p>${t}</p><div class="seg" style="margin-top:8px">${['잘함', '보통', '다시 볼래요'].map((x, k) => `<button class="${k === v ? 'on' : ''}">${x}</button>`).join('')}</div></div>`).join('')}<a class="btn" href="#R-03">다음</a></div>
    </div></div>${fab()}`,
  init() { $$('.seg').forEach((s) => s.querySelectorAll('button').forEach((b) => b.onclick = () => { s.querySelectorAll('button').forEach((x) => x.classList.remove('on', 'warn2')); b.classList.add('on'); if (b.textContent.includes('헷갈림')) b.classList.add('warn2'); })); $$('.chk label').forEach((l) => l.onclick = () => { l.classList.toggle('on'); l.querySelector('.bx').textContent = l.classList.contains('on') ? '✓' : ''; }); }
};
S['R-03'] = {
  html: () => {
    const done = qp('s') === 'done';
    return `${header('')}<div class="page">
    <div style="display:flex;justify-content:space-between;align-items:center">${stepper(done ? 3 : 2)}<span class="pill">${ic('lock')}나와 선생님만 볼 수 있어요</span></div>
    ${done ? `<div class="card done-card a-up" style="max-width:640px;margin:40px auto 0"><div class="ck">✓</div><h1 class="h1" style="margin-top:18px">제출 완료! 6차시 여행을 모두 마쳤어요</h1><p class="sub" style="font-size:15px;line-height:1.7">선생님이 일주일 안에 글로 피드백을 줄 거예요(점수 없음).<br>헷갈린 내용은 도감에서 언제든 다시 볼 수 있어요.</p><div style="display:flex;gap:10px;justify-content:center;margin-top:22px"><a class="btn line" href="#P-01">게시판에 후기 쓰기</a><a class="btn" href="#H-02">홈으로</a></div></div>`
    : `<h1 class="h1 a-up" style="margin-top:16px">${bud('gaya', 'h1b')}한두 줄로 정리해 볼까요?</h1>
    <div class="rf"><div>
      <div class="frame a-up d1"><b>문장 틀</b><br>나는 <u></u>을/를 잘 이해했다.<br>나는 <u></u>이/가 헷갈려서 <u></u>을/를 다시 확인하고 싶다.</div>
      <p class="muted a-up d2" style="font-size:13px;margin:12px 0">예) 나는 광개토대왕과 장수왕의 업적이 헷갈려서 두 왕이 한 일을 다시 확인하고 싶다.</p>
      <textarea class="ta a-up d3" id="ta">${CAP ? '나는 나당 동맹부터 삼국 통일까지 순서를 잘 이해했다. 나는 백제와 고구려 왕들의 업적이 헷갈려서 근초고왕과 장수왕을 다시 확인하고 싶다.' : ''}</textarea>
      <div class="lockline">${ic('lock')}나와 선생님만 볼 수 있어요 · <span id="cnt2">0</span>자</div>
    </div>
    <div class="goal a-up d4"><b style="font-size:15px">내가 체크한 내용</b><div style="font-size:14px;line-height:1.9"><div>✓ 이제 이해함 · 2문제</div><div>△ 아직 헷갈림 · 2문제 (인물 혼동)</div><div>· 하위목표 1 잘함 · 2 보통 · 3 잘함</div></div><a class="btn" href="#R-03?s=done">제출하기</a></div></div>`}
  </div>${fab()}`;
  },
  init() {
    const ta = $('#ta'); if (!ta) return; const up = () => $('#cnt2').textContent = ta.value.length; ta.oninput = up; up();
    window.__demoWrite = async () => { const t = '나는 나당 동맹부터 삼국 통일까지 순서를 잘 이해했다. 나는 백제와 고구려 왕들의 업적이 헷갈려서 근초고왕과 장수왕을 다시 확인하고 싶다.'; ta.focus(); for (const ch of t) { ta.value += ch; up(); await wait(45); } };
  }
};

/* ---------- 도감 ---------- */
const DLIST = [['황산벌 전투', '사건 · 660년', 'var(--baekje)'], ['나당 동맹', '사건 · 648년', 'var(--silla)'], ['평양성 함락', '사건 · 668년', 'var(--goguryeo)'], ['매소성 전투', '사건 · 675년', 'var(--silla)'], ['기벌포 전투', '사건 · 676년', 'var(--silla)'], ['김춘추', '인물 · 신라', 'var(--silla)'], ['계백', '인물 · 백제', 'var(--baekje)'], ['광개토대왕릉비', '유물·유적 · 고구려', 'var(--goguryeo)']];
const dexPage = (sel, tab, body) => `${header('dex')}<div class="page">
  <h1 class="h1 a-up">${bud('dex', 'h1b')}역사의 단서를 모아 보세요</h1><p class="sub a-up d1">이야기에서 만난 인물, 사건, 유물·유적을 다시 살펴보세요.</p>
  <div class="tabs a-up d1">${['전체', '인물', '사건', '유물·유적'].map((t) => `<button class="${t === tab ? 'on' : ''}">${t}</button>`).join('')}</div>
  <div class="dex"><div class="dlist">${DLIST.map(([n, s, c], i) => `<a class="dli a-up d${Math.min(i + 1, 8)} ${n === sel ? 'on' : ''}" href="#${n === '광개토대왕릉비' ? 'D-02' : 'D-01'}" style="text-decoration:none;color:inherit"><span class="dt2" style="background:${c}"></span><div>${n}<small>${s}</small></div></a>`).join('')}</div>${body}</div></div>${fab()}`;
S['D-01'] = {
  html: () => dexPage('황산벌 전투', '전체', `<div class="dbody a-up d2"><div class="im" style="background-image:url(${IMG}hwangsan.jpg)" role="img" aria-label="황산벌에서 백제군과 신라군이 맞붙은 전투 장면 그림"></div><div>
    <div class="pzrow"><span class="pzl baekje">백제</span><span class="pzl silla" style="--pv:var(--baekje-soft)">신라</span><span class="pzl" style="--pv:var(--silla)">사건</span><span class="pzl" style="--pv:var(--soft2)">660년</span></div>
    <h2>황산벌 전투</h2>
    <p class="sum">660년 백제의 계백이 결사대 5,000명을 이끌고 황산벌(지금의 충남 논산 연산 일대)에서 김유신이 이끄는 신라군 5만과 싸운 전투예요.</p>
    <p class="more">백제군은 네 번 싸워 모두 이겼지만, 반굴과 화랑 관창의 희생으로 사기가 오른 신라군에게 끝내 패했어요. 계백은 이 싸움에서 전사했고, 같은 해 사비성이 함락되어 백제가 멸망했어요.</p>
    <div class="think"><small>${ic('bulb')}이렇게 생각해 보세요</small>계백이 적은 군사로 끝까지 싸운 까닭은 무엇이었을까요?</div>
    <div class="kws">${['#계백', '#김유신', '#사비성 함락', '#나당 연합군'].map((k) => `<span>${k}</span>`).join('')}</div>
    <div class="dacts"><a class="tlink" href="#L-01">백제편 이야기에서 다시 보기<svg class="arr" viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6h13M9.5 1.5l5 4.5-5 4.5"/></svg></a></div></div></div>`)
};
S['D-02'] = {
  html: () => dexPage('광개토대왕릉비', '유물·유적', `<div class="dbody a-up d2"><div class="im" style="background-image:url(${IMG}stele.jpg);background-color:#f3ecdd;background-size:contain;background-repeat:no-repeat" role="img" aria-label="높이 약 6.4m의 네모난 돌기둥 모양 비석, 네 면에 한자가 빼곡히 새겨져 있음"></div><div>
    <div class="pzrow"><span class="pzl goguryeo">고구려</span><span class="pzl" style="--pv:var(--goguryeo-soft)">유물·유적</span><span class="pzl" style="--pv:var(--soft2)">414년</span></div>
    <h2>광개토대왕릉비</h2>
    <p class="sum">414년 장수왕이 아버지 광개토대왕의 업적을 기리기 위해 세운 비석이에요. 지금의 중국 지린성 지안에 있고 높이는 약 6.4m예요.</p>
    <p class="more">고구려의 건국 이야기, 광개토대왕이 넓힌 영토와 정복 활동, 왕릉을 지키는 사람들(수묘인)에 관한 내용이 새겨져 있어요.</p>
    <div class="think"><small>${ic('bulb')}이렇게 생각해 보세요</small>장수왕은 왜 아버지의 업적을 커다란 비석에 새겼을까요?</div>
    <div class="kws">${['#광개토대왕', '#장수왕', '#영락'].map((k) => `<span>${k}</span>`).join('')}</div>
    <div class="dacts"><a class="tlink" href="#L-01">3차시 이야기에서 다시 보기<svg class="arr" viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6h13M9.5 1.5l5 4.5-5 4.5"/></svg></a></div></div></div>`)
};
S['C-01'] = {
  html: () => `${S['D-01'].html()}<div class="scrim" style="inset:64px 0 0 0;background:rgba(18,22,30,.25)"></div>
  <div class="bot"><div class="h">${bud('guide')}<div>AI 챗봇<br><small>도감과 수업 내용 안에서 답해요</small></div><button class="x2">✕</button></div>
    <div class="b" id="bb">
      <div class="bm u">매소성 전투는 어디서 일어났어요?</div>
      <div class="bm a" style="animation-delay:.9s">매소성 전투는 <b>675년</b> 신라가 당의 육군을 크게 물리친 싸움이에요. 매소성의 위치는 지금의 <b>경기도 연천</b> 일대로 보는 견해가 많아요. 이듬해인 676년 기벌포 전투에서 당의 수군까지 물리치면서 신라는 삼국 통일을 이루었어요.<br><span class="src">${ic('book')}근거: 도감 '매소성 전투'</span></div>
      <div class="sugg" style="animation-delay:1.3s"><button>기벌포 전투도 알려 줘</button><button>도감에서 관련 자료 보기</button><button>나당 전쟁은 왜 일어났어?</button></div>
    </div>
    <button class="ask"><span>${ic('user')}</span><div>질문이 충분히 해소되지 않았나요?<small>선생님께 직접 질문하기 (1:1 채팅)</small></div><span class="ar">→</span></button>
    <div class="f"><div>궁금한 내용을 입력해 주세요</div><button>↑</button></div>
  </div>`
};

/* ---------- 게시판 ---------- */
const FEED_ST = [['av_face', '내 소식', 'me'], ['cut3', '바람', ''], ['cut2', '별빛', ''], ['cut1', '새벽', ''], ['teacher-face', '선생님', 'seen'], ['cut2', '노을', 'seen'], ['cut3', '이슬', 'seen']];
const FEED = [
  { av: 'av_face', n: '하늘', tag: '#인생네컷', t: '방금 전', imgs: ['cut2', 'cut3'], like: 12, on: true, c: 3, tx: '문무왕이랑 기벌포에서 한 컷! 드디어 6장 다 모았다!' },
  { av: 'cut3', n: '바람', tag: '#스토리캡처', t: '10분 전', imgs: ['palace'], warn: true, like: 15, c: 6, tx: '이 경고 처음 봄ㅋㅋ 김춘추한테 혼자 싸우자고 했다가 혼남' },
];
S['P-01'] = {
  html: () => `${header('feed')}<div class="ig">
    <nav class="ig-nav a-up">
      <b class="ig-title">우리 반 게시판</b>
      <a class="on" href="#P-01">${ic('home')}홈</a>
      <a href="#P-01">${ic('user')}내 피드</a>
      <a href="#P-02">${ic('plussq')}새 게시물</a>
      <small>해시태그</small>
      ${['인생네컷', '스토리캡처', '학습후기'].map((t) => `<a href="#P-01">${ic('hash')}${t}</a>`).join('')}
    </nav>
    <main class="ig-feed">
      <div class="ig-st a-up">${FEED_ST.map(([im, n, k]) => `<div class="${k}"><i style="background-image:url(${IMG}${im}.jpg)"></i>${k === 'me' ? '<em>+</em>' : ''}<span>${n}</span></div>`).join('')}</div>
      ${FEED.map((f, pi) => `<article class="ig-post a-up d${pi + 1}">
        <header><i style="background-image:url(${IMG}${f.av}.jpg)"></i><div><b>${f.n}</b><span> · ${f.t}</span><small>${f.tag}</small></div><button aria-label="더 보기">${ic('more')}</button></header>
        <div class="ig-media" data-i="0">
          <div class="ig-track">${f.imgs.map((im) => `<div style="background-image:url(${IMG}${im}.jpg)"></div>`).join('')}</div>
          ${f.warn ? `<div class="ig-warn">${ic('alert')}역사가 바뀌려 하고 있어!</div>` : ''}
          ${f.imgs.length > 1 ? `<span class="ig-cnt">1/${f.imgs.length}</span><button class="ig-arr l" aria-label="이전 사진">${ic('chevl')}</button><button class="ig-arr r" aria-label="다음 사진">${ic('chevr')}</button>` : ''}
        </div>
        <div class="ig-ac"><button class="lk ${f.on ? 'on' : ''}" aria-label="좋아요">${ic('igheart')}</button><button aria-label="댓글">${ic('igchat')}</button><button aria-label="공유">${ic('igsend')}</button>
          ${f.imgs.length > 1 ? `<span class="ig-dots">${f.imgs.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</span>` : '<span class="ig-dots"></span>'}
          <button class="bm" aria-label="저장">${ic('igbm')}</button></div>
        <p class="ig-likes">좋아요 <b data-n="${f.like}">${f.like}</b>개</p>
        <p class="ig-cap"><b>${f.n}</b> ${f.tx}</p>
        <a class="ig-more" href="#P-01">댓글 ${f.c}개 모두 보기</a>
        <div class="ig-cm"><input placeholder="댓글 달기…" aria-label="댓글 달기"><span>게시</span></div>
      </article>`).join('')}
    </main>
    <aside class="ig-side a-up d2">
      <div class="ig-me"><i style="background-image:url(${IMG}av_face.jpg)"></i><div><b>하늘</b><span>3학년 2반 · 신라</span></div><a href="#A-01">아바타 바꾸기</a></div>
      <a class="ig-new" href="#P-02">${ic('plussq')}새 게시물 올리기</a>
      <div class="ig-hd"><b>우리 반 인기 게시물</b><a href="#P-01">모두 보기</a></div>
      ${[['cut2', '별빛', '황산벌 선택지에서 두 번 틀렸는데…', 8], ['cut3', '바람', '역사가 바뀌려 하고 있어!!', 15], ['cut1', '새벽', '수료증 받았다!', 11]].map(([im, n, t, k]) => `<a class="ig-hot" href="#P-01"><i style="background-image:url(${IMG}${im}.jpg)"></i><div><b>${t}</b><span>${n} · 좋아요 ${k}개</span></div></a>`).join('')}
      <p class="ig-foot">0차시에 정한 이름(실명 또는 닉네임)과 아바타로 활동해요 · 게시물은 선생님이 관리해요</p>
    </aside>
  </div>${fab()}`,
  init() {
    $$('.ig-post').forEach((post) => {
      const m = $('.ig-media', post), tr = $('.ig-track', post), n = tr.children.length;
      const go = (d) => {
        const i = Math.max(0, Math.min(n - 1, +m.dataset.i + d)); m.dataset.i = i;
        tr.style.transform = `translateX(${-i * 100}%)`;
        const c = $('.ig-cnt', post); if (c) c.textContent = `${i + 1}/${n}`;
        $$('.ig-dots i', post).forEach((x, k) => x.classList.toggle('on', k === i));
      };
      $$('.ig-arr', post).forEach((b) => b.onclick = () => go(b.classList.contains('r') ? 1 : -1));
      const lk = $('.lk', post), num = $('.ig-likes b', post);
      const like = (force) => { const on = force ?? !lk.classList.contains('on'); if (on === lk.classList.contains('on')) return; lk.classList.toggle('on', on); num.textContent = +num.textContent + (on ? 1 : -1); lk.classList.remove('pop'); void lk.offsetWidth; lk.classList.add('pop'); };
      lk.onclick = () => like();
      m.ondblclick = () => like(true);
      $('.bm', post).onclick = (e) => e.currentTarget.classList.toggle('on');
    });
  }
};
const EMO = ['sparkle', 'crown', 'heart', 'sword', 'gate', 'camera', 'flame', 'laugh'];
const MYCUTS = [['cut1', '1차시', '삼국의 성립'], ['cut2', '2차시', '중앙 집권'], ['cut3', '3차시', '백제·고구려'], ['cut1', '4차시', '신라의 성장'], ['cut3', '5차시', '수·당과 고구려'], ['cut2', '6차시', '기벌포 · 문무왕']];
const FRAMES = [['기본', '#ffffff', '#16191f'], ['고구려', '#c8463d', '#fff'], ['백제', '#3f6fb5', '#fff'], ['신라', '#f2b705', '#16191f']];
S['P-02'] = {
  html: () => `${header('feed')}<div class="page" style="padding-top:18px">
    <a class="muted a-up" href="#P-01" style="font-size:13px;text-decoration:none">← 게시판으로</a>
    <h1 class="h1 a-up d1" style="margin-top:6px;font-size:28px">${bud('board', 'h1b')}새 게시물 만들기</h1><p class="sub a-up d1">학습 중에 모은 인생네컷을 골라 프레임과 스티커로 꾸미고, 스토리 장면도 함께 올려요</p>
    <div class="compose">
      <div class="cprev a-up d2"><div class="post" style="border:0;border-radius:var(--r);animation:none"><div class="h">${ph3(0)}<div>하늘<small>미리보기</small></div></div></div>
        <div class="canvas" id="cv">
          <div class="cframe" id="atCut" style="--fb:#f2b705;--ft:#16191f"><img id="cutImg" src="${IMG}cut2.jpg" alt="내 인생네컷"><div class="fcap"><b id="cutCap">6차시 · 기벌포 · 문무왕</b><small>Historia 인생네컷 · 하늘</small></div></div>
          <div class="story" id="atStory" style="background-image:url(${IMG}palace.jpg)"><span>김춘추: “당과 손을 잡아야 삼국을 하나로 만들 수 있어.”</span></div>
          <span class="stk" style="left:30px;top:16px">${ic('sparkle')}</span><span class="stk" style="left:188px;top:20px;animation-delay:.15s">${ic('crown')}</span><span class="stk" style="left:46%;top:22px;animation-delay:.3s">${ic('heart')}</span>
        </div>
        <div style="padding:12px 18px;font-size:14px;line-height:1.6"><span id="ctx">기벌포까지 정복! 문무왕이랑 인생네컷 찍었다. 김춘추 대사도 같이 남겨 둠</span><div class="tags" id="ptags" style="margin-top:8px"></div></div>
      </div>
      <div class="card cpanel a-up d3">
        <div><div class="boxh">1. 내 인생네컷 고르기 <small>1~6차시에 모은 6장</small></div><div class="mycuts">${MYCUTS.map(([im, c, t], i) => `<button class="${i === 5 ? 'on' : ''}" data-i="${i}"><i style="background-image:url(${IMG}${im}.jpg)"></i><b>${c}</b><small>${t}</small></button>`).join('')}</div>
          <div class="attach2"><button class="on" data-t="atStory">${ic('film')}스토리 캡처 함께 올리기</button><button data-t="cert">${ic('grad')}수료증 붙이기</button></div></div>
        <div><div class="boxh">2. 인생네컷 프레임 <small>나라 색 테두리 + 날짜·장소 문구</small></div><div class="frames">${FRAMES.map(([t, b, f], i) => `<button class="${i === 3 ? 'on' : ''}" data-b="${b}" data-f="${f}"><span style="background:${b}"></span>${t}</button>`).join('')}</div></div>
        <div><div class="boxh">3. 이모지 스티커 <small>눌러서 붙이기</small></div><div class="emos">${EMO.slice(0, 8).map((e, i) => `<button class="${[0, 1, 2].includes(i) ? 'on' : ''}">${ic(e)}</button>`).join('')}</div></div>
        <div><div class="boxh">4. 글 쓰기</div><textarea class="ta" id="cta">기벌포까지 정복! 문무왕이랑 인생네컷 찍었다. 김춘추 대사도 같이 남겨 둠</textarea></div>
        <div><div class="boxh">5. 해시태그 <small>직접 입력하고 Enter</small></div><div class="taginput"><span class="chips" id="tchips"></span><input id="tagin" placeholder="#태그 입력" maxlength="12"></div><div class="tags sug">${['#학습후기', '#보드게임', '#삼국통일'].map((t) => `<span>${t}</span>`).join('')}</div></div>
        <a class="btn" href="#P-01" style="justify-content:center">게시하기</a>
      </div>
    </div></div>${fab()}`,
  init() {
    const cv = $('#cv'); let tags = ['#인생네컷', '#신라편', '#기벌포'];
    const drawTags = () => { $('#tchips').innerHTML = tags.map((t, i) => `<span>${t}<button data-x="${i}" aria-label="${t} 지우기">×</button></span>`).join(''); $('#ptags').innerHTML = tags.map((t) => `<span class="on">${t}</span>`).join(''); $$('#tchips [data-x]').forEach((b) => b.onclick = () => { tags.splice(+b.dataset.x, 1); drawTags(); }); };
    const addTag = (v) => { v = v.trim().replace(/\s+/g, ''); if (!v) return; if (!v.startsWith('#')) v = '#' + v; if (!tags.includes(v) && tags.length < 6) tags.push(v); drawTags(); };
    $('#tagin').onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); addTag(e.target.value); e.target.value = ''; } };
    $$('.sug span').forEach((t) => t.onclick = () => addTag(t.textContent));
    drawTags();
    const addStk = (e) => { const s = document.createElement('span'); s.className = 'stk'; s.textContent = e; s.style.left = 10 + Math.random() * 75 + '%'; s.style.top = 10 + Math.random() * 70 + '%'; cv.appendChild(s); };
    $$('.emos button').forEach((b) => b.onclick = () => { b.classList.add('on'); addStk(b.textContent); });
    $$('.mycuts button').forEach((b) => b.onclick = () => { $$('.mycuts button').forEach((x) => x.classList.toggle('on', x === b)); const [im, c, t] = MYCUTS[+b.dataset.i]; const ci = $('#cutImg'); ci.src = IMG + im + '.jpg'; $('#cutCap').textContent = `${c} · ${t}`; const f = $('#atCut'); f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop'); });
    $$('.frames button').forEach((b) => b.onclick = () => { $$('.frames button').forEach((x) => x.classList.toggle('on', x === b)); $('#atCut').style.setProperty('--fb', b.dataset.b); $('#atCut').style.setProperty('--ft', b.dataset.f); });
    $$('.attach2 button').forEach((b) => b.onclick = () => { b.classList.toggle('on'); const t = $('#' + b.dataset.t); if (t) t.style.display = b.classList.contains('on') ? '' : 'none'; });
    $('#cta').oninput = (e) => { $('#ctx').textContent = e.target.value; };
    window.__demoCompose = async () => { $$('.mycuts button')[1].click(); await wait(700); $$('.mycuts button')[5].click(); await wait(600); $$('.frames button')[0].click(); await wait(500); $$('.frames button')[3].click(); await wait(500); for (const i of [3, 6]) { $$('.emos button')[i].click(); await wait(400); } const ti = $('#tagin'); for (const ch of '문무왕') { ti.value += ch; await wait(150); } addTag(ti.value); ti.value = ''; await wait(900); };
  }
};

/* ---------- 교사용 ---------- */
S['T-01'] = {
  html: () => `${theader('dash')}<div class="page">
    <div style="display:flex;align-items:flex-end;justify-content:space-between" class="a-up"><div><p class="kicker">1~6차시 누적 · 11월 30일 15:32 기준</p><h1 class="h1" style="margin-top:8px">${bud('guide', 'h1b')}3학년 2반 학습 통계</h1></div><div style="display:flex;gap:8px"><button class="btn line sm">실시간 수업 시작 · 보드게임 열기 ${ic('unlock')}</button><button class="btn sm">통계 내보내기</button></div></div>
    <div class="kpis">${[['평균 진행률', '86', '%', 86], ['정시 제출률', '81', '%', 81], ['평균 정답률(첫 시도)', '78', '%', 78], ['하위목표 모두 달성', '17', '/24명', 71]].map(([l, v, u, w], i) => `<div class="kpi a-up d${i + 1}"><small>${l}</small><b>${v}<span>${u}</span></b><div class="pbar"><i style="width:${w}%"></i></div></div>`).join('')}</div>
    <div class="sgrid">
      <div class="card a-up d3" style="padding:18px 20px"><div class="boxh">차시별 진행률 <small>학습 완료 학생 비율</small></div>
        ${[['0차시', 100], ['1차시', 100], ['2차시', 96], ['3차시', 92], ['4차시', 92], ['5차시', 88], ['6차시', 46]].map(([t, v], i) => `<div class="prow"><span>${t}</span><span class="pb"><i style="width:${v}%;${i === 6 ? 'background:var(--silla)' : ''}"></i></span><b style="text-align:right">${v}%</b></div>`).join('')}
        <div class="muted" style="font-size:12px;margin-top:10px">6차시는 실시간 수업 진행 중 · 마감 12월 7일</div></div>
      <div class="card a-up d4" style="padding:18px 20px"><div class="boxh">차시별 제출 현황 <small>정시 · 지각 · 미제출 (24명)</small></div>
        ${[['1차시', 22, 2], ['2차시', 21, 2], ['3차시', 17, 5], ['4차시', 19, 3], ['5차시', 18, 3]].map(([t, a, b]) => `<div class="prow" style="grid-template-columns:52px 1fr 70px"><span>${t}</span><span class="stack"><i style="width:${a / 24 * 100}%;background:var(--brand)"></i><i style="width:${b / 24 * 100}%;background:#f0b64a"></i></span><small class="muted" style="text-align:right">${a}·${b}·${24 - a - b}</small></div>`).join('')}
        <div class="lgd"><span style="--c:var(--ink)">정시</span><span style="--c:#f0b64a">지각 제출</span><span style="--c:var(--soft2)">미제출</span></div></div>
      <div class="card a-up d5" style="padding:18px 20px"><div class="boxh">하위목표 달성률 <small>자기성찰 · 퀴즈 결과 종합</small></div>
        ${[['인물과 통일 과정 사건 연결', 82], ['삼국 시대 전체 질문에 답하기', 76], ['다섯 사건 순서·원인과 결과', 71]].map(([t, v], i) => `<div class="prow" style="grid-template-columns:200px 1fr 44px"><span>${i + 1}. ${t}</span><span class="pb"><i style="width:${v}%"></i></span><b style="text-align:right">${v}%</b></div>`).join('')}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div class="card a-up d5" style="padding:18px 20px"><div class="boxh">정답률 분포 <small>학생 수</small></div><div class="hist">${[['~59%', 2], ['60~69', 4], ['70~79', 7], ['80~89', 8], ['90~', 3]].map(([t, n]) => `<div class="${n === 8 ? 'top' : ''}" style="height:${n / 8 * 100}%"><b>${n}</b><small>${t}</small></div>`).join('')}</div></div>
        <div class="card a-up d6" style="padding:18px 20px"><div class="boxh">자주 틀린 문제</div><ol style="margin:10px 0 0 18px;font-size:12.5px;line-height:1.9;font-weight:600"><li>내분과 평양성 함락 순서 <span class="st r">41%</span></li><li>장수왕의 평양 천도 <span class="st r">33%</span></li><li>근초고왕과 성왕 구분 <span class="st y">25%</span></li></ol></div>
      </div>
    </div></div>`
};
const STU = [['하늘', '6차시 · 자기성찰', 100, '85%', '정시 6 · 지각 1', 'g', '제출'], ['별빛', '6차시 · 자기성찰', 100, '91%', '정시 7', 'g', '제출'], ['바람', '6차시 · 보드게임', 92, '88%', '정시 6', 'g', '작성 중'], ['새벽', '6차시 · 보드게임', 92, '86%', '정시 5 · 지각 1', 'y', '미제출'], ['도윤', '6차시 · 보드게임', 92, '79%', '정시 6', 'g', '미제출'], ['서아', '6차시 · 땅따먹기', 88, '72%', '정시 4 · 지각 2', 'y', '미제출'], ['지호', '5차시 · 대화형 스토리', 71, '64%', '정시 3 · 지각 2 · 미제출 1', 'r', '미제출'], ['민준', '6차시 · 땅따먹기', 88, '70%', '정시 5 · 지각 1', 'y', '미제출']];
S['T-02'] = {
  html: () => `${theader('stu')}<div class="page">
    <div style="display:flex;align-items:flex-end;justify-content:space-between" class="a-up"><div><p class="kicker"><i class="live"></i>6차시 실시간 수업 진행 중 · 32분 경과</p><h1 class="h1" style="margin-top:8px">${bud('guide', 'h1b')}학생별 현황</h1></div><div style="display:flex;gap:8px"><button class="btn line sm">지각·미제출만 보기</button><button class="btn sm">학부모 안내 내보내기</button></div></div>
    <div class="card a-up d2" style="padding:18px 20px 8px;margin-top:20px"><div class="boxh">학습자별 진행 · 평가 <small>정답률은 첫 시도 기준 · 학생이 아바타에 정한 이름으로 표시</small></div>
      <table class="tb" style="margin-top:8px"><thead><tr><th>이름</th><th>현재 위치</th><th>전체 진행률</th><th>땅따먹기 정답률</th><th>차시 제출</th><th>자기성찰</th></tr></thead><tbody>
      ${STU.map(([n, s, pr, r, sub, c, rf]) => `<tr><td><span class="nick">${ph3(STU.findIndex((x) => x[0] === n))}${n}</span></td><td>${s}</td><td><span style="display:inline-flex;align-items:center;gap:8px"><span class="pbar" style="width:90px;display:inline-block"><i style="width:${pr}%"></i></span>${pr}%</span></td><td>${r}</td><td><span class="st ${c}">${sub}</span></td><td><span class="st ${rf === '제출' ? 'g' : rf === '작성 중' ? 'y' : 'n'}">${rf}</span></td></tr>`).join('')}</tbody></table></div>
    </div>`
};
S['T-03'] = {
  html: () => `${theader('fb')}<div class="page">
    <h1 class="h1 a-up">${bud('gaya', 'h1b')}자기성찰 피드백 <span class="muted" style="font-size:16px;font-weight:600">· 제출 18명 / 24명 · 마감 12월 7일</span></h1>
    <div class="tfb">
      <div class="card a-up d1" style="padding:22px">
        <div class="boxh"><span style="display:flex;align-items:center;gap:10px"><img src="${IMG}cut1.jpg" style="width:36px;height:36px;border-radius:50%;object-fit:cover">하늘</span><small>11월 30일 16:52 제출</small></div>
        <div class="sumrow"><span class="st g">이제 이해함 2</span><span class="st y">아직 헷갈림 2 · 인물 혼동</span><span class="st n">하위목표 1 잘함 · 2 보통 · 3 잘함</span></div>
        <div style="font-size:13px;font-weight:800;margin-top:18px">한두 줄 성찰</div>
        <div class="quote" style="margin-top:8px">나는 나당 동맹부터 삼국 통일까지 순서를 잘 이해했다. 나는 백제와 고구려 왕들의 업적이 헷갈려서 근초고왕과 장수왕을 다시 확인하고 싶다.</div>
        <div style="font-size:13px;font-weight:800;margin-top:18px">틀린 문제 (땅따먹기)</div>
        <div style="font-size:13px;line-height:1.9;margin-top:6px;color:var(--ink2)">★ 장수왕 평양 천도 – 광개토대왕으로 답함<br>근초고왕 평양성 공격 – 성왕으로 답함<br>진흥왕 대가야 정복 – 법흥왕으로 답함<br>★ 통일 관문 순서 배열 – 3·4번 바꿈</div>
      </div>
      <div class="card a-up d2" style="padding:22px">
        <div class="boxh">검토 기준</div>
        <div class="criteria">${['실제 응답 결과에 근거했나', '헷갈린 이유를 짚었나', '다시 볼 내용이 구체적인가'].map((t) => `<label><span class="bx">✓</span>${t}</label>`).join('')}</div>
        <div class="boxh" style="margin-top:18px">서술형 피드백 <small>점수 없이 글로만 전달돼요</small></div>
        <textarea class="ta" style="margin-top:10px;min-height:170px;font-size:14.5px">하늘아, 통일 과정의 순서는 정확하게 정리했구나. 근초고왕과 장수왕이 헷갈렸다고 했는데, 둘 다 '평양'과 관련이 있어서 그래. 근초고왕은 평양성을 '공격'했고, 장수왕은 평양으로 '도읍을 옮겼다'는 점을 비교해서 도감을 다시 보면 좋겠어.</textarea>
        <div style="display:flex;gap:10px;margin-top:14px"><button class="btn line" style="flex:1">임시 저장</button><button class="btn" style="flex:1">피드백 보내기</button></div>
      </div>
    </div></div>`
};

/* ---------- 라우터 ---------- */
function route() {
  const raw = location.hash.slice(1) || 'H-00';
  const [id, q] = raw.split('?');
  HQ = new URLSearchParams(location.search); if (q) new URLSearchParams(q).forEach((v, k) => HQ.set(k, v));
  const scr = S[id] || S['H-01'];
  document.body.dataset.screen = id;
  $('#app').innerHTML = scr.html();
  window.scrollTo(0, 0);
  scr.init && scr.init();
}
window.addEventListener('hashchange', route);
window.HISTORIA = { S, route };
route();
})();
