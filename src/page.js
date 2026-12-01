export const PAGE = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>YBM 사이트 안내 챗봇</title>
<style>
  :root { --bg:#f6f5f2; --card:#fff; --ink:#1d1d1f; --mute:#6b6b70; --line:#e4e2dc; --brand:#0b5d4b; --brand2:#e8f1ee; }
  @media (prefers-color-scheme: dark) { :root { --bg:#141414; --card:#1d1d1f; --ink:#ededed; --mute:#9a9aa0; --line:#2c2c2e; --brand:#4fb39a; --brand2:#1f2d29; } }
  * { box-sizing:border-box; }
  [hidden] { display:none !important; }
  #chatView { flex:1; display:flex; flex-direction:column; min-height:0; }
  body { margin:0; font-family:-apple-system,BlinkMacSystemFont,"Pretendard","Apple SD Gothic Neo","Malgun Gothic",sans-serif; background:var(--bg); color:var(--ink); height:100dvh; display:flex; flex-direction:column; }
  header { padding:14px 20px; border-bottom:1px solid var(--line); display:flex; align-items:center; gap:10px; background:var(--card); }
  header h1 { font-size:16px; margin:0; font-weight:700; }
  header .tag { font-size:12px; color:var(--mute); }
  header button { margin-left:auto; }
  main { flex:1; overflow-y:auto; padding:24px 16px; }
  .wrap { max-width:760px; margin:0 auto; display:flex; flex-direction:column; gap:14px; }
  .msg { padding:12px 15px; border-radius:14px; line-height:1.65; font-size:15px; white-space:pre-wrap; word-break:break-word; max-width:88%; }
  .user { align-self:flex-end; background:var(--brand); color:#fff; border-bottom-right-radius:4px; }
  .bot { align-self:flex-start; background:var(--card); border:1px solid var(--line); border-bottom-left-radius:4px; }
  .bot a { color:var(--brand); }
  .src { margin-top:8px; font-size:12px; color:var(--mute); white-space:normal; }
  .src span { display:inline-block; background:var(--brand2); border-radius:6px; padding:2px 7px; margin:2px 4px 0 0; }
  .chips { display:flex; flex-wrap:wrap; gap:8px; }
  .chip { border:1px solid var(--line); background:var(--card); color:var(--ink); border-radius:999px; padding:7px 12px; font-size:13px; cursor:pointer; }
  footer { border-top:1px solid var(--line); background:var(--card); padding:12px 16px; }
  form { max-width:760px; margin:0 auto; display:flex; gap:8px; }
  textarea, input[type=password] { flex:1; resize:none; border:1px solid var(--line); background:var(--bg); color:var(--ink); border-radius:12px; padding:11px 13px; font:inherit; font-size:15px; }
  button { border:0; background:var(--brand); color:#fff; border-radius:12px; padding:0 16px; font:inherit; font-size:14px; font-weight:600; cursor:pointer; }
  button.ghost { background:transparent; color:var(--mute); border:1px solid var(--line); padding:6px 10px; font-weight:500; }
  button:disabled { opacity:.5; cursor:default; }
  .login { max-width:360px; margin:12vh auto 0; background:var(--card); border:1px solid var(--line); border-radius:16px; padding:28px; }
  .login h2 { margin:0 0 6px; font-size:18px; }
  .login p { margin:0 0 18px; color:var(--mute); font-size:13px; }
  .login form { flex-direction:column; }
  .login button { padding:11px; }
  .err { color:#c0392b; font-size:13px; min-height:18px; }
  .note { font-size:12px; color:var(--mute); text-align:center; margin-top:6px; }
  .typing { color:var(--mute); }
</style>
</head>
<body>
<div id="loginView" hidden>
  <div class="login">
    <h2>YBM 사이트 안내 챗봇</h2>
    <p>사내 전용입니다. 비밀번호를 입력해 주세요.</p>
    <form id="loginForm">
      <input type="password" id="pw" placeholder="비밀번호" autocomplete="current-password" required>
      <div class="err" id="loginErr"></div>
      <button type="submit">들어가기</button>
    </form>
  </div>
</div>

<div id="chatView" hidden>
  <header>
    <h1>YBM 사이트 안내 챗봇</h1><span class="tag">Pine · ECC · 교재몰 · 자료실 · 도구</span>
    <button class="ghost" id="logout">로그아웃</button>
  </header>
  <main id="scroll"><div class="wrap" id="log">
    <div class="msg bot">안녕하세요! YBM 사이트들의 기능, 메뉴, 사용 흐름, 기술 스택을 안내해 드려요.
DB 테이블·계정·개인정보 같은 민감정보는 안내하지 않아요.</div>
    <div class="chips" id="chips"></div>
  </div></main>
  <footer>
    <form id="chatForm">
      <textarea id="q" rows="1" placeholder="예) www.ybmpine.com에서 설명회 예약은 어떻게 돼?" required></textarea>
      <button type="submit" id="send">보내기</button>
    </form>
    <div class="note">답변은 AI가 만든 것이라 틀릴 수 있어요. 지식베이스에 없으면 웹검색 결과를 참고해요.</div>
  </footer>
</div>

<script>
const $ = (id) => document.getElementById(id);
const history = [];
const examples = ['사이트 전체 목록 보여줘', 'wow.ybmpine.com은 뭐 하는 곳이야?', '교재몰 환불 흐름 알려줘', 'ECC 아이러닝 프로그램 구성은?', '토익스피킹 모의테스트 연동 구조 설명해줘'];

function esc(s) { return s.replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]); }
function md(s) {
  return esc(s)
    .replace(/\\*\\*(.+?)\\*\\*/g, '<b>$1</b>')
    .replace(/(https?:\\/\\/[^\\s)<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
}
function add(role, text, sources) {
  const d = document.createElement('div');
  d.className = 'msg ' + (role === 'user' ? 'user' : 'bot');
  if (role === 'user') d.textContent = text; else d.innerHTML = md(text);
  if (sources && sources.length) {
    const s = document.createElement('div'); s.className = 'src';
    s.innerHTML = '참고: ' + sources.map((x) => '<span>' + (x.type === 'web' ? '🌐 ' : '📘 ') + esc(x.title || '') + '</span>').join('');
    d.appendChild(s);
  }
  $('log').appendChild(d); $('scroll').scrollTop = 1e9; return d;
}

async function show() {
  const r = await fetch('/api/me').then((r) => r.json()).catch(() => ({}));
  $('loginView').hidden = !!r.authed; $('chatView').hidden = !r.authed;
  if (r.authed) $('q').focus(); else $('pw').focus();
}

$('loginForm').onsubmit = async (e) => {
  e.preventDefault(); $('loginErr').textContent = '';
  const r = await fetch('/api/login', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ password: $('pw').value }) });
  const d = await r.json().catch(() => ({}));
  if (r.ok) { $('pw').value = ''; show(); } else $('loginErr').textContent = d.error || '로그인 실패';
};
$('logout').onclick = async () => { await fetch('/api/logout', { method:'POST' }); show(); };

async function ask(text) {
  add('user', text); $('chips').remove?.();
  const wait = add('bot', '답변을 찾는 중…'); wait.classList.add('typing');
  $('send').disabled = true;
  try {
    const r = await fetch('/api/chat', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ message: text, history }) });
    const d = await r.json().catch(() => ({}));
    wait.remove();
    if (r.status === 401) { show(); return; }
    const answer = d.answer || d.error || '오류가 발생했어요.';
    add('bot', answer, d.sources);
    history.push({ role:'user', content:text }, { role:'assistant', content:answer });
    if (history.length > 12) history.splice(0, history.length - 12);
  } catch { wait.remove(); add('bot', '네트워크 오류가 발생했어요.'); }
  finally { $('send').disabled = false; $('q').focus(); }
}

$('chatForm').onsubmit = (e) => { e.preventDefault(); const t = $('q').value.trim(); if (!t) return; $('q').value = ''; ask(t); };
$('q').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('chatForm').requestSubmit(); } });
for (const ex of examples) { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = ex; b.onclick = () => ask(ex); $('chips').appendChild(b); }
show();
</script>
</body>
</html>`;
