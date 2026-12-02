// 샘플 커리큘럼 — 실제 YBM 교재 내용이 아닙니다.
// PoC 시연용 예시이며, 실제 단계(PSA·GATE·AppleTree·KISA·ECC 등)와 교재 데이터로 교체해야 합니다.

export const LEVELS = [
  {
    id: 1,
    name: 'Starter',
    target: '유아 (5~7세) 샘플',
    desc: '그림책 수준의 쉬운 단어와 짧은 문장',
    units: [
      {
        id: 'l1-animals',
        title: 'Animals',
        goal: '동물 이름을 말하고 좋아하는 동물을 표현해요.',
        words: [
          { en: 'cat', ko: '고양이' }, { en: 'dog', ko: '개' }, { en: 'rabbit', ko: '토끼' },
          { en: 'bird', ko: '새' }, { en: 'fish', ko: '물고기' }, { en: 'lion', ko: '사자' },
        ],
        pattern: { en: 'I like cats.', ko: '나는 고양이를 좋아해요.' },
        examples: ['I like dogs.', 'I like rabbits.', 'Do you like birds?'],
        dialogue: ['A: What animal do you like?', 'B: I like cats.', 'A: Me too! Cats are cute.', 'B: Yes, they are.'],
      },
      {
        id: 'l1-colors',
        title: 'Colors',
        goal: '색깔을 말하고 물건의 색을 표현해요.',
        words: [
          { en: 'red', ko: '빨간색' }, { en: 'blue', ko: '파란색' }, { en: 'yellow', ko: '노란색' },
          { en: 'green', ko: '초록색' }, { en: 'pink', ko: '분홍색' }, { en: 'black', ko: '검은색' },
        ],
        pattern: { en: 'It is red.', ko: '그것은 빨간색이에요.' },
        examples: ['The apple is red.', 'The sky is blue.', 'What color is it?'],
        dialogue: ['A: What color is it?', 'B: It is yellow.', 'A: Is it a banana?', 'B: Yes! It is a banana.'],
      },
      {
        id: 'l1-family',
        title: 'My Family',
        goal: '가족을 소개해요.',
        words: [
          { en: 'mom', ko: '엄마' }, { en: 'dad', ko: '아빠' }, { en: 'sister', ko: '언니·누나·여동생' },
          { en: 'brother', ko: '형·오빠·남동생' }, { en: 'grandma', ko: '할머니' }, { en: 'grandpa', ko: '할아버지' },
        ],
        pattern: { en: 'This is my mom.', ko: '이분은 우리 엄마예요.' },
        examples: ['This is my dad.', 'This is my sister.', 'Who is this?'],
        dialogue: ['A: Who is this?', 'B: This is my grandma.', 'A: She looks kind.', 'B: Yes, I love her.'],
      },
    ],
  },
  {
    id: 2,
    name: 'Explorer',
    target: '초등 저학년 샘플',
    desc: '일상 생활 표현과 현재형 문장',
    units: [
      {
        id: 'l2-myday',
        title: 'My Day',
        goal: '하루 일과를 시간과 함께 말해요.',
        words: [
          { en: 'wake up', ko: '일어나다' }, { en: 'breakfast', ko: '아침 식사' }, { en: 'go to school', ko: '학교에 가다' },
          { en: 'lunch', ko: '점심 식사' }, { en: 'homework', ko: '숙제' }, { en: 'go to bed', ko: '자러 가다' },
        ],
        pattern: { en: 'I wake up at seven.', ko: '나는 7시에 일어나요.' },
        examples: ['I eat breakfast at eight.', 'I do my homework after school.', 'What time do you go to bed?'],
        dialogue: ['A: What time do you wake up?', 'B: I wake up at seven.', 'A: What do you do after school?', 'B: I do my homework.'],
      },
      {
        id: 'l2-food',
        title: 'Food I Like',
        goal: '좋아하는 음식과 싫어하는 음식을 말해요.',
        words: [
          { en: 'pizza', ko: '피자' }, { en: 'rice', ko: '밥' }, { en: 'vegetables', ko: '채소' },
          { en: 'milk', ko: '우유' }, { en: 'sandwich', ko: '샌드위치' }, { en: 'delicious', ko: '맛있는' },
        ],
        pattern: { en: "I like pizza, but I don't like vegetables.", ko: '나는 피자를 좋아하지만 채소는 좋아하지 않아요.' },
        examples: ['I like milk.', "I don't like onions.", 'What food do you like?'],
        dialogue: ['A: What food do you like?', 'B: I like pizza. It is delicious.', 'A: Do you like vegetables?', "B: No, I don't."],
      },
      {
        id: 'l2-school',
        title: 'At School',
        goal: '학교 물건과 장소를 말하고 위치를 물어봐요.',
        words: [
          { en: 'classroom', ko: '교실' }, { en: 'library', ko: '도서관' }, { en: 'desk', ko: '책상' },
          { en: 'pencil', ko: '연필' }, { en: 'teacher', ko: '선생님' }, { en: 'friend', ko: '친구' },
        ],
        pattern: { en: 'Where is the library?', ko: '도서관은 어디에 있나요?' },
        examples: ['The library is next to the classroom.', 'My pencil is on the desk.', 'Who is your teacher?'],
        dialogue: ['A: Where is the library?', 'B: It is next to the classroom.', 'A: Thank you!', "B: You're welcome."],
      },
    ],
  },
  {
    id: 3,
    name: 'Challenger',
    target: '초등 고학년 샘플',
    desc: '미래·비교 표현, 이유를 들어 말하기',
    units: [
      {
        id: 'l3-weekend',
        title: 'Weekend Plans',
        goal: 'be going to로 주말 계획을 말해요.',
        words: [
          { en: 'weekend', ko: '주말' }, { en: 'visit', ko: '방문하다' }, { en: 'museum', ko: '박물관' },
          { en: 'practice', ko: '연습하다' }, { en: 'plan', ko: '계획' }, { en: 'together', ko: '함께' },
        ],
        pattern: { en: "I'm going to visit the museum this weekend.", ko: '나는 이번 주말에 박물관에 갈 거예요.' },
        examples: ["I'm going to practice the piano.", "We're going to play soccer together.", 'What are you going to do this weekend?'],
        dialogue: ['A: What are you going to do this weekend?', "B: I'm going to visit the museum.", 'A: Sounds fun! Who are you going with?', "B: I'm going with my family."],
      },
      {
        id: 'l3-people',
        title: 'Describing People',
        goal: '사람의 외모와 성격을 비교해서 말해요.',
        words: [
          { en: 'tall', ko: '키가 큰' }, { en: 'short', ko: '키가 작은' }, { en: 'kind', ko: '친절한' },
          { en: 'funny', ko: '재미있는' }, { en: 'curly', ko: '곱슬곱슬한' }, { en: 'than', ko: '~보다' },
        ],
        pattern: { en: 'My brother is taller than me.', ko: '우리 형은 나보다 키가 커요.' },
        examples: ['She has curly hair.', 'He is funnier than his sister.', 'What does your best friend look like?'],
        dialogue: ['A: What does your best friend look like?', 'B: She is tall and has curly hair.', 'A: What is she like?', 'B: She is very kind and funny.'],
      },
      {
        id: 'l3-weather',
        title: 'Weather & Seasons',
        goal: '날씨와 계절을 말하고 이유를 들어 좋아하는 계절을 설명해요.',
        words: [
          { en: 'season', ko: '계절' }, { en: 'sunny', ko: '화창한' }, { en: 'rainy', ko: '비 오는' },
          { en: 'snowy', ko: '눈 오는' }, { en: 'warm', ko: '따뜻한' }, { en: 'because', ko: '왜냐하면' },
        ],
        pattern: { en: 'I like spring because it is warm.', ko: '나는 따뜻해서 봄을 좋아해요.' },
        examples: ["It's colder than yesterday.", 'It is rainy today.', 'Which season do you like best?'],
        dialogue: ['A: Which season do you like best?', 'B: I like winter best.', 'A: Why?', 'B: Because I can make a snowman.'],
      },
    ],
  },
];

