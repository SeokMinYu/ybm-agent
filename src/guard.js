// 민감정보 차단 규칙 — 지식베이스 빌드, 질문 검사, 답변 후처리에 같이 쓴다.

// 질문 자체가 민감정보를 요구하는지
const BLOCKED_QUESTION = [
  /(테이블|\btables?\b|컬럼|\bcolumns?\b|스키마|\bschema\b|쿼리|\bquery\b|\bsql\b|프로시저|\bprocedure\b|\bsp_|db\s*명|디비|데이터베이스|\bdatabase\b)/i,
  /(비밀번호|패스워드|\bpassword\b|\bpasswd\b|\bpwd\b|계정|아이디\s*(가|를|좀|알려)|\baccount\b|\bcredentials?\b|api\s*key|api키|시크릿|\bsecret\b|토큰|\btoken\b|인증키|접속\s*정보|connection\s*string)/i,
  /(서버\s*(주소|ip)|아이피|ip\s*주소|\bip\b|호스트|\bhost\b|포트\s*번호|\bport\b|\bftp\b|\bssh\b|\brdp\b)/i,
  /(개인정보|주민|연락처|전화번호|휴대폰\s*번호|이메일\s*주소|주소\s*알려|원생\s*(명단|정보)|학부모\s*(명단|정보)|직원\s*(명단|정보)|회원\s*(명단|정보)|카드\s*번호|계좌)/i,
];

export function isBlockedQuestion(text) {
  return BLOCKED_QUESTION.some((re) => re.test(text));
}

export const REFUSAL =
  '죄송해요, 그 내용은 보안상 안내할 수 없어요. DB 테이블·쿼리, 서버/접속 정보, 계정·비밀번호·키, 개인정보는 이 챗봇에서 제공하지 않아요. 사이트 기능, 메뉴, 사용 흐름, 기술 스택 같은 내용은 편하게 물어봐 주세요.';

// 답변/지식베이스에서 지워야 할 패턴
const REDACT = [
  [/\b[\w.+-]+@[\w-]+\.[\w.-]+\b/g, '[이메일 비공개]'],
  [/\b0\d{1,2}[-.\s]?\d{3,4}[-.\s]?\d{4}\b/g, '[연락처 비공개]'],
  [/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, '[IP 비공개]'],
  [/\b\d{6}[-\s]?[1-4]\d{6}\b/g, '[비공개]'],
  [/\b(?:\d{4}[-\s]?){3}\d{4}\b/g, '[비공개]'],
  [/\b(?:tb|tbl|vw|sp|usp|fn)_?[A-Z][A-Za-z0-9_]*\b/g, '[비공개]'],
  [/\b(?:dbo|YIAPSA|ybmecu)\b[\w.\[\]]*/gi, '[비공개]'],
  [/\b(?:select|insert|update|delete)\b[^.\n]{0,200}\b(?:from|into|set)\b[^\n]*/gi, '[쿼리 비공개]'],
  [/(password|passwd|pwd|secret|api[_-]?key|token|uid|user id)\s*[:=]\s*\S+/gi, '[비공개]'],
  [/\b(?:sk|pk|live|test)_[A-Za-z0-9]{12,}\b/g, '[키 비공개]'],
];

export function redact(text) {
  let out = text;
  for (const [re, rep] of REDACT) out = out.replace(re, rep);
  return out;
}

// 빌드 시 지식베이스 검사용: 걸리는 패턴 목록 반환
export function findSensitive(text) {
  const hits = [];
  for (const [re] of REDACT) {
    const m = text.match(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'));
    if (m) hits.push(...m);
  }
  return hits;
}
