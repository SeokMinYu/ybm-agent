// knowledge/*.md → kb.json (## 단위로 나눈 청크)
// 민감정보 패턴이 하나라도 있으면 빌드를 멈춘다.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findSensitive } from '../src/guard.js';

const dir = fileURLToPath(new URL('../knowledge/', import.meta.url));
const files = readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
const chunks = [];
const problems = [];

for (const f of files) {
  const text = readFileSync(join(dir, f), 'utf8');
  const hits = findSensitive(text);
  if (hits.length) problems.push(`${f}: ${[...new Set(hits)].join(', ')}`);
  const doc = (text.match(/^# (.+)$/m) || [, f])[1].trim();
  const parts = text.split(/^## /m);
  const intro = parts.shift().replace(/^# .+$/m, '').trim();
  if (intro) chunks.push({ id: `${f}#0`, title: doc, text: intro });
  parts.forEach((p, i) => {
    const [head, ...body] = p.split('\n');
    chunks.push({ id: `${f}#${i + 1}`, title: `${doc} — ${head.trim()}`, text: body.join('\n').trim() });
  });
}

if (problems.length) {
  console.error('민감정보로 보이는 내용이 있어 중단합니다:\n' + problems.join('\n'));
  process.exit(1);
}
writeFileSync(new URL('../kb.json', import.meta.url), JSON.stringify(chunks));
console.log(`kb.json 생성: 문서 ${files.length}개, 청크 ${chunks.length}개`);
