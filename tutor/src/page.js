export const PAGE = String.raw`<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>YBM AI 학습 튜터 · PoC</title>
<style>
  :root { --bg:#f7f6f1; --card:#fff; --ink:#1f2328; --mute:#6b6f76; --line:#e6e3da; --brand:#0b5d4b; --brand2:#e7f2ee; --accent:#f2a33a; --ok:#1f8a4c; --bad:#c0392b; }
  * { box-sizing:border-box; }
  [hidden] { display:none !important; }
  body { margin:0; font-family:-apple-system,BlinkMacSystemFont,"Pretendard","Apple SD Gothic Neo","Malgun Gothic",sans-serif; background:var(--bg); color:var(--ink); }
  header { display:flex; align-items:center; gap:10px; padding:14px 22px; background:var(--card); border-bottom:1px solid var(--line); position:sticky; top:0; z-index:5; }
  header h1 { font-size:17px; margin:0; }
  .badge { font-size:11.5px; padding:3px 8px; border-radius:999px; background:#fff4e2; color:#9a5b00; border:1px solid #f4d9a8; }
  header .sp { flex:1; }
  .crumb { font-size:13px; color:var(--mute); }
  main { max-width:1080px; margin:0 auto; padding:28px 18px 60px; }
  h2 { font-size:22px; margin:0 0 6px; }
  .sub { color:var(--mute); margin:0 0 22px; font-size:14.5px; line-height:1.6; }
  .grid { display:grid; gap:14px; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); }
  .card { background:var(--card); border:1px solid var(--line); border-radius:16px; padding:20px; }
  .pick { cursor:pointer; transition:transform .12s, border-color .12s; text-align:left; font:inherit; color:inherit; }
  .pick:hover { transform:translateY(-2px); border-color:var(--brand); }
  .pick h3 { margin:0 0 4px; font-size:18px; }
  .pick .t { font-size:12.5px; color:var(--brand); font-weight:600; margin-bottom:8px; }
  .pick p { margin:0; font-size:13.5px; color:var(--mute); line-height:1.55; }
  button { font:inherit; cursor:pointer; }
  .btn { border:0; background:var(--brand); color:#fff; border-radius:12px; padding:11px 18px; font-size:14.5px; font-weight:600; }
  .btn.sec { background:var(--card); color:var(--ink); border:1px solid var(--line); }
  .btn.sm { padding:6px 11px; font-size:13px; border-radius:9px; }
  .btn:disabled { opacity:.5; cursor:default; }
  .row { display:flex; gap:10px; flex-wrap:wrap; align-items:center; }
  .hero { display:grid; grid-template-columns:1.2fr 1fr; gap:18px; align-items:stretch; }
  @media (max-width:820px){ .hero, .study { grid-template-columns:1fr !important; } }
  .hero .card h3 { margin:0 0 8px; font-size:17px; }
  .steps { margin:10px 0 0; padding-left:18px; color:var(--mute); font-size:14px; line-height:1.9; }
  .note { font-size:12.5px; color:var(--mute); margin-top:14px; line-height:1.6; }
  /* 진단 */
  .bar { height:6px; background:var(--line); border-radius:9px; overflow:hidden; margin-bottom:18px; }
  .bar i { display:block; height:100%; background:var(--brand); transition:width .2s; }
  .q { font-size:19px; font-weight:600; margin:0 0 16px; line-height:1.5; }
  .opts { display:grid; gap:10px; }
  .opt { text-align:left; background:var(--card); border:1.5px solid var(--line); border-radius:12px; padding:13px 15px; font-size:15px; color:var(--ink); }
  .opt:hover { border-color:var(--brand); }
  .opt.ok { border-color:var(--ok); background:#eaf6ef; }
  .opt.bad { border-color:var(--bad); background:#fbecea; }
  .big { font-size:44px; font-weight:800; color:var(--brand); margin:4px 0; }
  /* 학습 */
  .study { display:grid; grid-template-columns:1fr 1.05fr; gap:16px; align-items:start; }
  .words { display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin:10px 0 4px; }
  .w { border:1px solid var(--line); border-radius:12px; padding:10px; text-align:center; background:#fcfbf8; cursor:pointer; }
  .w:hover { border-color:var(--brand); }
  .w b { display:block; font-size:16px; }
  .w span { font-size:12px; color:var(--mute); }
  .sec-t { font-size:13px; font-weight:700; color:var(--brand); margin:18px 0 6px; letter-spacing:.02em; }
  .pattern { font-size:19px; font-weight:700; margin:2px 0; }
  .ko { color:var(--mute); font-size:13.5px; }
  .ex { margin:6px 0 0; padding-left:18px; font-size:14px; line-height:1.8; }
  .dlg { font-size:14px; line-height:1.85; background:#fcfbf8; border:1px solid var(--line); border-radius:12px; padding:10px 14px; }
  .speak-res { margin-top:8px; font-size:13.5px; min-height:20px; }
  .chat { display:flex; flex-direction:column; height:640px; padding:0; overflow:hidden; }
  .chat-h { padding:14px 16px; border-bottom:1px solid var(--line); display:flex; align-items:center; gap:10px; }
  .avatar { width:34px; height:34px; border-radius:50%; background:var(--brand2); display:grid; place-items:center; font-weight:800; color:var(--brand); }
  .chat-h small { color:var(--mute); display:block; font-size:12px; }
  .log { flex:1; overflow-y:auto; padding:14px; display:flex; flex-direction:column; gap:10px; }
  .m { max-width:86%; padding:10px 13px; border-radius:14px; font-size:14.5px; line-height:1.6; white-space:pre-wrap; word-break:break-word; }
  .m.u { align-self:flex-end; background:var(--brand); color:#fff; border-bottom-right-radius:4px; }
  .m.b { align-self:flex-start; background:#f3f1ea; border-bottom-left-radius:4px; }
  .m.g { background:#fff4e2; border:1px solid #f4d9a8; }
  .m .play { display:inline-block; margin-top:6px; font-size:12px; color:var(--brand); background:none; border:0; padding:0; text-decoration:underline; }
  .quick { display:flex; gap:6px; flex-wrap:wrap; padding:0 14px 10px; }
  .chip { border:1px solid var(--line); background:var(--card); border-radius:999px; padding:6px 11px; font-size:12.5px; color:var(--ink); }
  .chip:hover { border-color:var(--brand); }
  form.send { display:flex; gap:8px; padding:12px 14px; border-top:1px solid var(--line); }
  form.send input { flex:1; border:1px solid var(--line); border-radius:11px; padding:11px 12px; font:inherit; font-size:14.5px; background:var(--bg); }
  /* 퀴즈 */
  .overlay { position:fixed; inset:0; background:rgba(20,22,25,.45); display:grid; place-items:center; padding:16px; z-index:10; }
  .modal { width:min(520px,100%); }
  .login { max-width:380px; margin:10vh auto 0; }
  .login input { width:100%; border:1px solid var(--line); border-radius:11px; padding:12px; font:inherit; margin:12px 0 6px; }
  .err { color:var(--bad); font-size:13px; min-height:18px; }
</style>
</head>
<body>
<header>
  <h1>YBM AI 학습 튜터</h1><span class="badge">PoC · 샘플 커리큘럼</span>
  <span class="sp"></span><span class="crumb" id="crumb"></span>
  <button class="btn sec sm" id="homeBtn" hidden>처음으로</button>
  <button class="btn sec sm" id="logoutBtn" hidden>로그아웃</button>
</header>

<main>
  <!-- 로그인 -->
  <section id="vLogin" hidden>
    <div class="card login">
      <h2>YBM AI 학습 튜터</h2>
      <p class="sub" style="margin:0">사내 시연용 데모입니다. 비밀번호를 입력해 주세요.</p>
      <form id="loginForm"><input type="password" id="pw" placeholder="비밀번호" required><div class="err" id="loginErr"></div><button class="btn" style="width:100%">들어가기</button></form>
    </div>
  </section>

  <!-- 시작 -->
  <section id="vHome" hidden>
    <div class="hero">
      <div class="card">
        <h2>오늘도 영어 한 걸음! 🌱</h2>
        <p class="sub">커리큘럼 단계에 맞춰 AI 튜터가 함께 공부해요. 먼저 내 레벨을 알아볼까요?</p>
        <div class="row"><button class="btn" id="startDiag">레벨 진단 시작 (6문항)</button></div>
        <ol class="steps"><li>레벨 진단 → 단계 추천</li><li>오늘의 학습: 단어 · 핵심 문장 · 대화</li><li>AI 튜터와 대화하며 문장 연습 (단계 범위만 답변)</li><li>퀴즈로 마무리</li></ol>
      </div>
      <div class="card">
        <h3>레벨을 직접 고를래요</h3>
        <div id="levelList" class="opts"></div>
        <p class="note">※ 이 데모의 단계와 교재 내용은 시연용 샘플입니다. 실제 서비스에서는 PSA·GATE·AppleTree·KISA·ECC 커리큘럼 데이터로 교체합니다.</p>
      </div>
    </div>
  </section>

  <!-- 진단 -->
  <section id="vDiag" hidden>
    <div class="card" style="max-width:640px;margin:0 auto">
      <div class="bar"><i id="diagBar"></i></div>
      <div class="ko" id="diagNo"></div>
      <p class="q" id="diagQ"></p>
      <div class="opts" id="diagOpts"></div>
    </div>
  </section>

  <!-- 진단 결과 -->
  <section id="vResult" hidden>
    <div class="card" style="max-width:640px;margin:0 auto;text-align:center">
      <div class="ko">레벨 진단 결과</div>
      <div class="big" id="resScore"></div>
      <h2 id="resLevel"></h2>
      <p class="sub" id="resDesc" style="margin-bottom:18px"></p>
      <button class="btn" id="resGo">이 레벨로 공부하기</button>
    </div>
  </section>

  <!-- 단원 선택 -->
  <section id="vUnits" hidden>
    <h2 id="unitsTitle"></h2>
    <p class="sub" id="unitsSub"></p>
    <div class="grid" id="unitList"></div>
  </section>

  <!-- 학습 -->
  <section id="vStudy" hidden>
    <div class="study">
      <div class="card">
        <div class="ko" id="stLevel"></div>
        <h2 id="stTitle"></h2>
        <p class="sub" id="stGoal" style="margin-bottom:6px"></p>

        <div class="sec-t">오늘의 단어 · 눌러서 듣기</div>
        <div class="words" id="stWords"></div>

        <div class="sec-t">핵심 문장</div>
        <div class="pattern" id="stPattern"></div>
        <div class="ko" id="stPatternKo"></div>
        <div class="row" style="margin-top:10px">
          <button class="btn sec sm" id="playPattern">▶ 듣기</button>
          <button class="btn sec sm" id="speakPattern">🎤 따라 말하기</button>
        </div>
        <div class="speak-res" id="speakRes"></div>

        <div class="sec-t">예문</div>
        <ul class="ex" id="stEx"></ul>

        <div class="sec-t">대화</div>
        <div class="dlg" id="stDlg"></div>

        <div class="row" style="margin-top:18px">
          <button class="btn" id="quizBtn">퀴즈 풀기</button>
          <button class="btn sec" id="unitsBtn">다른 단원</button>
        </div>
      </div>

      <div class="card chat">
        <div class="chat-h"><div class="avatar">P</div><div><b>Tutor Pine</b><small>오늘 단원 범위 안에서만 답해요</small></div></div>
        <div class="log" id="log"></div>
        <div class="quick" id="quick"></div>
        <form class="send" id="sendForm"><input id="msg" placeholder="영어나 한국어로 말해 보세요" autocomplete="off"><button class="btn" id="sendBtn">보내기</button></form>
      </div>
    </div>
  </section>
</main>

<!-- 퀴즈 -->
<div class="overlay" id="quiz" hidden>
  <div class="card modal">
    <div class="bar"><i id="qBar"></i></div>
    <div class="ko" id="qNo"></div>
    <p class="q" id="qText"></p>
    <div class="row" id="qPlayRow" style="margin:-6px 0 14px"><button class="btn sec sm" id="qPlay">▶ 다시 듣기</button></div>
    <div class="opts" id="qOpts"></div>
    <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn sec sm" id="qClose">닫기</button></div>
  </div>
</div>

<script>
var $ = function (id) { return document.getElementById(id); };
var S = { levels: [], level: null, unit: null, history: [], diagQs: [], diagAns: [], diagLevel: 1 };
var VIEWS = ['vLogin', 'vHome', 'vDiag', 'vResult', 'vUnits', 'vStudy'];

function show(id, crumb) {
  VIEWS.forEach(function (v) { $(v).hidden = v !== id; });
  $('crumb').textContent = crumb || '';
  var inApp = id !== 'vLogin';
  $('homeBtn').hidden = !inApp || id === 'vHome';
  $('logoutBtn').hidden = !inApp;
  window.scrollTo(0, 0);
}
function api(path, body) {
  return fetch(path, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {})
    .then(function (r) { return r.json().then(function (d) { if (r.status === 401) { show('vLogin'); throw new Error('auth'); } return d; }); });
}
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

/* ---- 음성 ---- */
function speak(text) {
  if (!('speechSynthesis' in window) || !text) return;
  speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = 0.85;
  var v = speechSynthesis.getVoices().filter(function (x) { return /^en(-|_)US/i.test(x.lang); })[0]; if (v) u.voice = v;
  speechSynthesis.speak(u);
}
function englishOnly(t) { return (t.match(/[A-Za-z][A-Za-z0-9 ,.'!?-]*[A-Za-z.!?]/g) || []).filter(function (s) { return s.split(' ').length > 1 || s.length > 2; }).join(' '); }
function norm(t) { return t.toLowerCase().replace(/[^a-z' ]/g, ' ').split(' ').filter(Boolean); }
function listen(target) {
  var R = window.SpeechRecognition || window.webkitSpeechRecognition;
  var out = $('speakRes');
  if (!R) { out.textContent = '이 브라우저는 음성 인식을 지원하지 않아요. Chrome이나 Edge에서 시도해 주세요.'; return; }
  var rec = new R(); rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 1;
  out.textContent = '듣고 있어요… 문장을 말해 보세요.';
  rec.onresult = function (e) {
    var heard = e.results[0][0].transcript;
    var want = norm(target), got = norm(heard), hit = 0;
    want.forEach(function (w) { if (got.indexOf(w) >= 0) hit++; });
    var pct = Math.round(hit / want.length * 100);
    out.innerHTML = '';
    out.appendChild(el('span', null, '들린 문장: "' + heard + '" → 정확도 ' + pct + '% '));
    out.appendChild(el('b', null, pct >= 90 ? '완벽해요! 🎉' : pct >= 60 ? '잘했어요! 한 번 더 해볼까요?' : '천천히 다시 말해 봐요.'));
  };
  rec.onerror = function () { out.textContent = '소리를 잘 못 들었어요. 마이크 권한을 확인하고 다시 시도해 주세요.'; };
  rec.start();
}

/* ---- 로그인 ---- */
$('loginForm').onsubmit = function (e) {
  e.preventDefault(); $('loginErr').textContent = '';
  fetch('/api/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: $('pw').value }) })
    .then(function (r) { return r.json().then(function (d) { if (r.ok) { $('pw').value = ''; boot(); } else $('loginErr').textContent = d.error || '로그인 실패'; }); });
};
$('logoutBtn').onclick = function () { fetch('/api/logout', { method: 'POST' }).then(function () { show('vLogin'); }); };
$('homeBtn').onclick = function () { home(); };

function boot() {
  fetch('/api/me').then(function (r) { return r.json(); }).then(function (d) {
    if (!d.authed) return show('vLogin');
    api('/api/curriculum').then(function (c) { S.levels = c.levels; home(); });
  });
}

/* ---- 시작 ---- */
function home() {
  var box = $('levelList'); box.innerHTML = '';
  S.levels.forEach(function (lv) {
    var b = el('button', 'opt');
    b.appendChild(el('b', null, lv.name + ' '));
    b.appendChild(el('span', 'ko', '· ' + lv.target + ' — ' + lv.desc));
    b.onclick = function () { openLevel(lv.id); };
    box.appendChild(b);
  });
  show('vHome');
}

/* ---- 진단 ---- */
$('startDiag').onclick = function () {
  api('/api/diagnosis').then(function (d) { S.diagQs = d.questions; S.diagAns = []; renderDiag(); show('vDiag', '레벨 진단'); });
};
function renderDiag() {
  var i = S.diagAns.length, q = S.diagQs[i];
  $('diagBar').style.width = (i / S.diagQs.length * 100) + '%';
  $('diagNo').textContent = (i + 1) + ' / ' + S.diagQs.length;
  $('diagQ').textContent = q.q;
  var box = $('diagOpts'); box.innerHTML = '';
  q.options.forEach(function (o, k) {
    var b = el('button', 'opt', o);
    b.onclick = function () {
      S.diagAns.push(k);
      if (S.diagAns.length < S.diagQs.length) renderDiag(); else finishDiag();
    };
    box.appendChild(b);
  });
}
function finishDiag() {
  api('/api/diagnosis', { answers: S.diagAns }).then(function (r) {
    var lv = S.levels.filter(function (x) { return x.id === r.level; })[0];
    S.diagLevel = lv.id;
    $('resScore').textContent = r.score + ' / ' + r.total;
    $('resLevel').textContent = '추천 레벨: ' + lv.name;
    $('resDesc').textContent = lv.target + ' · ' + lv.desc;
    show('vResult', '진단 결과');
  });
}
$('resGo').onclick = function () { openLevel(S.diagLevel); };

/* ---- 단원 ---- */
function openLevel(id) {
  S.level = S.levels.filter(function (x) { return x.id === id; })[0];
  $('unitsTitle').textContent = S.level.name + ' 단원';
  $('unitsSub').textContent = S.level.target + ' · ' + S.level.desc;
  var box = $('unitList'); box.innerHTML = '';
  S.level.units.forEach(function (u, i) {
    var c = el('button', 'card pick');
    c.appendChild(el('div', 't', 'Unit ' + (i + 1)));
    c.appendChild(el('h3', null, u.title));
    c.appendChild(el('p', null, u.goal));
    c.onclick = function () { openUnit(u); };
    box.appendChild(c);
  });
  show('vUnits', S.level.name);
}
$('unitsBtn').onclick = function () { openLevel(S.level.id); };

/* ---- 학습 ---- */
function openUnit(u) {
  S.unit = u; S.history = [];
  $('stLevel').textContent = S.level.name + ' · ' + S.level.target;
  $('stTitle').textContent = u.title;
  $('stGoal').textContent = u.goal;
  var wb = $('stWords'); wb.innerHTML = '';
  u.words.forEach(function (w) {
    var d = el('div', 'w'); d.appendChild(el('b', null, w.en)); d.appendChild(el('span', null, w.ko));
    d.onclick = function () { speak(w.en); }; wb.appendChild(d);
  });
  $('stPattern').textContent = u.pattern.en;
  $('stPatternKo').textContent = u.pattern.ko;
  $('speakRes').textContent = '';
  var ex = $('stEx'); ex.innerHTML = ''; u.examples.forEach(function (t) { var li = el('li', null, t); li.style.cursor = 'pointer'; li.onclick = function () { speak(t); }; ex.appendChild(li); });
  var dl = $('stDlg'); dl.innerHTML = ''; u.dialogue.forEach(function (t) { var p = el('div', null, t); p.style.cursor = 'pointer'; p.onclick = function () { speak(t.replace(/^[AB]:\s*/, '')); }; dl.appendChild(p); });

  $('log').innerHTML = '';
  addMsg('b', '안녕! 나는 Tutor Pine이야. 오늘은 "' + u.title + '"를 공부해요.\n' + u.pattern.en + ' (' + u.pattern.ko + ')\n이 문장을 따라 써 볼까요?');
  var qk = $('quick'); qk.innerHTML = '';
  [['역할극 시작', '오늘 대화로 역할극 해요. 선생님이 A를 해 주세요.'],
   ['문장 만들기', '오늘 단어로 문장 만들기 연습을 하고 싶어요.'],
   ['단어 뜻 묻기', u.words[2].en + '는 무슨 뜻이에요?'],
   ['범위 밖 질문', '포켓몬 중에 누가 제일 세?']].forEach(function (p) {
    var b = el('button', 'chip', p[0]); b.type = 'button'; b.onclick = function () { send(p[1]); }; qk.appendChild(b);
  });
  show('vStudy', S.level.name + ' › ' + u.title);
}
$('playPattern').onclick = function () { speak(S.unit.pattern.en); };
$('speakPattern').onclick = function () { listen(S.unit.pattern.en); };

function addMsg(kind, text, guarded) {
  var m = el('div', 'm ' + kind + (guarded ? ' g' : ''), text);
  if (kind === 'b') {
    var en = englishOnly(text);
    if (en) { var p = el('button', 'play', '▶ 영어 듣기'); p.onclick = function () { speak(en); }; m.appendChild(document.createElement('br')); m.appendChild(p); }
  }
  $('log').appendChild(m); $('log').scrollTop = 1e9; return m;
}
function send(text) {
  text = (text || '').trim(); if (!text) return;
  addMsg('u', text);
  var wait = addMsg('b', '생각 중…'); $('sendBtn').disabled = true;
  api('/api/tutor', { unitId: S.unit.id, message: text, history: S.history }).then(function (d) {
    wait.remove();
    var reply = d.reply || d.error || '다시 말해 줄래요?';
    addMsg('b', reply, !!d.guarded);
    S.history.push({ role: 'user', content: text }, { role: 'assistant', content: reply });
    if (S.history.length > 16) S.history.splice(0, S.history.length - 16);
  }).catch(function () { wait.remove(); addMsg('b', '연결이 잠깐 끊겼어요. 다시 보내 줄래요?'); })
    .finally(function () { $('sendBtn').disabled = false; $('msg').focus(); });
}
$('sendForm').onsubmit = function (e) { e.preventDefault(); var t = $('msg').value; $('msg').value = ''; send(t); };

/* ---- 퀴즈 ---- */
var Q = { items: [], i: 0, score: 0 };
$('quizBtn').onclick = function () {
  var ws = S.unit.words, picks = shuffle(ws).slice(0, 5);
  Q.items = picks.map(function (w, n) {
    var others = shuffle(ws.filter(function (x) { return x !== w; })).slice(0, 2);
    var type = ['meaning', 'reverse', 'listen'][n % 3];
    var opts = shuffle([w].concat(others));
    return {
      type: type, word: w,
      text: type === 'meaning' ? '"' + w.en + '"의 뜻은?' : type === 'reverse' ? '"' + w.ko + '"를 영어로 하면?' : '들려주는 단어를 골라 보세요.',
      options: opts.map(function (o) { return type === 'meaning' ? o.ko : o.en; }),
      answer: opts.indexOf(w),
    };
  });
  Q.i = 0; Q.score = 0; $('quiz').hidden = false; renderQuiz();
};
function renderQuiz() {
  var it = Q.items[Q.i], box = $('qOpts'); box.innerHTML = '';
  $('qBar').style.width = (Q.i / Q.items.length * 100) + '%';
  $('qNo').textContent = '퀴즈 ' + (Q.i + 1) + ' / ' + Q.items.length;
  $('qText').textContent = it.text;
  $('qPlayRow').hidden = it.type !== 'listen';
  if (it.type === 'listen') speak(it.word.en);
  it.options.forEach(function (o, k) {
    var b = el('button', 'opt', o);
    b.onclick = function () {
      Array.prototype.forEach.call(box.children, function (c) { c.disabled = true; });
      if (k === it.answer) { Q.score++; b.classList.add('ok'); } else { b.classList.add('bad'); box.children[it.answer].classList.add('ok'); }
      setTimeout(function () { Q.i++; if (Q.i < Q.items.length) renderQuiz(); else quizDone(); }, 800);
    };
    box.appendChild(b);
  });
}
$('qPlay').onclick = function () { speak(Q.items[Q.i].word.en); };
function quizDone() {
  $('qBar').style.width = '100%';
  $('qNo').textContent = '퀴즈 결과';
  $('qText').textContent = Q.score + ' / ' + Q.items.length + (Q.score === Q.items.length ? ' 만점이에요! 🌟' : Q.score >= 3 ? ' 잘했어요! 👏' : ' 단어를 한 번 더 들어 볼까요?');
  $('qPlayRow').hidden = true;
  var box = $('qOpts'); box.innerHTML = '';
  var again = el('button', 'opt', '다시 풀기'); again.onclick = function () { $('quizBtn').click(); };
  var next = el('button', 'opt', '다른 단원 공부하기'); next.onclick = function () { $('quiz').hidden = true; openLevel(S.level.id); };
  box.appendChild(again); box.appendChild(next);
  addMsg('b', '퀴즈에서 ' + Q.score + '개 맞혔어요! ' + (Q.score >= 3 ? 'Great job!' : 'You can do it!'));
}
$('qClose').onclick = function () { $('quiz').hidden = true; };

if ('speechSynthesis' in window) speechSynthesis.getVoices();
boot();
</script>
</body>
</html>`;