// 레벨 진단 (정답 개수 0~2 → Starter, 3~4 → Explorer, 5~6 → Challenger)
export const DIAGNOSIS = [
  { q: "'cat'의 뜻은 무엇일까요?", options: ['고양이', '강아지', '새'], answer: 0 },
  { q: "'빨간색'을 영어로 하면?", options: ['blue', 'red', 'green'], answer: 1 },
  { q: "'I eat breakfast at eight.'의 뜻은?", options: ['나는 8시에 아침을 먹어요.', '나는 8시에 잠을 자요.', '나는 8개의 사과를 먹어요.'], answer: 0 },
  { q: 'She ___ to school every day.', options: ['go', 'goes', 'going'], answer: 1 },
  { q: "'I'm going to visit my grandma this weekend.' 할머니 댁에 언제 가나요?", options: ['어제', '매일', '이번 주말'], answer: 2 },
  { q: "It's ___ than yesterday.", options: ['cold', 'colder', 'coldest'], answer: 1 },
];

export function levelFromScore(score) {
  if (score >= 5) return 3;
  if (score >= 3) return 2;
  return 1;
}

export function findUnit(unitId) {
  for (const lv of LEVELS) {
    const u = lv.units.find((x) => x.id === unitId);
    if (u) return { level: lv, unit: u };
  }
  return null;
}
