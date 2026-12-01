# ybm-agent — YBM 사이트 안내 챗봇

YBM(Pine · ECC · 교재몰 · 자료실 · 도구) 사이트들의 기능, 메뉴, 사용 흐름, 기술 스택을 안내하는 사내용 챗봇입니다.
Cloudflare Workers(무료 플랜) + Workers AI로 동작하고, 접속은 비밀번호로 보호됩니다.

## 보안 원칙

- **지식베이스는 이 저장소에 없습니다.** `knowledge/`와 `kb.json`은 `.gitignore`로 제외되고, Cloudflare KV에만 올라갑니다.
- 지식베이스에는 DB 이름·테이블·컬럼·쿼리, 서버/접속 정보, 계정·비밀번호·키, 개인정보를 **처음부터 넣지 않습니다.** `npm run kb:build`가 이메일·전화번호·IP·테이블명·쿼리·키 패턴을 발견하면 빌드를 멈춥니다.
- 질문이 위 정보를 요구하면 AI를 호출하지 않고 바로 거절합니다(`src/guard.js`).
- AI 답변과 웹검색 결과도 같은 패턴으로 한 번 더 가립니다.
- 접속 비밀번호는 Worker secret으로만 저장하고, 로그인 시도는 IP당 10분에 10회로 제한합니다. 검색엔진 색인은 막혀 있습니다(noindex).

## 구조

```
src/index.js     라우팅, 로그인(HMAC 쿠키), 지식베이스 검색, 웹검색, Workers AI 호출
src/guard.js     민감정보 질문 차단 · 답변 마스킹 · 빌드 검사 규칙
src/page.js      채팅 화면(HTML 한 장)
scripts/build-kb.mjs   knowledge/*.md → kb.json (## 단위 청크)
knowledge/       (로컬 전용) 사이트별 지식베이스 문서
```

답변 순서: 질문 → 민감정보 검사 → 지식베이스 검색 → 근거가 약하면 웹검색(Tavily, 선택) → Workers AI 답변 → 마스킹.

## 처음 배포하기

준비물: Node.js 18+, Cloudflare 계정(무료).

```bash
git clone https://github.com/SeokMinYu/ybm-agent.git
cd ybm-agent
npm install
npx wrangler login                     # 브라우저에서 Cloudflare 로그인

# 1) 지식베이스 저장소(KV) 만들기 → 출력된 id를 wrangler.toml의 REPLACE_WITH_KV_NAMESPACE_ID 자리에 넣기
npx wrangler kv namespace create KB

# 2) 비밀값 등록
npx wrangler secret put APP_PASSWORD     # 챗봇 접속 비밀번호
npx wrangler secret put SESSION_SECRET   # 아무 긴 랜덤 문자열 (예: openssl rand -hex 32)
npx wrangler secret put TAVILY_API_KEY   # 선택: 웹검색. https://tavily.com 무료 키(월 1,000회)

# 3) knowledge/ 폴더를 저장소 루트에 복사한 뒤 지식베이스 업로드
npm run kb:upload

# 4) 배포
npm run deploy                           # → https://ybm-agent.<계정>.workers.dev
```

GitHub 연동 자동 배포를 원하면 Cloudflare 대시보드 → Workers & Pages → `ybm-agent` → Settings → Builds에서 이 저장소를 연결하세요. 이후 `main`에 푸시할 때마다 자동 배포됩니다. (지식베이스는 저장소에 없으므로 `npm run kb:upload`로 따로 올립니다.)

## 지식베이스 수정

`knowledge/*.md`를 고친 뒤 `npm run kb:upload`. 문서는 `# 제목` 아래 `## 소제목` 단위로 잘려 검색됩니다. 민감정보는 쓰지 마세요(빌드가 막지만, 패턴에 안 걸리는 내용은 사람이 지켜야 합니다).
반영은 Worker 인스턴스가 새로 뜰 때 적용되며, 바로 보려면 `npm run deploy`를 한 번 더 하면 됩니다.

## 로컬 테스트

```bash
cp .dev.vars.example .dev.vars           # 비밀번호 등 입력
npm run kb:upload:local
npm run dev                              # Workers AI는 Cloudflare 로그인 상태에서 원격으로 호출됩니다
```

## 모델과 무료 한도

기본 모델은 `@cf/meta/llama-3.3-70b-instruct-fp8-fast`입니다(`wrangler.toml`의 `MODEL`). Workers AI 무료 한도(하루 10,000 neurons)를 넘으면 오류가 나므로, 사용량이 많으면 더 작은 모델로 바꾸거나 유료 플랜을 쓰세요.
