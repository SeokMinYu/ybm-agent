# ybm-tutor-demo — 커리큘럼 연동 AI 학습 튜터 (PoC)

「AI 에이전트로 여는 YBM 영어교육 신규 수익 사업」 제안서의 **1순위 아이템 ① 커리큘럼 연동 AI 학습 튜터**를 시연하는 데모입니다.

> 커리큘럼·교재 내용은 **시연용 샘플**입니다. 실제 서비스에서는 PSA·GATE·AppleTree·KISA·ECC 데이터로 `src/curriculum.js`를 교체합니다.

## 시연 흐름
1. **레벨 진단** (6문항, 정답은 서버에서만 채점) → 추천 레벨
2. **오늘의 학습**: 단어 카드(눌러서 듣기) · 핵심 문장(듣기 / 따라 말하기 정확도) · 예문 · 대화
3. **AI 튜터 Tutor Pine**: 단원 범위 안에서만 답변, 학생 문장 교정, 매번 쉬운 질문으로 대화 이어가기
4. **퀴즈** 5문항(뜻 고르기 · 영어로 고르기 · 듣고 고르기)

## 가드레일
- 시스템 프롬프트로 레벨·단원 범위 고정, 범위 밖 질문은 오늘 단원으로 유도 (화면의 "범위 밖 질문" 버튼으로 시연)
- 전화번호·이메일·주소·비밀번호 등 개인정보 입력, 위험 주제는 AI 호출 없이 안내 문구로 응답
- 답변에 연락처·이메일이 섞이면 가림

## 배포
```bash
cd tutor
npm install
npx wrangler secret put APP_PASSWORD     # 데모 접속 비밀번호
npx wrangler secret put SESSION_SECRET   # 긴 랜덤 문자열
npm run deploy                           # → https://ybm-tutor-demo.<계정>.workers.dev
```
음성 듣기는 대부분 브라우저에서, 따라 말하기(음성 인식)는 Chrome·Edge에서 동작합니다.

## 구성
| 파일 | 역할 |
|---|---|
| `src/curriculum.js` | 샘플 커리큘럼 3레벨 × 3단원, 레벨 진단 문항 |
| `src/index.js` | 로그인, 진단 채점, AI 튜터(Workers AI) + 가드레일 |
| `src/page.js` | 학습 화면 전체(HTML 한 장) |
