// 푸드텔러 식품 데이터
// ------------------------------------------------------------
// 식품을 추가하거나 고칠 때는 이 파일만 수정하면 돼요.
//
// 보관 기간 원칙
// - 숫자는 아래 SOURCES에 적힌 공공기관·전문기관 자료에 있는 것만 썼어요.
// - 공식 숫자가 없는 식품은 기간을 지어내지 않고
//   "포장 표시 기한까지", "가능한 빨리"처럼 보관 방법으로 적었어요.
// - 냉동 기간은 안전이 아니라 맛(품질) 기준이에요.
// ------------------------------------------------------------

const SOURCES = {
  chart: { name: 'FoodSafety.gov 냉장·냉동 보관표 (미국 정부)', url: 'https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts' },
  leftovers: { name: 'USDA FSIS 남은 음식과 식품안전', url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety' },
  mold: { name: 'USDA FSIS 곰팡이 핀 음식 안내', url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/molds-food-are-they-dangerous' },
  mfds: { name: '식품의약품안전처 냉장고 안전 수칙·소비기한 안내', url: 'https://www.mfds.go.kr' },
  dates: { name: '대한민국 정책브리핑 소비기한 표시제 안내', url: 'https://www.korea.kr/news/policyNewsView.do?newsId=148911057' },
  rda: { name: '농촌진흥청 감자 저장 요령', url: 'https://www.korea.kr/briefing/pressReleaseView.do?newsId=155969269' },
  kimchi: { name: '김치 저장 온도 연구 (한국식품개발연구원, 1990)', url: 'https://koreascience.or.kr/article/JAKO199003041963954.page' },
  kimchi2: { name: '주간경향 김치 보관 (세계김치연구소 인터뷰)', url: 'https://weekly.khan.co.kr/article/202112031513441' },
  rice: { name: '식품안전정보원 바실루스 세레우스 안내 (YTN 보도)', url: 'https://www.ytn.co.kr/_ln/0103_202611080630111281' },
  makgeolli: { name: '막걸리 보관 기간 보도 (시사저널·비즈한국)', url: 'https://www.sidae.com/article/2018101111208020031' },
  wine: { name: 'Decanter 개봉한 와인 보관 기간', url: 'https://www.decanter.com/?p=296127' },
  waste: { name: '기후에너지환경부·한국폐기물협회 음식물쓰레기 배출요령 (금천구청)', url: 'https://www.geumcheon.go.kr/portal/contents.do?key=818' },
  waste2: { name: '서울시 분리배출 기준 안내', url: 'https://news.seoul.go.kr/env/archives/564022' },
  sauce: { name: '경향신문 소스 보관 기사 (USDA 기준 인용)', url: 'https://lady.khan.co.kr/cooking/article/202306131751001' }
};

const CATEGORIES = [
  { id: 'vegetable', name: '채소', korean: false },
  { id: 'fruit', name: '과일', korean: false },
  { id: 'meat', name: '육류', korean: false },
  { id: 'seafood', name: '해산물', korean: false },
  { id: 'dairy', name: '달걀·유제품', korean: false },
  { id: 'grain', name: '두부·밥·떡·빵', korean: false },
  { id: 'kimchi', name: '김치·반찬', korean: true },
  { id: 'jang', name: '장류·양념', korean: true },
  { id: 'sauce', name: '소스', korean: false },
  { id: 'leftover', name: '남은 음식', korean: true },
  { id: 'korean', name: '한식', korean: true },
  { id: 'chinese', name: '중식', korean: false },
  { id: 'western', name: '양식', korean: false },
  { id: 'japanese', name: '일식', korean: false },
  { id: 'southeast', name: '동남아 요리', korean: false },
  { id: 'indian', name: '인도·중동 요리', korean: false },
  { id: 'latin', name: '중남미 요리', korean: false },
  { id: 'dessert', name: '디저트·빵', korean: false },
  { id: 'alcohol', name: '술', korean: false }
];

// ---------- 자주 쓰는 문구 ----------
const ROOM_2H = '2시간 이내 (32℃ 이상이면 1시간)';
const DISCARD_COOKED = [
  '실온에 2시간 넘게 둔 경우 (더운 날 32℃ 이상이면 1시간)',
  '냉장 보관 4일이 지났을 때',
  '시큼하거나 쉰 냄새, 끈적임, 곰팡이가 보일 때'
];

// ---------- 조리 음식 틀 ----------
// 남은 조리 음식은 USDA 기준 냉장 3~4일, 실온 2시간 이내가 기본이에요.
function cooked(id, name, cat, extra) {
  return Object.assign({
    id: id, name: name, cat: cat,
    summary: name + '처럼 조리한 음식은 2시간 안에 식혀서 냉장 보관하고, 3~4일 안에 드세요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '2~6개월' },
    recommend: 'fridge',
    tips: [
      '얕은 용기에 나눠 담아 빨리 식힌 뒤 냉장고에 넣기',
      '뚜껑을 덮거나 밀폐 용기에 담아 보관하기',
      '먹을 때는 속까지 뜨겁게 데우기 (중심 온도 74℃)'
    ],
    discard: DISCARD_COOKED,
    sources: ['leftovers', 'chart', 'mfds']
  }, extra || {});
}

// 국물 요리: 수프·스튜 기준 냉장 3~4일, 냉동 2~3개월
function soup(id, name, cat, extra) {
  return cooked(id, name, cat, Object.assign({
    summary: name + '처럼 국물이 있는 음식은 냉장 3~4일, 냉동 2~3개월이에요. 큰 냄비째 두지 말고 나눠서 식히세요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '2~3개월' },
    tips: [
      '큰 냄비째 두지 말고 작은 용기에 나눠 빨리 식히기',
      '데울 때는 국물이 팔팔 끓을 때까지 가열하기',
      '냉동할 때는 한 번 먹을 양씩 나누고 날짜 적기'
    ]
  }, extra || {}));
}

// 밥이 들어간 요리: 바실루스 세레우스 때문에 더 조심해야 해요
function riceDish(id, name, cat, extra) {
  return cooked(id, name, cat, Object.assign({
    summary: name + '처럼 밥이 들어간 요리는 실온에 두지 말고 바로 식혀 냉장 또는 냉동하세요. 다시 데워도 없어지지 않는 독소가 생길 수 있어요.',
    storage: { room: '2시간 넘기지 않기', fridge: '1일 이내 권장', freezer: '가능 (한 끼씩 소분)' },
    tips: [
      '먹고 남으면 바로 한 끼 분량씩 나눠 빨리 식히기',
      '오래 둘 거라면 냉장보다 냉동하기',
      '데울 때는 한 번만, 속까지 뜨겁게 데우기'
    ],
    discard: [
      '실온에 2시간 넘게 둔 밥 요리 (다시 데워도 독소가 남을 수 있어요)',
      '냉장 보관이 하루를 넘겼을 때',
      '쉰 냄새가 나거나 끈적일 때'
    ],
    sources: ['rice', 'leftovers', 'mfds']
  }, extra || {}));
}

// 튀김·치킨류: 냉동은 치킨너겟·패티 기준 1~3개월
function fried(id, name, cat, extra) {
  return cooked(id, name, cat, Object.assign({
    summary: name + '처럼 튀기거나 구운 음식은 2시간 안에 냉장하고 3~4일 안에 드세요. 냉동하면 1~3개월이에요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '1~3개월' },
    tips: [
      '종이 상자째 두지 말고 밀폐 용기나 지퍼백에 옮겨 담기',
      '데울 때는 에어프라이어나 오븐을 쓰면 바삭함이 살아나요',
      '속까지 뜨겁게 데우기 (중심 온도 74℃)'
    ]
  }, extra || {}));
}

// 날생선 요리: 손질된 날것은 가장 빨리 상해요
function rawFish(id, name, cat, extra) {
  return Object.assign({
    id: id, name: name, cat: cat,
    summary: name + '처럼 날로 먹는 음식은 사 온 날 바로 먹는 것이 가장 안전해요. 실온에 두지 마세요.',
    storage: { room: '두지 않기', fridge: '당일 섭취 권장', freezer: '가능하지만 식감이 변해요' },
    recommend: 'fridge',
    tips: [
      '사 오면 바로 냉장고 가장 안쪽에 넣기',
      '먹을 만큼만 꺼내고 남은 것은 다시 실온에 두지 않기',
      '간장, 와사비와 따로 두어 물기가 생기지 않게 하기'
    ],
    discard: [
      '실온에 오래 둔 경우',
      '비린내가 심하거나 표면이 끈적일 때',
      '색이 탁하게 변했을 때'
    ],
    sources: ['chart', 'mfds']
  }, extra || {});
}


// 면 요리: 면이 불어 국물과 따로 보관하는 게 좋아요
function noodle(id, name, cat, extra) {
  return cooked(id, name, cat, Object.assign({
    summary: name + '처럼 면이 들어간 음식은 2시간 안에 냉장하고 3~4일 안에 드세요. 국물과 면을 따로 담으면 덜 불어요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '면은 권장하지 않음 (국물·소스는 가능)' },
    tips: [
      '국물이나 소스와 면을 따로 담기',
      '면은 다시 삶거나 끓는 물에 살짝 데쳐 먹기',
      '국물은 팔팔 끓을 때까지 데우기'
    ]
  }, extra || {}));
}

// 생크림·커스터드 디저트: 커스터드·시폰 파이 기준 냉장 3~4일, 냉동 불가
function creamDessert(id, name, cat, extra) {
  return Object.assign({
    id: id, name: name, cat: cat,
    summary: name + '처럼 생크림이나 커스터드가 들어간 디저트는 반드시 냉장하고 3~4일 안에 드세요.',
    storage: { room: '두지 않기', fridge: '3~4일', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['사 오면 바로 냉장고에 넣기', '상자째보다 밀폐 용기에 옮겨 냄새 배지 않게 하기', '먹을 만큼만 잘라 꺼내기'],
    discard: ['크림이 시큼하거나 물이 생겼을 때', '곰팡이가 보일 때', '실온에 2시간 넘게 뒀을 때'],
    sources: ['chart', 'leftovers']
  }, extra || {});
}

// 구운 과자·빵류: 곰팡이 관리가 핵심이에요
function baked(id, name, cat, extra) {
  return Object.assign({
    id: id, name: name, cat: cat,
    summary: name + '처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요.',
    storage: { room: '밀봉해서 서늘한 곳', fridge: '빨리 딱딱해짐', freezer: '가능 (하나씩 싸서)' },
    recommend: 'room',
    tips: ['공기가 들어가지 않게 밀봉하기', '며칠 안에 못 먹을 건 하나씩 랩에 싸서 냉동하기', '냉동한 건 실온에서 녹이거나 오븐·토스터에 데우기'],
    discard: ['곰팡이가 한 곳이라도 보일 때 (부분만 떼어 먹지 마세요)', '눅눅하고 쉰 냄새가 날 때', '기름 쩐내가 날 때'],
    sources: ['mold']
  }, extra || {});
}

// 과일·채소 파이류: 파이 기준 냉장 3~4일, 냉동 1~2개월
function pie(id, name, cat, extra) {
  return Object.assign({
    id: id, name: name, cat: cat,
    summary: name + '처럼 구운 파이는 냉장 3~4일, 냉동 1~2개월 보관할 수 있어요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '1~2개월' },
    recommend: 'fridge',
    tips: ['완전히 식힌 뒤 랩으로 싸서 냉장하기', '한 조각씩 나눠 냉동하기', '오븐에 데우면 바삭함이 살아나요'],
    discard: ['곰팡이가 보일 때', '필링이 시큼하거나 물이 생겼을 때', '냉장 4일이 지났을 때'],
    sources: ['chart']
  }, extra || {});
}

// 손쉽게 여러 개 넣는 도우미: [id, 이름, 추가 설정]
function many(maker, cat, list) {
  return list.map(function (x) { return maker(x[0], x[1], cat, x[2]); });
}

// ------------------------------------------------------------
// 식품 목록
// storage: 개봉 전(또는 기본) 보관 / opened: 개봉 후 보관 (있을 때만 버튼이 생겨요)
// recommend: room(실온) / fridge(냉장) / freezer(냉동) 중 추천
// popular: true면 홈 화면 "많이 찾는 식품"에 나와요
// ------------------------------------------------------------
const FOODS = [
  // ===== 채소 =====
  {
    id: 'green-onion', name: '대파', cat: 'vegetable', popular: true,
    summary: '냉장 보관하고, 오래 둘 거라면 썰어서 냉동하는 게 가장 편해요.',
    storage: { room: '서늘한 곳에서 짧게', fridge: '물기 없이 채소칸', freezer: '가능 (썰어서 소분)' },
    recommend: 'fridge',
    tips: ['씻었다면 물기를 완전히 말린 뒤 보관하기', '흰 부분과 초록 부분을 나눠 키친타월에 싸서 냉장하기', '송송 썰어 지퍼백에 넣어 냉동하면 바로 요리에 쓸 수 있어요'],
    discard: ['물러지고 진액이 나올 때', '곰팡이가 보일 때', '시큼한 냄새가 날 때'],
    sources: ['mold', 'mfds']
  },
  {
    id: 'peeled-garlic', name: '깐 마늘', cat: 'vegetable', popular: true,
    summary: '깐 마늘은 냉장 보관하고, 많으면 다지거나 통째로 냉동하세요. 통마늘은 서늘하고 통풍이 잘되는 곳이 좋아요.',
    storage: { room: '깐 마늘은 권장하지 않음', fridge: '밀폐 용기에 냉장', freezer: '가능 (통째 또는 다져서)' },
    recommend: 'fridge',
    tips: ['물기를 닦고 밀폐 용기에 키친타월을 깔아 냉장하기', '다진 마늘은 얇게 펴서 냉동한 뒤 조각내 쓰기', '통마늘은 껍질째 망이나 종이봉투에 담아 그늘에 두기'],
    discard: ['곰팡이가 피었을 때', '물러지고 갈색으로 변했을 때', '시큼하거나 이상한 냄새가 날 때'],
    sources: ['mold', 'mfds']
  },
  {
    id: 'onion', name: '양파', cat: 'vegetable',
    summary: '껍질째인 양파는 통풍이 잘되는 서늘한 그늘에, 썬 양파는 밀폐해서 냉장하세요.',
    storage: { room: '껍질째 서늘한 그늘', fridge: '썬 양파는 밀폐 냉장', freezer: '가능 (썰어서)' },
    recommend: 'room',
    tips: ['망이나 종이봉투에 담아 바람이 통하게 두기', '감자와 떨어뜨려 보관하기', '썬 양파는 랩으로 싸서 냉장하고 빨리 쓰기'],
    discard: ['물러지고 즙이 나올 때', '곰팡이가 보일 때', '썩은 냄새가 날 때'],
    sources: ['mold', 'mfds']
  },
  {
    id: 'potato', name: '감자', cat: 'vegetable',
    summary: '빛이 들지 않고 서늘하며 바람이 잘 통하는 곳에 두세요. 싹과 초록색 부분은 반드시 도려내세요.',
    storage: { room: '서늘하고 어두운 곳', fridge: '가능 (단맛이 늘 수 있음)', freezer: '생감자는 권장하지 않음' },
    recommend: 'room',
    tips: ['바람이 통하는 상자에 담되 빽빽하게 쌓지 않기', '햇빛이 들지 않는 그늘에 두고 양파와 따로 보관하기', '싹이나 초록색으로 변한 부분은 넉넉히 도려내기'],
    discard: ['넓게 초록색으로 변했을 때', '물러지고 썩은 냄새가 날 때', '싹이 많이 자라 쭈글쭈글해졌을 때'],
    sources: ['rda', 'mfds']
  },
  {
    id: 'lettuce', name: '상추', cat: 'vegetable',
    summary: '씻지 않은 채로 키친타월에 싸서 냉장고 채소칸에 보관하고 빨리 드세요.',
    storage: { room: '권장하지 않음', fridge: '씻지 않고 채소칸', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['먹기 직전에 씻기', '젖은 키친타월이나 신문지로 감싸 밀폐 용기에 넣기', '시든 잎은 골라내 다른 잎까지 무르지 않게 하기'],
    discard: ['잎이 물러지고 미끈거릴 때', '검게 변하거나 곰팡이가 보일 때', '이상한 냄새가 날 때'],
    sources: ['mold', 'mfds']
  },

  // ===== 과일 =====
  {
    id: 'apple', name: '사과', cat: 'fruit',
    summary: '하나씩 비닐이나 랩에 싸서 냉장하면 오래가요. 다른 과일과는 떨어뜨려 두세요.',
    storage: { room: '서늘한 곳에서 짧게', fridge: '랩에 싸서 채소칸', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['하나씩 싸서 보관해 다른 과일이 빨리 익지 않게 하기', '자른 사과는 랩으로 싸서 빨리 먹기', '상처 난 사과부터 먼저 먹기'],
    discard: ['물러지고 즙이 나올 때', '곰팡이가 보일 때', '술 냄새처럼 발효된 냄새가 날 때'],
    sources: ['mold', 'mfds']
  },
  {
    id: 'banana', name: '바나나', cat: 'fruit',
    summary: '실온의 서늘한 곳에 걸어 두세요. 너무 익었다면 껍질을 벗겨 냉동하면 좋아요.',
    storage: { room: '서늘한 곳에 걸어 두기', fridge: '껍질이 검게 변함', freezer: '가능 (껍질 벗겨서)' },
    recommend: 'room',
    tips: ['꼭지를 랩으로 감싸면 덜 빨리 익어요', '바나나 걸이에 걸어 바닥에 닿지 않게 하기', '많이 익은 바나나는 잘라서 냉동해 스무디에 쓰기'],
    discard: ['껍질이 터지고 속이 물러졌을 때', '곰팡이가 보일 때', '시큼한 발효 냄새가 날 때'],
    sources: ['mold']
  },
  {
    id: 'strawberry', name: '딸기', cat: 'fruit',
    summary: '씻지 말고 냉장 보관하다가 먹기 직전에 씻으세요. 무르기 쉬워 빨리 먹는 게 좋아요.',
    storage: { room: '권장하지 않음', fridge: '씻지 않고 냉장', freezer: '가능 (꼭지 떼고)' },
    recommend: 'fridge',
    tips: ['키친타월을 깐 용기에 겹치지 않게 펼쳐 담기', '먹기 직전에 씻기', '곰팡이 핀 딸기는 바로 골라내기'],
    discard: ['곰팡이가 피었을 때 (무른 과일은 곰팡이 부분만 떼어 먹지 마세요)', '물러지고 즙이 흐를 때', '시큼한 냄새가 날 때'],
    sources: ['mold']
  },
  {
    id: 'tangerine', name: '귤', cat: 'fruit',
    summary: '서로 닿지 않게 펼쳐서 서늘한 곳에 두고, 무른 귤은 바로 골라내세요.',
    storage: { room: '서늘한 곳', fridge: '가능 (채소칸)', freezer: '권장하지 않음' },
    recommend: 'room',
    tips: ['상자째 두지 말고 꺼내서 펼쳐 두기', '꼭지가 아래로 가게 두기', '무른 귤은 바로 골라내 다른 귤로 곰팡이가 번지지 않게 하기'],
    discard: ['곰팡이가 피었을 때', '물러져 즙이 나올 때', '쓴맛이나 발효 냄새가 날 때'],
    sources: ['mold']
  },
  {
    id: 'cut-watermelon', name: '자른 수박', cat: 'fruit',
    summary: '자른 수박은 반드시 냉장하세요. 랩을 씌우기보다 먹기 좋게 잘라 밀폐 용기에 담는 게 좋아요.',
    storage: { room: '두지 않기', fridge: '밀폐 용기에 냉장', freezer: '가능 (갈아 먹을 용도)' },
    recommend: 'fridge',
    tips: ['자른 단면에 랩을 씌우기보다 깍둑썰기해 밀폐 용기에 담기', '자를 때 칼과 도마를 깨끗이 하기', '가능한 빨리 먹기'],
    discard: ['시큼한 냄새가 날 때', '과육이 물러지고 끈적일 때', '거품이 생겼을 때'],
    sources: ['mfds']
  },

  // ===== 육류 =====
  {
    id: 'pork', name: '돼지고기', cat: 'meat',
    summary: '생돼지고기(덩어리·목살·삼겹살)는 냉장 3~5일, 냉동 4~12개월 보관할 수 있어요.',
    storage: { room: '두지 않기', fridge: '3~5일', freezer: '4~12개월' },
    recommend: 'fridge',
    tips: ['냉장고 가장 아래 칸에 두어 핏물이 다른 음식에 떨어지지 않게 하기', '바로 안 먹을 건 1회분씩 랩에 싸서 냉동하기', '해동은 냉장실에서 하기'],
    discard: ['시큼하거나 쉰 냄새가 날 때', '표면이 끈적이고 미끈거릴 때', '회색이나 초록빛으로 변했을 때'],
    sources: ['chart', 'mfds']
  },
  {
    id: 'beef', name: '소고기', cat: 'meat',
    summary: '생소고기(스테이크·덩어리)는 냉장 3~5일, 냉동 4~12개월 보관할 수 있어요.',
    storage: { room: '두지 않기', fridge: '3~5일', freezer: '4~12개월' },
    recommend: 'fridge',
    tips: ['키친타월로 핏물을 닦고 랩으로 꼭 싸기', '냉장고 가장 아래 칸에 두기', '해동은 냉장실에서 천천히 하기'],
    discard: ['시큼하거나 쉰 냄새가 날 때', '표면이 끈적일 때', '갈색을 넘어 초록빛이 돌 때'],
    sources: ['chart', 'mfds']
  },
  {
    id: 'chicken', name: '닭고기', cat: 'meat',
    summary: '생닭은 가장 빨리 상하는 고기예요. 냉장 1~2일 안에 요리하고, 아니면 바로 냉동하세요.',
    storage: { room: '두지 않기', fridge: '1~2일', freezer: '통째 1년, 조각 9개월' },
    recommend: 'fridge',
    tips: ['포장째 비닐에 한 번 더 넣어 냉장고 가장 아래 칸에 두기', '생닭은 씻지 말고 바로 조리하기 (물이 튀어 균이 퍼질 수 있어요)', '생닭을 만진 도마와 칼은 바로 씻기'],
    discard: ['시큼하거나 비린 냄새가 심할 때', '표면이 끈적일 때', '냉장 2일이 지났을 때'],
    sources: ['chart', 'mfds']
  },
  {
    id: 'ground-meat', name: '다진 고기', cat: 'meat',
    summary: '다진 고기는 공기에 닿는 면이 넓어 빨리 상해요. 냉장 1~2일, 냉동 3~4개월이에요.',
    storage: { room: '두지 않기', fridge: '1~2일', freezer: '3~4개월' },
    recommend: 'freezer',
    tips: ['바로 안 쓸 건 얇고 납작하게 펴서 냉동하기', '1회분씩 나눠 날짜 적기', '해동한 다진 고기는 다시 얼리기 전에 익히기'],
    discard: ['시큼한 냄새가 날 때', '끈적이거나 미끈거릴 때', '냉장 2일이 지났을 때'],
    sources: ['chart', 'leftovers']
  },
  {
    id: 'ham-sausage', name: '햄·소시지', cat: 'meat',
    summary: '개봉 전에는 포장에 적힌 날짜까지, 개봉 후에는 슬라이스 햄 3~5일, 익힌 소시지 1주 안에 드세요.',
    storage: { room: '두지 않기', fridge: '포장 표시 기한까지', freezer: '1~2개월' },
    opened: { room: '두지 않기', fridge: '햄 3~5일, 소시지 1주', freezer: '1~2개월' },
    recommend: 'fridge',
    tips: ['개봉 후에는 랩으로 단면을 감싸 밀폐하기', '통조림 햄은 개봉 후 다른 용기에 옮겨 담기', '개봉 날짜를 포장에 적어 두기'],
    discard: ['표면이 미끈거리고 끈적일 때', '시큼한 냄새가 날 때', '곰팡이가 보일 때 (가공육은 곰팡이 부분만 떼어 먹지 마세요)'],
    sources: ['chart', 'mold']
  },

  // ===== 해산물 =====
  {
    id: 'mackerel', name: '고등어', cat: 'seafood',
    summary: '고등어 같은 기름진 생선은 냉장 1~3일, 냉동 2~3개월이에요.',
    storage: { room: '두지 않기', fridge: '1~3일', freezer: '2~3개월' },
    recommend: 'fridge',
    tips: ['내장을 빼고 물기를 닦은 뒤 랩에 싸기', '냉장고 가장 아래 칸이나 가장 찬 곳에 두기', '오래 둘 건 1마리씩 싸서 냉동하기'],
    discard: ['비린내가 심하고 암모니아 냄새가 날 때', '눈이 흐리고 살이 물러졌을 때', '표면이 끈적일 때'],
    sources: ['chart', 'mfds']
  },
  {
    id: 'squid', name: '오징어', cat: 'seafood',
    summary: '생오징어는 냉장 1~3일, 냉동 6~18개월 보관할 수 있어요.',
    storage: { room: '두지 않기', fridge: '1~3일', freezer: '6~18개월' },
    recommend: 'fridge',
    tips: ['내장을 빼고 깨끗이 씻은 뒤 물기를 닦기', '먹기 좋게 잘라 1회분씩 냉동하기', '해동은 냉장실에서 하기'],
    discard: ['암모니아 냄새가 날 때', '살이 흐물거리고 색이 탁해졌을 때', '표면이 끈적일 때'],
    sources: ['chart']
  },
  {
    id: 'shrimp', name: '새우', cat: 'seafood',
    summary: '생새우는 냉장 3~5일, 냉동 6~18개월 보관할 수 있어요.',
    storage: { room: '두지 않기', fridge: '3~5일', freezer: '6~18개월' },
    recommend: 'freezer',
    tips: ['바로 안 먹을 건 냉동하기', '냉동 새우는 해동 후 다시 얼리지 않기', '해동은 냉장실이나 찬물에서 하기'],
    discard: ['암모니아 냄새가 날 때', '머리가 검게 변하고 살이 물렀을 때', '끈적임이 있을 때'],
    sources: ['chart']
  },
  {
    id: 'oyster', name: '굴', cat: 'seafood',
    summary: '깐 굴은 냉장 3~10일, 냉동 3~4개월이에요. 날로 먹을 거라면 산 날 먹는 게 가장 좋아요.',
    storage: { room: '두지 않기', fridge: '3~10일', freezer: '3~4개월' },
    recommend: 'fridge',
    tips: ['물이 빠지지 않게 밀폐 용기에 담아 냉장하기', '날로 먹을 굴은 구입 당일 먹기', '냉동한 굴은 익혀서 먹기'],
    discard: ['비린내가 심하고 시큼할 때', '물이 탁하고 거품이 생겼을 때', '살이 흐물흐물할 때'],
    sources: ['chart']
  },
  rawFish('sashimi', '생선회', 'seafood'),

  // ===== 달걀·유제품 =====
  {
    id: 'egg', name: '달걀', cat: 'dairy',
    summary: '껍질째 달걀은 냉장 3~5주예요. 삶은 달걀은 1주 안에 드시고, 껍질째 냉동은 하지 마세요.',
    storage: { room: '권장하지 않음', fridge: '3~5주', freezer: '껍질째 냉동 불가' },
    recommend: 'fridge',
    tips: ['포장 용기째 냉장고 안쪽에 두기 (문 쪽은 온도 변화가 커요)', '뾰족한 쪽이 아래로 가게 두기', '삶은 달걀은 냉장 1주 안에 먹기'],
    discard: ['깨거나 금이 간 달걀', '깨뜨렸을 때 이상한 냄새가 날 때', '흰자가 물처럼 퍼지고 색이 변했을 때'],
    sources: ['chart', 'mfds']
  },
  {
    id: 'milk', name: '우유', cat: 'dairy',
    summary: '항상 냉장하고, 개봉 후에는 표시된 날짜와 상관없이 가능한 빨리 드세요.',
    storage: { room: '두지 않기', fridge: '포장 표시 기한까지', freezer: '권장하지 않음' },
    opened: { room: '두지 않기', fridge: '가능한 빨리', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['냉장고 문 쪽보다 안쪽에 두기', '마시고 바로 다시 냉장고에 넣기', '입을 대고 마시지 않기'],
    discard: ['시큼한 냄새가 날 때', '덩어리가 생기거나 분리됐을 때', '팩이 부풀었을 때'],
    sources: ['mfds', 'dates']
  },
  {
    id: 'yogurt', name: '요거트', cat: 'dairy',
    summary: '냉장 보관하고, 곰팡이가 보이면 윗부분만 걷어내지 말고 통째로 버리세요.',
    storage: { room: '두지 않기', fridge: '포장 표시 기한까지', freezer: '권장하지 않음' },
    opened: { room: '두지 않기', fridge: '가능한 빨리', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['덜어 먹을 때 깨끗한 숟가락 쓰기', '먹고 남은 것은 바로 냉장하기', '개봉 날짜 적어 두기'],
    discard: ['곰팡이가 보일 때 (통째로 버리기)', '뚜껑이 부풀었을 때', '평소와 다른 쓴맛이나 냄새가 날 때'],
    sources: ['mold', 'mfds']
  },
  {
    id: 'cheese', name: '치즈', cat: 'dairy',
    summary: '단단한 치즈는 곰팡이 주변을 2.5cm 이상 잘라내면 되지만, 무른 치즈와 슬라이스 치즈는 버려야 해요.',
    storage: { room: '두지 않기', fridge: '포장 표시 기한까지', freezer: '단단한 치즈는 가능' },
    opened: { room: '두지 않기', fridge: '밀봉해서 냉장', freezer: '단단한 치즈는 가능' },
    recommend: 'fridge',
    tips: ['개봉 후 랩이나 종이로 감싸 밀폐 용기에 넣기', '슬라이스 치즈는 한 장씩 떼어 쓰고 바로 닫기', '단단한 치즈는 냉동하면 요리용으로 쓸 수 있어요'],
    discard: ['무른 치즈(크림치즈, 코티지치즈)에 곰팡이가 생겼을 때', '슬라이스·가루 치즈에 곰팡이가 생겼을 때', '시큼하거나 이상한 냄새가 날 때'],
    sources: ['mold']
  },
  {
    id: 'butter', name: '버터', cat: 'dairy',
    summary: '냉장 보관하고, 많으면 소분해서 냉동하세요. 냄새를 잘 흡수하니 꼭 밀봉하세요.',
    storage: { room: '권장하지 않음', fridge: '포장 표시 기한까지', freezer: '가능 (소분해서)' },
    recommend: 'fridge',
    tips: ['은박 포장째 밀폐 용기에 넣기', '쓸 만큼만 잘라 냉동해 두기', '냄새 강한 음식 옆에 두지 않기'],
    discard: ['곰팡이가 보일 때', '시큼하거나 쩐내가 날 때', '색이 군데군데 진하게 변했을 때'],
    sources: ['mfds']
  },

  // ===== 두부·밥·떡·빵 =====
  {
    id: 'tofu', name: '두부', cat: 'grain', popular: true,
    summary: '개봉 전에는 표시된 날짜까지 냉장하고, 남은 두부는 물에 잠기게 담아 냉장한 뒤 빨리 드세요.',
    storage: { room: '두지 않기', fridge: '포장 표시 기한까지', freezer: '가능 (식감이 쫄깃해져요)' },
    opened: { room: '두지 않기', fridge: '물에 담가 냉장, 가능한 빨리', freezer: '가능' },
    recommend: 'fridge',
    tips: ['남은 두부는 밀폐 용기에 생수를 붓고 잠기게 담기', '물은 매일 갈아 주기', '냉동하면 식감이 쫄깃해져 찌개나 조림에 좋아요'],
    discard: ['시큼한 냄새가 날 때', '표면이 미끈거리고 끈적일 때', '물이 뿌옇고 거품이 생겼을 때'],
    sources: ['mfds', 'dates']
  },
  riceDish('cooked-rice', '밥', 'grain', {
    popular: true,
    summary: '남은 밥은 바로 한 공기씩 나눠 식혀서 냉동하는 게 가장 좋아요. 실온에 2시간 넘게 둔 밥은 다시 데워도 위험할 수 있어요.',
    recommend: 'freezer'
  }),
  {
    id: 'garaetteok', name: '가래떡', cat: 'grain',
    summary: '떡은 냉장하면 금방 딱딱해져요. 먹을 만큼만 두고 나머지는 바로 냉동하세요.',
    storage: { room: '당일 섭취 권장', fridge: '딱딱해져 권장하지 않음', freezer: '가능 (소분해서)' },
    recommend: 'freezer',
    tips: ['한 번 먹을 양씩 랩에 싸서 냉동하기', '해동은 실온에서 하거나 찌거나 데우기', '말랑할 때 바로 냉동해야 나중에도 맛있어요'],
    discard: ['곰팡이가 보일 때 (부분만 떼어 먹지 마세요)', '시큼한 냄새가 날 때', '끈적이며 실처럼 늘어날 때'],
    sources: ['mold']
  },
  {
    id: 'bread', name: '식빵', cat: 'grain',
    summary: '며칠 안에 먹을 건 실온에, 오래 둘 건 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요.',
    storage: { room: '포장 표시 기한까지', fridge: '빨리 딱딱해짐', freezer: '가능 (한 장씩)' },
    recommend: 'room',
    tips: ['봉지를 꼭 묶어 서늘한 곳에 두기', '바로 안 먹을 건 한 장씩 떼어 냉동하기', '냉동 식빵은 그대로 토스터에 구우면 돼요'],
    discard: ['곰팡이가 한 곳이라도 보일 때 (곰팡이는 눈에 안 보이게 퍼져 있어요)', '시큼한 냄새가 날 때', '끈적임이 생겼을 때'],
    sources: ['mold']
  },
  {
    id: 'frozen-dumpling', name: '냉동만두', cat: 'grain',
    summary: '항상 냉동 보관하고, 녹았다가 다시 얼리지 마세요.',
    storage: { room: '두지 않기', fridge: '녹으면 바로 조리', freezer: '포장 표시 기한까지' },
    recommend: 'freezer',
    tips: ['장 본 뒤 가장 먼저 냉동실에 넣기', '개봉한 봉지는 집게로 꼭 집거나 지퍼백에 옮기기', '조리할 때는 녹이지 않고 바로 익히기'],
    discard: ['녹았다가 다시 언 흔적이 있을 때 (덩어리로 뭉쳐 있음)', '익힌 뒤 이상한 냄새가 날 때', '냉동실 냄새가 심하게 뱄을 때'],
    sources: ['mfds', 'leftovers']
  },

  // ===== 김치·반찬 =====
  {
    id: 'kimchi', name: '배추김치', cat: 'kimchi',
    summary: '김치는 0℃ 전후의 낮은 온도에서 온도 변화 없이 보관할수록 맛이 오래가요. 김치냉장고가 있으면 가장 좋아요.',
    storage: { room: '권장하지 않음 (빨리 시어짐)', fridge: '-1℃ 전후가 가장 좋음', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['국물에 잠기도록 꾹 눌러 공기를 빼기', '먹을 만큼 작은 통에 덜어 큰 통은 자주 열지 않기', '일반 냉장고라면 가장 안쪽이나 아래 칸에 두기'],
    discard: ['하얀 골마지가 아닌 검거나 푸른 곰팡이가 생겼을 때', '심하게 물러지고 썩은 냄새가 날 때', '거품이 계속 생기고 비정상적인 냄새가 날 때'],
    sources: ['kimchi', 'kimchi2', 'dates']
  },
  {
    id: 'kkakdugi', name: '깍두기', cat: 'kimchi',
    summary: '배추김치처럼 0℃ 전후에서 국물에 잠기게 보관하세요. 무가 물러지면 맛이 떨어져요.',
    storage: { room: '권장하지 않음 (빨리 시어짐)', fridge: '-1℃ 전후가 가장 좋음', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['국물에 잠기도록 눌러 담기', '덜어 먹을 때 깨끗한 젓가락 쓰기', '통을 자주 열지 않도록 소분하기'],
    discard: ['곰팡이가 생겼을 때', '무가 흐물흐물해지고 썩은 냄새가 날 때', '끈적이는 점액이 생겼을 때'],
    sources: ['kimchi']
  },
  cooked('namul', '나물무침', 'kimchi', {
    summary: '무친 나물은 수분이 많아 빨리 상해요. 냉장 3~4일 안에 드세요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '무친 나물은 권장하지 않음' },
    tips: ['한 번에 먹을 만큼만 무치기', '깨끗한 젓가락으로 덜어 먹기', '데친 나물을 냉동하려면 양념하기 전에 하기']
  }),
  cooked('anchovy-stirfry', '멸치볶음', 'kimchi', {
    summary: '수분이 적은 볶음 반찬이지만 조리 음식이에요. 밀폐해서 냉장하고 빨리 드세요.',
    tips: ['완전히 식힌 뒤 밀폐 용기에 담기', '덜어 먹을 때 깨끗한 젓가락 쓰기', '많이 만들었다면 소분해서 냉동하기']
  }),
  soup('soup-stew', '국·찌개', 'kimchi', { summary: '국과 찌개는 냉장 3~4일, 냉동 2~3개월이에요. 큰 냄비째 두지 말고 나눠서 식히세요.' }),

  // ===== 장류·양념 =====
  {
    id: 'gochujang', name: '고추장', cat: 'jang', popular: true,
    summary: '장류는 "품질유지기한"이 표시되는 식품이에요. 개봉 후에는 냉장 보관하고, 젖은 숟가락이 들어가지 않게 하세요.',
    storage: { room: '서늘한 곳 (개봉 전)', fridge: '가능', freezer: '필요 없음' },
    opened: { room: '권장하지 않음', fridge: '냉장 보관', freezer: '필요 없음' },
    recommend: 'fridge',
    tips: ['물기 없는 깨끗한 숟가락으로 덜어 쓰기', '쓴 뒤 뚜껑을 꼭 닫아 냉장고 안쪽에 두기', '통에 개봉 날짜 적어 두기'],
    discard: ['검거나 푸른 곰팡이가 피었을 때', '평소와 다른 시큼하거나 쿰쿰한 냄새가 날 때', '통이 부풀었거나 거품이 생겼을 때'],
    sources: ['dates', 'mfds']
  },
  {
    id: 'doenjang', name: '된장', cat: 'jang',
    summary: '된장도 품질유지기한 표시 식품이에요. 개봉 후에는 표면을 평평하게 눌러 냉장 보관하세요.',
    storage: { room: '서늘한 곳 (개봉 전)', fridge: '가능', freezer: '필요 없음' },
    opened: { room: '권장하지 않음', fridge: '냉장 보관', freezer: '필요 없음' },
    recommend: 'fridge',
    tips: ['표면을 평평하게 눌러 공기 닿는 면 줄이기', '마른 숟가락 쓰기', '뚜껑을 꼭 닫기'],
    discard: ['검거나 푸른 곰팡이가 넓게 피었을 때', '썩은 냄새나 이상한 시큼한 냄새가 날 때', '통이 부풀었을 때'],
    sources: ['dates', 'mfds']
  },
  {
    id: 'soy-sauce', name: '간장', cat: 'jang',
    summary: '개봉 전에는 서늘한 곳에, 개봉 후에는 냉장하면 맛과 색이 오래 유지돼요.',
    storage: { room: '서늘한 곳 (개봉 전)', fridge: '가능', freezer: '필요 없음' },
    opened: { room: '서늘하고 어두운 곳', fridge: '냉장 권장 (맛 유지)', freezer: '필요 없음' },
    recommend: 'fridge',
    tips: ['쓴 뒤 뚜껑을 바로 닫기', '햇빛과 가스레인지 열기를 피하기', '하얀 막이 생기지 않게 입구를 깨끗이 닦기'],
    discard: ['하얀 막이나 곰팡이가 생겼을 때', '시큼하거나 이상한 냄새가 날 때', '거품이 계속 생길 때'],
    sources: ['dates']
  },
  {
    id: 'gochugaru', name: '고춧가루', cat: 'jang',
    summary: '습기와 빛에 약해요. 밀봉해서 냉동하면 색과 맛이 가장 오래가요.',
    storage: { room: '단기간만', fridge: '밀봉해서 가능', freezer: '가장 좋음 (밀봉)' },
    recommend: 'freezer',
    tips: ['지퍼백에 공기를 빼고 밀봉하기', '조금씩 덜어 쓰고 큰 봉지는 냉동실에 두기', '젖은 숟가락 쓰지 않기'],
    discard: ['덩어리지고 곰팡이가 보일 때', '퀴퀴한 냄새가 날 때', '벌레가 생겼을 때'],
    sources: ['mfds']
  },
  {
    id: 'sesame-oil', name: '참기름', cat: 'jang',
    summary: '빛과 열을 피해 서늘한 곳에 두세요. 공기에 닿으면 산패해 쩐내가 나요.',
    storage: { room: '서늘하고 어두운 곳', fridge: '굳을 수 있음', freezer: '필요 없음' },
    recommend: 'room',
    tips: ['가스레인지 옆에 두지 않기', '쓴 뒤 뚜껑을 꼭 닫기', '큰 병은 작은 병에 덜어 쓰기'],
    discard: ['쩐내(오래된 기름 냄새)가 날 때', '쓴맛이 날 때', '색이 탁해졌을 때'],
    sources: ['mfds']
  },

  // ===== 소스 =====
  {
    id: 'ketchup', name: '케첩', cat: 'sauce',
    summary: '개봉 후 냉장 보관하면 USDA 기준 약 6개월까지 쓸 수 있어요.',
    storage: { room: '서늘한 곳 (개봉 전)', fridge: '가능', freezer: '필요 없음' },
    opened: { room: '권장하지 않음', fridge: '약 6개월', freezer: '필요 없음' },
    recommend: 'fridge',
    tips: ['개봉 날짜를 적어 두기', '입구에 묻은 소스는 닦고 닫기', '거꾸로 세워 두면 쓰기 편해요'],
    discard: ['신맛이 과하거나 이상한 냄새가 날 때', '용기가 부풀었을 때', '입구나 뚜껑에 곰팡이가 생겼을 때'],
    sources: ['sauce']
  },
  {
    id: 'mayonnaise', name: '마요네즈', cat: 'sauce',
    summary: '달걀이 들어간 마요네즈는 개봉 후 냉장 2개월이 지나면 버리세요.',
    storage: { room: '서늘한 곳 (개봉 전)', fridge: '가능', freezer: '권장하지 않음 (분리됨)' },
    opened: { room: '두지 않기', fridge: '2개월', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['개봉 후 반드시 냉장하기', '쓸 만큼만 짜서 쓰기', '개봉 날짜 적어 두기'],
    discard: ['개봉 후 냉장 2개월이 지났을 때', '기름이 분리되고 물이 생겼을 때', '색이 변하거나 시큼한 냄새가 날 때'],
    sources: ['sauce']
  },
  {
    id: 'oyster-sauce', name: '굴소스', cat: 'sauce',
    summary: '개봉 후에는 반드시 냉장 보관하세요. 해산물이 들어가 상온에서 쉽게 변해요.',
    storage: { room: '서늘한 곳 (개봉 전)', fridge: '가능', freezer: '필요 없음' },
    opened: { room: '두지 않기', fridge: '냉장 보관, 표시 기한 확인', freezer: '필요 없음' },
    recommend: 'fridge',
    tips: ['깨끗한 숟가락으로 덜어 쓰기', '병 입구를 닦고 닫기', '개봉 날짜 적어 두기'],
    discard: ['곰팡이가 보일 때', '시큼하거나 비린 냄새가 심할 때', '거품이 생겼을 때'],
    sources: ['mfds']
  },
  {
    id: 'ssamjang', name: '쌈장', cat: 'sauce',
    summary: '개봉 후에는 냉장 보관하고, 고기 먹을 때 쓴 숟가락을 그대로 넣지 마세요.',
    storage: { room: '서늘한 곳 (개봉 전)', fridge: '가능', freezer: '필요 없음' },
    opened: { room: '두지 않기', fridge: '냉장 보관', freezer: '필요 없음' },
    recommend: 'fridge',
    tips: ['먹을 만큼 그릇에 덜어 쓰기', '쓴 그릇에 남은 쌈장은 통에 다시 넣지 않기', '뚜껑 꼭 닫기'],
    discard: ['곰팡이가 피었을 때', '시큼하거나 이상한 냄새가 날 때', '통이 부풀었을 때'],
    sources: ['mfds']
  },
  {
    id: 'salad-dressing', name: '샐러드드레싱', cat: 'sauce',
    summary: '개봉 후 냉장 보관하세요. 마요네즈·요거트가 들어간 드레싱은 더 빨리 상해요.',
    storage: { room: '서늘한 곳 (개봉 전)', fridge: '가능', freezer: '권장하지 않음' },
    opened: { room: '두지 않기', fridge: '냉장, 가능한 빨리', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['크림 드레싱은 개봉 후 최대한 빨리 쓰기', '쓰기 전에 흔들어 섞기', '개봉 날짜 적어 두기'],
    discard: ['층이 분리되고 섞어도 돌아오지 않을 때', '시큼한 냄새나 곰팡이가 보일 때', '용기가 부풀었을 때'],
    sources: ['sauce']
  },

  // ===== 남은 음식 =====
  fried('leftover-chicken', '남은 치킨', 'leftover', { popular: true, summary: '배달 치킨은 2시간 안에 냉장하고 3~4일 안에 드세요. 냉동하면 1~3개월이에요.' }),
  cooked('leftover-pizza', '남은 피자', 'leftover', {
    summary: '피자는 냉장 3~4일, 냉동 1~2개월이에요. 상자째 두지 말고 랩에 싸세요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '1~2개월' },
    tips: ['상자에서 꺼내 한 조각씩 랩에 싸기', '프라이팬에 뚜껑 덮어 데우면 바삭해요', '냉동한 피자는 그대로 오븐에 데우기']
  }),
  cooked('leftover-jjajangmyeon', '남은 짜장면', 'leftover', {
    summary: '면이 불어 맛은 떨어지지만, 2시간 안에 냉장하면 3~4일 안에 먹을 수 있어요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '권장하지 않음 (면이 퍼짐)' },
    tips: ['면과 소스를 따로 담을 수 있으면 나눠 보관하기', '데울 때 물을 조금 넣고 전자레인지에 돌리기', '면이 너무 불었다면 볶음밥 재료로 쓰기']
  }),
  cooked('leftover-jokbal', '남은 족발', 'leftover', {
    summary: '족발은 2시간 안에 냉장하고 3~4일 안에 드세요. 오래 둘 거라면 냉동하세요.',
    tips: ['랩으로 꼭 싸서 마르지 않게 하기', '데울 때는 찜기에 쪄야 촉촉해요', '함께 온 쌈 채소는 따로 보관하기']
  }),
  cooked('leftover-tteokbokki', '남은 떡볶이', 'leftover', {
    summary: '떡볶이는 냉장하면 떡이 딱딱해지지만, 다시 끓이면 괜찮아요. 3~4일 안에 드세요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '가능하지만 떡 식감이 변해요' },
    tips: ['물을 조금 넣고 다시 끓여 떡을 말랑하게 하기', '어묵과 떡을 소스에 잠기게 담기', '먹을 만큼만 데우기']
  }),

  // ===== 한식 =====
  cooked('bulgogi', '불고기', 'korean', { summary: '익힌 불고기는 냉장 3~4일이에요. 양념한 생고기는 익히기 전까지 냉장 1~2일 안에 조리하세요.' }),
  cooked('jeyuk', '제육볶음', 'korean'),
  cooked('galbijjim', '갈비찜', 'korean', { summary: '갈비찜은 냉장 3~4일이에요. 기름이 굳으면 걷어낸 뒤 데우면 더 깔끔해요.', tips: ['완전히 식힌 뒤 위에 굳은 기름 걷어내기', '국물과 함께 담아 마르지 않게 하기', '데울 때는 국물이 끓을 때까지 가열하기'] }),
  cooked('samgyeopsal', '구운 삼겹살', 'korean', { summary: '구운 고기도 남은 음식이에요. 2시간 안에 냉장하고 3~4일 안에 드세요.' }),
  cooked('japchae', '잡채', 'korean', {
    summary: '잡채는 당면이 굳어도 데우면 돌아와요. 냉장 3~4일 안에 드세요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '가능 (소분해서)' },
    tips: ['한 번 먹을 양씩 나눠 담기', '프라이팬에 물을 조금 넣고 볶듯이 데우기', '명절에 많이 만들었다면 소분해 냉동하기']
  }),
  riceDish('gimbap', '김밥', 'korean', {
    summary: '김밥은 실온에 오래 두면 가장 위험한 음식 중 하나예요. 바로 먹고, 남으면 바로 냉장하세요.',
    storage: { room: '2시간 넘기지 않기', fridge: '1일 이내 권장', freezer: '권장하지 않음 (밥이 딱딱해짐)' },
    tips: ['소풍 갈 때는 아이스팩과 함께 들고 가기', '남은 김밥은 랩으로 싸서 바로 냉장하기', '딱딱해진 김밥은 달걀물을 입혀 부쳐 먹기']
  }),
  riceDish('bibimbap', '비빔밥', 'korean', { summary: '비빈 밥은 실온에 두지 말고 바로 냉장하세요. 나물과 밥을 비비기 전이라면 따로 보관하는 게 좋아요.' }),
  soup('kimchi-jjigae', '김치찌개', 'korean'),
  soup('doenjang-jjigae', '된장찌개', 'korean'),
  soup('miyeokguk', '미역국', 'korean'),
  soup('samgyetang', '삼계탕', 'korean', { summary: '삼계탕은 닭과 국물을 함께 담아 냉장 3~4일, 냉동 2~3개월 보관할 수 있어요.' }),
  soup('galbitang', '갈비탕', 'korean'),
  soup('sundubu', '순두부찌개', 'korean'),
  soup('budae-jjigae', '부대찌개', 'korean', { tips: ['라면 사리는 넣지 않은 상태로 보관하기', '작은 용기에 나눠 빨리 식히기', '데울 때는 팔팔 끓이기'] }),
  soup('tteokguk', '떡국', 'korean', { summary: '떡국은 떡이 불어 맛이 떨어져요. 국물과 떡을 따로 보관하면 좋아요.', tips: ['국물과 떡을 따로 보관하기', '데울 때 국물을 먼저 끓이고 떡 넣기', '남은 생떡은 냉동하기'] }),
  cooked('jeon', '전 (부침개)', 'korean', {
    summary: '전은 냉장 3~4일, 오래 둘 거라면 한 장씩 냉동하세요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '가능 (한 장씩)' },
    tips: ['식힌 뒤 종이호일을 사이사이 끼워 담기', '프라이팬에 기름 없이 데우면 바삭해요', '명절 전은 소분해 냉동하기']
  }),
  cooked('gyeranmari', '계란말이', 'korean', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '권장하지 않음 (식감 변화)' } }),
  cooked('gamja-jorim', '감자조림', 'korean'),
  cooked('jangjorim', '장조림', 'korean', { summary: '장조림도 조리된 고기 반찬이에요. 냉장 3~4일 안에 드세요.', tips: ['고기가 간장 국물에 잠기게 담기', '덜어 먹을 때 깨끗한 젓가락 쓰기', '많으면 소분해서 냉동하기'] }),
  cooked('ojingeo-bokkeum', '오징어볶음', 'korean'),
  soup('dakbokkeumtang', '닭볶음탕', 'korean'),
  cooked('sundae', '순대', 'korean', {
    summary: '순대는 냉장 3~4일, 오래 둘 거라면 냉동했다가 쪄서 드세요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '가능' },
    tips: ['랩으로 꼭 싸서 마르지 않게 하기', '찜기에 쪄서 데우면 촉촉해요', '간·허파 같은 내장은 따로 담기']
  }),
  riceDish('kimchi-bokkeumbap', '김치볶음밥', 'korean'),
  cooked('naengmyeon', '냉면', 'korean', {
    summary: '냉면은 면이 불고 퍼져서 보관용으로 좋지 않아요. 육수와 면은 따로 보관하세요.',
    storage: { room: ROOM_2H, fridge: '육수만 3~4일', freezer: '육수는 가능' },
    tips: ['면은 그때그때 삶기', '육수는 밀폐 용기에 냉장하기', '삶은 면이 남았다면 빨리 먹기']
  }),
  cooked('bossam', '보쌈', 'korean', { tips: ['고기와 김치(무말랭이)를 따로 담기', '찜기에 쪄서 데우기', '랩으로 싸서 마르지 않게 하기'] }),

  // ===== 중식 =====
  cooked('jjamppong', '짬뽕', 'chinese', {
    summary: '짬뽕은 해산물이 들어가 빨리 상해요. 국물과 면을 나눠 냉장하고 3~4일 안에 드세요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '국물만 가능' },
    tips: ['면과 국물을 따로 담기', '국물은 팔팔 끓여 데우기', '해산물은 빨리 먹기']
  }),
  fried('tangsuyuk', '탕수육', 'chinese', { tips: ['소스와 튀김을 따로 보관하기', '에어프라이어로 데우면 바삭해요', '소스는 냄비에 끓여 데우기'] }),
  riceDish('fried-rice', '볶음밥', 'chinese', { summary: '볶음밥은 "볶음밥 증후군"이라는 말이 생길 만큼 실온 보관이 위험해요. 남으면 바로 냉장 또는 냉동하세요.' }),
  cooked('mapa-tofu', '마파두부', 'chinese'),
  fried('kkanpunggi', '깐풍기', 'chinese'),
  cooked('yangjangpi', '양장피', 'chinese', {
    summary: '양장피는 생채소와 해산물이 섞여 오래 두면 안 돼요. 가능한 당일, 늦어도 냉장 3~4일 안에 드세요.',
    storage: { room: ROOM_2H, fridge: '3~4일 (가능한 빨리)', freezer: '권장하지 않음' },
    tips: ['겨자 소스는 따로 담기', '채소가 숨이 죽기 전에 먹기', '해산물부터 먼저 먹기']
  }),
  cooked('gochu-japchae', '고추잡채', 'chinese', { tips: ['꽃빵은 따로 담아 마르지 않게 하기', '데울 때 프라이팬에 볶듯이 데우기', '꽃빵은 찜기에 쪄서 데우기'] }),
  fried('gunmandu', '군만두', 'chinese'),
  fried('yuringi', '유린기', 'chinese', { tips: ['소스와 채소, 튀김을 따로 담기', '에어프라이어로 데우기', '양상추는 빨리 먹기'] }),
  soup('malatang', '마라탕', 'chinese', { summary: '마라탕은 국물 요리예요. 건더기와 국물을 함께 담아 냉장 3~4일 안에 드세요.', storage: { room: ROOM_2H, fridge: '3~4일', freezer: '가능 (당면·두부 식감 변화)' } }),
  fried('kkwobarou', '꿔바로우', 'chinese'),
  soup('palbochae', '팔보채', 'chinese', { summary: '해산물이 많은 요리라 가능한 빨리 드세요. 냉장 3~4일이 한계예요.' }),

  // ===== 양식 =====
  cooked('tomato-pasta', '토마토 파스타', 'western', {
    summary: '삶은 파스타도 전분이 많은 음식이에요. 2시간 안에 냉장하고 3~4일 안에 드세요.',
    tips: ['소스와 면을 함께 담으면 면이 덜 말라요', '프라이팬에 물을 조금 넣고 데우기', '실온에 두지 않기']
  }),
  cooked('cream-pasta', '크림 파스타', 'western', {
    summary: '크림 소스는 우유·생크림이 들어가 빨리 상해요. 2시간 안에 냉장하고 빨리 드세요.',
    storage: { room: ROOM_2H, fridge: '3~4일 (가능한 빨리)', freezer: '권장하지 않음 (소스가 분리됨)' },
    tips: ['데울 때 우유를 조금 넣으면 소스가 살아나요', '약한 불에서 천천히 데우기', '실온에 두지 않기']
  }),
  cooked('steak', '구운 스테이크', 'western'),
  cooked('hamburger', '햄버거', 'western', { tips: ['빵, 패티, 채소를 분리해서 보관하기', '패티는 속까지 데우기', '채소와 소스가 들어간 채로 오래 두지 않기'] }),
  cooked('sandwich', '샌드위치', 'western', {
    summary: '달걀·햄·참치 샐러드가 든 샌드위치는 냉장 3~4일이 한계예요. 실온에 오래 두지 마세요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '권장하지 않음' },
    tips: ['랩으로 꼭 싸서 냉장하기', '도시락으로 들고 갈 때는 아이스팩 넣기', '빵이 눅눅해지기 전에 먹기']
  }),
  {
    id: 'green-salad', name: '샐러드', cat: 'western',
    summary: '채소 샐러드는 드레싱을 뿌리지 않은 상태로 냉장하고 빨리 드세요. 달걀·닭고기 샐러드는 냉장 3~4일이에요.',
    storage: { room: ROOM_2H, fridge: '드레싱 없이 냉장, 가능한 빨리', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['드레싱은 먹기 직전에 뿌리기', '물기를 빼고 키친타월을 깔아 담기', '달걀·닭고기·참치 샐러드는 3~4일 안에 먹기'],
    discard: ['채소가 물러지고 미끈거릴 때', '시큼한 냄새가 날 때', '실온에 2시간 넘게 뒀을 때'],
    sources: ['chart', 'mold']
  },
  cooked('risotto', '리조또', 'western', { summary: '리조또는 쌀 요리라 밥과 같이 조심해야 해요. 실온에 두지 말고 바로 식혀 냉장하세요.', sources: ['rice', 'leftovers', 'mfds'] }),
  cooked('lasagna', '라자냐', 'western', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '2~3개월' }, tips: ['한 조각씩 잘라 담기', '오븐이나 전자레인지로 속까지 데우기', '냉동은 한 조각씩'] }),
  soup('cream-soup', '크림수프', 'western', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '권장하지 않음 (분리될 수 있음)' } }),
  fried('french-fries', '감자튀김', 'western', { summary: '감자튀김은 냉장하면 눅눅해져요. 에어프라이어로 데우면 다시 바삭해져요.' }),
  cooked('omelet', '오믈렛', 'western', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '권장하지 않음' } }),
  {
    id: 'hotdog', name: '핫도그 (소시지)', cat: 'western',
    summary: '핫도그용 소시지는 개봉 후 냉장 1주, 개봉 전 2주예요. 냉동하면 1~2개월이에요.',
    storage: { room: '두지 않기', fridge: '개봉 전 2주', freezer: '1~2개월' },
    opened: { room: '두지 않기', fridge: '1주', freezer: '1~2개월' },
    recommend: 'fridge',
    tips: ['개봉 후 지퍼백에 옮겨 담기', '먹을 때는 속까지 뜨겁게 익히기', '빵과 소시지는 따로 보관하기'],
    discard: ['표면이 미끈거릴 때', '시큼한 냄새가 날 때', '색이 변했을 때'],
    sources: ['chart']
  },

  // ===== 일식 =====
  rawFish('sushi', '초밥', 'japanese', { summary: '초밥은 날생선과 밥이 함께 있어 가장 조심해야 하는 음식이에요. 사 온 날 바로 드세요.', storage: { room: '두지 않기', fridge: '당일 섭취 권장', freezer: '권장하지 않음' }, sources: ['chart', 'rice', 'mfds'] }),
  rawFish('salmon-sashimi', '연어회', 'japanese', { summary: '연어처럼 기름진 생선은 손질 전 냉장 1~3일이지만, 회로 썬 것은 당일에 드세요.' }),
  fried('tonkatsu', '돈가스', 'japanese', { summary: '익힌 돈가스는 냉장 3~4일이에요. 소스는 따로 보관하세요.' }),
  cooked('udon', '우동', 'japanese', {
    summary: '면이 불어 맛은 떨어져요. 국물과 면을 따로 보관하고 3~4일 안에 드세요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '국물만 가능' },
    tips: ['국물과 면을 따로 담기', '국물은 팔팔 끓여 데우기', '튀김 고명은 따로 담기']
  }),
  cooked('ramen', '라멘', 'japanese', {
    summary: '라멘은 국물과 면을 따로 보관하세요. 차슈와 달걀도 3~4일 안에 드세요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '국물만 가능' },
    tips: ['면과 국물을 나눠 담기', '국물을 끓인 뒤 면을 새로 삶기', '반숙 달걀은 빨리 먹기']
  }),
  riceDish('gyudon', '규동', 'japanese'),
  riceDish('oyakodon', '오야코동', 'japanese', { summary: '닭고기와 반숙 달걀이 들어간 덮밥이라 더 조심해야 해요. 남으면 바로 냉장하고 다음 날까지 드세요.' }),
  fried('karaage', '가라아게', 'japanese'),
  cooked('okonomiyaki', '오코노미야키', 'japanese', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '가능 (한 장씩)' } }),
  cooked('takoyaki', '타코야키', 'japanese', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '가능' }, tips: ['소스와 가쓰오부시는 먹기 직전에 뿌리기', '전자레인지보다 팬이나 에어프라이어로 데우기', '속까지 뜨겁게 데우기'] }),
  soup('miso-soup', '미소시루', 'japanese', { summary: '된장국처럼 냉장 3~4일이에요. 두부와 미역이 들어가 오래 두지 않는 게 좋아요.' }),
  riceDish('curry-rice', '카레라이스', 'japanese', {
    summary: '카레는 냉장 3~4일, 냉동 2~3개월이지만 밥은 따로 보관하세요. 큰 냄비째 식히지 마세요.',
    storage: { room: '2시간 넘기지 않기', fridge: '카레 3~4일, 밥 1일', freezer: '카레 2~3개월 (감자는 빼고)' },
    tips: ['카레와 밥을 따로 담기', '냄비째 두지 말고 작은 용기에 나눠 빨리 식히기', '냉동할 때는 감자를 빼면 식감이 덜 변해요'],
    sources: ['chart', 'rice', 'leftovers']
  }),

  // ===== 술 =====
  {
    id: 'soju', name: '소주', cat: 'alcohol',
    summary: '도수가 높아 쉽게 상하지는 않아요. 개봉 전에는 서늘하고 어두운 곳에 두고, 개봉 후에는 뚜껑을 꼭 닫아 냉장하면 향과 맛이 덜 빠져요.',
    storage: { room: '서늘하고 어두운 곳', fridge: '가능', freezer: '필요 없음' },
    opened: { room: '뚜껑 닫아 서늘한 곳', fridge: '뚜껑 닫아 냉장 권장', freezer: '필요 없음' },
    recommend: 'fridge',
    tips: ['햇빛을 피해 보관하기', '개봉 후에는 뚜껑을 꼭 닫기', '남은 소주는 요리용(잡내 제거)으로 쓰기'],
    discard: ['이물질이 떠 있을 때', '평소와 다른 냄새가 날 때', '병이 깨지거나 뚜껑이 손상됐을 때'],
    sources: ['dates']
  },
  {
    id: 'beer', name: '맥주', cat: 'alcohol',
    summary: '맥주는 품질유지기한이 표시되기도 해요. 빛과 열을 피해 보관하고, 개봉 후에는 탄산이 빠지니 바로 드세요.',
    storage: { room: '서늘하고 어두운 곳', fridge: '마시기 전 차게', freezer: '권장하지 않음 (터질 수 있음)' },
    opened: { room: '권장하지 않음', fridge: '당일 마시기 권장', freezer: '권장하지 않음' },
    recommend: 'room',
    tips: ['캔과 병은 세워서 보관하기', '햇빛이 드는 곳에 두지 않기', '냉동실에 넣고 잊으면 터질 수 있어요'],
    discard: ['캔이 부풀거나 새는 흔적이 있을 때', '시큼하거나 이상한 냄새가 날 때', '병이 깨졌을 때'],
    sources: ['dates', 'makgeolli']
  },
  {
    id: 'saeng-makgeolli', name: '생막걸리', cat: 'alcohol',
    summary: '생막걸리는 효모가 살아 있어 반드시 냉장해야 해요. 보관 기간은 제품마다 달라 표시된 소비기한을 확인하세요.',
    storage: { room: '두지 않기', fridge: '표시된 소비기한까지', freezer: '권장하지 않음' },
    opened: { room: '두지 않기', fridge: '가능한 빨리', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['뚜껑에 숨구멍이 있으니 반드시 세워서 보관하기', '흔들지 말고 병을 돌려 섞기', '식품유형에 "탁주"면 생막걸리, "살균탁주"면 살균막걸리예요'],
    discard: ['시큼함이 지나치게 강해졌을 때', '곰팡이나 이물질이 보일 때', '소비기한이 지났을 때'],
    sources: ['makgeolli', 'dates']
  },
  {
    id: 'salgyun-makgeolli', name: '살균막걸리', cat: 'alcohol',
    summary: '열처리로 균을 없앤 막걸리라 개봉 전에는 오래 보관할 수 있어요. 개봉 후에는 냉장하고 빨리 드세요.',
    storage: { room: '서늘한 곳 (개봉 전)', fridge: '가능', freezer: '권장하지 않음' },
    opened: { room: '권장하지 않음', fridge: '냉장, 가능한 빨리', freezer: '권장하지 않음' },
    recommend: 'room',
    tips: ['개봉 전에는 직사광선을 피하기', '개봉 후에는 뚜껑 닫아 냉장하기', '흔들어 섞을 때 뚜껑을 꼭 닫기'],
    discard: ['시큼하거나 이상한 냄새가 날 때', '곰팡이나 이물질이 보일 때', '표시된 기한이 지났을 때'],
    sources: ['makgeolli', 'dates']
  },
  {
    id: 'red-wine', name: '레드와인', cat: 'alcohol',
    summary: '개봉 후에는 마개를 막아 냉장하고 3~5일 안에 드세요. 차게 두었다가 마시기 전에 꺼내 두면 돼요.',
    storage: { room: '서늘하고 어두운 곳에 눕혀서 (코르크)', fridge: '장기 보관용 아님', freezer: '권장하지 않음' },
    opened: { room: '서늘한 곳', fridge: '마개 막아 3~5일', freezer: '권장하지 않음' },
    recommend: 'room',
    tips: ['코르크 마개 와인은 눕혀서 보관하기', '개봉 후에는 원래 마개나 와인 마개로 막기', '마시기 30분 전쯤 냉장고에서 꺼내기'],
    discard: ['식초 같은 냄새가 날 때', '색이 갈색으로 변하고 향이 사라졌을 때', '코르크가 밀려 나와 있을 때'],
    sources: ['wine']
  },
  {
    id: 'white-wine', name: '화이트와인', cat: 'alcohol',
    summary: '개봉 후에는 마개를 막아 냉장하고 2~3일 안에 드세요.',
    storage: { room: '서늘하고 어두운 곳', fridge: '마시기 전 차게', freezer: '권장하지 않음' },
    opened: { room: '권장하지 않음', fridge: '마개 막아 2~3일', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['원래 마개나 스크루캡을 꼭 닫기', '병을 세워서 냉장하기', '개봉 날짜를 적어 두기'],
    discard: ['식초 같은 냄새가 날 때', '색이 진한 노란색이나 갈색으로 변했을 때', '향과 맛이 밋밋해졌을 때'],
    sources: ['wine']
  },
  {
    id: 'sparkling-wine', name: '스파클링와인', cat: 'alcohol',
    summary: '탄산이 빨리 빠져요. 스파클링 전용 마개로 막아 냉장하고 2~3일 안에 드세요.',
    storage: { room: '서늘하고 어두운 곳', fridge: '마시기 전 차게', freezer: '권장하지 않음 (터질 수 있음)' },
    opened: { room: '권장하지 않음', fridge: '전용 마개로 2~3일', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['일반 마개 대신 스파클링 전용 마개 쓰기', '병을 세워서 냉장하기', '가능한 빨리 마시기'],
    discard: ['식초 같은 냄새가 날 때', '탄산이 완전히 빠지고 맛이 변했을 때'],
    sources: ['wine']
  },
  {
    id: 'whisky', name: '위스키', cat: 'alcohol',
    summary: '도수가 높아 개봉 후에도 오래 보관할 수 있어요. 세워서, 빛을 피해 두세요.',
    storage: { room: '세워서 서늘하고 어두운 곳', fridge: '필요 없음', freezer: '필요 없음' },
    opened: { room: '세워서, 마개 꼭 닫기', fridge: '필요 없음', freezer: '필요 없음' },
    recommend: 'room',
    tips: ['코르크가 알코올에 상하지 않게 세워서 보관하기', '병에 조금 남았다면 작은 병으로 옮기면 향이 덜 날아가요', '직사광선과 열을 피하기'],
    discard: ['이물질이 떠 있을 때', '코르크가 부서져 술에 섞였을 때'],
    sources: ['dates']
  },
  {
    id: 'sake', name: '사케 (청주)', cat: 'alcohol',
    summary: '빛과 열에 약해요. 개봉 후에는 냉장하고 빨리 드세요. 생(生) 사케는 개봉 전에도 냉장해야 해요.',
    storage: { room: '서늘하고 어두운 곳', fridge: '생사케는 필수', freezer: '권장하지 않음' },
    opened: { room: '권장하지 않음', fridge: '냉장, 가능한 빨리', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['병을 세워서 보관하기', '라벨의 보관 방법(요냉장) 확인하기', '개봉 후에는 뚜껑을 꼭 닫아 냉장하기'],
    discard: ['시큼하거나 이상한 냄새가 날 때', '색이 노랗게 짙어지고 맛이 변했을 때'],
    sources: ['dates']
  },
  {
    id: 'yakju', name: '약주 (전통주)', cat: 'alcohol',
    summary: '약주는 소비기한이 표시되는 술이에요. 표시된 보관 방법을 따르고 개봉 후에는 냉장하세요.',
    storage: { room: '표시된 보관 방법 따르기', fridge: '가능', freezer: '권장하지 않음' },
    opened: { room: '권장하지 않음', fridge: '냉장, 가능한 빨리', freezer: '권장하지 않음' },
    recommend: 'fridge',
    tips: ['라벨의 소비기한과 보관 방법 확인하기', '세워서 보관하기', '개봉 후에는 뚜껑 꼭 닫기'],
    discard: ['소비기한이 지났을 때', '시큼하거나 이상한 냄새가 날 때', '곰팡이나 이물질이 보일 때'],
    sources: ['dates']
  },
  {
    id: 'fruit-liqueur', name: '과실주 (매실주 등)', cat: 'alcohol',
    summary: '직접 담근 과실주는 빛을 피해 서늘한 곳에 두세요. 과일은 일정 기간 뒤 건져내는 게 좋아요.',
    storage: { room: '서늘하고 어두운 곳', fridge: '필요 없음', freezer: '필요 없음' },
    recommend: 'room',
    tips: ['유리병에 담아 햇빛을 피하기', '담근 날짜를 병에 적어 두기', '과일이 술 위로 떠올라 공기에 닿지 않게 하기'],
    discard: ['표면에 곰팡이가 생겼을 때', '시큼한 식초 냄새가 날 때', '탁해지고 이상한 냄새가 날 때'],
    sources: ['mold']
  },
  {
    id: 'baijiu', name: '고량주', cat: 'alcohol',
    summary: '도수가 매우 높은 증류주라 개봉 후에도 오래가요. 뚜껑을 꼭 닫아 서늘한 곳에 두세요.',
    storage: { room: '세워서 서늘한 곳', fridge: '필요 없음', freezer: '필요 없음' },
    opened: { room: '뚜껑 꼭 닫기', fridge: '필요 없음', freezer: '필요 없음' },
    recommend: 'room',
    tips: ['향이 날아가지 않게 뚜껑을 꼭 닫기', '불 근처에 두지 않기 (도수가 높아 불이 붙을 수 있어요)', '직사광선 피하기'],
    discard: ['이물질이 떠 있을 때', '뚜껑이 손상돼 술이 많이 날아갔을 때'],
    sources: ['dates']
  }
];

// ============================================================
// 추가 식품 (세계 요리 데이터베이스와 한국 음식 목록을 참고해 자주 먹는 음식 위주로 골랐어요)
// 보관 기간은 위의 틀(cooked, soup, riceDish 등)에 정리된 공식 기준을 따라요.
// ============================================================

// ----- 식재료: 미국 정부 냉장·냉동 보관표에 기준이 있는 것 -----
FOODS.push(
  {
    id: 'bacon', name: '베이컨', cat: 'meat',
    summary: '베이컨은 냉장 1주, 냉동 1개월이에요. 개봉 후에는 밀봉해서 빨리 드세요.',
    storage: { room: '두지 않기', fridge: '1주', freezer: '1개월' },
    recommend: 'fridge',
    tips: ['개봉 후 지퍼백에 옮겨 공기 빼기', '한 번 먹을 양씩 종이호일 사이에 끼워 냉동하기', '익힐 때는 바삭할 때까지 충분히 익히기'],
    discard: ['미끈거리고 끈적일 때', '시큼한 냄새가 날 때', '곰팡이가 보일 때 (가공육은 통째로 버리기)'],
    sources: ['chart', 'mold']
  },
  {
    id: 'raw-sausage', name: '생소시지', cat: 'meat',
    summary: '익히지 않은 생소시지는 냉장 1~2일, 냉동 1~2개월이에요. 익힌 소시지(1주)보다 훨씬 빨리 상해요.',
    storage: { room: '두지 않기', fridge: '1~2일', freezer: '1~2개월' },
    recommend: 'fridge',
    tips: ['포장에 "익혀 드세요"가 있는지 확인하기', '바로 안 먹으면 사 온 날 냉동하기', '속까지 완전히 익히기'],
    discard: ['시큼한 냄새가 날 때', '표면이 끈적일 때', '냉장 2일이 지났을 때'],
    sources: ['chart']
  },
  {
    id: 'cod', name: '대구 (흰살 생선)', cat: 'seafood',
    summary: '대구·광어 같은 흰살 생선은 냉동 6~8개월까지 맛이 유지돼요. 냉장은 가능한 빨리 조리하세요.',
    storage: { room: '두지 않기', fridge: '가능한 빨리', freezer: '6~8개월' },
    recommend: 'freezer',
    tips: ['물기를 닦고 한 토막씩 랩에 싸기', '냉장고 가장 아래 칸에 두기', '해동은 냉장실에서 하기'],
    discard: ['비린내가 심하고 암모니아 냄새가 날 때', '살이 물러지고 끈적일 때', '색이 누렇게 변했을 때'],
    sources: ['chart']
  },
  {
    id: 'salmon', name: '생연어 (손질 전)', cat: 'seafood',
    summary: '연어 같은 기름진 생선은 냉장 1~3일, 냉동 2~3개월이에요.',
    storage: { room: '두지 않기', fridge: '1~3일', freezer: '2~3개월' },
    recommend: 'fridge',
    tips: ['물기를 닦고 랩으로 꼭 싸기', '회로 먹을 거라면 구입 당일 먹기', '오래 둘 건 한 토막씩 냉동하기'],
    discard: ['비린내가 심할 때', '살이 흐물흐물하고 색이 탁할 때', '표면이 끈적일 때'],
    sources: ['chart']
  },
  {
    id: 'crab', name: '꽃게·게', cat: 'seafood',
    summary: '생게는 냉장 2~4일, 냉동 2~4개월이에요. 살아 있는 게는 가능한 빨리 손질하세요.',
    storage: { room: '두지 않기', fridge: '2~4일', freezer: '2~4개월' },
    recommend: 'fridge',
    tips: ['손질 후 바로 익히거나 냉동하기', '냉동할 때는 하나씩 랩에 싸기', '해동한 게는 다시 얼리지 않기'],
    discard: ['암모니아 냄새가 날 때', '살이 물러져 껍데기 안이 비었을 때', '끈적임이 있을 때'],
    sources: ['chart']
  },
  {
    id: 'lobster', name: '랍스터', cat: 'seafood',
    summary: '생랍스터는 냉장 2~4일, 냉동 2~4개월이에요.',
    storage: { room: '두지 않기', fridge: '2~4일', freezer: '2~4개월' },
    recommend: 'fridge',
    tips: ['가능한 빨리 익히기', '익힌 뒤 남은 살은 밀폐해서 냉장하기', '냉동할 때는 공기를 빼고 싸기'],
    discard: ['암모니아 냄새가 날 때', '살이 흐물흐물할 때'],
    sources: ['chart']
  },
  {
    id: 'clam', name: '조개 (바지락 등)', cat: 'seafood',
    summary: '깐 조개는 냉장 3~10일, 냉동 3~4개월이에요. 껍데기째인 조개는 해감 후 빨리 드세요.',
    storage: { room: '두지 않기', fridge: '깐 조개 3~10일', freezer: '3~4개월' },
    recommend: 'fridge',
    tips: ['껍데기째 조개는 소금물에 해감한 뒤 빨리 요리하기', '익혀도 입을 벌리지 않는 조개는 먹지 않기', '깐 조개는 밀폐 용기에 냉장하기'],
    discard: ['껍데기가 깨졌거나 벌어진 채 닫히지 않을 때', '역한 냄새가 날 때', '익혀도 입을 벌리지 않을 때'],
    sources: ['chart']
  },
  {
    id: 'scallop', name: '가리비', cat: 'seafood',
    summary: '깐 가리비는 냉장 3~10일, 냉동 3~4개월이에요.',
    storage: { room: '두지 않기', fridge: '3~10일', freezer: '3~4개월' },
    recommend: 'fridge',
    tips: ['물기를 빼고 밀폐 용기에 담기', '날로 먹을 건 구입 당일 먹기', '해동은 냉장실에서 하기'],
    discard: ['시큼하거나 역한 냄새가 날 때', '살이 흐물거리고 물이 탁할 때'],
    sources: ['chart']
  }
);

// ----- 채소·과일: 곰팡이 기준은 USDA, 보관 장소는 일반적인 보관 요령이에요 -----
function veg(id, name, cat, place) {
  return {
    id: id, name: name, cat: cat,
    summary: place.summary,
    storage: { room: place.room, fridge: place.fridge, freezer: place.freezer },
    recommend: place.rec,
    tips: place.tips,
    discard: place.firm
      ? ['곰팡이 주변을 2.5cm 이상 잘라 내도 속까지 번졌을 때', '물러지고 즙이 나올 때', '썩은 냄새가 날 때']
      : ['곰팡이가 보일 때 (무른 채소·과일은 통째로 버리기)', '물러지고 미끈거릴 때', '시큼하거나 썩은 냄새가 날 때'],
    sources: ['mold', 'mfds']
  };
}
FOODS.push(
  veg('cabbage', '양배추', 'vegetable', { firm: true, rec: 'fridge', room: '권장하지 않음', fridge: '랩에 싸서 채소칸', freezer: '데쳐서 가능',
    summary: '자르지 않은 양배추는 겉잎으로 감싸 냉장하고, 자른 단면은 랩으로 꼭 싸세요.',
    tips: ['칼로 자르기보다 겉잎부터 한 장씩 떼어 쓰기', '심지를 도려내고 젖은 키친타월을 채워 두기', '자른 양배추는 랩으로 단면을 싸서 빨리 쓰기'] }),
  veg('carrot', '당근', 'vegetable', { firm: true, rec: 'fridge', room: '서늘한 곳에서 짧게', fridge: '물기 없이 채소칸', freezer: '썰어서 데친 뒤 가능',
    summary: '당근은 물기를 없애고 키친타월이나 신문지로 싸서 냉장고 채소칸에 두세요.',
    tips: ['흙 당근은 씻지 않고 신문지에 싸기', '잎이 달렸다면 잘라 내기', '물기가 닿으면 빨리 물러져요'] }),
  veg('cucumber', '오이', 'vegetable', { firm: false, rec: 'fridge', room: '서늘한 곳에서 짧게', fridge: '랩이나 키친타월에 싸서', freezer: '권장하지 않음',
    summary: '오이는 찬 기운에 약해요. 물기를 닦고 하나씩 싸서 냉장고 채소칸에 세워 두세요.',
    tips: ['하나씩 키친타월이나 랩으로 싸기', '냉기 나오는 곳에서 떨어뜨려 두기', '가능하면 꼭지가 위로 가게 세워 두기'] }),
  veg('tomato', '토마토', 'vegetable', { firm: false, rec: 'room', room: '덜 익은 것은 실온', fridge: '잘 익은 것은 냉장', freezer: '요리용으로 가능',
    summary: '덜 익은 토마토는 실온에서 익히고, 잘 익은 토마토는 냉장해서 빨리 드세요.',
    tips: ['꼭지가 아래로 가게 두기', '익은 토마토는 냉장고에 넣고 빨리 먹기', '많으면 데쳐 껍질을 벗겨 냉동하기'] }),
  veg('broccoli', '브로콜리', 'vegetable', { firm: true, rec: 'fridge', room: '권장하지 않음', fridge: '비닐에 넣어 채소칸', freezer: '데쳐서 가능',
    summary: '브로콜리는 빨리 노랗게 변해요. 냉장하고, 오래 둘 거라면 살짝 데쳐 냉동하세요.',
    tips: ['씻지 않고 비닐에 넣어 냉장하기', '바로 못 먹으면 송이를 나눠 데친 뒤 냉동하기', '노랗게 변하면 맛이 떨어져요'] }),
  veg('spinach', '시금치', 'vegetable', { firm: false, rec: 'fridge', room: '권장하지 않음', fridge: '씻지 않고 채소칸', freezer: '데쳐서 가능',
    summary: '시금치 같은 잎채소는 씻지 않고 키친타월로 감싸 냉장하고 빨리 드세요.',
    tips: ['뿌리 쪽이 아래로 가게 세워 두기', '먹기 직전에 씻기', '데쳐서 물기를 짜고 소분해 냉동하기'] }),
  veg('perilla-leaf', '깻잎', 'vegetable', { firm: false, rec: 'fridge', room: '권장하지 않음', fridge: '키친타월에 싸서 채소칸', freezer: '권장하지 않음',
    summary: '깻잎은 물기에 약해요. 씻지 않은 채로 키친타월에 싸서 밀폐해 냉장하세요.',
    tips: ['꼭지를 물에 적신 키친타월로 감싸기', '밀폐 용기에 세워 담기', '먹기 직전에 씻기'] }),
  veg('mushroom', '버섯', 'vegetable', { firm: false, rec: 'fridge', room: '권장하지 않음', fridge: '종이봉투나 키친타월에 싸서', freezer: '가능 (썰어서)',
    summary: '버섯은 물이 닿으면 빨리 물러져요. 씻지 말고 종이에 싸서 냉장하세요.',
    tips: ['비닐보다 종이봉투나 키친타월이 좋아요', '요리 직전에 닦거나 살짝 헹구기', '많으면 썰어서 냉동해 국이나 볶음에 쓰기'] }),
  veg('sweet-potato', '고구마', 'vegetable', { firm: true, rec: 'room', room: '서늘하고 어두운 곳', fridge: '권장하지 않음', freezer: '익혀서 가능',
    summary: '고구마는 찬 곳에 약해요. 신문지에 싸서 서늘하고 바람이 통하는 곳에 두세요.',
    tips: ['하나씩 신문지에 싸기', '씻지 않고 흙째 보관하기', '찐 고구마는 식혀서 냉동하기'] }),
  veg('radish', '무', 'vegetable', { firm: true, rec: 'fridge', room: '서늘한 곳에서 짧게', fridge: '신문지에 싸서 채소칸', freezer: '썰어서 가능',
    summary: '무는 잎을 잘라 내고 신문지나 랩에 싸서 냉장하세요.',
    tips: ['무청은 잘라서 따로 보관하기', '자른 무는 단면을 랩으로 싸기', '국거리용으로 썰어 냉동해도 좋아요'] }),
  veg('zucchini', '애호박', 'vegetable', { firm: true, rec: 'fridge', room: '권장하지 않음', fridge: '랩에 싸서 채소칸', freezer: '썰어서 가능',
    summary: '애호박은 하나씩 랩에 싸서 냉장하고, 자른 것은 단면을 감싸 빨리 쓰세요.',
    tips: ['꼭지 쪽이 위로 가게 두기', '자른 애호박은 랩으로 단면 감싸기', '찌개용으로 썰어 냉동하기'] }),
  veg('paprika', '파프리카', 'vegetable', { firm: true, rec: 'fridge', room: '권장하지 않음', fridge: '물기 없이 채소칸', freezer: '썰어서 가능',
    summary: '파프리카는 물기를 닦아 냉장하세요. 단단한 채소라 작은 곰팡이는 넉넉히 잘라 낼 수 있어요.',
    tips: ['하나씩 키친타월에 싸기', '자른 것은 씨를 빼고 밀폐하기', '볶음용으로 썰어 냉동하기'] }),
  veg('grape', '포도', 'fruit', { firm: false, rec: 'fridge', room: '권장하지 않음', fridge: '씻지 않고 냉장', freezer: '알알이 떼어 가능',
    summary: '포도는 씻지 말고 냉장하고, 먹기 직전에 씻으세요. 무른 알은 바로 골라내세요.',
    tips: ['송이째 키친타월로 감싸 밀폐하기', '먹을 만큼만 씻기', '알알이 떼어 냉동하면 간식이 돼요'] }),
  veg('peach', '복숭아', 'fruit', { firm: false, rec: 'room', room: '덜 익은 것은 실온', fridge: '익은 것은 짧게 냉장', freezer: '썰어서 가능',
    summary: '복숭아는 무르기 쉬워요. 덜 익은 것은 실온에서 익히고, 익은 것은 냉장해 빨리 드세요.',
    tips: ['서로 닿지 않게 하나씩 싸기', '꼭지 쪽이 아래로 가게 두기', '먹기 30분 전에 꺼내 두면 단맛이 살아나요'] }),
  veg('whole-watermelon', '수박 (통째)', 'fruit', { firm: true, rec: 'room', room: '서늘한 그늘', fridge: '자른 뒤에는 냉장', freezer: '갈아 먹을 용도',
    summary: '자르지 않은 수박은 서늘한 그늘에 두고, 자른 뒤에는 바로 냉장하세요.',
    tips: ['자르기 전에 겉을 깨끗이 씻기 (칼이 겉면의 균을 속으로 옮길 수 있어요)', '자른 뒤에는 밀폐 용기에 냉장하기', '직사광선을 피하기'] }),
  veg('pear', '배', 'fruit', { firm: true, rec: 'fridge', room: '서늘한 곳', fridge: '하나씩 싸서 냉장', freezer: '권장하지 않음',
    summary: '배는 하나씩 신문지나 랩에 싸서 냉장하면 오래가요.',
    tips: ['하나씩 싸서 수분이 날아가지 않게 하기', '사과와 떨어뜨려 두기', '깎은 배는 바로 먹기'] }),
  veg('persimmon', '감', 'fruit', { firm: false, rec: 'room', room: '단단한 단감은 서늘한 곳', fridge: '익은 감은 냉장', freezer: '홍시는 가능',
    summary: '단단한 단감은 서늘한 곳에, 말랑하게 익은 홍시는 냉장하거나 냉동하세요.',
    tips: ['홍시는 하나씩 냉동하면 아이스 홍시가 돼요', '꼭지가 아래로 가게 두기', '무른 감은 다른 감과 떨어뜨리기'] }),
  veg('kiwi', '키위', 'fruit', { firm: false, rec: 'room', room: '덜 익은 것은 실온', fridge: '익은 것은 냉장', freezer: '썰어서 가능',
    summary: '딱딱한 키위는 실온에서 익히고, 말랑해지면 냉장해서 드세요.',
    tips: ['빨리 익히려면 사과와 함께 봉지에 넣기', '익은 키위는 냉장고에 넣기', '너무 무른 키위는 바로 먹기'] }),
  veg('blueberry', '블루베리', 'fruit', { firm: false, rec: 'fridge', room: '권장하지 않음', fridge: '씻지 않고 냉장', freezer: '가능',
    summary: '블루베리는 씻지 않고 냉장하다가 먹기 직전에 씻으세요. 냉동하면 오래 먹을 수 있어요.',
    tips: ['곰팡이 핀 알은 바로 골라내기', '물기를 완전히 말린 뒤 냉동하기', '냉동 블루베리는 스무디에 좋아요'] }),
  veg('lemon', '레몬', 'fruit', { firm: true, rec: 'fridge', room: '서늘한 곳에서 짧게', fridge: '밀봉해서 냉장', freezer: '즙이나 슬라이스로 가능',
    summary: '레몬은 밀봉해서 냉장하면 오래가요. 자른 레몬은 단면을 랩으로 싸세요.',
    tips: ['지퍼백에 넣어 수분이 날아가지 않게 하기', '즙을 짜서 얼음틀에 얼리기', '자른 레몬은 빨리 쓰기'] }),
  veg('avocado', '아보카도', 'fruit', { firm: false, rec: 'room', room: '덜 익은 것은 실온', fridge: '익은 것은 냉장', freezer: '으깨서 가능',
    summary: '딱딱한 아보카도는 실온에서 익히고, 익으면 냉장하세요. 자른 아보카도는 금방 갈색으로 변해요.',
    tips: ['자른 아보카도는 씨를 남기고 레몬즙을 발라 랩으로 싸기', '익은 아보카도는 냉장해 며칠 안에 먹기', '으깨서 레몬즙을 섞어 냉동하기'] }),
  veg('mango', '망고', 'fruit', { firm: false, rec: 'room', room: '덜 익은 것은 실온', fridge: '익은 것은 냉장', freezer: '썰어서 가능',
    summary: '망고는 실온에서 말랑해질 때까지 익힌 뒤 냉장하세요.',
    tips: ['향이 진해지고 말랑하면 다 익은 거예요', '자른 망고는 밀폐해서 냉장하기', '깍둑썰기해 냉동하기'] }),
  veg('pineapple', '파인애플', 'fruit', { firm: false, rec: 'fridge', room: '통째로 짧게', fridge: '자른 것은 밀폐 냉장', freezer: '썰어서 가능',
    summary: '통 파인애플은 실온에 잠시 두고, 자른 파인애플은 밀폐해서 냉장하세요.',
    tips: ['자른 뒤에는 밀폐 용기에 담기', '잎 쪽을 아래로 두면 단맛이 고르게 퍼진다는 요령도 있어요', '썰어서 냉동하면 오래가요'] })
);

// ----- 한식 추가 -----
FOODS.push.apply(FOODS, many(cooked, 'korean', [
  ['la-galbi', 'LA갈비 (구운 것)'], ['dakgalbi', '닭갈비'], ['suyuk', '수육'], ['agujjim', '아귀찜'], ['haemuljjim', '해물찜'],
  ['jjimdak', '찜닭'], ['tteokgalbi', '떡갈비'], ['donggeurangttaeng', '동그랑땡'], ['gopchang', '곱창볶음'], ['osam-bulgogi', '오삼불고기'],
  ['nakji-bokkeum', '낙지볶음'], ['jukkumi', '쭈꾸미볶음'], ['godeungeo-jorim', '고등어조림'], ['galchi-jorim', '갈치조림'], ['kodari-jorim', '코다리조림'],
  ['dubu-jorim', '두부조림'], ['eomuk-bokkeum', '어묵볶음'], ['jinmichae', '진미채볶음'], ['sigeumchi-namul', '시금치나물', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '무친 나물은 권장하지 않음' } }],
  ['kongnamul-muchim', '콩나물무침', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '권장하지 않음' } }],
  ['pajeon', '파전', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '가능 (한 장씩)' } }],
  ['kimchijeon', '김치전', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '가능 (한 장씩)' } }],
  ['ramyeon-bokki', '라볶이'], ['yakbap', '약밥', { storage: { room: '당일 섭취 권장', fridge: '딱딱해짐', freezer: '가능 (소분해서)' }, recommend: 'freezer' }]
]));
FOODS.push.apply(FOODS, many(soup, 'korean', [
  ['gamjatang', '감자탕'], ['ppyeo-haejangguk', '뼈해장국'], ['sundaeguk', '순대국'], ['seolleongtang', '설렁탕'], ['gomtang', '곰탕'],
  ['yukgaejang', '육개장'], ['haejangguk', '해장국'], ['chueotang', '추어탕'], ['dongtae-jjigae', '동태찌개'], ['cheonggukjang', '청국장'],
  ['kongnamul-gukbap', '콩나물국밥'], ['sikhye', '식혜', { summary: '식혜는 냉장 보관하고 빨리 드세요. 시큼해지면 발효가 진행된 거예요.', storage: { room: '두지 않기', fridge: '3~4일', freezer: '가능' } }],
  ['sujeonggwa', '수정과', { summary: '수정과는 냉장 보관하고, 오래 둘 거라면 소분해 냉동하세요.', storage: { room: '두지 않기', fridge: '3~4일', freezer: '가능' } }]
]));
FOODS.push.apply(FOODS, many(noodle, 'korean', [
  ['kalguksu', '칼국수'], ['sujebi', '수제비'], ['janchi-guksu', '잔치국수'], ['bibim-guksu', '비빔국수'], ['jjolmyeon', '쫄면'], ['kongguksu', '콩국수']
]));
FOODS.push.apply(FOODS, many(fried, 'korean', [
  ['gimmari', '김말이'], ['bunsik-twigim', '분식 튀김'], ['dakgangjeong', '닭강정'], ['hotteok', '호떡'], ['bungeoppang', '붕어빵']
]));
FOODS.push.apply(FOODS, many(riceDish, 'korean', [
  ['hoedeopbap', '회덮밥', { storage: { room: '두지 않기', fridge: '당일 섭취 권장', freezer: '권장하지 않음' }, summary: '회덮밥은 날생선과 밥이 함께 있어 바로 먹어야 해요. 남기지 않을 만큼만 준비하세요.' }],
  ['jeyuk-deopbap', '제육덮밥'], ['omurice', '오므라이스']
]));
FOODS.push.apply(FOODS, many(rawFish, 'korean', [
  ['yukhoe', '육회', { summary: '육회는 익히지 않은 소고기라 가장 조심해야 해요. 실온에 두지 말고 그 자리에서 드세요.', storage: { room: '두지 않기', fridge: '당일 섭취 권장', freezer: '권장하지 않음' }, tips: ['먹기 직전까지 냉장하기', '남은 육회는 익혀 먹기', '배와 노른자는 따로 두기'] }],
  ['mulhoe', '물회'], ['sannakji', '산낙지']
]));

// ----- 중식 추가 -----
FOODS.push.apply(FOODS, many(cooked, 'chinese', [
  ['nanjawanseu', '난자완스'], ['yusanseul', '유산슬'], ['dongpayuk', '동파육'], ['masang-gwo', '마라샹궈'], ['tomato-egg', '토마토달걀볶음'],
  ['jisanseon', '지삼선'], ['yangkkochi', '양꼬치'], ['dimsum', '딤섬 (샤오룽바오)', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '가능' }, tips: ['찜기에 다시 쪄서 데우기', '서로 붙지 않게 떨어뜨려 담기', '냉동할 때는 하나씩 얼린 뒤 모아 담기'] }]
]));
FOODS.push.apply(FOODS, many(fried, 'chinese', [
  ['kkansyo-saeu', '깐쇼새우'], ['cream-saeu', '크림새우'], ['lajogi', '라조기'], ['chunkwon', '춘권']
]));
FOODS.push.apply(FOODS, many(riceDish, 'chinese', [['jjajang-bap', '짜장밥'], ['japchae-bap', '잡채밥']]));
FOODS.push.apply(FOODS, many(noodle, 'chinese', [['ulmyeon', '울면'], ['ganjjajang', '간짜장']]));
FOODS.push.apply(FOODS, many(soup, 'chinese', [['huoguo', '훠궈', { summary: '훠궈 국물은 냉장 3~4일이에요. 날고기와 해산물 재료는 익히기 전까지 따로 냉장하세요.' }]]));

// ----- 양식 추가 -----
FOODS.push.apply(FOODS, many(noodle, 'western', [
  ['carbonara', '까르보나라', { storage: { room: ROOM_2H, fridge: '3~4일 (가능한 빨리)', freezer: '권장하지 않음' } }],
  ['aglio-olio', '알리오 올리오'], ['bolognese', '볼로네제 파스타'], ['mac-and-cheese', '맥앤치즈']
]));
FOODS.push.apply(FOODS, many(cooked, 'western', [
  ['gnocchi', '뇨키'], ['gambas', '감바스'], ['ratatouille', '라따뚜이'], ['meatball', '미트볼'], ['bbq-ribs', '바비큐 립'],
  ['pulled-pork', '풀드포크'], ['hamburg-steak', '함박스테이크'], ['gratin', '그라탕'], ['french-toast', '프렌치토스트'], ['pancake', '팬케이크', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '가능 (한 장씩)' } }],
  ['waffle', '와플', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '가능 (한 장씩)' } }], ['eggs-benedict', '에그 베네딕트', { storage: { room: ROOM_2H, fridge: '가능한 빨리', freezer: '권장하지 않음' } }],
  ['quiche', '키쉬', { summary: '키쉬는 구운 뒤 냉장 3~5일, 냉동 2~3개월이에요.', storage: { room: ROOM_2H, fridge: '3~5일', freezer: '2~3개월' } }],
  ['caesar-salad', '시저 샐러드 (닭가슴살)', { storage: { room: ROOM_2H, fridge: '드레싱 없이 3~4일', freezer: '권장하지 않음' } }],
  ['potato-salad', '감자 샐러드', { summary: '마요네즈로 버무린 감자 샐러드는 냉장 3~4일이에요. 냉동은 잘 되지 않아요.', storage: { room: ROOM_2H, fridge: '3~4일', freezer: '권장하지 않음' } }],
  ['coleslaw', '코울슬로', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '권장하지 않음' } }]
]));
FOODS.push.apply(FOODS, many(soup, 'western', [
  ['beef-stew', '비프 스튜'], ['boeuf-bourguignon', '뵈프 부르기뇽'], ['clam-chowder', '클램 차우더', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '권장하지 않음 (크림이 분리될 수 있음)' } }],
  ['minestrone', '미네스트로네'], ['goulash', '굴라시'], ['chicken-pot-pie', '치킨 팟파이', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '2~3개월' } }]
]));
FOODS.push.apply(FOODS, many(fried, 'western', [['schnitzel', '슈니첼'], ['fish-and-chips', '피시 앤 칩스'], ['fried-chicken-tenders', '치킨 텐더']]));
FOODS.push.apply(FOODS, many(riceDish, 'western', [['paella', '파에야']]));

// ----- 일식 추가 -----
FOODS.push.apply(FOODS, many(riceDish, 'japanese', [
  ['katsudon', '가츠동'], ['tendon', '텐동'], ['onigiri', '오니기리 (주먹밥)'], ['inari', '유부초밥'], ['unadon', '장어덮밥']
]));
FOODS.push.apply(FOODS, many(noodle, 'japanese', [['soba', '소바'], ['yakisoba', '야키소바']]));
FOODS.push.apply(FOODS, many(cooked, 'japanese', [
  ['yakitori', '야키토리'], ['teriyaki-chicken', '데리야키 치킨'], ['chawanmushi', '차완무시', { storage: { room: ROOM_2H, fridge: '3~4일', freezer: '권장하지 않음' } }]
]));
FOODS.push.apply(FOODS, many(soup, 'japanese', [['sukiyaki', '스키야키'], ['shabushabu', '샤브샤브'], ['oden', '오뎅탕']]));
FOODS.push.apply(FOODS, many(fried, 'japanese', [['korokke', '고로케'], ['ebi-fry', '에비후라이'], ['chicken-nanban', '치킨 난반'], ['tempura', '튀김 (덴푸라)']]));

// ----- 동남아 요리 -----
FOODS.push.apply(FOODS, many(noodle, 'southeast', [
  ['pad-thai', '팟타이'], ['pho', '쌀국수 (퍼)'], ['bun-cha', '분짜'], ['mi-goreng', '미고렝'], ['laksa', '락사'], ['bun-bo-hue', '분보후에']
]));
FOODS.push.apply(FOODS, many(soup, 'southeast', [['tom-yum', '똠얌꿍'], ['green-curry', '그린 커리'], ['massaman', '마사만 커리']]));
FOODS.push.apply(FOODS, many(riceDish, 'southeast', [
  ['khao-pad', '카오팟 (태국 볶음밥)'], ['pad-kaprao', '팟카파오 덮밥'], ['nasi-goreng', '나시고렝'], ['khao-man-gai', '카오만가이']
]));
FOODS.push.apply(FOODS, many(cooked, 'southeast', [
  ['banh-mi', '반미'], ['satay', '사테'], ['banh-xeo', '반쎄오'],
  ['goi-cuon', '월남쌈', { summary: '월남쌈은 생채소와 라이스페이퍼가 들어가 오래 두기 어려워요. 냉장하고 가능한 빨리 드세요.', storage: { room: ROOM_2H, fridge: '가능한 빨리', freezer: '권장하지 않음' } }],
  ['som-tam', '쏨땀 (파파야 샐러드)', { storage: { room: ROOM_2H, fridge: '가능한 빨리', freezer: '권장하지 않음' } }]
]));

// ----- 인도·중동 요리 -----
FOODS.push.apply(FOODS, many(soup, 'indian', [
  ['butter-chicken', '버터 치킨'], ['tikka-masala', '치킨 티카 마살라'], ['dal', '달 (렌틸 커리)'], ['palak-paneer', '팔락 파니르'], ['tagine', '타진']
]));
FOODS.push.apply(FOODS, many(riceDish, 'indian', [['biryani', '비리야니']]));
FOODS.push.apply(FOODS, many(cooked, 'indian', [
  ['tandoori-chicken', '탄두리 치킨'], ['doner-kebab', '케밥 (도네르)'], ['shawarma', '샤와르마'], ['couscous', '쿠스쿠스'],
  ['hummus', '후무스', { summary: '후무스는 냉장 보관하고, 덜어 먹을 때 깨끗한 숟가락을 쓰세요.', storage: { room: ROOM_2H, fridge: '3~4일', freezer: '가능' } }]
]));
FOODS.push.apply(FOODS, many(fried, 'indian', [['samosa', '사모사'], ['falafel', '팔라펠']]));
FOODS.push.apply(FOODS, many(baked, 'indian', [['naan', '난 (인도 빵)']]));

// ----- 중남미 요리 -----
FOODS.push.apply(FOODS, many(cooked, 'latin', [
  ['taco', '타코'], ['burrito', '부리토'], ['quesadilla', '퀘사디아'], ['enchilada', '엔칠라다'], ['nachos', '나초 (토핑 올린 것)'],
  ['churrasco', '슈하스코'], ['arepa', '아레파'],
  ['guacamole', '과카몰레', { summary: '과카몰레는 공기에 닿으면 금방 갈색으로 변해요. 표면에 랩을 밀착해 냉장하고 빨리 드세요.', storage: { room: ROOM_2H, fridge: '가능한 빨리', freezer: '가능' } }]
]));
FOODS.push.apply(FOODS, many(soup, 'latin', [['chili-con-carne', '칠리 콘 카르네'], ['feijoada', '페이조아다']]));
FOODS.push.apply(FOODS, many(fried, 'latin', [['empanada', '엠파나다']]));
FOODS.push.apply(FOODS, many(rawFish, 'latin', [['ceviche', '세비체', { summary: '세비체는 라임즙에 절였지만 익힌 음식이 아니에요. 만든 날 바로 드세요.' }]]));

// ----- 디저트·빵 -----
FOODS.push.apply(FOODS, many(creamDessert, 'dessert', [
  ['cream-cake', '생크림 케이크'], ['cheesecake', '치즈케이크'], ['tiramisu', '티라미수'], ['cream-puff', '슈크림'],
  ['egg-tart', '에그타르트'], ['pudding', '푸딩'], ['macaron', '마카롱', { storage: { room: '짧게만', fridge: '밀폐해서 냉장', freezer: '가능 (밀폐해서)' }, summary: '마카롱은 크림이 들어가 냉장 보관하고, 먹기 20~30분 전에 꺼내 두면 맛있어요.' }]
]));
FOODS.push.apply(FOODS, many(baked, 'dessert', [
  ['croissant', '크로와상'], ['bagel', '베이글'], ['donut', '도넛'], ['muffin', '머핀'], ['cookie', '쿠키'], ['brownie', '브라우니'],
  ['injeolmi', '인절미 (떡)', { summary: '떡은 냉장하면 딱딱해져요. 당일 먹을 것만 두고 나머지는 바로 냉동하세요.', storage: { room: '당일 섭취 권장', fridge: '딱딱해짐', freezer: '가능 (소분해서)' }, recommend: 'freezer' }],
  ['yakgwa', '약과']
]));
FOODS.push.apply(FOODS, many(pie, 'dessert', [['apple-pie', '애플파이'], ['pumpkin-pie', '호박파이']]));
FOODS.push({
  id: 'ice-cream', name: '아이스크림', cat: 'dessert',
  summary: '아이스크림은 항상 냉동하고, 녹았다가 다시 언 것은 식감과 위생이 모두 나빠져요.',
  storage: { room: '두지 않기', fridge: '두지 않기', freezer: '포장 표시 기한까지' },
  recommend: 'freezer',
  tips: ['장 본 뒤 가장 먼저 냉동실에 넣기', '먹을 만큼 덜고 바로 다시 넣기', '냉동실 문 쪽보다 안쪽에 두기'],
  discard: ['녹았다가 다시 얼어 얼음 결정이 많이 생겼을 때', '이상한 냄새가 날 때', '포장이 부풀거나 터졌을 때'],
  sources: ['mfds']
});

// ============================================================
// 대량 추가: 육류·해산물·달걀·유제품·소스·채소·과일·중식
// 기간이 적힌 값은 FoodSafety.gov 냉장·냉동 보관표 기준이에요.
// 표에 없는 식품은 날짜를 만들지 않고 보관 방법만 적었어요.
// ============================================================
function addGroup(prefix, maker, cat, list) {
  list.forEach(function (x, i) {
    var name = Array.isArray(x) ? x[0] : x;
    var extra = Array.isArray(x) ? x[1] : null;
    if (FOODS.some(function (f) { return f.name === name; })) return;
    FOODS.push(maker(prefix + (i + 1), name, cat, extra));
  });
}
function josa(name, withBatchim, without) {
  var m = name.replace(/[^가-힣]/g, '');
  if (!m) return without;
  var code = m.charCodeAt(m.length - 1) - 0xAC00;
  return code % 28 ? withBatchim : without;
}
function fillName(text, name) {
  return text.replace('{n}{은}', name + josa(name, '은', '는')).replace('{n}{이}', name + josa(name, '이', '가')).replace('{n}', name);
}
function merge(base, extra) { return Object.assign(base, extra || {}); }

// ----- 육류 -----
var MEAT_TYPES = {
  cut: { s: '{n}{은} 냉장 3~5일, 냉동 4~12개월 보관할 수 있어요. 바로 안 먹으면 한 번 먹을 양씩 나눠 냉동하세요.', st: ['두지 않기', '3~5일', '4~12개월'] },
  ground: { s: '{n}처럼 다지거나 잘게 썬 고기는 상하기 쉬워요. 냉장 1~2일, 냉동 3~4개월이에요.', st: ['두지 않기', '1~2일', '3~4개월'] },
  piece: { s: '{n}{은} 냉장 1~2일 안에 요리하고, 오래 둘 거라면 냉동하세요 (냉동 9개월).', st: ['두지 않기', '1~2일', '9개월'] },
  whole: { s: '{n}{은} 냉장 1~2일 안에 요리하고, 냉동하면 1년까지 보관할 수 있어요.', st: ['두지 않기', '1~2일', '1년'] },
  organ: { s: '{n} 같은 내장·부속 부위는 일반 고기보다 빨리 상해요. 가능한 빨리 요리하거나 바로 냉동하세요.', st: ['두지 않기', '가능한 빨리', '가능 (손질 후 소분)'] },
  hotdog: { s: '{n}{은} 개봉 전 냉장 2주, 개봉 후 1주 안에 드세요. 냉동은 1~2개월이에요.', st: ['두지 않기', '개봉 전 2주', '1~2개월'], op: ['두지 않기', '1주', '1~2개월'] },
  deli: { s: '{n}{은} 개봉 전 냉장 2주, 개봉하거나 썬 뒤에는 3~5일 안에 드세요.', st: ['두지 않기', '개봉 전 2주', '1~2개월'], op: ['두지 않기', '3~5일', '1~2개월'] },
  cookedham: { s: '{n}{은} 냉장 3~5일, 냉동 1~2개월이에요.', st: ['두지 않기', '3~5일', '1~2개월'] },
  dryham: { s: '{n} 같은 건조 햄은 자른 뒤 냉장 2~3개월, 냉동 1개월이에요.', st: ['서늘한 곳 (통째, 개봉 전)', '자른 뒤 2~3개월', '1개월'] },
  canned: { s: '{n} 통조림은 개봉 전 실온 보관, 개봉 후에는 다른 용기에 옮겨 냉장 3~4일 안에 드세요.', st: ['개봉 전 서늘한 곳', '개봉 후 3~4일', '개봉 후 1~2개월'], op: ['두지 않기', '3~4일', '1~2개월'] },
  cookedsausage: { s: '{n}처럼 익혀서 파는 소시지는 냉장 1주, 냉동 1~2개월이에요.', st: ['두지 않기', '1주', '1~2개월'] },
  cooked: { s: '{n}처럼 익힌 고기는 2시간 안에 냉장하고 3~4일 안에 드세요. 냉동은 2~6개월이에요.', st: [ROOM_2H, '3~4일', '2~6개월'] },
  dried: { s: '{n} 같은 말린 고기는 개봉 전 서늘한 곳에 두고, 개봉 후에는 밀봉해서 빨리 드세요. 포장에 냉장 표시가 있으면 따르세요.', st: ['서늘하고 건조한 곳', '개봉 후 밀봉해서', '가능'] }
};
function meat(id, name, cat, type) {
  var t = MEAT_TYPES[type];
  var food = {
    id: id, name: name, cat: cat,
    summary: fillName(t.s, name),
    storage: { room: t.st[0], fridge: t.st[1], freezer: t.st[2] },
    recommend: type === 'dried' || type === 'canned' ? 'room' : 'fridge',
    tips: type === 'dried' || type === 'canned'
      ? ['개봉 후에는 공기가 들어가지 않게 밀봉하기', '통조림은 남은 내용물을 캔째 두지 말고 다른 용기에 옮기기', '포장의 보관 방법 표시를 먼저 확인하기']
      : ['냉장고 가장 아래 칸에 두어 핏물이 다른 음식에 떨어지지 않게 하기', '한 번 먹을 양씩 나눠 공기를 빼고 냉동하기', '해동은 냉장실에서 하고, 녹인 고기는 다시 얼리지 않기'],
    discard: ['시큼하거나 역한 냄새가 날 때', '표면이 끈적이고 미끈거릴 때', '색이 회색·녹색으로 변했을 때', '보관 기간이 지났을 때'],
    sources: ['chart']
  };
  if (t.op) food.opened = { room: t.op[0], fridge: t.op[1], freezer: t.op[2] };
  if (type === 'organ' || type === 'dried') food.sources = ['mfds'];
  return food;
}
addGroup('m', meat, 'meat', [
  ['삼겹살', 'cut'], ['오겹살', 'cut'], ['목살', 'cut'], ['항정살', 'cut'], ['가브리살', 'cut'], ['갈매기살', 'cut'], ['돼지 앞다리살', 'cut'], ['돼지 뒷다리살', 'cut'],
  ['돼지갈비', 'cut'], ['등갈비', 'cut'], ['돼지 등심', 'cut'], ['돼지 안심', 'cut'], ['돼지 사태', 'cut'], ['돈가스용 돼지고기', 'cut'], ['수육용 돼지고기', 'cut'], ['돼지 꼬리', 'cut'],
  ['돼지 족 (생족)', 'cut'], ['돼지 껍데기', 'organ'], ['소 등심', 'cut'], ['꽃등심', 'cut'], ['채끝', 'cut'], ['소 안심', 'cut'], ['소갈비', 'cut'], ['LA갈비 (생)', 'cut'],
  ['차돌박이', 'cut'], ['우삼겹', 'cut'], ['양지', 'cut'], ['사태', 'cut'], ['아롱사태', 'cut'], ['우둔', 'cut'], ['홍두깨', 'cut'], ['설도', 'cut'],
  ['부채살', 'cut'], ['살치살', 'cut'], ['토시살', 'cut'], ['안창살', 'cut'], ['업진살', 'cut'], ['치마살', 'cut'], ['제비추리', 'cut'], ['소 목심', 'cut'],
  ['스테이크용 소고기', 'cut'], ['불고기용 소고기', 'ground'], ['국거리 소고기', 'ground'], ['장조림용 소고기', 'cut'], ['샤브샤브용 소고기', 'ground'], ['소꼬리', 'cut'], ['우족', 'cut'], ['사골', 'cut'],
  ['송아지고기', 'cut'], ['양갈비', 'cut'], ['양 어깨살', 'cut'], ['양고기 (꼬치용)', 'ground'], ['염소고기', 'cut'], ['다진 소고기', 'ground'], ['다진 돼지고기', 'ground'], ['다진 닭고기', 'ground'],
  ['다진 양고기', 'ground'], ['햄버거 패티 (생)', 'ground'], ['떡갈비 반죽 (생)', 'ground'], ['동그랑땡 반죽 (생)', 'ground'], ['닭다리', 'piece'], ['닭날개', 'piece'], ['닭봉', 'piece'], ['닭가슴살', 'piece'],
  ['닭안심', 'piece'], ['닭다리살 (정육)', 'piece'], ['닭볶음탕용 닭', 'piece'], ['닭목', 'piece'], ['닭발', 'organ'], ['닭똥집 (모래주머니)', 'organ'], ['통닭 (생닭)', 'whole'], ['삼계탕용 영계', 'whole'],
  ['오리고기 (통)', 'whole'], ['오리 가슴살', 'piece'], ['칠면조 (통)', 'whole'], ['칠면조 가슴살', 'piece'], ['곱창 (생)', 'organ'], ['대창 (생)', 'organ'], ['막창 (생)', 'organ'], ['소 양 (생)', 'organ'],
  ['천엽', 'organ'], ['소 간', 'organ'], ['돼지 간', 'organ'], ['염통', 'organ'], ['우설 (소 혀)', 'organ'], ['돼지 머리고기', 'cooked'], ['족발 (삶은 것)', 'cooked'], ['순대', 'cooked'],
  ['훈제오리', 'cooked'], ['닭가슴살 (익힌 제품)', 'cooked'], ['편육', 'cooked'], ['비엔나소시지', 'hotdog'], ['프랑크소시지', 'hotdog'], ['핫도그 소시지', 'hotdog'], ['슬라이스 햄', 'deli'], ['샌드위치용 칠면조 햄', 'deli'],
  ['로스트비프 (슬라이스)', 'deli'], ['통햄 (익힌 것)', 'cookedham'], ['스팸 (통조림 햄)', 'canned'], ['콘비프 통조림', 'canned'], ['프로슈토', 'dryham'], ['하몽', 'dryham'], ['살라미', 'dried'], ['페퍼로니', 'dried'],
  ['초리소 (익힌 것)', 'cookedsausage'], ['훈제 소시지', 'cookedsausage'], ['육포', 'dried'], ['베이컨 (익힌 것)', 'cooked'], ['차슈', 'cooked'], ['장조림 (소고기)', 'cooked']
]);

// ----- 해산물 -----
var SEA_TYPES = {
  fatty: { s: '{n}{은} 기름기가 많은 생선이라 냉장 1~3일, 냉동 2~3개월이에요.', st: ['두지 않기', '1~3일', '2~3개월'], src: ['chart'] },
  lean: { s: '{n}{은} 흰살 생선이라 냉동하면 6~8개월까지 맛이 유지돼요. 냉장은 가능한 빨리 요리하세요.', st: ['두지 않기', '가능한 빨리', '6~8개월'], src: ['chart'] },
  lean2: { s: '{n}{은} 냉동 4~8개월 보관할 수 있어요. 냉장은 가능한 빨리 요리하세요.', st: ['두지 않기', '가능한 빨리', '4~8개월'], src: ['chart'] },
  fish: { s: '{n}{은} 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요.', st: ['두지 않기', '가능한 빨리', '가능 (손질 후)'], src: ['mfds'] },
  liveclam: { s: '살아 있는 {n}{은} 냉장 5~10일이에요. 껍데기째 냉동하는 건 권장하지 않고, 살만 발라 내면 3~4개월 냉동할 수 있어요.', st: ['두지 않기', '살아 있는 것 5~10일', '살만 발라 3~4개월'], src: ['chart'] },
  shucked: { s: '깐 {n}{은} 냉장 3~10일, 냉동 3~4개월이에요.', st: ['두지 않기', '3~10일', '3~4개월'], src: ['chart'] },
  shrimp: { s: '{n}{은} 냉장 3~5일, 냉동 6~18개월이에요.', st: ['두지 않기', '3~5일', '6~18개월'], src: ['chart'] },
  squid: { s: '{n}{은} 냉장 1~3일, 냉동 6~18개월이에요.', st: ['두지 않기', '1~3일', '6~18개월'], src: ['chart'] },
  livecrab: { s: '살아 있는 {n}{은} 냉장 1일 안에 요리하세요. 익히거나 살을 발라 내면 냉장 2~4일, 냉동 2~4개월이에요.', st: ['두지 않기', '살아 있는 것 1일 (살은 2~4일)', '살은 2~4개월'], src: ['chart'] },
  shell: { s: '{n}{은} 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요.', st: ['두지 않기', '가능한 빨리', '손질 후 가능'], src: ['mfds'] },
  jeotgal: { s: '{n}{은} 소금에 절였지만 개봉 후에는 꼭 냉장하고, 덜어 먹을 때 깨끗한 숟가락을 쓰세요.', st: ['두지 않기', '냉장, 표시 기한 확인', '가능 (오래 둘 때)'], src: ['mfds'] },
  dried: { s: '{n}{은} 습기를 피해 밀봉하고, 오래 둘 거라면 냉동하면 눅눅해지거나 기름 쩐내가 나는 걸 막을 수 있어요.', st: ['서늘하고 건조한 곳 (짧게)', '밀봉해서 가능', '가장 좋음 (밀봉)'], src: ['mfds'], rec: 'freezer' },
  seaweed: { s: '{n}{은} 습기에 약해요. 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉동하세요.', st: ['밀봉해서 서늘한 곳', '밀봉해서 가능', '오래 둘 때 좋음'], src: ['mfds'], rec: 'room' },
  processed: { s: '{n}{은} 포장의 보관 방법과 기한을 따르고, 개봉 후에는 밀봉해서 냉장하고 빨리 드세요.', st: ['두지 않기', '표시 기한까지', '가능'], op: ['두지 않기', '가능한 빨리', '가능'], src: ['mfds'] },
  can: { s: '{n} 통조림은 개봉 전 실온에 두고, 개봉 후에는 다른 용기에 옮겨 냉장하고 빨리 드세요.', st: ['개봉 전 서늘한 곳', '개봉 후 옮겨 담기', '권장하지 않음'], op: ['두지 않기', '가능한 빨리 (옮겨 담아서)', '권장하지 않음'], src: ['mfds'], rec: 'room' },
  freshweed: { s: '생 {n}{은} 물기를 빼고 냉장해서 가능한 빨리 드세요. 한 번 먹을 양씩 나눠 냉동해도 좋아요.', st: ['두지 않기', '가능한 빨리', '가능 (소분해서)'], src: ['mfds'] },
  raw: { s: '{n}{은} 날로 먹는 해산물이라 사 온 날 바로 드세요. 실온에 두지 마세요.', st: ['두지 않기', '당일 섭취 권장', '권장하지 않음'], src: ['mfds'] }
};
// 해산물 종류에 맞는 "이럴 땐 버리세요" 문구를 골라요 (조개 문구는 살아 있는 조개에만 써요)
var SEA_FILLET = ['연어 (필렛)', '대구살', '참치 (생)', '동태 (냉동 명태)', '코다리'];
var SEA_NO_CLOSE = ['맛조개', '새조개'];
var SEA_SNAIL = ['전복', '소라', '고둥'];
var SEA_OCTOPUS = ['낙지', '문어', '주꾸미'];
function seaDiscard(name, type) {
  if (type === 'freshweed') return ['비린내가 심하거나 시큼한 냄새가 날 때', '물러지고 끈적일 때', '색이 누렇게 변하고 녹아내릴 때'];
  var last;
  if (type === 'fatty' || type === 'lean' || type === 'lean2' || type === 'fish')
    last = SEA_FILLET.indexOf(name) !== -1 ? '살 색이 누렇게 변했을 때' : '눈이 흐려지고 색이 누렇게 변했을 때';
  else if (type === 'shrimp') last = name.indexOf('살') !== -1 ? '색이 탁하거나 검게 변했을 때' : '머리가 검게 변하고 살이 물렀을 때';
  else if (type === 'squid' || SEA_OCTOPUS.indexOf(name) !== -1) last = '살이 흐물거리고 색이 탁해졌을 때';
  else if (type === 'livecrab') last = name.indexOf('살') !== -1 ? '색이 누렇거나 검게 변했을 때' : '살이 물러져 껍데기 안이 비었을 때';
  else if (type === 'shucked') last = '담긴 물이 탁하고 거품이 생겼을 때';
  else if (type === 'raw' || name === '미더덕') last = '모양이 무너지고 흐물흐물할 때';
  else if (type === 'jeotgal') last = '곰팡이가 피었을 때';
  else if (type === 'processed') last = '곰팡이가 보이거나 포장이 부풀었을 때';
  else if (SEA_SNAIL.indexOf(name) !== -1) last = '건드려도 움직임이 없고 살이 축 늘어졌을 때';
  else if (SEA_NO_CLOSE.indexOf(name) !== -1) last = '껍데기가 깨졌거나 건드려도 반응이 없을 때';
  else last = '껍데기가 깨졌거나 벌어진 채 닫히지 않을 때';
  return ['비린내가 심하거나 암모니아 냄새가 날 때', '살이 물러지고 끈적일 때', last];
}
function sea(id, name, cat, type) {
  var t = SEA_TYPES[type];
  var dry = type === 'dried' || type === 'seaweed' || type === 'can';
  var food = {
    id: id, name: name, cat: cat,
    summary: fillName(t.s, name),
    storage: { room: t.st[0], fridge: t.st[1], freezer: t.st[2] },
    recommend: t.rec || 'fridge',
    tips: dry
      ? ['지퍼백에 넣어 공기를 빼고 밀봉하기', '습기 많은 곳이나 햇빛 드는 곳 피하기', '한 번 쓸 양씩 나눠 두기']
      : ['물기를 닦고 랩이나 밀폐 용기에 담기', '냉장고 가장 안쪽이나 아래 칸에 두기', '해동은 냉장실에서 하고, 녹인 건 다시 얼리지 않기'],
    discard: dry
      ? ['곰팡이가 보일 때', '눅눅하고 쩐내가 날 때', '통조림이 부풀거나 찌그러졌을 때']
      : seaDiscard(name, type),
    sources: t.src
  };
  if (t.op) food.opened = { room: t.op[0], fridge: t.op[1], freezer: t.op[2] };
  return food;
}
addGroup('sf', sea, 'seafood', [
  ['삼치', 'fatty'], ['꽁치', 'fatty'], ['전갱이', 'fatty'], ['방어', 'fatty'], ['참치 (생)', 'fatty'], ['장어', 'fatty'], ['메기', 'fatty'], ['청어', 'fatty'],
  ['정어리', 'fatty'], ['숭어', 'fatty'], ['전어', 'fatty'], ['연어 (필렛)', 'fatty'], ['송어', 'lean2'], ['대구살', 'lean'], ['광어', 'lean'], ['가자미', 'lean'],
  ['서대', 'lean'], ['넙치', 'lean'], ['명태', 'lean2'], ['동태 (냉동 명태)', 'lean2'], ['우럭', 'lean2'], ['볼락', 'lean2'], ['갈치', 'fish'], ['조기', 'fish'],
  ['도미', 'fish'], ['농어', 'fish'], ['병어', 'fish'], ['민어', 'fish'], ['아귀', 'fish'], ['홍어', 'fish'], ['가오리', 'fish'], ['임연수', 'fish'],
  ['코다리', 'fish'], ['멸치 (생)', 'fish'], ['빙어', 'fish'], ['도루묵', 'fish'], ['양미리', 'fish'], ['붕장어', 'fish'], ['미꾸라지', 'fish'], ['바지락 (살아 있는 것)', 'liveclam'],
  ['홍합', 'liveclam'], ['모시조개', 'liveclam'], ['백합', 'liveclam'], ['동죽', 'liveclam'], ['가리비 (껍데기째)', 'liveclam'], ['석화 (껍데기째 굴)', 'liveclam'], ['깐 굴', 'shucked'], ['홍합살', 'shucked'],
  ['바지락살', 'shucked'], ['키조개 관자', 'shucked'], ['꼬막', 'shell'], ['새꼬막', 'shell'], ['피조개', 'shell'], ['새조개', 'shell'], ['맛조개', 'shell'], ['재첩', 'shell'],
  ['전복', 'shell'], ['소라', 'shell'], ['고둥', 'shell'], ['대하', 'shrimp'], ['흰다리새우', 'shrimp'], ['새우살 (깐 새우)', 'shrimp'], ['꽃새우', 'shrimp'], ['단새우', 'shrimp'],
  ['민물새우', 'shrimp'], ['가재', 'shrimp'], ['한치', 'squid'], ['꼴뚜기', 'squid'], ['갑오징어', 'squid'], ['오징어 몸통 (손질)', 'squid'], ['낙지', 'shell'], ['문어', 'shell'],
  ['주꾸미', 'shell'], ['대게', 'livecrab'], ['킹크랩', 'livecrab'], ['홍게', 'livecrab'], ['털게', 'livecrab'], ['게살 (생)', 'livecrab'], ['해삼', 'raw'], ['멍게', 'raw'],
  ['성게알', 'raw'], ['개불', 'raw'], ['미더덕', 'shell'], ['명란젓', 'jeotgal'], ['창란젓', 'jeotgal'], ['오징어젓', 'jeotgal'], ['새우젓', 'jeotgal'], ['멸치젓', 'jeotgal'],
  ['낙지젓', 'jeotgal'], ['어리굴젓', 'jeotgal'], ['조개젓', 'jeotgal'], ['황석어젓', 'jeotgal'], ['날치알', 'processed'], ['연어알', 'processed'], ['훈제연어', 'processed'], ['어묵', 'processed'],
  ['게맛살', 'processed'], ['과메기', 'processed'], ['굴비', 'processed'], ['반건조 오징어', 'processed'], ['마른 멸치', 'dried'], ['마른 오징어', 'dried'], ['황태', 'dried'], ['북어채', 'dried'],
  ['쥐포', 'dried'], ['노가리', 'dried'], ['건새우', 'dried'], ['디포리', 'dried'], ['김', 'seaweed'], ['미역', 'seaweed'], ['다시마', 'seaweed'], ['파래', 'freshweed'],
  ['매생이', 'freshweed'], ['톳', 'seaweed'], ['꼬시래기', 'freshweed'], ['참치캔', 'can'], ['꽁치캔', 'can'], ['골뱅이캔', 'can'], ['연어캔', 'can'], ['고등어캔', 'can']
]);

// ----- 달걀·유제품 -----
var DAIRY_TYPES = {
  egg: { s: '{n}{은} 껍데기째 냉장 3~5주예요. 껍데기째 냉동하면 깨지니, 냉동하려면 풀어서 얼리세요.', st: ['권장하지 않음', '3~5주', '껍데기째 불가 (풀어서 가능)'], src: ['chart'] },
  boiled: { s: '{n}{은} 냉장 1주 안에 드세요. 냉동은 하지 않는 게 좋아요.', st: [ROOM_2H, '1주', '권장하지 않음'], src: ['chart'] },
  white: { s: '{n}{은} 냉장 2~4일, 냉동 12개월까지 보관할 수 있어요.', st: ['두지 않기', '2~4일', '12개월'], src: ['chart'] },
  liquidegg: { s: '{n}{은} 개봉 전 냉장 1주, 개봉 후 3일 안에 드세요.', st: ['두지 않기', '개봉 전 1주', '권장하지 않음'], op: ['두지 않기', '3일', '권장하지 않음'], src: ['chart'] },
  eggdish: { s: '{n}처럼 달걀로 만든 요리는 냉장 3~4일, 냉동 2~3개월이에요.', st: [ROOM_2H, '3~4일', '2~3개월'], src: ['chart'] },
  eggsalad: { s: '{n}{은} 냉장 3~4일 안에 드세요. 냉동하면 맛과 식감이 나빠져요.', st: [ROOM_2H, '3~4일', '권장하지 않음'], src: ['chart'] },
  eggnog: { s: '{n}{은} 냉장 3~5일, 냉동 6개월이에요.', st: ['두지 않기', '3~5일', '6개월'], src: ['chart'] },
  milk: { s: '{n}{은} 냉장 보관하고 포장에 적힌 기한 안에 드세요. 개봉 후에는 가능한 빨리 마시세요.', st: ['두지 않기', '표시 기한까지', '권장하지 않음'], op: ['두지 않기', '가능한 빨리', '권장하지 않음'], src: ['mfds'] },
  uht: { s: '{n}{은} 멸균 제품이라 개봉 전에는 실온에 둘 수 있지만, 개봉 후에는 꼭 냉장하고 빨리 드세요.', st: ['개봉 전 서늘한 곳', '개봉 후 필수', '권장하지 않음'], op: ['두지 않기', '가능한 빨리', '권장하지 않음'], src: ['mfds'], rec: 'room' },
  cream: { s: '{n}{은} 냉장 보관하고, 개봉 후에는 덜어 쓸 때 깨끗한 도구를 쓰고 빨리 드세요.', st: ['두지 않기', '표시 기한까지', '요리용으로만 가능'], op: ['두지 않기', '가능한 빨리', '요리용으로만 가능'], src: ['mfds'] },
  yogurt: { s: '{n}{은} 냉장 보관하고, 개봉 후에는 덜어 먹을 때 깨끗한 숟가락을 쓰세요.', st: ['두지 않기', '표시 기한까지', '권장하지 않음'], op: ['두지 않기', '가능한 빨리', '권장하지 않음'], src: ['mfds'] },
  butter: { s: '{n}{은} 냉장 보관하고, 오래 쓸 양은 나눠서 냉동하면 좋아요.', st: ['권장하지 않음', '표시 기한까지', '가능 (소분해서)'], src: ['mfds'] },
  powder: { s: '{n}{은} 습기를 피해 뚜껑을 꼭 닫아 서늘한 곳에 두세요.', st: ['서늘하고 건조한 곳', '필요 없음', '필요 없음'], src: ['mfds'], rec: 'room' },
  condensed: { s: '{n}{은} 개봉 전에는 실온에, 개봉 후에는 다른 용기에 옮겨 냉장하세요.', st: ['개봉 전 서늘한 곳', '개봉 후 냉장', '권장하지 않음'], op: ['두지 않기', '옮겨 담아 냉장', '권장하지 않음'], src: ['mfds'], rec: 'room' },
  hard: { s: '{n}{은} 단단한 치즈라 랩으로 꼭 싸서 냉장하세요. 작은 곰팡이는 주변을 넉넉히 잘라 내고 먹을 수 있어요.', st: ['두지 않기', '밀봉해서 냉장', '가능 (요리용)'], src: ['mold', 'mfds'], hard: true },
  semi: { s: '{n}{은} 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요.', st: ['두지 않기', '밀봉해서 냉장', '요리용으로 가능'], src: ['mold', 'mfds'], hard: true },
  soft: { s: '{n}{은} 부드러운 치즈라 곰팡이가 보이면 통째로 버려야 해요. 냉장 보관하고 개봉 후 빨리 드세요.', st: ['두지 않기', '밀봉해서 냉장', '권장하지 않음'], op: ['두지 않기', '가능한 빨리', '권장하지 않음'], src: ['mold', 'mfds'] },
  fresh: { s: '{n}{은} 숙성하지 않은 생치즈라 오래가지 않아요. 냉장하고 개봉 후 가능한 빨리 드세요.', st: ['두지 않기', '표시 기한까지', '권장하지 않음'], op: ['두지 않기', '가능한 빨리', '권장하지 않음'], src: ['mold', 'mfds'] },
  blue: { s: '{n}{은} 원래 푸른곰팡이로 만드는 치즈예요. 원래 곰팡이가 아닌 다른 색 곰팡이가 생기면 버리세요.', st: ['두지 않기', '밀봉해서 냉장', '권장하지 않음'], src: ['mold', 'mfds'] }
};
function dairy(id, name, cat, type) {
  var t = DAIRY_TYPES[type];
  var isEgg = /egg|boiled|white|eggdish|eggsalad|eggnog/.test(type);
  var food = {
    id: id, name: name, cat: cat,
    summary: fillName(t.s, name),
    storage: { room: t.st[0], fridge: t.st[1], freezer: t.st[2] },
    recommend: t.rec || 'fridge',
    tips: isEgg
      ? ['냉장고 문 쪽보다 안쪽에 두기 (온도 변화가 적어요)', '깨진 것은 바로 쓰거나 버리기', '날달걀을 만진 손은 바로 씻기']
      : ['냉장고 문 쪽보다 온도가 일정한 안쪽에 두기', '개봉 후에는 공기가 닿지 않게 밀봉하기', '덜어 쓸 때 깨끗한 도구 쓰기'],
    discard: t.hard
      ? ['곰팡이가 2.5cm 넘게 번졌을 때', '시큼하거나 암모니아 냄새가 강할 때', '끈적이고 색이 변했을 때']
      : isEgg
        ? ['깨거나 삶았을 때 역한 냄새가 날 때', '흰자·노른자 색이 이상할 때', '껍데기가 깨진 채 오래 뒀을 때']
        : ['시큼하거나 쓴 냄새가 날 때', '덩어리지거나 분리됐을 때 (원래 그런 제품 제외)', '곰팡이가 보일 때'],
    sources: t.src
  };
  if (t.op) food.opened = { room: t.op[0], fridge: t.op[1], freezer: t.op[2] };
  return food;
}
addGroup('d', dairy, 'dairy', [
  ['메추리알', 'egg'], ['오리알', 'egg'], ['유정란', 'egg'], ['구운 달걀', 'boiled'], ['삶은 달걀', 'boiled'], ['삶은 메추리알', 'boiled'], ['달걀흰자', 'white'], ['달걀노른자', 'white'],
  ['액상 달걀 (전란액)', 'liquidegg'], ['달걀찜', 'eggdish'], ['계란말이', 'eggdish'], ['지단', 'eggdish'], ['스크램블에그', 'eggdish'], ['오믈렛', 'eggdish'], ['프리타타', 'eggdish'], ['에그 샐러드', 'eggsalad'],
  ['에그노그', 'eggnog'], ['저지방 우유', 'milk'], ['무지방 우유', 'milk'], ['락토프리 우유', 'milk'], ['초코우유', 'milk'], ['딸기우유', 'milk'], ['바나나우유', 'milk'], ['커피우유', 'milk'],
  ['산양유', 'milk'], ['멸균우유', 'uht'], ['멸균 두유', 'uht'], ['멸균 크림', 'uht'], ['생크림', 'cream'], ['휘핑크림', 'cream'], ['식물성 휘핑크림', 'cream'], ['사워크림', 'cream'],
  ['크렘프레슈', 'cream'], ['버터밀크', 'cream'], ['하프앤하프', 'cream'], ['커피 크리머 (액상)', 'cream'], ['그릭요거트', 'yogurt'], ['떠먹는 요거트', 'yogurt'], ['마시는 요거트', 'yogurt'], ['요구르트 (작은 병)', 'yogurt'],
  ['케피어', 'yogurt'], ['수제 요거트', 'yogurt'], ['무염버터', 'butter'], ['가염버터', 'butter'], ['발효버터', 'butter'], ['기 버터', 'butter'], ['마가린', 'butter'], ['허니버터 스프레드', 'butter'],
  ['분유', 'powder'], ['전지분유', 'powder'], ['프로틴 파우더 (유청)', 'powder'], ['커피 크리머 (가루)', 'powder'], ['연유', 'condensed'], ['무가당 연유 (에바포레이티드)', 'condensed'], ['체다치즈', 'hard'], ['파르메산 치즈', 'hard'],
  ['그라나 파다노', 'hard'], ['페코리노 로마노', 'hard'], ['만체고', 'hard'], ['아시아고', 'hard'], ['콩테', 'hard'], ['그뤼에르', 'hard'], ['에멘탈', 'hard'], ['미모레트', 'hard'],
  ['고다치즈', 'semi'], ['에담치즈', 'semi'], ['하바티', 'semi'], ['몬테레이 잭', 'semi'], ['콜비잭', 'semi'], ['페퍼잭', 'semi'], ['프로볼로네', 'semi'], ['폰티나', 'semi'],
  ['라클렛 치즈', 'semi'], ['훈제 치즈', 'semi'], ['슬라이스 치즈', 'semi'], ['피자치즈 (슈레드)', 'semi'], ['스트링치즈', 'semi'], ['할루미', 'semi'], ['브리', 'soft'], ['까망베르', 'soft'],
  ['탈레지오', 'soft'], ['에푸아스', 'soft'], ['염소치즈 (셰브르)', 'soft'], ['크림치즈', 'soft'], ['포션 크림치즈', 'soft'], ['고르곤졸라', 'blue'], ['로크포르', 'blue'], ['스틸턴', 'blue'],
  ['생모짜렐라', 'fresh'], ['부라타', 'fresh'], ['보코치니', 'fresh'], ['리코타', 'fresh'], ['코티지치즈', 'fresh'], ['마스카포네', 'fresh'], ['페타치즈', 'fresh'], ['파니르', 'fresh'],
  ['퀘소 프레스코', 'fresh'], ['카테지 치즈 (저지방)', 'fresh'], ['치즈 소스 (병)', 'cream'], ['요거트 드레싱', 'yogurt'], ['밀크티 (병)', 'milk'], ['라떼 (컵 커피)', 'milk'], ['요거트 스무디', 'yogurt'], ['아이스크림 믹스', 'cream'],
  ['연두부 계란찜', 'eggdish']
]);

// ----- 소스 -----
var SAUCE_TYPES = {
  fridge: { s: '{n}{은} 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요.', st: ['서늘한 곳 (개봉 전)', '가능', '필요 없음'], op: ['권장하지 않음', '냉장, 표시 기한 확인', '필요 없음'] },
  mayo: { s: '{n}{은} 마요네즈가 들어간 소스라 개봉 후 냉장하고, 실온에 오래 두지 마세요.', st: ['서늘한 곳 (개봉 전)', '가능', '권장하지 않음 (분리됨)'], op: ['두지 않기', '냉장, 가능한 빨리', '권장하지 않음'] },
  dairy: { s: '{n}{은} 크림이나 치즈가 들어가 상하기 쉬워요. 개봉 후 꼭 냉장하고 빨리 드세요.', st: ['서늘한 곳 (개봉 전, 멸균 제품만)', '가능', '권장하지 않음'], op: ['두지 않기', '냉장, 가능한 빨리', '권장하지 않음'] },
  fresh: { s: '{n}{은} 직접 만들거나 생재료로 만든 소스라 냉장하고 며칠 안에 드세요. 많으면 소분해서 냉동하세요.', st: ['두지 않기', '가능한 빨리', '가능 (소분해서)'] },
  jang: { s: '{n}{은} 장류를 섞어 만든 양념이라 개봉 후 냉장하고, 덜어 쓸 때 깨끗한 숟가락을 쓰세요.', st: ['서늘한 곳 (개봉 전)', '가능', '필요 없음'], op: ['두지 않기', '냉장 보관', '필요 없음'] },
  marinade: { s: '{n}{은} 개봉 후 냉장하세요. 날고기를 재웠던 양념은 다시 쓰지 말고 버리세요.', st: ['서늘한 곳 (개봉 전)', '가능', '필요 없음'], op: ['두지 않기', '냉장 보관', '필요 없음'] },
  oil: { s: '{n}{은} 빛과 열에 약해요. 뚜껑을 꼭 닫아 서늘하고 어두운 곳에 두세요.', st: ['서늘하고 어두운 곳', '가능 (굳을 수 있음)', '필요 없음'], rec: 'room' },
  seedoil: { s: '{n}{은} 산패가 빨라요. 개봉 후에는 냉장 보관하면 오래가요.', st: ['서늘하고 어두운 곳 (개봉 전)', '개봉 후 추천', '필요 없음'], op: ['권장하지 않음', '냉장 추천', '필요 없음'] },
  sweet: { s: '{n}{은} 당분이 많아 개봉 후에도 실온 보관이 가능해요. 뚜껑을 꼭 닫고 물기가 들어가지 않게 하세요.', st: ['서늘한 곳', '굳을 수 있음', '필요 없음'], rec: 'room' },
  jam: { s: '{n}{은} 개봉 전에는 서늘한 곳에, 개봉 후에는 냉장하세요. 곰팡이가 보이면 통째로 버려야 해요.', st: ['서늘한 곳 (개봉 전)', '가능', '필요 없음'], op: ['권장하지 않음', '냉장 보관', '필요 없음'] },
  vinegar: { s: '{n}{은} 산도가 높아 실온 보관해도 돼요. 뚜껑을 꼭 닫아 서늘한 곳에 두세요.', st: ['서늘한 곳', '필요 없음', '필요 없음'], rec: 'room' },
  fish: { s: '{n}{은} 개봉 후 냉장 보관하면 맛과 향이 오래 유지돼요.', st: ['서늘한 곳 (개봉 전)', '가능', '필요 없음'], op: ['서늘한 곳', '냉장 추천', '필요 없음'] }
};
function sauceItem(id, name, cat, type) {
  var t = SAUCE_TYPES[type];
  var food = {
    id: id, name: name, cat: cat,
    summary: fillName(t.s, name),
    storage: { room: t.st[0], fridge: t.st[1], freezer: t.st[2] },
    recommend: t.rec || (t.op ? 'fridge' : 'fridge'),
    tips: ['입구에 묻은 소스를 닦고 뚜껑을 꼭 닫기', '덜어 쓸 때 깨끗하고 마른 숟가락 쓰기', '개봉한 날짜를 뚜껑에 적어 두기'],
    discard: ['곰팡이가 보일 때', '시큼하거나 역한 냄새가 날 때', '부풀거나 거품이 생겼을 때', '기름이 쩐내가 날 때'],
    sources: ['sauce', 'mfds']
  };
  if (t.op) food.opened = { room: t.op[0], fridge: t.op[1], freezer: t.op[2] };
  return food;
}
addGroup('s', sauceItem, 'sauce', [
  ['옐로 머스터드', 'fridge'], ['디종 머스터드', 'fridge'], ['홀그레인 머스터드', 'fridge'], ['허니머스터드', 'mayo'], ['타바스코', 'vinegar'], ['스리라차', 'fridge'], ['바비큐 소스', 'fridge'], ['돈가스 소스', 'fridge'],
  ['우스터 소스', 'fridge'], ['데리야키 소스', 'fridge'], ['스테이크 소스', 'fridge'], ['칠리소스', 'fridge'], ['스위트 칠리소스', 'fridge'], ['타르타르 소스', 'mayo'], ['사우전드 아일랜드', 'mayo'], ['랜치 드레싱', 'mayo'],
  ['시저 드레싱', 'mayo'], ['참깨 드레싱', 'mayo'], ['오리엔탈 드레싱', 'fridge'], ['발사믹 드레싱', 'fridge'], ['유자 드레싱', 'fridge'], ['와사비 마요', 'mayo'], ['스리라차 마요', 'mayo'], ['갈릭 디핑소스', 'mayo'],
  ['토마토 파스타소스', 'fridge'], ['크림 파스타소스', 'dairy'], ['로제 파스타소스', 'dairy'], ['알프레도 소스', 'dairy'], ['바질 페스토', 'fresh'], ['피자 소스', 'fridge'], ['살사 소스', 'fridge'], ['치즈 딥 소스', 'dairy'],
  ['홀랜다이즈 소스', 'fresh'], ['그레이비 소스', 'fresh'], ['베샤멜 소스', 'fresh'], ['치미추리', 'fresh'], ['민트 소스', 'fridge'], ['크랜베리 소스', 'jam'], ['홀스래디시', 'fridge'], ['칵테일 소스', 'fridge'],
  ['해선장', 'jang'], ['두반장', 'jang'], ['춘장', 'jang'], ['첨면장', 'jang'], ['XO소스', 'fridge'], ['라조장', 'jang'], ['마라 소스', 'jang'], ['고추기름', 'oil'],
  ['짜장 소스', 'jang'], ['칠리 오일 (라유)', 'oil'], ['피시소스 (남플라)', 'fish'], ['케찹 마니스', 'fridge'], ['땅콩 소스', 'fridge'], ['사테 소스', 'fridge'], ['그린 커리 페이스트', 'fridge'], ['레드 커리 페이스트', 'fridge'],
  ['똠얌 페이스트', 'fridge'], ['삼발 소스', 'fridge'], ['하리사', 'fridge'], ['와사비 (튜브)', 'fridge'], ['쯔유', 'fridge'], ['폰즈', 'fridge'], ['장어 소스', 'fridge'], ['오코노미야키 소스', 'fridge'],
  ['타코야키 소스', 'fridge'], ['고마다레 (참깨소스)', 'mayo'], ['초고추장', 'jang'], ['양념치킨 소스', 'jang'], ['불고기 양념', 'marinade'], ['갈비 양념', 'marinade'], ['닭갈비 양념', 'marinade'], ['떡볶이 소스', 'jang'],
  ['비빔장', 'jang'], ['비빔냉면 양념장', 'jang'], ['맛간장', 'fridge'], ['멸치액젓', 'fish'], ['까나리액젓', 'fish'], ['굴비 양념장', 'fresh'], ['양념장 (직접 만든 것)', 'fresh'], ['맛술 (미림)', 'vinegar'],
  ['요리술 (청주)', 'vinegar'], ['사과식초', 'vinegar'], ['현미식초', 'vinegar'], ['발사믹 식초', 'vinegar'], ['매실청', 'sweet'], ['유자청', 'jam'], ['레몬청', 'jam'], ['생강청', 'jam'],
  ['꿀', 'sweet'], ['메이플 시럽', 'jam'], ['올리고당', 'sweet'], ['물엿', 'sweet'], ['초콜릿 시럽', 'fridge'], ['카라멜 소스', 'fridge'], ['딸기잼', 'jam'], ['블루베리잼', 'jam'],
  ['사과잼', 'jam'], ['마멀레이드', 'jam'], ['땅콩버터', 'sweet'], ['초코 스프레드', 'sweet'], ['올리브유', 'oil'], ['식용유', 'oil'], ['포도씨유', 'oil'], ['카놀라유', 'oil'],
  ['들기름', 'seedoil'], ['아보카도 오일', 'oil'], ['트러플 오일', 'oil'], ['갈릭 버터 소스', 'dairy']
]);

// ----- 채소·과일 (기간 대신 보관 방법) -----
var PRODUCE_TYPES = {
  leafy: { firm: false, rec: 'fridge', st: ['권장하지 않음', '씻지 않고 채소칸', '데쳐서 가능'], s: '{n}{은} 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요.',
    tips: ['키친타월로 감싸 비닐이나 밀폐 용기에 넣기', '먹기 직전에 씻기', '많으면 데쳐서 물기를 짜고 소분해 냉동하기'] },
  salad: { firm: false, rec: 'fridge', st: ['권장하지 않음', '씻지 않고 채소칸', '권장하지 않음'], s: '{n}{은} 생으로 먹는 잎채소라 냉동하면 흐물흐물해져요. 냉장하고 빨리 드세요.',
    tips: ['물기를 없애고 키친타월로 감싸기', '먹기 직전에 씻기', '시든 잎은 찬물에 잠깐 담그면 살아나요'] },
  herb: { firm: false, rec: 'fridge', st: ['권장하지 않음', '젖은 키친타월에 싸서', '다져서 가능'], s: '{n} 같은 허브는 젖은 키친타월에 싸서 냉장하거나, 줄기를 물컵에 꽂아 두세요.',
    tips: ['줄기를 물컵에 꽂아 두기 (바질은 실온)', '다져서 올리브유와 함께 얼음틀에 얼리기', '먹기 직전에 씻기'] },
  root: { firm: true, rec: 'fridge', st: ['서늘한 곳에서 짧게', '신문지에 싸서 채소칸', '썰어서 데친 뒤 가능'], s: '{n}{은} 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요.',
    tips: ['흙을 털고 씻지 않은 채로 보관하기', '잎이 달렸다면 잘라 내기', '자른 단면은 랩으로 싸기'] },
  cool: { firm: true, rec: 'room', st: ['서늘하고 어두운 곳', '권장하지 않음', '익혀서 가능'], s: '{n}{은} 냉장고보다 서늘하고 어둡고 바람이 통하는 곳이 좋아요.',
    tips: ['신문지나 종이 상자에 담기', '햇빛을 피하기', '서로 눌리지 않게 두기'] },
  fruitveg: { firm: true, rec: 'fridge', st: ['서늘한 곳에서 짧게', '물기 없이 채소칸', '썰어서 가능'], s: '{n}{은} 물기를 닦고 하나씩 싸서 냉장고 채소칸에 두세요.',
    tips: ['하나씩 키친타월이나 랩으로 싸기', '자른 것은 단면을 랩으로 감싸기', '요리용으로 썰어 냉동하기'] },
  soft: { firm: false, rec: 'fridge', st: ['서늘한 곳에서 짧게', '물기 없이 채소칸', '권장하지 않음'], s: '{n}{은} 무르기 쉬워요. 물기를 닦고 냉장해서 빨리 드세요.',
    tips: ['하나씩 키친타월에 싸기', '냉기가 직접 닿지 않게 하기', '무른 것은 바로 골라내기'] },
  bulb: { firm: true, rec: 'room', st: ['바람 잘 통하는 서늘한 곳', '손질한 것만 냉장', '다져서 가능'], s: '{n}{은} 통째로는 바람이 잘 통하는 서늘한 곳에, 손질한 것은 밀폐해서 냉장하세요.',
    tips: ['망이나 종이봉투에 담아 걸어 두기', '손질한 것은 밀폐 용기에 냉장하기', '다져서 소분해 냉동하기'] },
  stalk: { firm: true, rec: 'fridge', st: ['권장하지 않음', '세워서 채소칸', '데쳐서 가능'], s: '{n}{은} 세워서 냉장하면 덜 시들어요.',
    tips: ['밑동을 젖은 키친타월로 감싸기', '가능하면 세워서 보관하기', '데쳐서 소분해 냉동하기'] },
  sprout: { firm: false, rec: 'fridge', st: ['두지 않기', '물에 담가 냉장', '권장하지 않음'], s: '{n}{은} 빨리 상해요. 냉장하고 1~2번 안에 다 드세요.',
    tips: ['물에 담가 냉장하고 물을 자주 갈기', '익혀 먹기', '갈색으로 변하면 버리기'] },
  mushroom: { firm: false, rec: 'fridge', st: ['권장하지 않음', '종이에 싸서', '썰어서 가능'], s: '{n}{은} 물이 닿으면 빨리 물러져요. 씻지 말고 종이에 싸서 냉장하세요.',
    tips: ['비닐보다 종이봉투나 키친타월에 싸기', '요리 직전에 닦거나 살짝 헹구기', '썰어서 냉동해 국이나 볶음에 쓰기'] },
  ripen: { firm: false, rec: 'room', st: ['덜 익은 것은 실온', '익은 것은 냉장', '썰어서 가능'], s: '덜 익은 {n}{은} 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요.',
    tips: ['익을 때까지 실온에 두기', '다 익으면 냉장고에 넣기', '썰어서 냉동하면 스무디용으로 좋아요'] },
  berry: { firm: false, rec: 'fridge', st: ['권장하지 않음', '씻지 않고 냉장', '가능'], s: '{n}{은} 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요.',
    tips: ['곰팡이 핀 알은 바로 골라내기', '키친타월을 깐 용기에 담기', '물기를 말린 뒤 냉동하기'] },
  hardfruit: { firm: true, rec: 'fridge', st: ['서늘한 곳', '하나씩 싸서 냉장', '권장하지 않음'], s: '{n}{은} 하나씩 싸서 냉장하면 오래가요.',
    tips: ['하나씩 신문지나 랩에 싸기', '다른 과일과 떨어뜨려 두기', '자른 것은 밀폐해서 빨리 먹기'] },
  citrus: { firm: true, rec: 'fridge', st: ['서늘한 곳에서 짧게', '밀봉해서 냉장', '즙이나 껍질로 가능'], s: '{n}{은} 밀봉해서 냉장하면 수분이 덜 날아가요.',
    tips: ['지퍼백에 넣어 냉장하기', '무른 것은 바로 골라내기', '즙을 짜서 얼음틀에 얼리기'] },
  dried: { firm: true, rec: 'room', st: ['밀봉해서 서늘한 곳', '오래 둘 때 냉장', '가능'], s: '{n}{은} 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요.',
    tips: ['지퍼백에 넣어 공기 빼기', '습기와 벌레를 막으려면 냉장·냉동하기', '한 번 먹을 양씩 나눠 두기'] },
  frozen: { firm: false, rec: 'freezer', st: ['두지 않기', '녹인 뒤 바로 먹기', '포장 표시 기한까지'], s: '{n}{은} 냉동실에 두고 쓸 만큼만 꺼내세요. 녹인 것은 다시 얼리지 말고 바로 드세요.',
    tips: ['봉지 입구를 집게로 꼭 집어 두기', '냉동실 안쪽에 두기', '스무디나 요거트에 언 채로 쓰기'] },
  cut: { firm: false, rec: 'fridge', st: ['두지 않기', '밀폐해서 냉장', '가능'], s: '자른 {n}{은} 실온에 두지 말고 밀폐해서 냉장하고 빨리 드세요.',
    tips: ['밀폐 용기에 담기', '자른 날 먹기', '남으면 썰어서 냉동하기'] }
};
function produce(id, name, cat, type) {
  var t = PRODUCE_TYPES[type];
  return veg(id, name, cat, {
    firm: t.firm, rec: t.rec, room: t.st[0], fridge: t.st[1], freezer: t.st[2],
    summary: fillName(t.s, name), tips: t.tips
  });
}
addGroup('v', produce, 'vegetable', [
  ['배추', 'leafy'], ['알배기배추', 'leafy'], ['청경채', 'leafy'], ['쑥갓', 'leafy'], ['미나리', 'stalk'], ['부추', 'leafy'], ['쪽파', 'stalk'], ['얼갈이배추', 'leafy'],
  ['열무', 'leafy'], ['케일', 'leafy'], ['근대', 'leafy'], ['아욱', 'leafy'], ['비름나물', 'leafy'], ['취나물', 'leafy'], ['곰취', 'leafy'], ['냉이', 'leafy'],
  ['달래', 'leafy'], ['쑥', 'leafy'], ['돌나물', 'salad'], ['참나물', 'leafy'], ['고사리 (생)', 'leafy'], ['고구마순', 'stalk'], ['시래기', 'leafy'], ['우거지', 'leafy'],
  ['양상추', 'salad'], ['로메인', 'salad'], ['적상추', 'salad'], ['치커리', 'salad'], ['루꼴라', 'salad'], ['비타민 (다채)', 'salad'], ['어린잎채소', 'salad'], ['적양배추', 'root'],
  ['방울양배추', 'root'], ['콜리플라워', 'root'], ['콜라비', 'root'], ['비트', 'root'], ['연근', 'root'], ['우엉', 'root'], ['도라지', 'root'], ['더덕', 'root'],
  ['생강', 'root'], ['마', 'root'], ['순무', 'root'], ['알타리무', 'root'], ['래디시', 'root'], ['파스닙', 'root'], ['돼지감자', 'root'], ['토란', 'cool'],
  ['단호박', 'cool'], ['늙은호박', 'cool'], ['쥬키니', 'fruitveg'], ['가지', 'soft'], ['청양고추', 'fruitveg'], ['풋고추', 'fruitveg'], ['꽈리고추', 'fruitveg'], ['오이고추', 'fruitveg'],
  ['피망', 'fruitveg'], ['방울토마토', 'soft'], ['대추토마토', 'soft'], ['옥수수', 'fruitveg'], ['완두콩 (생)', 'fruitveg'], ['풋콩 (에다마메)', 'fruitveg'], ['강낭콩 (생)', 'fruitveg'], ['껍질콩 (그린빈)', 'fruitveg'],
  ['아스파라거스', 'stalk'], ['셀러리', 'stalk'], ['대파 (손질)', 'stalk'], ['쪽파 (손질)', 'stalk'], ['리크', 'stalk'], ['죽순 (생)', 'root'], ['통마늘', 'bulb'], ['마늘종', 'stalk'],
  ['적양파', 'bulb'], ['샬롯', 'bulb'], ['햇양파', 'bulb'], ['자색 고구마', 'cool'], ['알감자', 'cool'], ['콩나물', 'sprout'], ['숙주', 'sprout'], ['새싹채소', 'sprout'],
  ['표고버섯', 'mushroom'], ['느타리버섯', 'mushroom'], ['새송이버섯', 'mushroom'], ['팽이버섯', 'mushroom'], ['양송이버섯', 'mushroom'], ['목이버섯 (생)', 'mushroom'], ['만가닥버섯', 'mushroom'], ['송이버섯', 'mushroom'],
  ['능이버섯', 'mushroom'], ['말린 표고버섯', 'dried'], ['무말랭이', 'dried'], ['말린 고사리', 'dried'], ['말린 나물 (묵나물)', 'dried'], ['바질', 'herb'], ['고수', 'herb'], ['파슬리', 'herb'],
  ['로즈마리', 'herb'], ['타임', 'herb'], ['민트', 'herb'], ['딜', 'herb'], ['레몬그라스', 'herb'], ['오크라', 'soft'], ['여주', 'fruitveg'], ['아티초크', 'stalk'],
  ['자른 양배추', 'cut'], ['자른 단호박', 'cut'], ['손질한 채소 믹스', 'cut'], ['샐러드 팩', 'salad']
]);
addGroup('fr', produce, 'fruit', [
  ['청사과', 'hardfruit'], ['아오리 사과', 'hardfruit'], ['신고배', 'hardfruit'], ['서양배', 'ripen'], ['단감', 'hardfruit'], ['홍시', 'ripen'], ['곶감', 'dried'], ['대봉감', 'ripen'],
  ['한라봉', 'citrus'], ['천혜향', 'citrus'], ['레드향', 'citrus'], ['황금향', 'citrus'], ['오렌지', 'citrus'], ['자몽', 'citrus'], ['라임', 'citrus'], ['유자', 'citrus'],
  ['금귤 (낑깡)', 'citrus'], ['청귤', 'citrus'], ['샤인머스캣', 'berry'], ['거봉', 'berry'], ['캠벨포도', 'berry'], ['청포도', 'berry'], ['체리', 'berry'], ['라즈베리', 'berry'],
  ['블랙베리', 'berry'], ['크랜베리', 'berry'], ['오디', 'berry'], ['아로니아', 'berry'], ['구스베리', 'berry'], ['산딸기', 'berry'], ['방울토마토 (과일용)', 'soft'], ['복분자', 'berry'],
  ['백도', 'ripen'], ['황도', 'ripen'], ['천도복숭아', 'ripen'], ['자두', 'ripen'], ['살구', 'ripen'], ['매실', 'hardfruit'], ['앵두', 'berry'], ['대추 (생)', 'hardfruit'],
  ['석류', 'hardfruit'], ['무화과', 'soft'], ['참외', 'hardfruit'], ['멜론', 'ripen'], ['머스크멜론', 'ripen'], ['애플망고', 'ripen'], ['파파야', 'ripen'], ['패션프루트', 'ripen'],
  ['리치', 'berry'], ['용과', 'soft'], ['망고스틴', 'soft'], ['람부탄', 'berry'], ['두리안', 'ripen'], ['구아바', 'ripen'], ['스타프루트', 'soft'], ['코코넛', 'cool'],
  ['골드키위', 'ripen'], ['레드키위', 'ripen'], ['다래 (참다래)', 'ripen'], ['바나나 (덜 익은 것)', 'cool'], ['몽키바나나', 'ripen'], ['플랜틴', 'ripen'], ['체리모야', 'ripen'], ['페이조아', 'ripen'],
  ['모과', 'hardfruit'], ['유자 (청 만들기용)', 'citrus'], ['오미자 (생)', 'berry'], ['산수유', 'dried'], ['건포도', 'dried'], ['건자두 (푸룬)', 'dried'], ['건망고', 'dried'], ['건무화과', 'dried'],
  ['대추 (말린 것)', 'dried'], ['건크랜베리', 'dried'], ['건살구', 'dried'], ['건블루베리', 'dried'], ['바나나칩', 'dried'], ['코코넛칩', 'dried'], ['말린 사과칩', 'dried'], ['자른 파인애플', 'cut'],
  ['자른 멜론', 'cut'], ['자른 참외', 'cut'], ['깎은 사과', 'cut'], ['깎은 배', 'cut'], ['자른 망고', 'cut'], ['과일 컵 (생과일)', 'cut'], ['냉동 과일 믹스', 'frozen'], ['냉동 블루베리', 'frozen'],
  ['냉동 딸기', 'frozen'], ['냉동 망고', 'frozen'], ['애플수박', 'hardfruit'], ['흑수박', 'hardfruit'], ['아보카도 (익은 것)', 'soft'], ['레몬 슬라이스', 'cut'], ['귤 (하우스)', 'citrus'], ['청견', 'citrus'],
  ['비파', 'soft'], ['포멜로', 'citrus'], ['키위베리', 'berry'], ['블랙커런트', 'berry'], ['하귤', 'citrus']
]);

// ----- 중식 추가 -----
function cnDish(id, name, cat, type) {
  var maker = { cooked: cooked, fried: fried, noodle: noodle, soup: soup, rice: riceDish, baked: baked }[type];
  return maker(id, name, cat);
}
addGroup('cn', cnDish, 'chinese', [
  ['짜장면', 'noodle'], ['쟁반짜장', 'noodle'], ['삼선짜장', 'noodle'], ['유니짜장', 'noodle'], ['사천짜장', 'noodle'], ['삼선짬뽕', 'noodle'], ['굴짬뽕', 'noodle'], ['백짬뽕', 'noodle'],
  ['차돌짬뽕', 'noodle'], ['기스면', 'noodle'], ['중국냉면', 'noodle'], ['우육면', 'noodle'], ['탄탄면', 'noodle'], ['도삭면', 'noodle'], ['뱡뱡면', 'noodle'], ['량피', 'noodle'],
  ['초우면 (볶음면)', 'noodle'], ['마라 비빔면', 'noodle'], ['짬뽕밥', 'rice'], ['마파두부밥', 'rice'], ['잡탕밥', 'rice'], ['고추잡채밥', 'rice'], ['유산슬밥', 'rice'], ['송이덮밥', 'rice'],
  ['새우볶음밥', 'rice'], ['게살볶음밥', 'rice'], ['XO볶음밥', 'rice'], ['양주볶음밥', 'rice'], ['칠리새우', 'fried'], ['멘보샤', 'fried'], ['깐풍새우', 'fried'], ['깐풍육', 'fried'],
  ['탕수기', 'fried'], ['찹쌀탕수육', 'fried'], ['군만두 (중식)', 'fried'], ['튀김만두', 'fried'], ['꽃빵 튀김', 'fried'], ['빠스 (맛탕)', 'fried'], ['짜춘권', 'fried'], ['오향장육', 'cooked'],
  ['궁보계정', 'cooked'], ['어향가지', 'cooked'], ['어향육슬', 'cooked'], ['회과육', 'cooked'], ['경장육슬', 'cooked'], ['부추잡채', 'cooked'], ['가지볶음 (중식)', 'cooked'], ['청경채볶음', 'cooked'],
  ['마늘종볶음 (중식)', 'cooked'], ['해파리냉채', 'cooked'], ['오징어 냉채', 'cooked'], ['전가복', 'cooked'], ['해삼주스', 'cooked'], ['류산슬', 'cooked'], ['라조육', 'cooked'], ['마라롱샤', 'cooked'],
  ['북경오리', 'cooked'], ['깐소육', 'cooked'], ['물만두', 'cooked'], ['찐만두 (중식)', 'cooked'], ['교자', 'cooked'], ['하가우 (새우딤섬)', 'cooked'], ['샤오마이', 'cooked'],
  ['차슈바오', 'cooked'], ['꽃빵', 'baked'], ['월병', 'baked'], ['공갈빵', 'baked'], ['산라탕', 'soup'], ['계란탕', 'soup'], ['옥수수 스프 (중식)', 'soup'], ['완탕', 'soup'],
  ['훈툰', 'soup'], ['마라탕 국물', 'soup'], ['양고기 탕', 'soup'], ['우육탕', 'soup'], ['중식 누룽지탕', 'soup']
]);

// ============================================================
// 2026 유행 디저트·카페 빵 (2026년 12월 추가)
// 판매처 안내와 떡·빵·생크림 디저트의 일반 보관 원칙을 따랐어요.
// ============================================================
FOODS.push(
  {
    id: 'dubai-chewy-cookie', name: '두바이 쫀득쿠키 (두쫀쿠)', cat: 'dessert',
    summary: '두쫀쿠는 마시멜로 반죽과 피스타치오 크림이 들어가 따뜻한 곳에 두면 녹아 흘러요. 하나씩 랩에 싸서 냉장 3~4일, 오래 두려면 냉동하세요.',
    storage: { room: '서늘한 곳에서 당일', fridge: '3~4일', freezer: '2~3주' },
    recommend: 'fridge',
    tips: ['하나씩 랩으로 싸서 밀폐 용기에 넣기 (냄새가 잘 배요)', '냉장한 건 먹기 10~20분 전에 꺼내 두면 쫀득함이 살아나요', '냉동한 건 냉장실에서 천천히 녹이기'],
    discard: ['피스타치오 크림에서 기름 쩐내나 시큼한 냄새가 날 때', '곰팡이가 보일 때', '녹았다 굳기를 반복해 물기가 생기고 끈적일 때'],
    sources: ['mold', 'mfds']
  },
  {
    id: 'fruit-chapssaltteok', name: '과일 찹쌀떡 (생과일 모찌)', cat: 'dessert',
    summary: '딸기·귤·샤인머스캣 같은 생과일이 통째로 든 찹쌀떡은 과일즙이 떡으로 배어 나와 금방 상해요. 냉장 보관하고 산 날 바로 드세요.',
    storage: { room: '2시간 이내', fridge: '당일 섭취 권장', freezer: '권장하지 않음 (과일이 물러짐)' },
    recommend: 'fridge',
    tips: ['한정선 같은 생과일 찹쌀떡 가게도 대부분 당일 섭취를 권해요', '냉장하면 떡이 조금 굳으니 먹기 15분 전에 꺼내 두기', '요거트·크림이 든 제품은 포장지의 냉동 안내를 따르기'],
    discard: ['과일에서 물이 흘러 떡이 질척해졌을 때', '시큼하거나 술 냄새가 날 때', '곰팡이가 보이거나 과일이 갈색으로 물렀을 때'],
    sources: ['mold', 'mfds']
  },
  {
    id: 'butter-tteok', name: '버터떡', cat: 'dessert',
    summary: '버터떡은 찹쌀 반죽에 버터를 넣어 구운 떡이라 냉장하면 금방 딱딱해져요. 당일이나 다음 날까지는 밀봉해 실온에 두고, 더 오래 둘 건 냉동하세요.',
    storage: { room: '밀봉해서 1~2일 (더운 날은 당일)', fridge: '딱딱해짐', freezer: '가능 (하나씩 싸서)' },
    recommend: 'room',
    tips: ['식은 버터떡은 에어프라이어 170℃에 3분 데우면 겉이 다시 바삭해져요', '냉동한 건 실온에서 녹인 뒤 에어프라이어로 5분 데우기', '여름철에는 실온에 두지 말고 바로 냉동하기'],
    discard: ['곰팡이가 보일 때', '버터에서 쩐내가 날 때', '겉이 끈적이고 시큼한 냄새가 날 때'],
    sources: ['mold']
  },
  creamDessert('meringue-roll', '머랭롤', 'dessert', {
    summary: '머랭롤은 구운 머랭에 생크림을 말아 만들어 냉장 보관이 필수예요. 머랭이 습기를 먹어 금방 눅눅해지니 1~2일 안에 드세요.',
    storage: { room: '두지 않기', fridge: '1~2일', freezer: '권장하지 않음' },
    tips: ['사 오면 바로 냉장고에 넣기', '랩으로 단면을 감싸 크림이 마르지 않게 하기', '먹을 만큼만 잘라 꺼내기 (머랭은 습기에 약해요)']
  }),
  creamDessert('roll-cake', '롤케이크', 'dessert'),
  {
    id: 'crepe', name: '크레페', cat: 'dessert',
    summary: '생크림·과일을 넣은 크레페는 냉장 보관하고 2~3일 안에 드세요. 속을 넣지 않은 크레페 피만 남았다면 한 장씩 종이를 끼워 냉동할 수 있어요.',
    storage: { room: ROOM_2H, fridge: '2~3일', freezer: '피만 가능 (한 장씩 종이 끼워서)' },
    recommend: 'fridge',
    tips: ['크림이 든 크레페는 사 오면 바로 냉장하기', '크레페 피는 식힌 뒤 종이호일을 사이사이 끼워 겹쳐 두기', '냉동한 피는 냉장실에서 녹여 약불 팬에 살짝 데우기'],
    discard: ['크림이 시큼하거나 물이 생겼을 때', '곰팡이가 보일 때', '실온에 2시간 넘게 뒀을 때'],
    sources: ['chart', 'mold']
  },
  {
    id: 'pizza-seolgi', name: '피자설기', cat: 'dessert',
    summary: '피자설기는 쌀떡 사이에 치즈와 햄 같은 피자 속을 넣은 떡이에요. 냉장하면 떡이 굳으니 당일 먹을 것만 두고, 나머지는 하나씩 싸서 냉동하세요.',
    storage: { room: '당일 (2시간 넘기지 않기)', fridge: '딱딱해짐', freezer: '가능 (하나씩 싸서)' },
    recommend: 'freezer',
    tips: ['치즈와 햄이 들어가 실온에 오래 두면 안 돼요', '냉동한 건 전자레인지에 1분~1분 30초 데우면 치즈가 다시 녹아요', '데울 때 물을 조금 뿌리면 떡이 덜 말라요'],
    discard: ['곰팡이가 보일 때', '치즈나 햄에서 시큼한 냄새가 날 때', '실온에 반나절 넘게 뒀을 때'],
    sources: ['mold', 'leftovers']
  },
  {
    id: 'mochi', name: '모찌 (찹쌀 모찌)', cat: 'dessert',
    summary: '팥앙금·크림이 든 모찌는 냉장하면 떡이 굳어요. 당일 먹을 것만 서늘한 곳에 두고, 나머지는 하나씩 싸서 냉동하세요. 크림 모찌는 처음부터 냉동 제품이 많아요.',
    storage: { room: '당일 (크림 든 건 두지 않기)', fridge: '딱딱해짐', freezer: '가능 (하나씩 싸서)' },
    recommend: 'freezer',
    tips: ['포장지에 냉동 보관이라고 적힌 제품은 바로 냉동실에 넣기', '냉동 모찌는 실온에서 20~30분 녹이면 말랑해져요', '서로 붙지 않게 낱개 포장한 채로 얼리기'],
    discard: ['곰팡이가 보일 때', '크림이 시큼하거나 물이 생겼을 때', '녹았다 다시 얼어 표면이 질척해졌을 때'],
    sources: ['mold', 'mfds']
  },
  {
    id: 'dubai-chocolate', name: '두바이 초콜릿', cat: 'dessert',
    summary: '두바이 초콜릿은 피스타치오 크림과 바삭한 카다이프가 든 초콜릿이에요. 초콜릿이 녹지 않게 밀폐해서 냉장하고, 카다이프가 눅눅해지기 전에 빨리 드세요.',
    storage: { room: '서늘한 곳 (18℃ 이하)에서 짧게', fridge: '밀폐해서 (빨리 먹기)', freezer: '가능 (바삭함이 줄어요)' },
    recommend: 'fridge',
    tips: ['냄새가 배지 않게 밀폐 용기나 지퍼백에 넣기', '냉장한 건 먹기 10분 전에 꺼내야 크림이 부드러워요', '표면이 하얗게 변하는 건 온도 변화 때문이라 맛만 조금 떨어져요'],
    discard: ['피스타치오 크림에서 쩐내가 날 때', '곰팡이가 보일 때', '포장 표시 기한이 지났을 때'],
    sources: ['mfds']
  },
  {
    id: 'tanghulu', name: '탕후루', cat: 'dessert',
    summary: '탕후루는 과일에 설탕 시럽을 입혀 굳힌 간식이라 시간이 지나면 설탕이 녹아 끈적해져요. 산 자리에서 바로 먹는 게 가장 좋아요.',
    storage: { room: '바로 먹기 (설탕이 녹아요)', fridge: '권장하지 않음 (끈적해져요)', freezer: '가능 (얼려서 먹기)' },
    recommend: 'room',
    tips: ['남았다면 하나씩 떼어 냉동해 아이스 간식처럼 먹기', '꼬치와 종이컵은 일반 쓰레기로 버리기', '설탕 코팅이 딱딱해 이가 약한 아이는 조심하기'],
    discard: ['과일에서 물이 나와 설탕이 다 녹았을 때', '과일이 물러지고 시큼한 냄새가 날 때', '곰팡이가 보일 때'],
    sources: ['mold']
  },
  {
    id: 'yogurt-ice-cream', name: '요거트 아이스크림 (요아정)', cat: 'dessert',
    summary: '요거트 아이스크림은 녹으면 다시 얼려도 식감이 망가져요. 배달 오면 바로 먹고, 남은 건 생과일·꿀 토핑을 덜어 내고 아이스크림만 냉동하세요.',
    storage: { room: '두지 않기', fridge: '두지 않기', freezer: '토핑 빼고 가능' },
    recommend: 'freezer',
    tips: ['배달 받으면 먹을 만큼 덜고 나머지는 바로 냉동실에', '생과일·벌집꿀·그래놀라 토핑은 따로 담아 냉장하고 빨리 먹기', '냉동실 문 쪽보다 안쪽에 두기'],
    discard: ['녹았다가 다시 얼어 얼음 결정이 많이 생겼을 때', '시큼한 냄새가 평소보다 강할 때', '과일 토핑이 물러지고 물이 생겼을 때'],
    sources: ['mfds']
  }
);
FOODS.push.apply(FOODS, many(baked, 'dessert', [
  ['salt-bread', '소금빵'], ['croffle', '크로플'], ['financier', '휘낭시에'], ['scone', '스콘'], ['madeleine', '마들렌']
]));
FOODS.push(produce('bomdong', '봄동', 'vegetable', 'leafy'));
FOODS.push(riceDish('bomdong-bibimbap', '봄동비빔밥', 'korean'));

// ============================================================
// 겨울 간식·제철 음식 (2026년 12월 추가)
// 길거리 간식, 동지 팥죽, 겨울 제철 해산물, 따뜻한 음료를 모았어요.
// ============================================================
FOODS.push(
  {
    id: 'roasted-chestnut', name: '군밤', cat: 'korean',
    summary: '군밤은 껍질째 두면 금방 마르고 딱딱해져요. 당일에 다 못 먹으면 껍질을 까서 밀폐 용기에 담아 냉장 3~4일, 오래 두려면 냉동하세요.',
    storage: { room: '당일 (껍질째, 서늘한 곳)', fridge: '3~4일', freezer: '3개월' },
    recommend: 'fridge',
    tips: ['식으면 껍질이 잘 안 벗겨지니 따뜻할 때 까 두기', '깐 군밤은 지퍼백에 공기를 빼고 담아 냉장·냉동하기', '냉동한 군밤은 전자레인지에 30초~1분 데우면 다시 포슬포슬해요'],
    discard: ['곰팡이가 보이거나 속이 검게 변했을 때', '시큼하거나 쉰 냄새가 날 때', '속살이 물러지고 끈적일 때'],
    sources: ['mold', 'chart']
  },
  {
    id: 'roasted-sweet-potato', name: '군고구마', cat: 'korean',
    summary: '군고구마는 익힌 채소라 실온에 2시간 넘게 두지 말고 식으면 냉장하세요. 냉장 3~4일, 껍질을 벗겨 냉동하면 2~3개월 둘 수 있어요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '2~3개월' },
    recommend: 'fridge',
    tips: ['한 개씩 랩이나 지퍼백에 싸서 냉장하기', '냉동할 땐 껍질을 벗겨 한입 크기로 잘라 얼리면 간식으로 꺼내 먹기 좋아요', '에어프라이어 180℃에 5~8분 데우면 다시 달콤하고 촉촉해요'],
    discard: ['곰팡이가 보이거나 진물이 날 때', '시큼한 냄새가 날 때', '냉장 4일이 지났을 때'],
    sources: ['leftovers', 'chart']
  },
  {
    id: 'chestnut', name: '생밤', cat: 'fruit',
    summary: '생밤은 실온에 두면 금방 마르고 벌레가 생겨요. 껍질째 구멍 뚫린 비닐에 담아 냉장하면 1~2개월, 껍질을 까서 냉동하면 6개월까지 둘 수 있어요.',
    storage: { room: '서늘한 곳에서 2~3일', fridge: '1~2개월 (껍질째)', freezer: '6개월 (깐 밤)' },
    recommend: 'fridge',
    tips: ['사 오면 물에 담가 떠오르는 밤(속이 빈 것)을 골라내기', '물기를 닦고 신문지에 싸서 비닐에 넣어 김치냉장고나 냉장고 채소칸에 두기', '깐 밤은 갈변하지 않게 물에 잠깐 담갔다가 물기를 빼고 냉동하기'],
    discard: ['껍질에 구멍이 있고 속에 벌레가 있을 때', '속살에 곰팡이가 피거나 검게 변했을 때', '쉰 냄새가 나고 물렁할 때'],
    sources: ['mold', 'mfds']
  },
  {
    id: 'ginkgo-nut', name: '은행', cat: 'fruit',
    summary: '은행은 겉껍질을 벗긴 상태로 서늘한 곳이나 냉장고에 두고, 깐 은행은 냉동하세요. 날로 먹지 말고 꼭 익혀서 조금씩만 드세요.',
    storage: { room: '서늘한 곳에서 1~2주 (단단한 껍질째)', fridge: '1~2개월 (껍질째)', freezer: '6개월 (깐 은행)' },
    recommend: 'fridge',
    tips: ['단단한 껍질째 종이봉투에 담아 냉장하기', '속껍질까지 벗긴 은행은 지퍼백에 담아 냉동하기', '은행에는 중독을 일으킬 수 있는 성분이 있어요. 익혀 먹고 어른도 하루 10알 안쪽, 아이는 더 적게 먹이기'],
    discard: ['곰팡이가 보이거나 속살이 검게 변했을 때', '쩐내나 쉰 냄새가 날 때', '속살이 물러지고 끈적일 때'],
    sources: ['mfds', 'mold']
  },
  {
    id: 'goguma-mallaengi', name: '고구마 말랭이', cat: 'korean',
    summary: '고구마 말랭이는 수분이 남아 있어 실온에 오래 두면 곰팡이가 생길 수 있어요. 밀봉해서 냉장하면 1~2개월, 냉동하면 6개월까지 괜찮아요.',
    storage: { room: '밀봉해서 서늘한 곳 1~2주', fridge: '1~2개월', freezer: '6개월' },
    recommend: 'fridge',
    tips: ['지퍼백에 공기를 빼고 담아 밀봉하기', '한 번 먹을 만큼씩 나눠 냉동하기', '냉동한 건 실온에 10분 두면 쫀득하게 녹아요'],
    discard: ['하얗거나 푸른 곰팡이가 보일 때 (하얀 설탕 가루와 헷갈리면 냄새로 확인)', '시큼하거나 술 냄새가 날 때', '끈적이고 물기가 생겼을 때'],
    sources: ['mold']
  },
  {
    id: 'bonibam', name: '밤조림 (보늬밤)', cat: 'korean',
    summary: '보늬밤 같은 밤조림은 설탕 시럽에 잠기게 소독한 병에 담아 냉장하면 2~3주 먹을 수 있어요. 오래 둘 건 소분해서 냉동하세요.',
    storage: { room: '두지 않기', fridge: '2~3주 (시럽에 잠기게)', freezer: '3개월' },
    recommend: 'fridge',
    tips: ['끓는 물로 소독하고 말린 유리병에 담기', '밤이 시럽 밖으로 나오지 않게 시럽을 넉넉히 붓기', '덜어 먹을 땐 깨끗하고 마른 숟가락 쓰기'],
    discard: ['시럽 위에 곰팡이가 떴을 때', '시럽이 탁해지고 거품이 생기거나 시큼한 냄새가 날 때', '뚜껑이 부풀었을 때'],
    sources: ['mold', 'mfds']
  },
  baked('gyeranppang', '계란빵', 'dessert', {
    summary: '계란빵은 반죽 위에 달걀이 통째로 올라가 있어 실온에 오래 두면 안 돼요. 2시간 안에 냉장해서 2~3일, 더 오래 둘 건 냉동하세요.',
    storage: { room: ROOM_2H, fridge: '2~3일', freezer: '1개월' },
    recommend: 'fridge',
    tips: ['식으면 하나씩 랩에 싸서 냉장하기', '전자레인지에 20~30초 데운 뒤 에어프라이어 160℃에 2분 더 구우면 겉이 살아나요', '냉동한 건 냉장실에서 녹인 뒤 데우기'],
    discard: ['달걀에서 비린내나 시큼한 냄새가 날 때', '곰팡이가 보일 때', '실온에 2시간 넘게 둔 경우'],
    sources: ['chart', 'leftovers', 'mold']
  }),
  baked('gukhwappang', '국화빵', 'dessert', {
    summary: '국화빵은 팥소가 든 풀빵이라 당일에 먹는 게 가장 맛있어요. 남으면 밀봉해서 냉장 2~3일, 오래 둘 건 냉동하세요.',
    storage: { room: '당일', fridge: '2~3일', freezer: '1개월' },
    recommend: 'fridge',
    tips: ['종이봉투째 두지 말고 지퍼백에 옮겨 담기', '에어프라이어 170℃에 3~4분 데우면 겉이 다시 바삭해요', '냉동한 건 언 채로 에어프라이어 160℃에 6~7분 데우기'],
    discard: ['곰팡이가 보일 때', '팥소에서 시큼한 냄새가 날 때', '겉이 끈적이고 물기가 생겼을 때']
  }),
  baked('hoppang', '호빵', 'dessert', {
    summary: '마트 호빵은 포장에 적힌 보관 방법과 소비기한을 따르세요. 찐 호빵이 남으면 식혀서 하나씩 싸 냉장 2~3일, 냉동 1개월이에요.',
    storage: { room: '포장 표시 따르기 (찐 것은 당일)', fridge: '2~3일', freezer: '1개월' },
    recommend: 'fridge',
    tips: ['찐 호빵은 하나씩 랩에 싸서 마르지 않게 보관하기', '데울 땐 물을 살짝 뿌리고 랩을 씌워 전자레인지에 30~40초', '냉동한 건 찜기에 10분 쪄야 속까지 따뜻해요'],
    discard: ['곰팡이가 보일 때', '속에서 시큼하거나 쉰 냄새가 날 때', '반죽이 끈적이고 물러졌을 때']
  }),
  baked('jjinppang', '찐빵', 'dessert', {
    summary: '찐빵은 식으면 금방 딱딱해지고 팥소가 쉬기 쉬워요. 당일에 못 먹으면 하나씩 싸서 냉장 2~3일, 오래 둘 건 냉동하세요.',
    storage: { room: '당일', fridge: '2~3일', freezer: '1개월' },
    recommend: 'freezer',
    tips: ['완전히 식힌 뒤 하나씩 랩에 싸서 지퍼백에 담기', '냉동한 찐빵은 녹이지 말고 바로 찜기에 10~12분 찌기', '전자레인지로 데울 땐 물을 뿌리고 랩을 씌워 30~40초'],
    discard: ['곰팡이가 보일 때', '팥소에서 시큼하거나 술 냄새가 날 때', '겉이 끈적이고 물러졌을 때']
  }),
  baked('hodu-gwaja', '호두과자', 'dessert', {
    summary: '호두과자는 밀봉해서 실온 1~2일, 냉장 3~4일 먹을 수 있어요. 선물로 받아 많이 남으면 냉동하세요.',
    storage: { room: '밀봉해서 1~2일', fridge: '3~4일', freezer: '1개월' },
    recommend: 'room',
    tips: ['상자째 두지 말고 지퍼백이나 밀폐 용기에 옮겨 담기', '냉장한 건 전자레인지에 10초 데우면 부드러워져요', '냉동한 건 실온에서 녹인 뒤 에어프라이어 160℃에 2분 데우기'],
    discard: ['곰팡이가 보일 때', '호두에서 기름 쩐내가 날 때', '팥소에서 시큼한 냄새가 날 때']
  }),
  baked('ssiat-hotteok', '씨앗호떡', 'dessert', {
    summary: '씨앗호떡은 식으면 금방 눅눅해지고 견과류에서 쩐내가 날 수 있어요. 당일에 먹고, 남으면 하나씩 싸서 냉장 2~3일, 냉동 1개월이에요.',
    storage: { room: '당일', fridge: '2~3일', freezer: '1개월' },
    recommend: 'fridge',
    tips: ['식으면 하나씩 랩에 싸서 보관하기', '팬에 기름 없이 앞뒤로 2분씩 데우면 바삭해져요', '설탕 꿀이 뜨거우니 데운 뒤 잠깐 식혀 먹기'],
    discard: ['곰팡이가 보일 때', '견과류에서 기름 쩐내가 날 때', '반죽이 끈적이고 시큼한 냄새가 날 때']
  }),
  baked('stollen', '슈톨렌', 'dessert', {
    summary: '슈톨렌은 버터와 슈거 파우더로 겉을 감싸 오래 두고 먹는 빵이에요. 랩으로 단단히 싸서 서늘한 실온에 두면 2~3주, 냉동하면 2~3개월 괜찮아요.',
    storage: { room: '랩에 싸서 서늘한 곳 2~3주', fridge: '마르기 쉬움', freezer: '2~3개월' },
    recommend: 'room',
    tips: ['자른 면이 마르지 않게 가운데를 잘라 먹고 양쪽을 붙여 랩으로 감싸기', '난방이 닿지 않는 서늘한 곳에 두기', '한 조각씩 랩에 싸서 냉동하면 한 달 넘게 즐길 수 있어요'],
    discard: ['곰팡이가 보일 때', '버터에서 쩐내가 날 때', '말린 과일이 끈적이고 시큼한 냄새가 날 때']
  }),
  baked('panettone', '파네토네', 'dessert', {
    summary: '파네토네는 뜯지 않았다면 포장에 적힌 날짜까지 실온에 두세요. 뜯은 뒤에는 봉투를 꼭 묶어 실온 5~7일, 오래 둘 건 잘라서 냉동하세요.',
    storage: { room: '뜯은 뒤 밀봉해서 5~7일', fridge: '마르기 쉬움', freezer: '1~2개월' },
    recommend: 'room',
    tips: ['원래 비닐봉투에 다시 넣어 입구를 단단히 묶기', '마른 조각은 프렌치토스트로 만들어 먹기', '한 조각씩 랩에 싸서 냉동하고 실온에서 녹이기'],
    discard: ['곰팡이가 보일 때', '시큼하거나 쩐내가 날 때', '빵이 끈적이고 물기가 생겼을 때']
  }),
  fried('goguma-mattang', '고구마 맛탕', 'korean', {
    summary: '고구마 맛탕은 시럽이 굳으면 딱딱해져서 당일에 먹는 게 가장 맛있어요. 남으면 냉장 2~3일, 냉동 1개월이에요.',
    storage: { room: ROOM_2H, fridge: '2~3일', freezer: '1개월' },
    tips: ['시럽끼리 붙지 않게 유산지를 깔고 한 겹으로 담기', '에어프라이어 170℃에 3~4분 데우면 시럽이 다시 녹아요', '냉동한 건 실온에서 10분 녹인 뒤 데우기']
  }),
  soup('patjuk', '팥죽 (동지 팥죽)', 'korean', {
    summary: '팥죽은 전분이 많아 실온에서 빨리 쉬어요. 2시간 안에 식혀 냉장 2~3일, 오래 둘 건 소분해서 냉동 1개월이에요.',
    storage: { room: ROOM_2H, fridge: '2~3일', freezer: '1개월' },
    tips: ['큰 냄비째 두지 말고 작은 용기에 나눠 빨리 식히기', '데울 땐 물을 조금 넣고 약불에서 저어 가며 끓이기 (바닥이 잘 눌어요)', '새알심은 따로 꺼내 두면 덜 퍼져요'],
    discard: ['시큼한 냄새가 나거나 거품이 생겼을 때', '표면에 곰팡이가 보일 때', '냉장 3일이 지났을 때']
  }),
  soup('danpatjuk', '단팥죽', 'korean', {
    summary: '단팥죽은 설탕이 들어가도 실온에서 금방 쉬어요. 식으면 바로 냉장해서 2~3일, 오래 둘 건 냉동하세요.',
    storage: { room: ROOM_2H, fridge: '2~3일', freezer: '1개월' },
    tips: ['한 그릇씩 나눠 담아 냉장하기', '데울 때 물을 조금 넣고 약불에서 저어 가며 데우기', '떡은 따로 보관했다가 먹기 직전에 넣기'],
    discard: ['시큼한 냄새가 날 때', '표면에 곰팡이가 보일 때', '냉장 3일이 지났을 때']
  }),
  soup('hobakjuk', '호박죽', 'korean', {
    summary: '호박죽은 실온에서 빨리 상해요. 2시간 안에 식혀 냉장 2~3일, 소분해서 냉동하면 1개월 보관할 수 있어요.',
    storage: { room: ROOM_2H, fridge: '2~3일', freezer: '1개월' },
    tips: ['한 번 먹을 만큼씩 나눠 담아 식히기', '데울 땐 물이나 우유를 조금 넣고 약불에서 저어 가며 데우기', '냉동한 건 냉장실에서 녹인 뒤 데우기'],
    discard: ['시큼한 냄새가 나거나 거품이 생겼을 때', '표면에 곰팡이가 보일 때', '냉장 3일이 지났을 때']
  }),
  {
    id: 'sirutteok', name: '시루떡', cat: 'grain',
    summary: '팥고물을 올린 시루떡은 냉장하면 금방 딱딱해지고 실온에서는 쉬기 쉬워요. 당일에 먹을 만큼만 두고 나머지는 하나씩 싸서 냉동하세요.',
    storage: { room: '당일 (서늘한 곳)', fridge: '굳어서 권장하지 않음', freezer: '1~2개월' },
    recommend: 'freezer',
    tips: ['한 번 먹을 크기로 잘라 랩에 하나씩 싸서 냉동하기', '냉동한 떡은 실온에서 1~2시간 녹이거나 전자레인지에 물을 뿌리고 30초~1분', '고사떡·이사떡처럼 많이 받으면 받은 날 바로 냉동하기'],
    discard: ['곰팡이가 보일 때', '팥고물에서 시큼한 냄새가 날 때', '떡이 끈적이고 실처럼 늘어날 때'],
    sources: ['mold', 'mfds']
  },
  soup('gulgukbap', '굴국밥', 'korean', {
    summary: '굴국밥은 굴과 밥이 함께 들어 있어 남기면 빨리 상해요. 식혀서 바로 냉장하고 1~2일 안에 끓여 드세요.',
    storage: { room: ROOM_2H, fridge: '1~2일', freezer: '권장하지 않음 (굴이 질겨져요)' },
    tips: ['국물과 밥을 따로 담아 냉장하기', '데울 땐 국물을 팔팔 끓인 뒤 밥을 넣기', '굴은 노로바이러스 걱정이 있으니 속까지 충분히 익히기 (중심 85℃에서 1분 이상)'],
    discard: ['국물에서 시큼하거나 비린내가 심할 때', '냉장 2일이 지났을 때', '실온에 2시간 넘게 둔 경우']
  }),
  fried('guljeon', '굴전', 'korean', {
    summary: '굴전은 해산물 전이라 고기전보다 빨리 상해요. 2시간 안에 냉장해서 1~2일 안에 드시고, 오래 둘 건 냉동하세요.',
    storage: { room: ROOM_2H, fridge: '1~2일', freezer: '1개월' },
    tips: ['한 장씩 유산지를 끼워 밀폐 용기에 담기', '팬에 기름을 살짝 두르고 약불에서 앞뒤로 데우기', '굴은 속까지 충분히 익혀 먹기'],
    discard: ['비린내가 심하거나 시큼한 냄새가 날 때', '냉장 2일이 지났을 때', '실온에 2시간 넘게 둔 경우']
  }),
  soup('maesaengi-guk', '매생이국 (매생이굴국)', 'korean', {
    summary: '매생이국은 굴이 들어가 오래 두면 안 돼요. 식혀서 냉장 1~2일 안에 드시고, 매생이만 남았다면 한 번 먹을 양씩 냉동하세요.',
    storage: { room: ROOM_2H, fridge: '1~2일', freezer: '1개월 (굴 넣기 전 매생이국)' },
    tips: ['매생이국은 김이 잘 안 나도 속은 아주 뜨거우니 데운 뒤 식혀 먹기', '데울 땐 팔팔 끓을 때까지 가열하기', '생매생이는 물기를 빼고 한 번 먹을 양씩 동그랗게 뭉쳐 냉동하기'],
    discard: ['시큼하거나 비린내가 심할 때', '냉장 2일이 지났을 때', '실온에 2시간 넘게 둔 경우']
  }),
  soup('siraegi-guk', '시래기 된장국', 'korean'),
  soup('mulmegi-tang', '물메기탕 (곰치국)', 'korean', {
    summary: '물메기탕은 살이 무르고 생선이 들어가 빨리 상해요. 식혀서 냉장 1~2일 안에 드세요. 살이 풀어져서 냉동은 권하지 않아요.',
    storage: { room: ROOM_2H, fridge: '1~2일', freezer: '권장하지 않음 (살이 풀어져요)' },
    tips: ['작은 용기에 나눠 빨리 식히기', '데울 땐 살이 부서지지 않게 약불에서 끓이기', '국물만 남았다면 냉동해 두었다가 찌개 육수로 써요'],
    discard: ['비린내가 심하거나 시큼한 냄새가 날 때', '냉장 2일이 지났을 때', '실온에 2시간 넘게 둔 경우']
  }),
  rawFish('bangeo-hoe', '방어회', 'korean', {
    summary: '겨울 제철 방어회는 기름이 많아 금방 비린내가 나요. 사 온 날 바로 드시고, 남으면 익혀 드세요.',
    tips: ['사 오면 바로 냉장고 가장 안쪽에 넣고 30분 안에 먹기', '남은 회는 날로 다시 먹지 말고 구이나 맑은탕으로 익혀 먹기', '김, 초밥용 밥, 양념장은 회와 따로 두기']
  }),
  {
    id: 'kkomak-muchim', name: '꼬막무침', cat: 'kimchi',
    summary: '꼬막무침은 데친 조개를 양념에 무친 반찬이라 오래 두지 못해요. 냉장 1~2일 안에 드세요.',
    storage: { room: ROOM_2H, fridge: '1~2일', freezer: '권장하지 않음 (질겨져요)' },
    recommend: 'fridge',
    tips: ['먹을 만큼만 무치고, 남은 데친 꼬막은 양념 없이 따로 냉장하기', '데친 꼬막만 냉동했다가 찌개·비빔밥에 쓰면 좋아요', '꺼낸 무침은 다시 통에 넣지 말기'],
    discard: ['비린내가 심하거나 시큼한 냄새가 날 때', '양념에 물이 많이 생기고 끈적일 때', '냉장 2일이 지났을 때'],
    sources: ['chart', 'mfds']
  },
  {
    id: 'dongchimi', name: '동치미', cat: 'kimchi',
    summary: '동치미는 실온에서 1~2일 익힌 뒤 냉장 보관해요. 김치냉장고에 두면 2~3개월 시원하게 먹을 수 있어요.',
    storage: { room: '담근 뒤 1~2일 익히기', fridge: '2~3개월 (김치냉장고)', freezer: '국물만 가능 (냉면·국수용)' },
    recommend: 'fridge',
    tips: ['무와 국물이 공기에 닿지 않게 국물을 넉넉히 붓기', '덜어 먹을 땐 깨끗한 국자 쓰기', '국물을 얼음 틀에 얼리면 동치미 냉면이나 국수에 쓰기 좋아요'],
    discard: ['국물이 끈적이거나 미끈거릴 때', '무가 물러지고 군내가 심할 때', '하얀 막이 아닌 색깔 있는 곰팡이가 보일 때'],
    sources: ['kimchi', 'kimchi2']
  },
  noodle('pat-kalguksu', '팥칼국수', 'korean', {
    summary: '팥칼국수는 면이 팥국물을 빨아들여 금방 퍼져요. 남으면 2시간 안에 냉장해서 1~2일 안에 드세요.',
    storage: { room: ROOM_2H, fridge: '1~2일', freezer: '면은 권장하지 않음 (팥국물은 1개월)' },
    tips: ['면과 국물을 따로 담기', '데울 땐 물을 조금 넣고 약불에서 저어 가며 데우기', '팥국물만 남았다면 냉동해 두었다가 새 면을 삶아 넣기']
  }),
  soup('tteok-manduguk', '떡만둣국', 'korean', {
    summary: '떡만둣국은 떡과 만두가 국물을 빨아들여 퍼지기 쉬워요. 국물과 건더기를 따로 냉장해서 1~2일 안에 드세요.',
    storage: { room: ROOM_2H, fridge: '1~2일', freezer: '국물만 2~3개월' },
    tips: ['떡과 만두를 건져 국물과 따로 담기', '데울 땐 국물을 먼저 팔팔 끓인 뒤 떡과 만두를 넣기', '떡국 떡은 끓이기 전 상태로 냉동해 두는 게 가장 좋아요']
  }),
  cooked('eomuk-kkochi', '꼬치어묵', 'korean', {
    summary: '꼬치어묵은 국물에 오래 담가 두면 퍼지고 상하기 쉬워요. 어묵과 국물을 따로 담아 냉장 3~4일 안에 드세요.',
    storage: { room: ROOM_2H, fridge: '3~4일', freezer: '1~2개월 (어묵만)' },
    tips: ['어묵을 국물에서 건져 따로 밀폐 용기에 담기', '데울 땐 국물을 팔팔 끓인 뒤 어묵을 넣고 1~2분만 데우기', '포장 어묵은 뜯은 뒤 2~3일 안에 쓰기']
  }),
  {
    id: 'ginger-syrup', name: '생강청 (생강차)', cat: 'sauce',
    summary: '집에서 만든 생강청은 소독한 병에 담아 냉장하면 2~3개월 먹을 수 있어요. 시판 제품은 뜯은 뒤 냉장하고 포장 표시를 따르세요.',
    storage: { room: '만든 뒤 하루 숙성 (그 뒤 냉장)', fridge: '2~3개월', freezer: '얼음 틀에 얼려 6개월' },
    recommend: 'fridge',
    tips: ['끓는 물로 소독하고 완전히 말린 유리병에 담기', '덜어 먹을 땐 물기 없는 숟가락 쓰기', '얼음 틀에 한 번 먹을 양씩 얼리면 컵에 하나씩 넣어 차로 마시기 좋아요'],
    discard: ['위에 곰팡이가 떴을 때', '거품이 계속 생기고 술 냄새나 시큼한 냄새가 날 때', '뚜껑이 부풀었을 때'],
    sources: ['mold', 'mfds']
  },
  {
    id: 'vin-chaud', name: '뱅쇼', cat: 'alcohol',
    summary: '뱅쇼는 와인에 과일과 향신료를 넣고 끓인 음료예요. 식혀서 병에 담아 냉장하면 3~5일 마실 수 있어요.',
    storage: { room: '식힐 때만 (2시간 이내)', fridge: '3~5일', freezer: '얼음 틀에 1개월' },
    recommend: 'fridge',
    tips: ['과일 건더기는 건져 내고 국물만 병에 담기 (과일이 오래 있으면 쓴맛이 나요)', '데울 땐 끓이지 말고 약불에서 따뜻하게만 데우기', '끓여도 알코올이 다 날아가지 않으니 아이나 운전할 사람은 마시지 않기'],
    discard: ['시큼한 식초 냄새가 강해졌을 때', '거품이 생기거나 곰팡이가 보일 때', '냉장 5일이 지났을 때'],
    sources: ['wine', 'mold']
  },
  {
    id: 'hot-chocolate', name: '핫초코', cat: 'dairy',
    summary: '우유로 만든 핫초코는 우유와 같아서 실온에 2시간 넘게 두면 안 돼요. 남으면 식혀서 냉장하고 1~2일 안에 마시세요.',
    storage: { room: ROOM_2H, fridge: '1~2일', freezer: '권장하지 않음 (분리돼요)' },
    recommend: 'fridge',
    tips: ['남은 핫초코는 뚜껑 있는 병에 담아 냉장하기', '데울 땐 약불이나 전자레인지에서 저어 가며 데우기 (막이 생기면 걷어 내기)', '가루 핫초코는 습기 없는 곳에 밀봉해서 두기'],
    discard: ['시큼한 냄새가 나거나 덩어리가 생겼을 때', '실온에 2시간 넘게 둔 경우', '냉장 2일이 지났을 때'],
    sources: ['chart']
  }
);

// ---------- 2026-12-29: 미국 대학 보관표로 채운 보관 기간 ----------
// 미국 주립대 보관표 등에 이름이 있는 식품만 숫자를 넣었어요.
Object.assign(SOURCES, {"unl":{"name":"네브래스카대학교 식품 보관 기간표 (미국 대학 식품안전 자료)","url":"https://food.unl.edu/food-storage"},"rdak":{"name":"김치 보관 기간 (농촌진흥청 안내, 소셜타임스 보도)","url":"https://www.esocialtimes.com/news/articleView.html?idxno=38074"},"maeil":{"name":"매일식품 고객센터 장류 보관 안내 (제조사)","url":"https://maeilfoods.com/customer-center/faq/"},"mof":{"name":"건어물 냉동 보관 기간 (해양수산부 안내, 리얼푸드 보도)","url":"https://www.realfoods.co.kr/article/2433126"},"hl":{"name":"헬스라인 치즈 종류별 보관 기간 (영문)","url":"https://www.healthline.com/nutrition/how-long-does-cheese-last-in-the-fridge"},"ktc":{"name":"치즈 제조사 BelGioioso 보관 기준 (Know the Cheese 정리, 영문)","url":"https://knowthecheese.com/guides/how-long-does-cheese-last/"},"wyo":{"name":"와이오밍주 보건부 식품 보관표 (PDF, 영문)","url":"https://health.wyo.gov/wp-content/uploads/2018/06/FOOD-STORAGE-TIMES-.pdf"},"purdue":{"name":"퍼듀대학교 과일·채소 가정 보관표 (PDF, 영문)","url":"https://extension.purdue.edu/foodlink/includes/pubs/Storing%20Fruits%20and%20Veggies.pdf"},"cdc":{"name":"미국 질병통제예방센터(CDC) 분유 보관 안내 (영문)","url":"https://cdc.gov/infant-toddler-nutrition/formula-feeding/preparation-and-storage.html"},"rf":{"name":"냉동만두 보관 기간 (리얼푸드 보도)","url":"https://www.realfoods.co.kr/article/2433126"},"kikk":{"name":"기꼬만 소스 개봉 후 보관 안내 (제조사, 영문)","url":"https://kikkomanusa.com/foodservice/all-products/sauces-bases/"},"wiki":{"name":"참기름·들기름 보관 기간 (위키트리 보도)","url":"https://www.wikitree.co.kr/articles/1093213"},"kor":{"name":"고춧가루 보관 실험 (경기도 보건환경연구원, 코메디닷컴 보도)","url":"https://kormedi.com/2810084/"},"hla":{"name":"헬스라인 술 개봉 후 보관 안내 (영문)","url":"https://www.healthline.com/nutrition/does-alcohol-expire"},"tko":{"name":"더 테이크아웃 위스키 개봉 후 보관 (영문)","url":"https://www.thetakeout.com/1776564/how-long-open-whiskey-last/"},"kmr":{"name":"김치마리 막걸리 안내 (영문)","url":"https://kimchimari.com/makgeolli-korean-rice-wine-what-how-to/"},"fwb":{"name":"플라이트 와인바 사케 개봉 후 보관 (영문)","url":"https://flightwinebar.com/alcohol/sake/does-sake-go-bad-after-opening/"},"fbd":{"name":"델라웨어 푸드뱅크 식품 보관 지침 (PDF, 영문)","url":"https://www.fbd.org/wp-content/uploads/2023/12/Code-Dating-Guidelines.pdf"},"fsisA":{"name":"수산물안전정보서비스 전복 안내","url":"https://www.fsis.go.kr/front/contents/cmsView.do?cate_id=0301&cnts_id=25483&select_list_no=68"},"fsisN":{"name":"수산물안전정보서비스 낙지 안내","url":"https://fsis.go.kr/front/contents/cmsView.do?cate_id=0301&cnts_id=16222&select_list_no=6"},"wt":{"name":"우리의식탁 명란젓 보관법","url":"https://wtable.co.kr/guide/63158"},"nwa":{"name":"새우젓 냉동 보관 기간 (news-wa 보도)","url":"https://www.news-wa.com/article/life/lifeinfo/2026/11/30/20261130500060"},"jb":{"name":"서울 중부건어물시장 건어물 보관 안내","url":"http://jungbumarket.co.kr/blog/?bmode=view&idx=160941187"},"obl":{"name":"온 베터 리빙 식품 보관 안내 (영문)","url":"https://onbetterliving.com/food-storage-guide/"},"ndsu":{"name":"노스다코타주립대학교 식품 보관 안내 (FN579)","url":"https://www.ndsu.edu/agriculture/extension/publications/food-storage-guide-answers-question"},"uky":{"name":"켄터키대학교 식품 권장 보관 기간 (FCS3-595, PDF)","url":"https://publications.mgcafe.uky.edu/sites/publications.ca.uky.edu/files/fcs3595-recommended-food-storage-times.pdf"},"vt":{"name":"버지니아공대 소비자 식품 보관 지침 (348-960)","url":"https://www.pubs.ext.vt.edu/348/348-960/348-960.html"},"tamu2":{"name":"텍사스A&M대학교 가정 식품 보관 안내 (EB-5031, PDF)","url":"https://agrilifeextension.tamu.edu/wp-content/uploads/2025/04/EB-5031-safe-home-food-storage.pdf"},"osu":{"name":"오리건주립대학교 식품 보관 안내 (PNW 612, PDF)","url":"https://extension.oregonstate.edu/sites/extd8/files/2023-08/pnw612.pdf"},"fk":{"name":"시애틀타임스 양념 보관 기사 (미국 정부 FoodKeeper 인용)","url":"https://www.seattletimes.com/life/food-drink/heres-how-long-those-condiments-in-your-fridge-and-pantry-are-supposed-to-last/"},"tamu":{"name":"텍사스A&M대학교 신선 과일·채소 안전 보관표 (PDF)","url":"https://aggie-horticulture.tamu.edu/wp-content/uploads/2017/10/safe_storage_of_fresh_fruits_and_vegetables_200.pdf"}});
(function () {
  var P = {
    "apple": {"storage":{"fridge":"4~6주 (하나씩 싸서)"},"sources":["unl"],"summary":"하나씩 비닐이나 랩에 싸서 냉장하면 오래가요. 다른 과일과는 떨어뜨려 두세요. 냉장 기준은 4~6주예요."},
    "fr1": {"storage":{"fridge":"4~6주 (하나씩 싸서)"},"sources":["unl"],"summary":"청사과는 하나씩 싸서 냉장하면 오래가요. 냉장 기준은 4~6주예요."},
    "fr2": {"storage":{"fridge":"4~6주 (하나씩 싸서)"},"sources":["unl"],"summary":"아오리 사과는 하나씩 싸서 냉장하면 오래가요. 냉장 기준은 4~6주예요."},
    "tangerine": {"storage":{"room":"서늘한 곳에서 10일","fridge":"10~21일"},"sources":["unl"],"summary":"서로 닿지 않게 펼쳐서 서늘한 곳에 두고, 무른 귤은 바로 골라내세요. 냉장 기준은 10~21일이에요."},
    "fr95": {"storage":{"room":"서늘한 곳에서 10일","fridge":"10~21일"},"sources":["unl"],"summary":"귤 (하우스)는 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "fr13": {"storage":{"room":"서늘한 곳에서 10일","fridge":"10~21일"},"sources":["unl"],"summary":"오렌지는 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "fr14": {"storage":{"room":"서늘한 곳에서 10일","fridge":"10~21일"},"sources":["unl"],"summary":"자몽은 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "fr9": {"storage":{"room":"서늘한 곳에서 10일","fridge":"10~21일"},"sources":["unl"],"summary":"한라봉은 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "fr10": {"storage":{"room":"서늘한 곳에서 10일","fridge":"10~21일"},"sources":["unl"],"summary":"천혜향은 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "fr11": {"storage":{"room":"서늘한 곳에서 10일","fridge":"10~21일"},"sources":["unl"],"summary":"레드향은 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "fr12": {"storage":{"room":"서늘한 곳에서 10일","fridge":"10~21일"},"sources":["unl"],"summary":"황금향은 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "lemon": {"storage":{"room":"서늘한 곳에서 10일","fridge":"10~21일 (밀봉해서)"},"sources":["unl"],"summary":"레몬은 밀봉해서 냉장하면 오래가요. 자른 레몬은 단면을 랩으로 싸세요. 냉장 기준은 10~21일이에요."},
    "fr15": {"storage":{"room":"서늘한 곳에서 10일","fridge":"10~21일 (밀봉해서)"},"sources":["unl"],"summary":"라임은 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "grape": {"storage":{"fridge":"3~7일 (씻지 않고)","freezer":"1개월 (알알이 떼어)"},"sources":["unl","tamu"],"summary":"포도는 씻지 말고 냉장하고, 먹기 직전에 씻으세요. 무른 알은 바로 골라내세요. 냉장 기준은 3~7일이에요."},
    "fr19": {"storage":{"fridge":"3~7일 (씻지 않고)","freezer":"1개월 (알알이 떼어)"},"sources":["unl","tamu"],"summary":"샤인머스캣은 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 3~7일이에요."},
    "fr20": {"storage":{"fridge":"3~7일 (씻지 않고)","freezer":"1개월 (알알이 떼어)"},"sources":["unl","tamu"],"summary":"거봉은 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 3~7일이에요."},
    "fr21": {"storage":{"fridge":"3~7일 (씻지 않고)","freezer":"1개월 (알알이 떼어)"},"sources":["unl","tamu"],"summary":"캠벨포도는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 3~7일이에요."},
    "fr22": {"storage":{"fridge":"3~7일 (씻지 않고)","freezer":"1개월 (알알이 떼어)"},"sources":["unl","tamu"],"summary":"청포도는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 3~7일이에요."},
    "strawberry": {"storage":{"fridge":"2~3일 (씻지 않고)","freezer":"8~12개월 (꼭지 떼고)"},"sources":["unl","tamu"],"summary":"씻지 말고 냉장 보관하다가 먹기 직전에 씻으세요. 무르기 쉬워 빨리 먹는 게 좋아요. 냉장 기준은 2~3일이에요."},
    "fr24": {"storage":{"fridge":"2~3일 (씻지 않고)"},"sources":["tamu"],"summary":"라즈베리는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 2~3일이에요."},
    "fr25": {"storage":{"fridge":"2~3일 (씻지 않고)"},"sources":["tamu"],"summary":"블랙베리는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 2~3일이에요."},
    "blueberry": {"storage":{"fridge":"1~2주 (씻지 않고)","freezer":"8~12개월"},"sources":["unl"],"summary":"블루베리는 씻지 않고 냉장하다가 먹기 직전에 씻으세요. 냉동하면 오래 먹을 수 있어요. 냉장 기준은 1~2주예요."},
    "peach": {"storage":{"fridge":"3~5일 (익은 뒤)","freezer":"8~12개월 (썰어서)"},"sources":["unl","tamu"],"summary":"복숭아는 무르기 쉬워요. 덜 익은 것은 실온에서 익히고, 익은 것은 냉장해 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "fr33": {"storage":{"fridge":"3~5일 (익은 뒤)","freezer":"8~12개월 (썰어서)"},"sources":["unl","tamu"],"summary":"덜 익은 백도는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "fr34": {"storage":{"fridge":"3~5일 (익은 뒤)","freezer":"8~12개월 (썰어서)"},"sources":["unl","tamu"],"summary":"덜 익은 황도는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "fr35": {"storage":{"fridge":"3~5일 (익은 뒤)","freezer":"8~12개월 (썰어서)"},"sources":["unl","tamu"],"summary":"덜 익은 천도복숭아는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "fr36": {"storage":{"fridge":"3~5일 (익은 뒤)","freezer":"8~12개월 (썰어서)"},"sources":["unl","tamu"],"summary":"덜 익은 자두는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "fr4": {"storage":{"fridge":"3~5일 (익은 뒤)","freezer":"8~12개월 (썰어서)"},"sources":["unl","tamu"],"summary":"덜 익은 서양배는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "avocado": {"storage":{"fridge":"3~4일 (익은 뒤)","freezer":"8개월 (으깨서)"},"sources":["unl"],"summary":"딱딱한 아보카도는 실온에서 익히고, 익으면 냉장하세요. 자른 아보카도는 금방 갈색으로 변해요. 냉장 기준은 3~4일이에요."},
    "fr93": {"storage":{"fridge":"3~4일 (익은 뒤)","freezer":"8개월 (으깨서)"},"sources":["unl"],"summary":"아보카도 (익은 것)은 무르기 쉬워요. 물기를 닦고 냉장해서 빨리 드세요. 냉장 기준은 3~4일이에요."},
    "pineapple": {"storage":{"fridge":"5~7일","freezer":"8~12개월 (썰어서)"},"sources":["unl"],"summary":"통 파인애플은 실온에 잠시 두고, 자른 파인애플은 밀폐해서 냉장하세요. 냉장 기준은 5~7일이에요."},
    "cut-watermelon": {"storage":{"fridge":"2~4일 (밀폐 용기에)","freezer":"1개월"},"sources":["unl","tamu"],"summary":"자른 수박은 반드시 냉장하세요. 랩을 씌우기보다 먹기 좋게 잘라 밀폐 용기에 담는 게 좋아요. 냉장 기준은 2~4일이에요."},
    "fr81": {"storage":{"fridge":"2~4일 (밀폐 용기에)","freezer":"1개월"},"sources":["unl","tamu"],"summary":"자른 자른 멜론은 실온에 두지 말고 밀폐해서 냉장하고 빨리 드세요. 냉장 기준은 2~4일이에요."},
    "whole-watermelon": {"storage":{"fridge":"통째로 2주 (자르면 2~4일)"},"sources":["unl","tamu"],"summary":"자르지 않은 수박은 서늘한 그늘에 두고, 자른 뒤에는 바로 냉장하세요. 냉장 기준은 2주예요."},
    "fr91": {"storage":{"fridge":"통째로 2주 (자르면 2~4일)"},"sources":["unl","tamu"],"summary":"애플수박은 하나씩 싸서 냉장하면 오래가요. 냉장 기준은 2주예요."},
    "fr92": {"storage":{"fridge":"통째로 2주 (자르면 2~4일)"},"sources":["unl","tamu"],"summary":"흑수박은 하나씩 싸서 냉장하면 오래가요. 냉장 기준은 2주예요."},
    "fr44": {"storage":{"fridge":"통째로 2주 (자르면 2~4일)"},"sources":["unl","tamu"],"summary":"덜 익은 멜론은 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 2주예요."},
    "fr45": {"storage":{"fridge":"통째로 2주 (자르면 2~4일)"},"sources":["unl","tamu"],"summary":"덜 익은 머스크멜론은 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 2주예요."},
    "banana": {"storage":{"fridge":"3일 (익은 뒤, 껍질은 검게 변해요)","freezer":"2~3개월 (껍질 벗겨서)"},"sources":["unl"],"summary":"실온의 서늘한 곳에 걸어 두세요. 너무 익었다면 껍질을 벗겨 냉동하면 좋아요. 냉장 기준은 3일이에요."},
    "fr61": {"storage":{"fridge":"3일 (익은 뒤, 껍질은 검게 변해요)","freezer":"2~3개월 (껍질 벗겨서)"},"sources":["unl"],"summary":"덜 익은 몽키바나나는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 3일이에요."},
    "green-onion": {"storage":{"fridge":"3~5일 (물기 없이)"},"sources":["tamu"],"summary":"냉장 보관하고, 오래 둘 거라면 썰어서 냉동하는 게 가장 편해요. 냉장 기준은 3~5일이에요."},
    "v7": {"storage":{"fridge":"3~5일 (물기 없이)"},"sources":["tamu"],"summary":"쪽파는 세워서 냉장하면 덜 시들어요. 냉장 기준은 3~5일이에요."},
    "onion": {"storage":{"room":"껍질째 서늘한 그늘에서 2주~1개월"},"sources":["unl","tamu"],"summary":"껍질째인 양파는 통풍이 잘되는 서늘한 그늘에, 썬 양파는 밀폐해서 냉장하세요. 실온 기준은 2주~1개월이에요."},
    "v73": {"storage":{"room":"껍질째 서늘한 그늘에서 2주~1개월"},"sources":["unl","tamu"],"summary":"적양파는 통째로는 바람이 잘 통하는 서늘한 곳에, 손질한 것은 밀폐해서 냉장하세요. 실온 기준은 2주~1개월이에요."},
    "potato": {"storage":{"room":"서늘하고 어두운 곳에서 1주~1개월"},"sources":["unl","tamu"],"summary":"빛이 들지 않고 서늘하며 바람이 잘 통하는 곳에 두세요. 싹과 초록색 부분은 반드시 도려내세요. 실온 기준은 1주~1개월이에요."},
    "v77": {"storage":{"room":"서늘하고 어두운 곳에서 1주~1개월"},"sources":["unl","tamu"],"summary":"알감자는 냉장고보다 서늘하고 어둡고 바람이 통하는 곳이 좋아요. 실온 기준은 1주~1개월이에요."},
    "lettuce": {"storage":{"fridge":"3~7일 (씻지 않고)"},"sources":["unl","tamu"],"summary":"씻지 않은 채로 키친타월에 싸서 냉장고 채소칸에 보관하고 빨리 드세요. 냉장 기준은 3~7일이에요."},
    "v25": {"storage":{"fridge":"3~7일 (씻지 않고)"},"sources":["unl","tamu"],"summary":"양상추는 생으로 먹는 잎채소라 냉동하면 흐물흐물해져요. 냉장하고 빨리 드세요. 냉장 기준은 3~7일이에요."},
    "v26": {"storage":{"fridge":"3~7일 (씻지 않고)"},"sources":["unl","tamu"],"summary":"로메인은 생으로 먹는 잎채소라 냉동하면 흐물흐물해져요. 냉장하고 빨리 드세요. 냉장 기준은 3~7일이에요."},
    "v27": {"storage":{"fridge":"3~7일 (씻지 않고)"},"sources":["unl","tamu"],"summary":"적상추는 생으로 먹는 잎채소라 냉동하면 흐물흐물해져요. 냉장하고 빨리 드세요. 냉장 기준은 3~7일이에요."},
    "cabbage": {"storage":{"fridge":"1~2주 (랩에 싸서)","freezer":"10~12개월 (데쳐서)"},"sources":["unl"],"summary":"자르지 않은 양배추는 겉잎으로 감싸 냉장하고, 자른 단면은 랩으로 꼭 싸세요. 냉장 기준은 1~2주예요."},
    "v32": {"storage":{"fridge":"1~2주 (랩에 싸서)","freezer":"10~12개월 (데쳐서)"},"sources":["unl"],"summary":"적양배추는 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~2주예요."},
    "carrot": {"storage":{"fridge":"1~3주 (물기 없이)","freezer":"10~12개월 (데쳐서)"},"sources":["unl","tamu"],"summary":"당근은 물기를 없애고 키친타월이나 신문지로 싸서 냉장고 채소칸에 두세요. 냉장 기준은 1~3주예요."},
    "cucumber": {"storage":{"fridge":"4~6일 (랩에 싸서)"},"sources":["unl"],"summary":"오이는 찬 기운에 약해요. 물기를 닦고 하나씩 싸서 냉장고 채소칸에 세워 두세요. 냉장 기준은 4~6일이에요."},
    "tomato": {"storage":{"fridge":"1~3일 (잘 익은 것만)","freezer":"2개월 (요리용)"},"sources":["unl","tamu"],"summary":"덜 익은 토마토는 실온에서 익히고, 잘 익은 토마토는 냉장해서 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "broccoli": {"storage":{"fridge":"3~5일","freezer":"10~12개월 (데쳐서)"},"sources":["unl"],"summary":"브로콜리는 빨리 노랗게 변해요. 냉장하고, 오래 둘 거라면 살짝 데쳐 냉동하세요. 냉장 기준은 3~5일이에요."},
    "v34": {"storage":{"fridge":"3~5일","freezer":"10~12개월 (데쳐서)"},"sources":["unl"],"summary":"콜리플라워는 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 3~5일이에요."},
    "spinach": {"storage":{"fridge":"3~7일 (씻지 않고)","freezer":"10~12개월 (데쳐서)"},"sources":["unl"],"summary":"시금치 같은 잎채소는 씻지 않고 키친타월로 감싸 냉장하고 빨리 드세요. 냉장 기준은 3~7일이에요."},
    "v10": {"storage":{"fridge":"3~7일 (씻지 않고)","freezer":"10~12개월 (데쳐서)"},"sources":["unl"],"summary":"케일은 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 3~7일이에요."},
    "zucchini": {"storage":{"fridge":"4~5일","freezer":"10~12개월 (썰어서)"},"sources":["unl"],"summary":"애호박은 하나씩 랩에 싸서 냉장하고, 자른 것은 단면을 감싸 빨리 쓰세요. 냉장 기준은 4~5일이에요."},
    "v51": {"storage":{"fridge":"4~5일","freezer":"10~12개월 (썰어서)"},"sources":["unl"],"summary":"쥬키니는 물기를 닦고 하나씩 싸서 냉장고 채소칸에 두세요. 냉장 기준은 4~5일이에요."},
    "radish": {"storage":{"fridge":"1~2주 (신문지에 싸서)"},"sources":["tamu"],"summary":"무는 잎을 잘라 내고 신문지나 랩에 싸서 냉장하세요. 냉장 기준은 1~2주예요."},
    "v36": {"storage":{"fridge":"1~2주 (신문지에 싸서)"},"sources":["tamu"],"summary":"비트는 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~2주예요."},
    "v45": {"storage":{"fridge":"1~2주 (신문지에 싸서)"},"sources":["tamu"],"summary":"래디시는 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~2주예요."},
    "v43": {"storage":{"fridge":"1~2주 (신문지에 싸서)"},"sources":["tamu"],"summary":"순무는 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~2주예요."},
    "v46": {"storage":{"fridge":"1~2주 (신문지에 싸서)"},"sources":["tamu"],"summary":"파스닙은 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~2주예요."},
    "v60": {"storage":{"fridge":"1~2일"},"sources":["tamu"],"summary":"옥수수는 물기를 닦고 하나씩 싸서 냉장고 채소칸에 두세요. 냉장 기준은 1~2일이에요."},
    "v95": {"storage":{"fridge":"2~3일 (젖은 키친타월에 싸서)"},"sources":["tamu"],"summary":"고수 같은 허브는 젖은 키친타월에 싸서 냉장하거나, 줄기를 물컵에 꽂아 두세요. 냉장 기준은 2~3일이에요."},
    "v96": {"storage":{"fridge":"2~3일 (젖은 키친타월에 싸서)"},"sources":["tamu"],"summary":"파슬리 같은 허브는 젖은 키친타월에 싸서 냉장하거나, 줄기를 물컵에 꽂아 두세요. 냉장 기준은 2~3일이에요."},
    "v99": {"storage":{"fridge":"2~3일 (젖은 키친타월에 싸서)"},"sources":["tamu"],"summary":"민트 같은 허브는 젖은 키친타월에 싸서 냉장하거나, 줄기를 물컵에 꽂아 두세요. 냉장 기준은 2~3일이에요."},
    "v100": {"storage":{"fridge":"2~3일 (젖은 키친타월에 싸서)"},"sources":["tamu"],"summary":"딜 같은 허브는 젖은 키친타월에 싸서 냉장하거나, 줄기를 물컵에 꽂아 두세요. 냉장 기준은 2~3일이에요."},
    "milk": {"storage":{},"sources":["unl"],"summary":"항상 냉장하고, 개봉 후에는 표시된 날짜와 상관없이 가능한 빨리 드세요. 개봉 후 냉장 기준은 7일이에요.","opened":{"fridge":"7일"}},
    "d18": {"storage":{},"sources":["unl"],"summary":"저지방 우유는 냉장 보관하고 포장에 적힌 기한 안에 드세요. 개봉 후에는 가능한 빨리 마시세요. 개봉 후 냉장 기준은 7일이에요.","opened":{"fridge":"7일"}},
    "d19": {"storage":{},"sources":["unl"],"summary":"무지방 우유는 냉장 보관하고 포장에 적힌 기한 안에 드세요. 개봉 후에는 가능한 빨리 마시세요. 개봉 후 냉장 기준은 7일이에요.","opened":{"fridge":"7일"}},
    "yogurt": {"storage":{},"sources":["unl"],"summary":"냉장 보관하고, 곰팡이가 보이면 윗부분만 걷어내지 말고 통째로 버리세요. 개봉 후 냉장 기준은 1~2주예요.","opened":{"fridge":"1~2주"}},
    "d37": {"storage":{},"sources":["unl"],"summary":"그릭요거트는 냉장 보관하고, 개봉 후에는 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1~2주예요.","opened":{"fridge":"1~2주"}},
    "d38": {"storage":{},"sources":["unl"],"summary":"떠먹는 요거트는 냉장 보관하고, 개봉 후에는 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1~2주예요.","opened":{"fridge":"1~2주"}},
    "butter": {"storage":{"fridge":"개봉 후 1~2개월","freezer":"6~9개월 (소분해서)"},"sources":["unl"],"summary":"냉장 보관하고, 많으면 소분해서 냉동하세요. 냄새를 잘 흡수하니 꼭 밀봉하세요. 냉장 기준은 개봉 후 1~2개월이에요."},
    "d43": {"storage":{"fridge":"개봉 후 1~2개월","freezer":"6~9개월 (소분해서)"},"sources":["unl"],"summary":"무염버터는 냉장 보관하고, 오래 쓸 양은 나눠서 냉동하면 좋아요. 냉장 기준은 개봉 후 1~2개월이에요."},
    "d44": {"storage":{"fridge":"개봉 후 1~2개월","freezer":"6~9개월 (소분해서)"},"sources":["unl"],"summary":"가염버터는 냉장 보관하고, 오래 쓸 양은 나눠서 냉동하면 좋아요. 냉장 기준은 개봉 후 1~2개월이에요."},
    "d55": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["unl"],"summary":"체다치즈는 단단한 치즈라 랩으로 꼭 싸서 냉장하세요. 작은 곰팡이는 주변을 넉넉히 잘라 내고 먹을 수 있어요. 냉장 기준은 개봉 후 3~4주예요."},
    "d56": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["unl"],"summary":"파르메산 치즈는 단단한 치즈라 랩으로 꼭 싸서 냉장하세요. 작은 곰팡이는 주변을 넉넉히 잘라 내고 먹을 수 있어요. 냉장 기준은 개봉 후 3~4주예요."},
    "d62": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["unl"],"summary":"그뤼에르는 단단한 치즈라 랩으로 꼭 싸서 냉장하세요. 작은 곰팡이는 주변을 넉넉히 잘라 내고 먹을 수 있어요. 냉장 기준은 개봉 후 3~4주예요."},
    "d63": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["unl"],"summary":"에멘탈은 단단한 치즈라 랩으로 꼭 싸서 냉장하세요. 작은 곰팡이는 주변을 넉넉히 잘라 내고 먹을 수 있어요. 냉장 기준은 개봉 후 3~4주예요."},
    "d79": {"storage":{},"sources":["unl"],"summary":"브리는 부드러운 치즈라 곰팡이가 보이면 통째로 버려야 해요. 냉장 보관하고 개봉 후 빨리 드세요. 개봉 후 냉장 기준은 1~2주예요.","opened":{"fridge":"1~2주"}},
    "d80": {"storage":{},"sources":["unl"],"summary":"까망베르는 부드러운 치즈라 곰팡이가 보이면 통째로 버려야 해요. 냉장 보관하고 개봉 후 빨리 드세요. 개봉 후 냉장 기준은 1~2주예요.","opened":{"fridge":"1~2주"}},
    "d84": {"storage":{},"sources":["unl"],"summary":"크림치즈는 부드러운 치즈라 곰팡이가 보이면 통째로 버려야 해요. 냉장 보관하고 개봉 후 빨리 드세요. 개봉 후 냉장 기준은 2주예요.","opened":{"fridge":"2주"}},
    "d93": {"storage":{},"sources":["unl"],"summary":"코티지치즈는 숙성하지 않은 생치즈라 오래가지 않아요. 냉장하고 개봉 후 가능한 빨리 드세요. 개봉 후 냉장 기준은 1주예요.","opened":{"fridge":"1주"}},
    "d32": {"storage":{},"sources":["unl"],"summary":"사워크림은 냉장 보관하고, 개봉 후에는 덜어 쓸 때 깨끗한 도구를 쓰고 빨리 드세요. 개봉 후 냉장 기준은 1~2주예요.","opened":{"fridge":"1~2주"}},
    "s1": {"storage":{},"sources":["unl"],"summary":"옐로 머스터드는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1년이에요.","opened":{"fridge":"1년"}},
    "s2": {"storage":{},"sources":["unl"],"summary":"디종 머스터드는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1년이에요.","opened":{"fridge":"1년"}},
    "s3": {"storage":{},"sources":["unl"],"summary":"홀그레인 머스터드는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1년이에요.","opened":{"fridge":"1년"}},
    "s7": {"storage":{},"sources":["unl"],"summary":"바비큐 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 4개월이에요.","opened":{"fridge":"4개월"}},
    "salad-dressing": {"storage":{},"sources":["unl"],"summary":"개봉 후 냉장 보관하세요. 마요네즈·요거트가 들어간 드레싱은 더 빨리 상해요. 개봉 후 냉장 기준은 1~3개월이에요.","opened":{"fridge":"1~3개월"}},
    "s15": {"storage":{},"sources":["unl"],"summary":"사우전드 아일랜드는 마요네즈가 들어간 소스라 개봉 후 냉장하고, 실온에 오래 두지 마세요. 개봉 후 냉장 기준은 1~3개월이에요.","opened":{"fridge":"1~3개월"}},
    "s16": {"storage":{},"sources":["unl"],"summary":"랜치 드레싱은 마요네즈가 들어간 소스라 개봉 후 냉장하고, 실온에 오래 두지 마세요. 개봉 후 냉장 기준은 1~3개월이에요.","opened":{"fridge":"1~3개월"}},
    "s17": {"storage":{},"sources":["unl"],"summary":"시저 드레싱은 마요네즈가 들어간 소스라 개봉 후 냉장하고, 실온에 오래 두지 마세요. 개봉 후 냉장 기준은 1~3개월이에요.","opened":{"fridge":"1~3개월"}},
    "s31": {"storage":{},"sources":["unl"],"summary":"살사 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월"}},
    "s25": {"storage":{},"sources":["unl"],"summary":"토마토 파스타소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 4일이에요.","opened":{"fridge":"4일"}},
    "s95": {"storage":{},"sources":["unl"],"summary":"딸기잼은 개봉 전에는 서늘한 곳에, 개봉 후에는 냉장하세요. 곰팡이가 보이면 통째로 버려야 해요. 개봉 후 냉장 기준은 6~12개월이에요.","opened":{"fridge":"6~12개월"}},
    "s96": {"storage":{},"sources":["unl"],"summary":"블루베리잼은 개봉 전에는 서늘한 곳에, 개봉 후에는 냉장하세요. 곰팡이가 보이면 통째로 버려야 해요. 개봉 후 냉장 기준은 6~12개월이에요.","opened":{"fridge":"6~12개월"}},
    "s97": {"storage":{},"sources":["unl"],"summary":"사과잼은 개봉 전에는 서늘한 곳에, 개봉 후에는 냉장하세요. 곰팡이가 보이면 통째로 버려야 해요. 개봉 후 냉장 기준은 6~12개월이에요.","opened":{"fridge":"6~12개월"}},
    "s98": {"storage":{},"sources":["unl"],"summary":"마멀레이드는 개봉 전에는 서늘한 곳에, 개봉 후에는 냉장하세요. 곰팡이가 보이면 통째로 버려야 해요. 개봉 후 냉장 기준은 6~12개월이에요.","opened":{"fridge":"6~12개월"}},
    "sf116": {"storage":{},"sources":["unl"],"summary":"참치캔 통조림은 개봉 전 실온에 두고, 개봉 후에는 다른 용기에 옮겨 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 3~4일이에요.","opened":{"fridge":"3~4일 (다른 용기에 옮겨서)"}},
    "sf117": {"storage":{},"sources":["unl"],"summary":"꽁치캔 통조림은 개봉 전 실온에 두고, 개봉 후에는 다른 용기에 옮겨 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 3~4일이에요.","opened":{"fridge":"3~4일 (다른 용기에 옮겨서)"}},
    "sf119": {"storage":{},"sources":["unl"],"summary":"연어캔 통조림은 개봉 전 실온에 두고, 개봉 후에는 다른 용기에 옮겨 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 3~4일이에요.","opened":{"fridge":"3~4일 (다른 용기에 옮겨서)"}},
    "sf120": {"storage":{},"sources":["unl"],"summary":"고등어캔 통조림은 개봉 전 실온에 두고, 개봉 후에는 다른 용기에 옮겨 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 3~4일이에요.","opened":{"fridge":"3~4일 (다른 용기에 옮겨서)"}},
    "mushroom": {"storage":{"fridge":"3~7일 (종이에 싸서)"},"sources":["ndsu","vt"],"summary":"버섯은 물이 닿으면 빨리 물러져요. 씻지 말고 종이에 싸서 냉장하세요. 냉장 기준은 3~7일이에요."},
    "v81": {"storage":{"fridge":"3~7일 (종이에 싸서)"},"sources":["ndsu","vt"],"summary":"표고버섯은 물이 닿으면 빨리 물러져요. 씻지 말고 종이에 싸서 냉장하세요. 냉장 기준은 3~7일이에요."},
    "v82": {"storage":{"fridge":"3~7일 (종이에 싸서)"},"sources":["ndsu","vt"],"summary":"느타리버섯은 물이 닿으면 빨리 물러져요. 씻지 말고 종이에 싸서 냉장하세요. 냉장 기준은 3~7일이에요."},
    "v83": {"storage":{"fridge":"3~7일 (종이에 싸서)"},"sources":["ndsu","vt"],"summary":"새송이버섯은 물이 닿으면 빨리 물러져요. 씻지 말고 종이에 싸서 냉장하세요. 냉장 기준은 3~7일이에요."},
    "v84": {"storage":{"fridge":"3~7일 (종이에 싸서)"},"sources":["ndsu","vt"],"summary":"팽이버섯은 물이 닿으면 빨리 물러져요. 씻지 말고 종이에 싸서 냉장하세요. 냉장 기준은 3~7일이에요."},
    "v85": {"storage":{"fridge":"3~7일 (종이에 싸서)"},"sources":["ndsu","vt"],"summary":"양송이버섯은 물이 닿으면 빨리 물러져요. 씻지 말고 종이에 싸서 냉장하세요. 냉장 기준은 3~7일이에요."},
    "v87": {"storage":{"fridge":"3~7일 (종이에 싸서)"},"sources":["ndsu","vt"],"summary":"만가닥버섯은 물이 닿으면 빨리 물러져요. 씻지 말고 종이에 싸서 냉장하세요. 냉장 기준은 3~7일이에요."},
    "paprika": {"storage":{"fridge":"4~14일 (물기 없이)"},"sources":["ndsu","vt"],"summary":"파프리카는 물기를 닦아 냉장하세요. 단단한 채소라 작은 곰팡이는 넉넉히 잘라 낼 수 있어요. 냉장 기준은 4~14일이에요."},
    "v53": {"storage":{"fridge":"4~14일 (물기 없이)"},"sources":["ndsu","vt"],"summary":"청양고추는 물기를 닦고 하나씩 싸서 냉장고 채소칸에 두세요. 냉장 기준은 4~14일이에요."},
    "v54": {"storage":{"fridge":"4~14일 (물기 없이)"},"sources":["ndsu","vt"],"summary":"풋고추는 물기를 닦고 하나씩 싸서 냉장고 채소칸에 두세요. 냉장 기준은 4~14일이에요."},
    "v55": {"storage":{"fridge":"4~14일 (물기 없이)"},"sources":["ndsu","vt"],"summary":"꽈리고추는 물기를 닦고 하나씩 싸서 냉장고 채소칸에 두세요. 냉장 기준은 4~14일이에요."},
    "v56": {"storage":{"fridge":"4~14일 (물기 없이)"},"sources":["ndsu","vt"],"summary":"오이고추는 물기를 닦고 하나씩 싸서 냉장고 채소칸에 두세요. 냉장 기준은 4~14일이에요."},
    "v57": {"storage":{"fridge":"4~14일 (물기 없이)"},"sources":["ndsu","vt"],"summary":"피망은 물기를 닦고 하나씩 싸서 냉장고 채소칸에 두세요. 냉장 기준은 4~14일이에요."},
    "perilla-leaf": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"깻잎은 물기에 약해요. 씻지 않은 채로 키친타월에 싸서 밀폐해 냉장하세요. 냉장 기준은 1~4일이에요."},
    "v4": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"쑥갓은 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v8": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"얼갈이배추는 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v9": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"열무는 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v11": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"근대는 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v12": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"아욱은 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v13": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"비름나물은 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v14": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"취나물은 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v15": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"곰취는 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v16": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"냉이는 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v18": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"쑥은 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v20": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"참나물은 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v30": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"비타민 (다채)는 생으로 먹는 잎채소라 냉동하면 흐물흐물해져요. 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "bomdong": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"봄동은 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v3": {"storage":{"fridge":"2~3일"},"sources":["osu"],"summary":"청경채는 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 2~3일이에요."},
    "v28": {"storage":{"fridge":"3~5일 (샐러드 채소 기준)"},"sources":["ndsu","uky"],"summary":"치커리는 생으로 먹는 잎채소라 냉동하면 흐물흐물해져요. 냉장하고 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "v29": {"storage":{"fridge":"3~5일 (샐러드 채소 기준)"},"sources":["ndsu","uky"],"summary":"루꼴라는 생으로 먹는 잎채소라 냉동하면 흐물흐물해져요. 냉장하고 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "v31": {"storage":{"fridge":"3~5일 (샐러드 채소 기준)"},"sources":["ndsu","uky"],"summary":"어린잎채소는 생으로 먹는 잎채소라 냉동하면 흐물흐물해져요. 냉장하고 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "v108": {"storage":{"fridge":"3~5일 (뜯은 뒤에는 2일)"},"sources":["ndsu"],"summary":"샐러드 팩은 생으로 먹는 잎채소라 냉동하면 흐물흐물해져요. 냉장하고 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "v33": {"storage":{"fridge":"3~5일","freezer":"10~12개월 (데쳐서)"},"sources":["ndsu","vt"],"summary":"방울양배추는 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 3~5일이에요."},
    "v35": {"storage":{"fridge":"1주","freezer":"8~12개월 (데쳐서)"},"sources":["ndsu","uky"],"summary":"콜라비는 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1주예요."},
    "v41": {"storage":{"fridge":"1~2주"},"sources":["osu"],"summary":"생강은 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~2주예요."},
    "v49": {"storage":{"room":"서늘하고 어두운 곳에서 2~6주"},"sources":["ndsu","vt"],"summary":"단호박은 냉장고보다 서늘하고 어둡고 바람이 통하는 곳이 좋아요. 실온 기준은 서늘하고 어두운 곳에서 2~6주예요."},
    "v50": {"storage":{"room":"서늘하고 어두운 곳에서 2~6주"},"sources":["ndsu","vt"],"summary":"늙은호박은 냉장고보다 서늘하고 어둡고 바람이 통하는 곳이 좋아요. 실온 기준은 서늘하고 어두운 곳에서 2~6주예요."},
    "sweet-potato": {"storage":{"room":"서늘하고 어두운 곳에서 2~3주"},"sources":["ndsu","vt"],"summary":"고구마는 찬 곳에 약해요. 신문지에 싸서 서늘하고 바람이 통하는 곳에 두세요. 실온 기준은 서늘하고 어두운 곳에서 2~3주예요."},
    "v76": {"storage":{"room":"서늘하고 어두운 곳에서 2~3주"},"sources":["ndsu","vt"],"summary":"자색 고구마는 냉장고보다 서늘하고 어둡고 바람이 통하는 곳이 좋아요. 실온 기준은 서늘하고 어두운 곳에서 2~3주예요."},
    "v52": {"storage":{"fridge":"4~7일"},"sources":["ndsu","vt"],"summary":"가지는 무르기 쉬워요. 물기를 닦고 냉장해서 빨리 드세요. 냉장 기준은 4~7일이에요."},
    "v61": {"storage":{"fridge":"3~5일","freezer":"8~12개월 (데쳐서)"},"sources":["ndsu","uky"],"summary":"완두콩 (생)은 물기를 닦고 하나씩 싸서 냉장고 채소칸에 두세요. 냉장 기준은 3~5일이에요."},
    "v64": {"storage":{"fridge":"3~5일","freezer":"8개월 (데쳐서)"},"sources":["ndsu","vt"],"summary":"껍질콩 (그린빈)은 물기를 닦고 하나씩 싸서 냉장고 채소칸에 두세요. 냉장 기준은 3~5일이에요."},
    "v65": {"storage":{"fridge":"2~4일 (세워서)","freezer":"5개월 (데쳐서)"},"sources":["ndsu","vt"],"summary":"아스파라거스는 세워서 냉장하면 덜 시들어요. 냉장 기준은 2~4일이에요."},
    "v66": {"storage":{"fridge":"1~2주 (세워서)","freezer":"10~12개월 (데쳐서)"},"sources":["ndsu","vt"],"summary":"셀러리는 세워서 냉장하면 덜 시들어요. 냉장 기준은 1~2주예요."},
    "v71": {"storage":{"room":"서늘하고 바람 잘 통하는 곳에서 5~8개월"},"sources":["tamu2"],"summary":"통마늘은 통째로는 바람이 잘 통하는 서늘한 곳에, 손질한 것은 밀폐해서 냉장하세요. 실온 기준은 서늘하고 바람 잘 통하는 곳에서 5~8개월이에요."},
    "v102": {"storage":{"fridge":"2~3일"},"sources":["ndsu","tamu2"],"summary":"오크라는 무르기 쉬워요. 물기를 닦고 냉장해서 빨리 드세요. 냉장 기준은 2~3일이에요."},
    "v104": {"storage":{"fridge":"2~3일"},"sources":["uky","tamu2"],"summary":"아티초크는 세워서 냉장하면 덜 시들어요. 냉장 기준은 2~3일이에요."},
    "v97": {"storage":{"fridge":"7~10일 (젖은 키친타월에 싸서)"},"sources":["osu"],"summary":"로즈마리 같은 허브는 젖은 키친타월에 싸서 냉장하거나, 줄기를 물컵에 꽂아 두세요. 냉장 기준은 7~10일이에요."},
    "v98": {"storage":{"fridge":"7~10일 (젖은 키친타월에 싸서)"},"sources":["osu"],"summary":"타임 같은 허브는 젖은 키친타월에 싸서 냉장하거나, 줄기를 물컵에 꽂아 두세요. 냉장 기준은 7~10일이에요."},
    "v91": {"storage":{"room":"밀봉해서 서늘한 곳에서 6~12개월"},"sources":["tamu2","vt"],"summary":"무말랭이는 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 실온 기준은 밀봉해서 서늘한 곳에서 6~12개월이에요."},
    "v92": {"storage":{"room":"밀봉해서 서늘한 곳에서 6~12개월"},"sources":["tamu2","vt"],"summary":"말린 고사리는 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 실온 기준은 밀봉해서 서늘한 곳에서 6~12개월이에요."},
    "v93": {"storage":{"room":"밀봉해서 서늘한 곳에서 6~12개월"},"sources":["tamu2","vt"],"summary":"말린 나물 (묵나물)은 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 실온 기준은 밀봉해서 서늘한 곳에서 6~12개월이에요."},
    "kiwi": {"storage":{"fridge":"3~6일 (익은 뒤)"},"sources":["ndsu","tamu2"],"summary":"딱딱한 키위는 실온에서 익히고, 말랑해지면 냉장해서 드세요. 냉장 기준은 3~6일이에요."},
    "fr57": {"storage":{"fridge":"3~6일 (익은 뒤)"},"sources":["ndsu","tamu2"],"summary":"덜 익은 골드키위는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 3~6일이에요."},
    "fr58": {"storage":{"fridge":"3~6일 (익은 뒤)"},"sources":["ndsu","tamu2"],"summary":"덜 익은 레드키위는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 3~6일이에요."},
    "mango": {"storage":{"fridge":"5~7일 (익은 뒤)","freezer":"6~8개월 (썰어서)"},"sources":["ndsu","tamu2"],"summary":"망고는 실온에서 말랑해질 때까지 익힌 뒤 냉장하세요. 냉장 기준은 5~7일이에요."},
    "fr46": {"storage":{"fridge":"5~7일 (익은 뒤)","freezer":"6~8개월 (썰어서)"},"sources":["ndsu","tamu2"],"summary":"덜 익은 애플망고는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 5~7일이에요."},
    "fr47": {"storage":{"fridge":"1주 (익은 뒤)","freezer":"6~8개월 (썰어서)"},"sources":["ndsu"],"summary":"덜 익은 파파야는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 1주예요."},
    "fr54": {"storage":{"fridge":"1~4일 (익은 뒤)"},"sources":["ndsu","uky"],"summary":"덜 익은 구아바는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "fr62": {"storage":{"fridge":"3~5일 (익은 뒤)"},"sources":["ndsu"],"summary":"덜 익은 플랜틴은 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "fr37": {"storage":{"fridge":"2~5일 (익은 뒤)"},"sources":["ndsu","vt"],"summary":"덜 익은 살구는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 2~5일이에요."},
    "fr23": {"storage":{"fridge":"2~3일 (씻지 않고)","freezer":"8~12개월"},"sources":["ndsu","uky"],"summary":"체리는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 2~3일이에요."},
    "fr27": {"storage":{"fridge":"2~3일 (베리류 전체 기준)","freezer":"8~12개월"},"sources":["ndsu","uky"],"summary":"오디는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 2~3일이에요."},
    "fr28": {"storage":{"fridge":"2~3일 (베리류 전체 기준)","freezer":"8~12개월"},"sources":["ndsu","uky"],"summary":"아로니아는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 2~3일이에요."},
    "fr29": {"storage":{"fridge":"2~3일 (베리류 전체 기준)","freezer":"8~12개월"},"sources":["ndsu","uky"],"summary":"구스베리는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 2~3일이에요."},
    "fr30": {"storage":{"fridge":"2~3일 (베리류 전체 기준)","freezer":"8~12개월"},"sources":["ndsu","uky"],"summary":"산딸기는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 2~3일이에요."},
    "fr32": {"storage":{"fridge":"2~3일 (베리류 전체 기준)","freezer":"8~12개월"},"sources":["ndsu","uky"],"summary":"복분자는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 2~3일이에요."},
    "fr100": {"storage":{"fridge":"2~3일 (베리류 전체 기준)","freezer":"8~12개월"},"sources":["ndsu","uky"],"summary":"블랙커런트는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 2~3일이에요."},
    "fr16": {"storage":{"fridge":"10~21일 (감귤류 전체 기준)"},"sources":["unl","ndsu"],"summary":"유자는 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "fr17": {"storage":{"fridge":"10~21일 (감귤류 전체 기준)"},"sources":["unl","ndsu"],"summary":"금귤 (낑깡)은 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "fr18": {"storage":{"fridge":"10~21일 (감귤류 전체 기준)"},"sources":["unl","ndsu"],"summary":"청귤은 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "fr66": {"storage":{"fridge":"10~21일 (감귤류 전체 기준)"},"sources":["unl","ndsu"],"summary":"유자 (청 만들기용)은 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "fr96": {"storage":{"fridge":"10~21일 (감귤류 전체 기준)"},"sources":["unl","ndsu"],"summary":"청견은 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "fr98": {"storage":{"fridge":"10~21일 (감귤류 전체 기준)"},"sources":["unl","ndsu"],"summary":"포멜로는 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "fr101": {"storage":{"fridge":"10~21일 (감귤류 전체 기준)"},"sources":["unl","ndsu"],"summary":"하귤은 밀봉해서 냉장하면 수분이 덜 날아가요. 냉장 기준은 10~21일이에요."},
    "fr80": {"storage":{"fridge":"4일 (밀폐 용기에)"},"sources":["vt"],"summary":"자른 자른 파인애플은 실온에 두지 말고 밀폐해서 냉장하고 빨리 드세요. 냉장 기준은 4일이에요."},
    "fr82": {"storage":{"fridge":"4일 (밀폐 용기에)"},"sources":["vt"],"summary":"자른 자른 참외는 실온에 두지 말고 밀폐해서 냉장하고 빨리 드세요. 냉장 기준은 4일이에요."},
    "fr83": {"storage":{"fridge":"4일 (밀폐 용기에)"},"sources":["vt"],"summary":"자른 깎은 사과는 실온에 두지 말고 밀폐해서 냉장하고 빨리 드세요. 냉장 기준은 4일이에요."},
    "fr84": {"storage":{"fridge":"4일 (밀폐 용기에)"},"sources":["vt"],"summary":"자른 깎은 배는 실온에 두지 말고 밀폐해서 냉장하고 빨리 드세요. 냉장 기준은 4일이에요."},
    "fr85": {"storage":{"fridge":"4일 (밀폐 용기에)"},"sources":["vt"],"summary":"자른 자른 망고는 실온에 두지 말고 밀폐해서 냉장하고 빨리 드세요. 냉장 기준은 4일이에요."},
    "fr86": {"storage":{"fridge":"4일 (밀폐 용기에)"},"sources":["vt"],"summary":"자른 과일 컵 (생과일)은 실온에 두지 말고 밀폐해서 냉장하고 빨리 드세요. 냉장 기준은 4일이에요."},
    "fr69": {"storage":{"room":"개봉 후 1개월","fridge":"개봉 후 6개월"},"sources":["vt"],"summary":"건포도는 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "fr70": {"storage":{"room":"개봉 후 1개월","fridge":"개봉 후 6개월"},"sources":["vt"],"summary":"건자두 (푸룬)은 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "fr71": {"storage":{"room":"개봉 후 1개월","fridge":"개봉 후 6개월"},"sources":["vt"],"summary":"건망고는 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "fr72": {"storage":{"room":"개봉 후 1개월","fridge":"개봉 후 6개월"},"sources":["vt"],"summary":"건무화과는 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "fr73": {"storage":{"room":"개봉 후 1개월","fridge":"개봉 후 6개월"},"sources":["vt"],"summary":"대추 (말린 것)은 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "fr74": {"storage":{"room":"개봉 후 1개월","fridge":"개봉 후 6개월"},"sources":["vt"],"summary":"건크랜베리는 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "fr75": {"storage":{"room":"개봉 후 1개월","fridge":"개봉 후 6개월"},"sources":["vt"],"summary":"건살구는 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "fr76": {"storage":{"room":"개봉 후 1개월","fridge":"개봉 후 6개월"},"sources":["vt"],"summary":"건블루베리는 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "fr87": {"storage":{"freezer":"10~18개월"},"sources":["vt"],"summary":"냉동 과일 믹스는 냉동실에 두고 쓸 만큼만 꺼내세요. 녹인 것은 다시 얼리지 말고 바로 드세요. 냉동 기준은 10~18개월이에요."},
    "fr88": {"storage":{"freezer":"10~18개월"},"sources":["vt"],"summary":"냉동 블루베리는 냉동실에 두고 쓸 만큼만 꺼내세요. 녹인 것은 다시 얼리지 말고 바로 드세요. 냉동 기준은 10~18개월이에요."},
    "fr89": {"storage":{"freezer":"10~18개월"},"sources":["vt"],"summary":"냉동 딸기는 냉동실에 두고 쓸 만큼만 꺼내세요. 녹인 것은 다시 얼리지 말고 바로 드세요. 냉동 기준은 10~18개월이에요."},
    "fr90": {"storage":{"freezer":"10~18개월"},"sources":["vt"],"summary":"냉동 망고는 냉동실에 두고 쓸 만큼만 꺼내세요. 녹인 것은 다시 얼리지 말고 바로 드세요. 냉동 기준은 10~18개월이에요."},
    "d20": {"storage":{},"sources":["unl"],"summary":"락토프리 우유는 냉장 보관하고 포장에 적힌 기한 안에 드세요. 개봉 후에는 가능한 빨리 마시세요. 개봉 후 냉장 기준은 7일이에요.","opened":{"fridge":"7일"}},
    "d21": {"storage":{},"sources":["unl"],"summary":"초코우유는 냉장 보관하고 포장에 적힌 기한 안에 드세요. 개봉 후에는 가능한 빨리 마시세요. 개봉 후 냉장 기준은 7일이에요.","opened":{"fridge":"7일"}},
    "d22": {"storage":{},"sources":["unl"],"summary":"딸기우유는 냉장 보관하고 포장에 적힌 기한 안에 드세요. 개봉 후에는 가능한 빨리 마시세요. 개봉 후 냉장 기준은 7일이에요.","opened":{"fridge":"7일"}},
    "d23": {"storage":{},"sources":["unl"],"summary":"바나나우유는 냉장 보관하고 포장에 적힌 기한 안에 드세요. 개봉 후에는 가능한 빨리 마시세요. 개봉 후 냉장 기준은 7일이에요.","opened":{"fridge":"7일"}},
    "d24": {"storage":{},"sources":["unl"],"summary":"커피우유는 냉장 보관하고 포장에 적힌 기한 안에 드세요. 개봉 후에는 가능한 빨리 마시세요. 개봉 후 냉장 기준은 7일이에요.","opened":{"fridge":"7일"}},
    "d26": {"storage":{},"sources":["vt"],"summary":"멸균우유는 멸균 제품이라 개봉 전에는 실온에 둘 수 있지만, 개봉 후에는 꼭 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 5~7일이에요.","opened":{"fridge":"5~7일"}},
    "d27": {"storage":{},"sources":["vt","unl"],"summary":"멸균 두유는 멸균 제품이라 개봉 전에는 실온에 둘 수 있지만, 개봉 후에는 꼭 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 7~10일이에요.","opened":{"fridge":"7~10일"}},
    "d29": {"storage":{"fridge":"10일","freezer":"2개월 (요리용)"},"sources":["uky","vt"],"summary":"생크림은 냉장 보관하고, 개봉 후에는 덜어 쓸 때 깨끗한 도구를 쓰고 빨리 드세요. 냉장 기준은 10일이에요."},
    "d30": {"storage":{"fridge":"10일","freezer":"2개월 (요리용)"},"sources":["uky","vt"],"summary":"휘핑크림은 냉장 보관하고, 개봉 후에는 덜어 쓸 때 깨끗한 도구를 쓰고 빨리 드세요. 냉장 기준은 10일이에요."},
    "d34": {"storage":{"fridge":"1~2주","freezer":"3개월 (요리용)"},"sources":["ndsu","vt"],"summary":"버터밀크는 냉장 보관하고, 개봉 후에는 덜어 쓸 때 깨끗한 도구를 쓰고 빨리 드세요. 냉장 기준은 1~2주예요."},
    "d35": {"storage":{"fridge":"3~4일","freezer":"4개월 (요리용)"},"sources":["uky","vt"],"summary":"하프앤하프는 냉장 보관하고, 개봉 후에는 덜어 쓸 때 깨끗한 도구를 쓰고 빨리 드세요. 냉장 기준은 3~4일이에요."},
    "d36": {"storage":{"fridge":"3주"},"sources":["vt"],"summary":"커피 크리머 (액상)은 냉장 보관하고, 개봉 후에는 덜어 쓸 때 깨끗한 도구를 쓰고 빨리 드세요. 냉장 기준은 3주예요."},
    "d47": {"storage":{"fridge":"6개월","freezer":"6~9개월 (소분해서)"},"sources":["ndsu"],"summary":"마가린은 냉장 보관하고, 오래 쓸 양은 나눠서 냉동하면 좋아요. 냉장 기준은 6개월이에요."},
    "d50": {"storage":{"room":"개봉 후 3개월"},"sources":["vt"],"summary":"전지분유는 습기를 피해 뚜껑을 꼭 닫아 서늘한 곳에 두세요. 개봉 후 실온 기준은 3개월이에요."},
    "d52": {"storage":{"room":"개봉 후 2~3개월"},"sources":["vt"],"summary":"커피 크리머 (가루)는 습기를 피해 뚜껑을 꼭 닫아 서늘한 곳에 두세요. 개봉 후 실온 기준은 2~3개월이에요."},
    "d53": {"storage":{},"sources":["ndsu","vt"],"summary":"연유는 개봉 전에는 실온에, 개봉 후에는 다른 용기에 옮겨 냉장하세요. 개봉 후 냉장 기준은 4~5일이에요.","opened":{"fridge":"4~5일"}},
    "d54": {"storage":{},"sources":["ndsu","vt"],"summary":"무가당 연유 (에바포레이티드)는 개봉 전에는 실온에, 개봉 후에는 다른 용기에 옮겨 냉장하세요. 개봉 후 냉장 기준은 4~5일이에요.","opened":{"fridge":"4~5일"}},
    "d57": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["vt","uky"],"summary":"그라나 파다노는 단단한 치즈라 랩으로 꼭 싸서 냉장하세요. 작은 곰팡이는 주변을 넉넉히 잘라 내고 먹을 수 있어요. 냉장 기준은 개봉 후 3~4주예요."},
    "d58": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["vt","uky"],"summary":"페코리노 로마노는 단단한 치즈라 랩으로 꼭 싸서 냉장하세요. 작은 곰팡이는 주변을 넉넉히 잘라 내고 먹을 수 있어요. 냉장 기준은 개봉 후 3~4주예요."},
    "d59": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["vt","uky"],"summary":"만체고는 단단한 치즈라 랩으로 꼭 싸서 냉장하세요. 작은 곰팡이는 주변을 넉넉히 잘라 내고 먹을 수 있어요. 냉장 기준은 개봉 후 3~4주예요."},
    "d60": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["vt","uky"],"summary":"아시아고는 단단한 치즈라 랩으로 꼭 싸서 냉장하세요. 작은 곰팡이는 주변을 넉넉히 잘라 내고 먹을 수 있어요. 냉장 기준은 개봉 후 3~4주예요."},
    "d61": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["vt","uky"],"summary":"콩테는 단단한 치즈라 랩으로 꼭 싸서 냉장하세요. 작은 곰팡이는 주변을 넉넉히 잘라 내고 먹을 수 있어요. 냉장 기준은 개봉 후 3~4주예요."},
    "d64": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["vt","uky"],"summary":"미모레트는 단단한 치즈라 랩으로 꼭 싸서 냉장하세요. 작은 곰팡이는 주변을 넉넉히 잘라 내고 먹을 수 있어요. 냉장 기준은 개봉 후 3~4주예요."},
    "d65": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["vt","uky"],"summary":"고다치즈는 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 3~4주예요."},
    "d66": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["vt","uky"],"summary":"에담치즈는 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 3~4주예요."},
    "d68": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["vt","uky"],"summary":"몬테레이 잭은 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 3~4주예요."},
    "d69": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["vt","uky"],"summary":"콜비잭은 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 3~4주예요."},
    "d70": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["vt","uky"],"summary":"페퍼잭은 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 3~4주예요."},
    "d71": {"storage":{"fridge":"개봉 후 3~4주","freezer":"6개월 (요리용)"},"sources":["vt","uky"],"summary":"프로볼로네는 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 3~4주예요."},
    "d75": {"storage":{"fridge":"개봉 후 3~4주","freezer":"4개월 (요리용)"},"sources":["uky"],"summary":"슬라이스 치즈는 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 3~4주예요."},
    "d92": {"storage":{},"sources":["tamu2","osu"],"summary":"리코타는 숙성하지 않은 생치즈라 오래가지 않아요. 냉장하고 개봉 후 가능한 빨리 드세요. 개봉 후 냉장 기준은 5일이에요.","opened":{"fridge":"5일"}},
    "d98": {"storage":{},"sources":["vt","uky"],"summary":"카테지 치즈 (저지방)은 숙성하지 않은 생치즈라 오래가지 않아요. 냉장하고 개봉 후 가능한 빨리 드세요. 개봉 후 냉장 기준은 1주예요.","opened":{"fridge":"1주"}},
    "oyster-sauce": {"storage":{},"sources":["fk"],"summary":"개봉 후에는 반드시 냉장 보관하세요. 해산물이 들어가 상온에서 쉽게 변해요. 개봉 후 냉장 기준은 3~6개월이에요.","opened":{"fridge":"3~6개월"}},
    "s41": {"storage":{},"sources":["fk"],"summary":"해선장은 장류를 섞어 만든 양념이라 개봉 후 냉장하고, 덜어 쓸 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 3~6개월이에요.","opened":{"fridge":"3~6개월"}},
    "s10": {"storage":{},"sources":["fk"],"summary":"데리야키 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월"}},
    "s5": {"storage":{"room":"개봉 후 6개월"},"sources":["fk"],"summary":"타바스코는 산도가 높아 실온 보관해도 돼요. 뚜껑을 꼭 닫아 서늘한 곳에 두세요. 개봉 후 실온 기준은 6개월이에요."},
    "s6": {"storage":{},"sources":["fk"],"summary":"스리라차는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 실온 기준은 6개월이에요.","opened":{"room":"6개월"}},
    "s12": {"storage":{},"sources":["uky","fk"],"summary":"칠리소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 6개월이에요.","opened":{"fridge":"6개월"}},
    "s40": {"storage":{},"sources":["uky","fk"],"summary":"칵테일 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 6개월이에요.","opened":{"fridge":"6개월"}},
    "s29": {"storage":{"fridge":"개봉 후 7일"},"sources":["fk"],"summary":"바질 페스토는 직접 만들거나 생재료로 만든 소스라 냉장하고 며칠 안에 드세요. 많으면 소분해서 냉동하세요. 냉장 기준은 개봉 후 7일이에요."},
    "s39": {"storage":{},"sources":["fk"],"summary":"홀스래디시는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 3~4개월이에요.","opened":{"fridge":"3~4개월"}},
    "s30": {"storage":{},"sources":["ndsu"],"summary":"피자 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 3~5일이에요.","opened":{"fridge":"3~5일"}},
    "s34": {"storage":{"fridge":"1~2일","freezer":"2~3개월 (소분해서)"},"sources":["uky"],"summary":"그레이비 소스는 직접 만들거나 생재료로 만든 소스라 냉장하고 며칠 안에 드세요. 많으면 소분해서 냉동하세요. 냉장 기준은 1~2일이에요."},
    "s18": {"storage":{},"sources":["vt","fk"],"summary":"참깨 드레싱은 마요네즈가 들어간 소스라 개봉 후 냉장하고, 실온에 오래 두지 마세요. 개봉 후 냉장 기준은 1~3개월이에요.","opened":{"fridge":"1~3개월"}},
    "s19": {"storage":{},"sources":["vt","fk"],"summary":"오리엔탈 드레싱은 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1~3개월이에요.","opened":{"fridge":"1~3개월"}},
    "s20": {"storage":{},"sources":["vt","fk"],"summary":"발사믹 드레싱은 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1~3개월이에요.","opened":{"fridge":"1~3개월"}},
    "s21": {"storage":{},"sources":["vt","fk"],"summary":"유자 드레싱은 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1~3개월이에요.","opened":{"fridge":"1~3개월"}},
    "s93": {"storage":{},"sources":["vt"],"summary":"초콜릿 시럽은 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 6개월이에요.","opened":{"fridge":"6개월"}},
    "s90": {"storage":{},"sources":["vt"],"summary":"메이플 시럽은 개봉 전에는 서늘한 곳에, 개봉 후에는 냉장하세요. 곰팡이가 보이면 통째로 버려야 해요. 개봉 후 냉장 기준은 6개월이에요.","opened":{"fridge":"6개월"}},
    "s89": {"storage":{"room":"2년"},"sources":["vt","unl"],"summary":"꿀은 당분이 많아 개봉 후에도 실온 보관이 가능해요. 뚜껑을 꼭 닫고 물기가 들어가지 않게 하세요. 실온 기준은 2년이에요."},
    "s82": {"storage":{"room":"개봉 후 1년"},"sources":["ndsu","unl"],"summary":"사과식초는 산도가 높아 실온 보관해도 돼요. 뚜껑을 꼭 닫아 서늘한 곳에 두세요. 개봉 후 실온 기준은 1년이에요."},
    "s83": {"storage":{"room":"개봉 후 1년"},"sources":["ndsu","unl"],"summary":"현미식초는 산도가 높아 실온 보관해도 돼요. 뚜껑을 꼭 닫아 서늘한 곳에 두세요. 개봉 후 실온 기준은 1년이에요."},
    "s84": {"storage":{"room":"개봉 후 1년"},"sources":["ndsu","unl"],"summary":"발사믹 식초는 산도가 높아 실온 보관해도 돼요. 뚜껑을 꼭 닫아 서늘한 곳에 두세요. 개봉 후 실온 기준은 1년이에요."},
    "s99": {"storage":{"room":"개봉 후 2~3개월"},"sources":["vt","unl"],"summary":"땅콩버터는 당분이 많아 개봉 후에도 실온 보관이 가능해요. 뚜껑을 꼭 닫고 물기가 들어가지 않게 하세요. 개봉 후 실온 기준은 2~3개월이에요."},
    "s101": {"storage":{"room":"개봉 후 3~5개월"},"sources":["vt","ndsu"],"summary":"올리브유는 빛과 열에 약해요. 뚜껑을 꼭 닫아 서늘하고 어두운 곳에 두세요. 개봉 후 실온 기준은 3~5개월이에요."},
    "s102": {"storage":{"room":"개봉 후 3~5개월"},"sources":["vt","ndsu"],"summary":"식용유는 빛과 열에 약해요. 뚜껑을 꼭 닫아 서늘하고 어두운 곳에 두세요. 개봉 후 실온 기준은 3~5개월이에요."},
    "s103": {"storage":{"room":"개봉 후 3~5개월"},"sources":["vt","ndsu"],"summary":"포도씨유는 빛과 열에 약해요. 뚜껑을 꼭 닫아 서늘하고 어두운 곳에 두세요. 개봉 후 실온 기준은 3~5개월이에요."},
    "s104": {"storage":{"room":"개봉 후 3~5개월"},"sources":["vt","ndsu"],"summary":"카놀라유는 빛과 열에 약해요. 뚜껑을 꼭 닫아 서늘하고 어두운 곳에 두세요. 개봉 후 실온 기준은 3~5개월이에요."},
    "m70": {"storage":{"fridge":"1~2일","freezer":"1~2개월 (손질해서)"},"sources":["uky","tamu2"],"summary":"닭똥집 (모래주머니) 같은 내장·부속 부위는 일반 고기보다 빨리 상해요. 가능한 빨리 요리하거나 바로 냉동하세요. 냉장 기준은 1~2일이에요."},
    "m77": {"storage":{"fridge":"1~2일","freezer":"1~2개월 (손질해서)"},"sources":["uky","tamu2"],"summary":"곱창 (생) 같은 내장·부속 부위는 일반 고기보다 빨리 상해요. 가능한 빨리 요리하거나 바로 냉동하세요. 냉장 기준은 1~2일이에요."},
    "m78": {"storage":{"fridge":"1~2일","freezer":"1~2개월 (손질해서)"},"sources":["uky","tamu2"],"summary":"대창 (생) 같은 내장·부속 부위는 일반 고기보다 빨리 상해요. 가능한 빨리 요리하거나 바로 냉동하세요. 냉장 기준은 1~2일이에요."},
    "m79": {"storage":{"fridge":"1~2일","freezer":"1~2개월 (손질해서)"},"sources":["uky","tamu2"],"summary":"막창 (생) 같은 내장·부속 부위는 일반 고기보다 빨리 상해요. 가능한 빨리 요리하거나 바로 냉동하세요. 냉장 기준은 1~2일이에요."},
    "m80": {"storage":{"fridge":"1~2일","freezer":"1~2개월 (손질해서)"},"sources":["uky","tamu2"],"summary":"소 양 (생) 같은 내장·부속 부위는 일반 고기보다 빨리 상해요. 가능한 빨리 요리하거나 바로 냉동하세요. 냉장 기준은 1~2일이에요."},
    "m81": {"storage":{"fridge":"1~2일","freezer":"1~2개월 (손질해서)"},"sources":["uky","tamu2"],"summary":"천엽 같은 내장·부속 부위는 일반 고기보다 빨리 상해요. 가능한 빨리 요리하거나 바로 냉동하세요. 냉장 기준은 1~2일이에요."},
    "m82": {"storage":{"fridge":"1~2일","freezer":"1~2개월 (손질해서)"},"sources":["uky","tamu2"],"summary":"소 간 같은 내장·부속 부위는 일반 고기보다 빨리 상해요. 가능한 빨리 요리하거나 바로 냉동하세요. 냉장 기준은 1~2일이에요."},
    "m83": {"storage":{"fridge":"1~2일","freezer":"1~2개월 (손질해서)"},"sources":["uky","tamu2"],"summary":"돼지 간 같은 내장·부속 부위는 일반 고기보다 빨리 상해요. 가능한 빨리 요리하거나 바로 냉동하세요. 냉장 기준은 1~2일이에요."},
    "m84": {"storage":{"fridge":"1~2일","freezer":"1~2개월 (손질해서)"},"sources":["uky","tamu2"],"summary":"염통 같은 내장·부속 부위는 일반 고기보다 빨리 상해요. 가능한 빨리 요리하거나 바로 냉동하세요. 냉장 기준은 1~2일이에요."},
    "m85": {"storage":{"fridge":"1~2일","freezer":"1~2개월 (손질해서)"},"sources":["uky","tamu2"],"summary":"우설 (소 혀) 같은 내장·부속 부위는 일반 고기보다 빨리 상해요. 가능한 빨리 요리하거나 바로 냉동하세요. 냉장 기준은 1~2일이에요."},
    "m69": {"storage":{"fridge":"1~2일"},"sources":["vt"],"summary":"닭발 같은 내장·부속 부위는 일반 고기보다 빨리 상해요. 가능한 빨리 요리하거나 바로 냉동하세요. 냉장 기준은 1~2일이에요."},
    "m103": {"storage":{"fridge":"개봉 후 2~3주","freezer":"1~2개월"},"sources":["vt"],"summary":"살라미 같은 말린 고기는 개봉 전 서늘한 곳에 두고, 개봉 후에는 밀봉해서 빨리 드세요. 포장에 냉장 표시가 있으면 따르세요. 냉장 기준은 개봉 후 2~3주예요."},
    "m104": {"storage":{"fridge":"개봉 후 2~3주","freezer":"1~2개월"},"sources":["vt"],"summary":"페퍼로니 같은 말린 고기는 개봉 전 서늘한 곳에 두고, 개봉 후에는 밀봉해서 빨리 드세요. 포장에 냉장 표시가 있으면 따르세요. 냉장 기준은 개봉 후 2~3주예요."},
    "m107": {"storage":{"fridge":"개봉 후 2~3주","freezer":"1~2개월"},"sources":["vt"],"summary":"육포 같은 말린 고기는 개봉 전 서늘한 곳에 두고, 개봉 후에는 밀봉해서 빨리 드세요. 포장에 냉장 표시가 있으면 따르세요. 냉장 기준은 개봉 후 2~3주예요."},
    "sf23": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"갈치는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf24": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"조기는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf25": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"도미는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf26": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"농어는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf27": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"병어는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf28": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"민어는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf29": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"아귀는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf31": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"가오리는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf32": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"임연수는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf34": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"멸치 (생)은 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf35": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"빙어는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf36": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"도루묵은 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf37": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"양미리는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf38": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"붕장어는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf51": {"storage":{"fridge":"살아 있는 것 2~3일"},"sources":["uky"],"summary":"꼬막은 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 살아 있는 것 2~3일이에요."},
    "sf52": {"storage":{"fridge":"살아 있는 것 2~3일"},"sources":["uky"],"summary":"새꼬막은 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 살아 있는 것 2~3일이에요."},
    "sf53": {"storage":{"fridge":"살아 있는 것 2~3일"},"sources":["uky"],"summary":"피조개는 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 살아 있는 것 2~3일이에요."},
    "sf54": {"storage":{"fridge":"살아 있는 것 2~3일"},"sources":["uky"],"summary":"새조개는 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 살아 있는 것 2~3일이에요."},
    "sf55": {"storage":{"fridge":"살아 있는 것 2~3일"},"sources":["uky"],"summary":"맛조개는 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 살아 있는 것 2~3일이에요."},
    "sf56": {"storage":{"fridge":"살아 있는 것 2~3일"},"sources":["uky"],"summary":"재첩은 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 살아 있는 것 2~3일이에요."},
    "sf95": {"storage":{"fridge":"5~8일","freezer":"2개월"},"sources":["ndsu"],"summary":"훈제연어는 포장의 보관 방법과 기한을 따르고, 개봉 후에는 밀봉해서 냉장하고 빨리 드세요. 냉장 기준은 5~8일이에요."},
    "sf97": {"storage":{"fridge":"2주","freezer":"9개월"},"sources":["uky"],"summary":"게맛살은 포장의 보관 방법과 기한을 따르고, 개봉 후에는 밀봉해서 냉장하고 빨리 드세요. 냉장 기준은 2주예요."},
    "sf118": {"storage":{},"sources":["ndsu","vt"],"summary":"골뱅이캔 통조림은 개봉 전 실온에 두고, 개봉 후에는 다른 용기에 옮겨 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 3~4일이에요.","opened":{"fridge":"3~4일 (다른 용기에 옮겨서)"}},
    "donut": {"storage":{"room":"밀봉해서 1~2일","fridge":"2일"},"sources":["ndsu","vt"],"summary":"도넛처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 냉장 기준은 2일이에요."},
    "muffin": {"storage":{"room":"밀봉해서 3~7일","fridge":"7~10일","freezer":"6개월 (하나씩 싸서)"},"sources":["vt"],"summary":"머핀처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 냉장 기준은 7~10일이에요."},
    "cookie": {"storage":{"room":"밀봉해서 5~7일","freezer":"4~6개월 (하나씩 싸서)"},"sources":["uky"],"summary":"쿠키처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 실온 기준은 밀봉해서 5~7일이에요."},
    "ice-cream": {"storage":{"freezer":"2~6개월"},"sources":["uky","vt"],"summary":"아이스크림은 항상 냉동하고, 녹았다가 다시 언 것은 식감과 위생이 모두 나빠져요. 냉동 기준은 2~6개월이에요."},
    "bread": {"storage":{"freezer":"3~5개월 (한 장씩)"},"sources":["vt","ndsu"],"summary":"며칠 안에 먹을 건 실온에, 오래 둘 건 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 냉동 기준은 3~5개월이에요."},
    "tofu": {"storage":{"freezer":"1개월"},"sources":["uky"],"summary":"개봉 전에는 표시된 날짜까지 냉장하고, 남은 두부는 물에 잠기게 담아 냉장한 뒤 빨리 드세요. 개봉 후 냉장 기준은 1주예요.","opened":{"fridge":"1주 (물에 담가)"}},
    "kimchi": {"storage":{"fridge":"3개월 (김치냉장고는 6개월)"},"sources":["rdak"],"summary":"김치는 0℃ 전후의 낮은 온도에서 온도 변화 없이 보관할수록 맛이 오래가요. 김치냉장고가 있으면 가장 좋아요. 냉장 기준은 3개월이에요."},
    "gochujang": {"storage":{},"sources":["maeil"],"summary":"장류는 \"품질유지기한\"이 표시되는 식품이에요. 개봉 후에는 냉장 보관하고, 젖은 숟가락이 들어가지 않게 하세요. 개봉 후 냉장 기준은 3~6개월이에요.","opened":{"fridge":"3~6개월"}},
    "doenjang": {"storage":{},"sources":["maeil"],"summary":"된장도 품질유지기한 표시 식품이에요. 개봉 후에는 표면을 평평하게 눌러 냉장 보관하세요. 개봉 후 냉장 기준은 3~6개월이에요.","opened":{"fridge":"3~6개월"}},
    "ssamjang": {"storage":{},"sources":["maeil"],"summary":"개봉 후에는 냉장 보관하고, 고기 먹을 때 쓴 숟가락을 그대로 넣지 마세요. 개봉 후 냉장 기준은 3~6개월이에요.","opened":{"fridge":"3~6개월"}},
    "sf101": {"storage":{"freezer":"6개월 (밀봉해서)"},"sources":["mof"],"summary":"마른 멸치는 습기를 피해 밀봉하고, 오래 둘 거라면 냉동하면 눅눅해지거나 기름 쩐내가 나는 걸 막을 수 있어요. 냉동 기준은 6개월이에요."},
    "sf102": {"storage":{"freezer":"6개월 (밀봉해서)"},"sources":["mof"],"summary":"마른 오징어는 습기를 피해 밀봉하고, 오래 둘 거라면 냉동하면 눅눅해지거나 기름 쩐내가 나는 걸 막을 수 있어요. 냉동 기준은 6개월이에요."},
    "sf103": {"storage":{"freezer":"6개월 (밀봉해서)"},"sources":["mof"],"summary":"황태는 습기를 피해 밀봉하고, 오래 둘 거라면 냉동하면 눅눅해지거나 기름 쩐내가 나는 걸 막을 수 있어요. 냉동 기준은 6개월이에요."},
    "sf104": {"storage":{"freezer":"6개월 (밀봉해서)"},"sources":["mof"],"summary":"북어채는 습기를 피해 밀봉하고, 오래 둘 거라면 냉동하면 눅눅해지거나 기름 쩐내가 나는 걸 막을 수 있어요. 냉동 기준은 6개월이에요."},
    "sf105": {"storage":{"freezer":"6개월 (밀봉해서)"},"sources":["mof"],"summary":"쥐포는 습기를 피해 밀봉하고, 오래 둘 거라면 냉동하면 눅눅해지거나 기름 쩐내가 나는 걸 막을 수 있어요. 냉동 기준은 6개월이에요."},
    "sf106": {"storage":{"freezer":"6개월 (밀봉해서)"},"sources":["mof"],"summary":"노가리는 습기를 피해 밀봉하고, 오래 둘 거라면 냉동하면 눅눅해지거나 기름 쩐내가 나는 걸 막을 수 있어요. 냉동 기준은 6개월이에요."},
    "sf107": {"storage":{"freezer":"6개월 (밀봉해서)"},"sources":["mof"],"summary":"건새우는 습기를 피해 밀봉하고, 오래 둘 거라면 냉동하면 눅눅해지거나 기름 쩐내가 나는 걸 막을 수 있어요. 냉동 기준은 6개월이에요."},
    "sf108": {"storage":{"freezer":"6개월 (밀봉해서)"},"sources":["mof"],"summary":"디포리는 습기를 피해 밀봉하고, 오래 둘 거라면 냉동하면 눅눅해지거나 기름 쩐내가 나는 걸 막을 수 있어요. 냉동 기준은 6개월이에요."},
    "d86": {"storage":{"fridge":"개봉 후 1주"},"sources":["hl"],"summary":"고르곤졸라는 원래 푸른곰팡이로 만드는 치즈예요. 원래 곰팡이가 아닌 다른 색 곰팡이가 생기면 버리세요. 냉장 기준은 개봉 후 1주예요."},
    "d87": {"storage":{"fridge":"개봉 후 1주"},"sources":["hl"],"summary":"로크포르는 원래 푸른곰팡이로 만드는 치즈예요. 원래 곰팡이가 아닌 다른 색 곰팡이가 생기면 버리세요. 냉장 기준은 개봉 후 1주예요."},
    "d88": {"storage":{"fridge":"개봉 후 1주"},"sources":["hl"],"summary":"스틸턴은 원래 푸른곰팡이로 만드는 치즈예요. 원래 곰팡이가 아닌 다른 색 곰팡이가 생기면 버리세요. 냉장 기준은 개봉 후 1주예요."},
    "d95": {"storage":{},"sources":["hl"],"summary":"페타치즈는 숙성하지 않은 생치즈라 오래가지 않아요. 냉장하고 개봉 후 가능한 빨리 드세요. 개봉 후 냉장 기준은 1주예요.","opened":{"fridge":"1주"}},
    "d83": {"storage":{},"sources":["hl"],"summary":"염소치즈 (셰브르)는 부드러운 치즈라 곰팡이가 보이면 통째로 버려야 해요. 냉장 보관하고 개봉 후 빨리 드세요. 개봉 후 냉장 기준은 1주예요.","opened":{"fridge":"1주"}},
    "d89": {"storage":{},"sources":["ktc"],"summary":"생모짜렐라는 숙성하지 않은 생치즈라 오래가지 않아요. 냉장하고 개봉 후 가능한 빨리 드세요. 개봉 후 냉장 기준은 3~4일이에요.","opened":{"fridge":"3~4일"}},
    "d91": {"storage":{},"sources":["ktc"],"summary":"보코치니는 숙성하지 않은 생치즈라 오래가지 않아요. 냉장하고 개봉 후 가능한 빨리 드세요. 개봉 후 냉장 기준은 3~4일이에요.","opened":{"fridge":"3~4일"}},
    "d94": {"storage":{},"sources":["ktc"],"summary":"마스카포네는 숙성하지 않은 생치즈라 오래가지 않아요. 냉장하고 개봉 후 가능한 빨리 드세요. 개봉 후 냉장 기준은 3~5일이에요.","opened":{"fridge":"3~5일"}},
    "d76": {"storage":{"fridge":"개봉 후 1개월","freezer":"3~4개월 (요리용)"},"sources":["ndsu"],"summary":"피자치즈 (슈레드)는 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 1개월이에요."},
    "d45": {"storage":{"fridge":"개봉 후 1~2개월","freezer":"6~9개월 (소분해서)"},"sources":["unl","ndsu"],"summary":"발효버터는 냉장 보관하고, 오래 쓸 양은 나눠서 냉동하면 좋아요. 냉장 기준은 개봉 후 1~2개월이에요."},
    "s26": {"storage":{},"sources":["fk"],"summary":"크림 파스타소스는 크림이나 치즈가 들어가 상하기 쉬워요. 개봉 후 꼭 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 4일이에요.","opened":{"fridge":"4일"}},
    "s27": {"storage":{},"sources":["fk"],"summary":"로제 파스타소스는 크림이나 치즈가 들어가 상하기 쉬워요. 개봉 후 꼭 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 4일이에요.","opened":{"fridge":"4일"}},
    "s28": {"storage":{},"sources":["fk"],"summary":"알프레도 소스는 크림이나 치즈가 들어가 상하기 쉬워요. 개봉 후 꼭 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 4일이에요.","opened":{"fridge":"4일"}},
    "croissant": {"storage":{"freezer":"2~3개월 (하나씩 싸서)"},"sources":["uky"],"summary":"크로와상처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 냉동 기준은 2~3개월이에요."},
    "bagel": {"storage":{"freezer":"2~3개월 (하나씩 싸서)"},"sources":["uky"],"summary":"베이글처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 냉동 기준은 2~3개월이에요."},
    "salt-bread": {"storage":{"freezer":"2~3개월 (하나씩 싸서)"},"sources":["uky"],"summary":"소금빵처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 냉동 기준은 2~3개월이에요."},
    "scone": {"storage":{"freezer":"2~3개월 (하나씩 싸서)"},"sources":["uky"],"summary":"스콘처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 냉동 기준은 2~3개월이에요."},
    "brownie": {"storage":{"room":"밀봉해서 3~7일","freezer":"6개월 (하나씩 싸서)"},"sources":["vt"],"summary":"브라우니처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 실온 기준은 밀봉해서 3~7일이에요."},
    "madeleine": {"storage":{"room":"밀봉해서 3~7일","freezer":"6개월 (하나씩 싸서)"},"sources":["vt"],"summary":"마들렌처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 실온 기준은 밀봉해서 3~7일이에요."},
    "financier": {"storage":{"room":"밀봉해서 3~7일","freezer":"6개월 (하나씩 싸서)"},"sources":["vt"],"summary":"휘낭시에처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 실온 기준은 밀봉해서 3~7일이에요."},
    "peeled-garlic": {"storage":{"fridge":"1~2주 (마늘 기준)","freezer":"1개월 (다져서)"},"sources":["wyo"],"summary":"깐 마늘은 냉장 보관하고, 많으면 다지거나 통째로 냉동하세요. 통마늘은 서늘하고 통풍이 잘되는 곳이 좋아요. 냉장 기준은 1~2주예요."},
    "v1": {"storage":{"fridge":"1~2주 (양배추류 기준)"},"sources":["ndsu","vt"],"summary":"배추는 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~2주예요."},
    "v2": {"storage":{"fridge":"1~2주 (양배추류 기준)"},"sources":["ndsu","vt"],"summary":"알배기배추는 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~2주예요."},
    "v5": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"미나리는 세워서 냉장하면 덜 시들어요. 냉장 기준은 1~4일이에요."},
    "v19": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"돌나물은 생으로 먹는 잎채소라 냉동하면 흐물흐물해져요. 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v22": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"고구마순은 세워서 냉장하면 덜 시들어요. 냉장 기준은 1~4일이에요."},
    "v23": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"시래기는 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v24": {"storage":{"fridge":"1~4일 (잎채소 전체 기준)"},"sources":["ndsu"],"summary":"우거지는 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~4일이에요."},
    "v6": {"storage":{"fridge":"3~5일 (파 종류 기준)"},"sources":["tamu","uky"],"summary":"부추는 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "v17": {"storage":{"fridge":"3~5일 (파 종류 기준)"},"sources":["tamu","uky"],"summary":"달래는 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "v72": {"storage":{"fridge":"3~5일 (파 종류 기준)"},"sources":["tamu","uky"],"summary":"마늘종은 세워서 냉장하면 덜 시들어요. 냉장 기준은 3~5일이에요."},
    "v21": {"storage":{"fridge":"1~3일 (손질 채소 기준)"},"sources":["purdue"],"summary":"고사리 (생)은 잎채소라 금방 시들어요. 씻지 않은 채로 키친타월에 싸서 냉장하고 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "v67": {"storage":{"fridge":"1~3일 (손질 채소 기준)"},"sources":["purdue"],"summary":"대파 (손질)은 세워서 냉장하면 덜 시들어요. 냉장 기준은 1~3일이에요."},
    "v68": {"storage":{"fridge":"1~3일 (손질 채소 기준)"},"sources":["purdue"],"summary":"쪽파 (손질)은 세워서 냉장하면 덜 시들어요. 냉장 기준은 1~3일이에요."},
    "v70": {"storage":{"fridge":"1~3일 (손질 채소 기준)"},"sources":["purdue"],"summary":"죽순 (생)은 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~3일이에요."},
    "v106": {"storage":{"fridge":"1~3일 (손질 채소 기준)"},"sources":["purdue"],"summary":"자른 자른 단호박은 실온에 두지 말고 밀폐해서 냉장하고 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "v107": {"storage":{"fridge":"1~3일 (손질 채소 기준)"},"sources":["purdue"],"summary":"자른 손질한 채소 믹스는 실온에 두지 말고 밀폐해서 냉장하고 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "v37": {"storage":{"fridge":"1~2주 (뿌리채소 기준)"},"sources":["tamu"],"summary":"연근은 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~2주예요."},
    "v38": {"storage":{"fridge":"1~2주 (뿌리채소 기준)"},"sources":["tamu"],"summary":"우엉은 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~2주예요."},
    "v39": {"storage":{"fridge":"1~2주 (뿌리채소 기준)"},"sources":["tamu"],"summary":"도라지는 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~2주예요."},
    "v40": {"storage":{"fridge":"1~2주 (뿌리채소 기준)"},"sources":["tamu"],"summary":"더덕은 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~2주예요."},
    "v42": {"storage":{"fridge":"1~2주 (뿌리채소 기준)"},"sources":["tamu"],"summary":"마는 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~2주예요."},
    "v44": {"storage":{"fridge":"1~2주 (뿌리채소 기준)"},"sources":["tamu"],"summary":"알타리무는 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~2주예요."},
    "v47": {"storage":{"fridge":"1~2주 (뿌리채소 기준)"},"sources":["tamu"],"summary":"돼지감자는 단단한 뿌리채소라 흙째 신문지에 싸서 냉장하면 오래가요. 냉장 기준은 1~2주예요."},
    "v48": {"storage":{"room":"서늘하고 어두운 곳에서 1~2주 (감자 기준)"},"sources":["ndsu"],"summary":"토란은 냉장고보다 서늘하고 어둡고 바람이 통하는 곳이 좋아요. 실온 기준은 서늘하고 어두운 곳에서 1~2주예요."},
    "v58": {"storage":{"fridge":"2~3일 (잘 익은 뒤)"},"sources":["wyo","tamu2"],"summary":"방울토마토는 무르기 쉬워요. 물기를 닦고 냉장해서 빨리 드세요. 냉장 기준은 2~3일이에요."},
    "v59": {"storage":{"fridge":"2~3일 (잘 익은 뒤)"},"sources":["wyo","tamu2"],"summary":"대추토마토는 무르기 쉬워요. 물기를 닦고 냉장해서 빨리 드세요. 냉장 기준은 2~3일이에요."},
    "fr31": {"storage":{"fridge":"2~3일 (잘 익은 뒤)"},"sources":["wyo","tamu2"],"summary":"방울토마토 (과일용)은 무르기 쉬워요. 물기를 닦고 냉장해서 빨리 드세요. 냉장 기준은 2~3일이에요."},
    "v62": {"storage":{"fridge":"3~5일 (생콩 기준)"},"sources":["ndsu","vt"],"summary":"풋콩 (에다마메)는 물기를 닦고 하나씩 싸서 냉장고 채소칸에 두세요. 냉장 기준은 3~5일이에요."},
    "v63": {"storage":{"fridge":"3~5일 (생콩 기준)"},"sources":["ndsu","vt"],"summary":"강낭콩 (생)은 물기를 닦고 하나씩 싸서 냉장고 채소칸에 두세요. 냉장 기준은 3~5일이에요."},
    "v69": {"storage":{"fridge":"1~2주","freezer":"10~12개월 (데쳐서)"},"sources":["wyo"],"summary":"리크는 세워서 냉장하면 덜 시들어요. 냉장 기준은 1~2주예요."},
    "v74": {"storage":{"room":"서늘하고 바람 잘 통하는 곳에서 1개월 (양파 기준)"},"sources":["ndsu","vt"],"summary":"샬롯은 통째로는 바람이 잘 통하는 서늘한 곳에, 손질한 것은 밀폐해서 냉장하세요. 실온 기준은 서늘하고 바람 잘 통하는 곳에서 1개월이에요."},
    "v75": {"storage":{"room":"서늘하고 바람 잘 통하는 곳에서 2~4주"},"sources":["tamu"],"summary":"햇양파는 통째로는 바람이 잘 통하는 서늘한 곳에, 손질한 것은 밀폐해서 냉장하세요. 실온 기준은 서늘하고 바람 잘 통하는 곳에서 2~4주예요."},
    "v78": {"storage":{"fridge":"1~3일"},"sources":["purdue"],"summary":"콩나물은 빨리 상해요. 냉장하고 1~2번 안에 다 드세요. 냉장 기준은 1~3일이에요."},
    "v79": {"storage":{"fridge":"1~3일"},"sources":["purdue"],"summary":"숙주는 빨리 상해요. 냉장하고 1~2번 안에 다 드세요. 냉장 기준은 1~3일이에요."},
    "v80": {"storage":{"fridge":"1~3일"},"sources":["purdue"],"summary":"새싹채소는 빨리 상해요. 냉장하고 1~2번 안에 다 드세요. 냉장 기준은 1~3일이에요."},
    "v86": {"storage":{"fridge":"3~7일 (버섯류 기준)"},"sources":["ndsu","vt"],"summary":"목이버섯 (생)은 물이 닿으면 빨리 물러져요. 씻지 말고 종이에 싸서 냉장하세요. 냉장 기준은 3~7일이에요."},
    "v88": {"storage":{"fridge":"3~7일 (버섯류 기준)"},"sources":["ndsu","vt"],"summary":"송이버섯은 물이 닿으면 빨리 물러져요. 씻지 말고 종이에 싸서 냉장하세요. 냉장 기준은 3~7일이에요."},
    "v89": {"storage":{"fridge":"3~7일 (버섯류 기준)"},"sources":["ndsu","vt"],"summary":"능이버섯은 물이 닿으면 빨리 물러져요. 씻지 말고 종이에 싸서 냉장하세요. 냉장 기준은 3~7일이에요."},
    "v90": {"storage":{"room":"밀봉해서 서늘한 곳에서 6~12개월 (말린 채소 기준)"},"sources":["tamu2","vt"],"summary":"말린 표고버섯은 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 실온 기준은 밀봉해서 서늘한 곳에서 6~12개월이에요."},
    "v94": {"storage":{"fridge":"7~10일 (생허브 기준)"},"sources":["osu","wyo"],"summary":"바질 같은 허브는 젖은 키친타월에 싸서 냉장하거나, 줄기를 물컵에 꽂아 두세요. 냉장 기준은 7~10일이에요."},
    "v101": {"storage":{"fridge":"7~10일 (생허브 기준)"},"sources":["osu","wyo"],"summary":"레몬그라스 같은 허브는 젖은 키친타월에 싸서 냉장하거나, 줄기를 물컵에 꽂아 두세요. 냉장 기준은 7~10일이에요."},
    "v103": {"storage":{"fridge":"4~6일 (오이 기준)"},"sources":["ndsu"],"summary":"여주는 물기를 닦고 하나씩 싸서 냉장고 채소칸에 두세요. 냉장 기준은 4~6일이에요."},
    "v105": {"storage":{"fridge":"3~5일 (채 썬 양배추 기준)"},"sources":["ndsu"],"summary":"자른 자른 양배추는 실온에 두지 말고 밀폐해서 냉장하고 빨리 드세요. 냉장 기준은 3~5일이에요."},
    "cheese": {"storage":{},"sources":["vt","uky"],"summary":"단단한 치즈는 곰팡이 주변을 2.5cm 이상 잘라내면 되지만, 무른 치즈와 슬라이스 치즈는 버려야 해요. 개봉 후 냉장 기준은 3~4주예요.","opened":{"fridge":"3~4주 (단단한 치즈 기준)"}},
    "d25": {"storage":{},"sources":["wyo"],"summary":"산양유는 냉장 보관하고 포장에 적힌 기한 안에 드세요. 개봉 후에는 가능한 빨리 마시세요. 개봉 후 냉장 기준은 1주예요.","opened":{"fridge":"1주 (우유 기준)"}},
    "d28": {"storage":{},"sources":["uky","wyo"],"summary":"멸균 크림은 멸균 제품이라 개봉 전에는 실온에 둘 수 있지만, 개봉 후에는 꼭 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 3~4일이에요.","opened":{"fridge":"3~4일 (크림 기준)"}},
    "d104": {"storage":{},"sources":["uky","wyo"],"summary":"아이스크림 믹스는 냉장 보관하고, 개봉 후에는 덜어 쓸 때 깨끗한 도구를 쓰고 빨리 드세요. 개봉 후 냉장 기준은 3~4일이에요.","opened":{"fridge":"3~4일 (크림 기준)"}},
    "d31": {"storage":{},"sources":["ndsu"],"summary":"식물성 휘핑크림은 냉장 보관하고, 개봉 후에는 덜어 쓸 때 깨끗한 도구를 쓰고 빨리 드세요. 개봉 후 냉장 기준은 2주예요.","opened":{"fridge":"2주 (통에 든 제품 기준)"}},
    "d33": {"storage":{},"sources":["wyo"],"summary":"크렘프레슈는 냉장 보관하고, 개봉 후에는 덜어 쓸 때 깨끗한 도구를 쓰고 빨리 드세요. 개봉 후 냉장 기준은 1~2주예요.","opened":{"fridge":"1~2주 (버터밀크 기준)"}},
    "d39": {"storage":{},"sources":["wyo"],"summary":"마시는 요거트는 냉장 보관하고, 개봉 후에는 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1~2일이에요.","opened":{"fridge":"1~2일 (케피어 기준)"}},
    "d40": {"storage":{},"sources":["wyo"],"summary":"요구르트 (작은 병)은 냉장 보관하고, 개봉 후에는 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1~2일이에요.","opened":{"fridge":"1~2일 (케피어 기준)"}},
    "d41": {"storage":{},"sources":["wyo"],"summary":"케피어는 냉장 보관하고, 개봉 후에는 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1~2일이에요.","opened":{"fridge":"1~2일 (케피어 기준)"}},
    "d103": {"storage":{},"sources":["wyo"],"summary":"요거트 스무디는 냉장 보관하고, 개봉 후에는 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1~2일이에요.","opened":{"fridge":"1~2일 (케피어 기준)"}},
    "d42": {"storage":{},"sources":["uky"],"summary":"수제 요거트는 냉장 보관하고, 개봉 후에는 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1주예요.","opened":{"fridge":"1주 (요거트 기준)"}},
    "d46": {"storage":{"fridge":"개봉 후 1~2개월 (버터 기준)"},"sources":["wyo"],"summary":"기 버터는 냉장 보관하고, 오래 쓸 양은 나눠서 냉동하면 좋아요. 냉장 기준은 개봉 후 1~2개월이에요."},
    "d48": {"storage":{"fridge":"개봉 후 1~2개월 (버터 기준)"},"sources":["wyo"],"summary":"허니버터 스프레드는 냉장 보관하고, 오래 쓸 양은 나눠서 냉동하면 좋아요. 냉장 기준은 개봉 후 1~2개월이에요."},
    "d49": {"storage":{"room":"개봉 후 1개월"},"sources":["cdc"],"summary":"분유는 습기를 피해 뚜껑을 꼭 닫아 서늘한 곳에 두세요. 개봉 후 실온 기준은 1개월이에요."},
    "d51": {"storage":{"room":"개봉 후 3개월 (가루우유 기준)"},"sources":["vt"],"summary":"프로틴 파우더 (유청)은 습기를 피해 뚜껑을 꼭 닫아 서늘한 곳에 두세요. 개봉 후 실온 기준은 3개월이에요."},
    "d67": {"storage":{"fridge":"개봉 후 1주"},"sources":["ktc"],"summary":"하바티는 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 1주예요."},
    "d72": {"storage":{"fridge":"개봉 후 1~2주 (부드러운 치즈 기준)"},"sources":["wyo"],"summary":"폰티나는 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 1~2주예요."},
    "d73": {"storage":{"fridge":"개봉 후 1~2주 (부드러운 치즈 기준)"},"sources":["wyo"],"summary":"라클렛 치즈는 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 1~2주예요."},
    "d74": {"storage":{"fridge":"개봉 후 1~2주 (부드러운 치즈 기준)"},"sources":["wyo"],"summary":"훈제 치즈는 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 1~2주예요."},
    "d78": {"storage":{"fridge":"개봉 후 1~2주 (부드러운 치즈 기준)"},"sources":["wyo"],"summary":"할루미는 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 1~2주예요."},
    "d81": {"storage":{},"sources":["wyo"],"summary":"탈레지오는 부드러운 치즈라 곰팡이가 보이면 통째로 버려야 해요. 냉장 보관하고 개봉 후 빨리 드세요. 개봉 후 냉장 기준은 1~2주예요.","opened":{"fridge":"1~2주 (부드러운 치즈 기준)"}},
    "d82": {"storage":{},"sources":["wyo"],"summary":"에푸아스는 부드러운 치즈라 곰팡이가 보이면 통째로 버려야 해요. 냉장 보관하고 개봉 후 빨리 드세요. 개봉 후 냉장 기준은 1~2주예요.","opened":{"fridge":"1~2주 (부드러운 치즈 기준)"}},
    "d77": {"storage":{"fridge":"개봉 후 당일"},"sources":["ktc"],"summary":"스트링치즈는 랩이나 치즈 종이로 싸서 냉장하세요. 냉동하면 부서지기 쉬워 요리용으로 쓰는 게 좋아요. 냉장 기준은 개봉 후 당일이에요."},
    "d85": {"storage":{},"sources":["wyo"],"summary":"포션 크림치즈는 부드러운 치즈라 곰팡이가 보이면 통째로 버려야 해요. 냉장 보관하고 개봉 후 빨리 드세요. 개봉 후 냉장 기준은 2주예요.","opened":{"fridge":"2주 (크림치즈 기준)"}},
    "d90": {"storage":{},"sources":["ktc"],"summary":"부라타는 숙성하지 않은 생치즈라 오래가지 않아요. 냉장하고 개봉 후 가능한 빨리 드세요. 개봉 후 냉장 기준은 1~2일이에요.","opened":{"fridge":"1~2일"}},
    "d96": {"storage":{},"sources":["vt","wyo"],"summary":"파니르는 숙성하지 않은 생치즈라 오래가지 않아요. 냉장하고 개봉 후 가능한 빨리 드세요. 개봉 후 냉장 기준은 1주예요.","opened":{"fridge":"1주 (코티지치즈 기준)"}},
    "d97": {"storage":{},"sources":["vt","wyo"],"summary":"퀘소 프레스코는 숙성하지 않은 생치즈라 오래가지 않아요. 냉장하고 개봉 후 가능한 빨리 드세요. 개봉 후 냉장 기준은 1주예요.","opened":{"fridge":"1주 (코티지치즈 기준)"}},
    "d99": {"storage":{},"sources":["vt","uky"],"summary":"치즈 소스 (병)은 냉장 보관하고, 개봉 후에는 덜어 쓸 때 깨끗한 도구를 쓰고 빨리 드세요. 개봉 후 냉장 기준은 2주예요.","opened":{"fridge":"2주 (치즈 스프레드 기준)"}},
    "s32": {"storage":{},"sources":["vt","uky"],"summary":"치즈 딥 소스는 크림이나 치즈가 들어가 상하기 쉬워요. 개봉 후 꼭 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 2주예요.","opened":{"fridge":"2주 (치즈 스프레드 기준)"}},
    "d100": {"storage":{},"sources":["ndsu"],"summary":"요거트 드레싱은 냉장 보관하고, 개봉 후에는 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 2주예요.","opened":{"fridge":"2주 (시판 딥소스 기준)"}},
    "s24": {"storage":{},"sources":["ndsu"],"summary":"갈릭 디핑소스는 마요네즈가 들어간 소스라 개봉 후 냉장하고, 실온에 오래 두지 마세요. 개봉 후 냉장 기준은 2주예요.","opened":{"fridge":"2주 (시판 딥소스 기준)"}},
    "d101": {"storage":{},"sources":["wyo"],"summary":"밀크티 (병)은 냉장 보관하고 포장에 적힌 기한 안에 드세요. 개봉 후에는 가능한 빨리 마시세요. 개봉 후 냉장 기준은 1주예요.","opened":{"fridge":"1주 (우유 기준)"}},
    "d102": {"storage":{},"sources":["wyo"],"summary":"라떼 (컵 커피)는 냉장 보관하고 포장에 적힌 기한 안에 드세요. 개봉 후에는 가능한 빨리 마시세요. 개봉 후 냉장 기준은 1주예요.","opened":{"fridge":"1주 (우유 기준)"}},
    "frozen-dumpling": {"storage":{"freezer":"뜯은 뒤 1개월"},"sources":["rf"],"summary":"항상 냉동 보관하고, 녹았다가 다시 얼리지 마세요. 냉동 기준은 뜯은 뒤 1개월이에요."},
    "kkakdugi": {"storage":{"fridge":"3개월 (배추김치 기준)"},"sources":["rdak"],"summary":"배추김치처럼 0℃ 전후에서 국물에 잠기게 보관하세요. 무가 물러지면 맛이 떨어져요. 냉장 기준은 3개월이에요."},
    "soy-sauce": {"storage":{},"sources":["fk","kikk"],"summary":"개봉 전에는 서늘한 곳에, 개봉 후에는 냉장하면 맛과 색이 오래 유지돼요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (맛 기준)"}},
    "gochugaru": {"storage":{"fridge":"밀봉해서 8개월 (연구원 실험 기준)"},"sources":["kor"],"summary":"습기와 빛에 약해요. 밀봉해서 냉동하면 색과 맛이 가장 오래가요. 냉장 기준은 밀봉해서 8개월이에요."},
    "sesame-oil": {"storage":{"room":"개봉 후 3개월"},"sources":["wiki"],"summary":"빛과 열을 피해 서늘한 곳에 두세요. 공기에 닿으면 산패해 쩐내가 나요. 개봉 후 실온 기준은 3개월이에요."},
    "s105": {"storage":{},"sources":["wiki"],"summary":"들기름은 산패가 빨라요. 개봉 후에는 냉장 보관하면 오래가요. 개봉 후 냉장 기준은 1~2개월이에요.","opened":{"fridge":"1~2개월"}},
    "s106": {"storage":{"room":"개봉 후 3~5개월 (식용유 기준)"},"sources":["vt","ndsu"],"summary":"아보카도 오일은 빛과 열에 약해요. 뚜껑을 꼭 닫아 서늘하고 어두운 곳에 두세요. 개봉 후 실온 기준은 3~5개월이에요."},
    "s107": {"storage":{"room":"개봉 후 3~5개월 (식용유 기준)"},"sources":["vt","ndsu"],"summary":"트러플 오일은 빛과 열에 약해요. 뚜껑을 꼭 닫아 서늘하고 어두운 곳에 두세요. 개봉 후 실온 기준은 3~5개월이에요."},
    "s48": {"storage":{"fridge":"개봉 후 4개월 (식용유 기준)"},"sources":["vt","ndsu"],"summary":"고추기름은 빛과 열에 약해요. 뚜껑을 꼭 닫아 서늘하고 어두운 곳에 두세요. 냉장 기준은 개봉 후 4개월이에요."},
    "s50": {"storage":{"fridge":"개봉 후 4개월 (식용유 기준)"},"sources":["vt","ndsu"],"summary":"칠리 오일 (라유)는 빛과 열에 약해요. 뚜껑을 꼭 닫아 서늘하고 어두운 곳에 두세요. 냉장 기준은 개봉 후 4개월이에요."},
    "soju": {"storage":{},"sources":["hla"],"summary":"도수가 높아 쉽게 상하지는 않아요. 개봉 전에는 서늘하고 어두운 곳에 두고, 개봉 후에는 뚜껑을 꼭 닫아 냉장하면 향과 맛이 덜 빠져요. 개봉 후 실온 기준은 6개월이에요.","opened":{"room":"6개월"}},
    "whisky": {"storage":{},"sources":["tko"],"summary":"도수가 높아 개봉 후에도 오래 보관할 수 있어요. 세워서, 빛을 피해 두세요. 개봉 후 실온 기준은 1~2년이에요.","opened":{"room":"1~2년"}},
    "baijiu": {"storage":{},"sources":["tko"],"summary":"도수가 매우 높은 증류주라 개봉 후에도 오래가요. 뚜껑을 꼭 닫아 서늘한 곳에 두세요. 개봉 후 실온 기준은 1~2년이에요.","opened":{"room":"1~2년"}},
    "fruit-liqueur": {"storage":{"room":"개봉 후 6개월"},"sources":["hla"],"summary":"직접 담근 과실주는 빛을 피해 서늘한 곳에 두세요. 과일은 일정 기간 뒤 건져내는 게 좋아요. 개봉 후 실온 기준은 6개월이에요."},
    "saeng-makgeolli": {"storage":{},"sources":["kmr"],"summary":"생막걸리는 효모가 살아 있어 반드시 냉장해야 해요. 보관 기간은 제품마다 달라 표시된 소비기한을 확인하세요. 개봉 후 냉장 기준은 2~3일이에요.","opened":{"fridge":"2~3일"}},
    "salgyun-makgeolli": {"storage":{},"sources":["kmr"],"summary":"열처리로 균을 없앤 막걸리라 개봉 전에는 오래 보관할 수 있어요. 개봉 후에는 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 2~3일이에요.","opened":{"fridge":"2~3일"}},
    "sake": {"storage":{},"sources":["fwb"],"summary":"빛과 열에 약해요. 개봉 후에는 냉장하고 빨리 드세요. 생(生) 사케는 개봉 전에도 냉장해야 해요. 개봉 후 냉장 기준은 7~10일이에요.","opened":{"fridge":"7~10일"}},
    "yakju": {"storage":{},"sources":["fwb"],"summary":"약주는 소비기한이 표시되는 술이에요. 표시된 보관 방법을 따르고 개봉 후에는 냉장하세요. 개봉 후 냉장 기준은 7~10일이에요.","opened":{"fridge":"7~10일 (사케 기준)"}},
    "pear": {"storage":{"fridge":"3~5일 (배 전체 기준)"},"sources":["unl","ndsu"],"summary":"배는 하나씩 신문지나 랩에 싸서 냉장하면 오래가요. 냉장 기준은 3~5일이에요."},
    "fr3": {"storage":{"fridge":"3~5일 (배 전체 기준)"},"sources":["unl","ndsu"],"summary":"신고배는 하나씩 싸서 냉장하면 오래가요. 냉장 기준은 3~5일이에요."},
    "fr65": {"storage":{"fridge":"3~5일 (배 전체 기준)"},"sources":["unl","ndsu"],"summary":"모과는 하나씩 싸서 냉장하면 오래가요. 냉장 기준은 3~5일이에요."},
    "persimmon": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"단단한 단감은 서늘한 곳에, 말랑하게 익은 홍시는 냉장하거나 냉동하세요. 냉장 기준은 1~3일이에요."},
    "fr5": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"단감은 하나씩 싸서 냉장하면 오래가요. 냉장 기준은 1~3일이에요."},
    "fr6": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"덜 익은 홍시는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "fr8": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"덜 익은 대봉감은 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "fr48": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"덜 익은 패션프루트는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "fr49": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"리치는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 1~3일이에요."},
    "fr50": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"용과는 무르기 쉬워요. 물기를 닦고 냉장해서 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "fr51": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"망고스틴은 무르기 쉬워요. 물기를 닦고 냉장해서 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "fr52": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"람부탄은 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 1~3일이에요."},
    "fr53": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"덜 익은 두리안은 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "fr55": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"스타프루트는 무르기 쉬워요. 물기를 닦고 냉장해서 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "fr63": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"덜 익은 체리모야는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "fr64": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"덜 익은 페이조아는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "fr67": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"오미자 (생)은 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 1~3일이에요."},
    "fr97": {"storage":{"fridge":"1~3일 (익은 과일 기준)"},"sources":["purdue"],"summary":"비파는 무르기 쉬워요. 물기를 닦고 냉장해서 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "fr7": {"storage":{"room":"개봉 후 1개월","fridge":"개봉 후 6개월 (말린 과일 기준)"},"sources":["vt"],"summary":"곶감은 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "fr68": {"storage":{"room":"개봉 후 1개월","fridge":"개봉 후 6개월 (말린 과일 기준)"},"sources":["vt"],"summary":"산수유는 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "fr77": {"storage":{"room":"개봉 후 1개월","fridge":"개봉 후 6개월 (말린 과일 기준)"},"sources":["vt"],"summary":"바나나칩은 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "fr78": {"storage":{"room":"개봉 후 1개월","fridge":"개봉 후 6개월 (말린 과일 기준)"},"sources":["vt"],"summary":"코코넛칩은 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "fr79": {"storage":{"room":"개봉 후 1개월","fridge":"개봉 후 6개월 (말린 과일 기준)"},"sources":["vt"],"summary":"말린 사과칩은 말린 것이라 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉장·냉동하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "fr26": {"storage":{"fridge":"1주","freezer":"8~12개월"},"sources":["uky"],"summary":"크랜베리는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 1주예요."},
    "fr38": {"storage":{"fridge":"3~5일 (자두류 기준)"},"sources":["unl","ndsu"],"summary":"매실은 하나씩 싸서 냉장하면 오래가요. 냉장 기준은 3~5일이에요."},
    "fr40": {"storage":{"fridge":"3~5일 (자두류 기준)"},"sources":["unl","ndsu"],"summary":"대추 (생)은 하나씩 싸서 냉장하면 오래가요. 냉장 기준은 3~5일이에요."},
    "fr39": {"storage":{"fridge":"2~3일 (체리 기준)"},"sources":["ndsu","uky"],"summary":"앵두는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 2~3일이에요."},
    "fr41": {"storage":{"fridge":"1~3개월 (통째로)"},"sources":["fbd"],"summary":"석류는 하나씩 싸서 냉장하면 오래가요. 냉장 기준은 1~3개월이에요."},
    "fr42": {"storage":{"fridge":"1~3일"},"sources":["purdue"],"summary":"무화과는 무르기 쉬워요. 물기를 닦고 냉장해서 빨리 드세요. 냉장 기준은 1~3일이에요."},
    "fr43": {"storage":{"fridge":"통째로 2주 (자르면 2~4일)"},"sources":["wyo","vt"],"summary":"참외는 하나씩 싸서 냉장하면 오래가요. 냉장 기준은 2주예요."},
    "fr59": {"storage":{"fridge":"3~6일 (키위 기준)"},"sources":["ndsu"],"summary":"덜 익은 다래 (참다래)는 실온에서 익히고, 다 익으면 냉장해서 빨리 드세요. 냉장 기준은 3~6일이에요."},
    "fr99": {"storage":{"fridge":"3~6일 (키위 기준)"},"sources":["ndsu"],"summary":"키위베리는 금방 물러지고 곰팡이가 생겨요. 씻지 말고 냉장하다가 먹기 직전에 씻으세요. 냉장 기준은 3~6일이에요."},
    "fr56": {"storage":{"room":"서늘한 곳에서 1주","fridge":"2~3주","freezer":"6개월 (갈아서)"},"sources":["wyo"],"summary":"코코넛은 냉장고보다 서늘하고 어둡고 바람이 통하는 곳이 좋아요. 냉장 기준은 2~3주예요."},
    "fr60": {"storage":{"room":"서늘한 곳에서 2~3일"},"sources":["tamu"],"summary":"바나나 (덜 익은 것)은 냉장고보다 서늘하고 어둡고 바람이 통하는 곳이 좋아요. 실온 기준은 서늘한 곳에서 2~3일이에요."},
    "fr94": {"storage":{"fridge":"4일 (자른 과일 기준)"},"sources":["vt"],"summary":"자른 레몬 슬라이스는 실온에 두지 말고 밀폐해서 냉장하고 빨리 드세요. 냉장 기준은 4일이에요."},
    "naan": {"storage":{"freezer":"3~5개월 (납작빵 기준)"},"sources":["wyo"],"summary":"난 (인도 빵)처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 냉동 기준은 3~5개월이에요."},
    "macaron": {"storage":{"fridge":"3~4일 (크림 든 과자 기준)"},"sources":["vt"],"summary":"마카롱은 크림이 들어가 냉장 보관하고, 먹기 20~30분 전에 꺼내 두면 맛있어요. 냉장 기준은 3~4일이에요."},
    "yakgwa": {"storage":{"room":"밀봉해서 5~7일 (과자 기준)"},"sources":["uky"],"summary":"약과처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 실온 기준은 밀봉해서 5~7일이에요."},
    "cn66": {"storage":{"room":"밀봉해서 5~7일 (과자 기준)"},"sources":["uky"],"summary":"월병처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 실온 기준은 밀봉해서 5~7일이에요."},
    "cn67": {"storage":{"room":"밀봉해서 5~7일 (과자 기준)"},"sources":["uky"],"summary":"공갈빵처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 실온 기준은 밀봉해서 5~7일이에요."},
    "dubai-chocolate": {"storage":{"room":"서늘한 곳에서 2~4주 (속에 든 견과류 기준)"},"sources":["vt"],"summary":"두바이 초콜릿은 피스타치오 크림과 바삭한 카다이프가 든 초콜릿이에요. 초콜릿이 녹지 않게 밀폐해서 냉장하고, 카다이프가 눅눅해지기 전에 빨리 드세요. 실온 기준은 서늘한 곳에서 2~4주예요."},
    "tanghulu": {"storage":{"room":"당일 (설탕이 녹아요)"},"sources":["purdue"],"summary":"탕후루는 과일에 설탕 시럽을 입혀 굳힌 간식이라 시간이 지나면 설탕이 녹아 끈적해져요. 산 자리에서 바로 먹는 게 가장 좋아요. 실온 기준은 당일이에요."},
    "yogurt-ice-cream": {"storage":{"freezer":"2개월 (아이스크림 기준)"},"sources":["uky"],"summary":"요거트 아이스크림은 녹으면 다시 얼려도 식감이 망가져요. 배달 오면 바로 먹고, 남은 건 생과일·꿀 토핑을 덜어 내고 아이스크림만 냉동하세요. 냉동 기준은 2개월이에요."},
    "croffle": {"storage":{"freezer":"1~2개월 (와플 기준)"},"sources":["uky"],"summary":"크로플처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 냉동 기준은 1~2개월이에요."},
    "cn65": {"storage":{"freezer":"2~3개월 (롤빵 기준)"},"sources":["uky"],"summary":"꽃빵처럼 구운 빵·과자는 밀봉해서 실온에 두고, 오래 둘 거라면 냉동하세요. 곰팡이가 보이면 통째로 버려야 해요. 냉동 기준은 2~3개월이에요."},
    "m18": {"storage":{"fridge":"1~2일 (부속 부위 기준)","freezer":"1~2개월 (손질해서)"},"sources":["uky","tamu2"],"summary":"돼지 껍데기 같은 내장·부속 부위는 일반 고기보다 빨리 상해요. 가능한 빨리 요리하거나 바로 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf30": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"홍어는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf39": {"storage":{"fridge":"1~2일 (생선 전체 기준)"},"sources":["ndsu","uky"],"summary":"미꾸라지는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf33": {"storage":{"fridge":"1~2일 (생선 전체 기준)","freezer":"6개월 (흰살 생선 기준)"},"sources":["uky","mof"],"summary":"코다리는 사 온 날 손질해서 가능한 빨리 요리하고, 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf99": {"storage":{"fridge":"1~2일 (생선 전체 기준)","freezer":"6개월 (흰살 생선 기준)"},"sources":["uky","mof"],"summary":"굴비는 포장의 보관 방법과 기한을 따르고, 개봉 후에는 밀봉해서 냉장하고 빨리 드세요. 냉장 기준은 1~2일이에요."},
    "sf57": {"storage":{"fridge":"살아 있는 것 2~3일"},"sources":["fsisA"],"summary":"전복은 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 살아 있는 것 2~3일이에요."},
    "sf58": {"storage":{"fridge":"살아 있는 것 2~3일 (조개류 기준)"},"sources":["uky"],"summary":"소라는 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 살아 있는 것 2~3일이에요."},
    "sf59": {"storage":{"fridge":"살아 있는 것 2~3일 (조개류 기준)"},"sources":["uky"],"summary":"고둥은 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 살아 있는 것 2~3일이에요."},
    "sf71": {"storage":{"fridge":"1~2일","freezer":"3~6개월 (오징어 기준)"},"sources":["fsisN","mof"],"summary":"낙지는 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf72": {"storage":{"fridge":"1~2일 (낙지 기준)","freezer":"3~6개월 (오징어 기준)"},"sources":["fsisN","mof"],"summary":"문어는 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf73": {"storage":{"fridge":"1~2일 (낙지 기준)","freezer":"3~6개월 (오징어 기준)"},"sources":["fsisN","mof"],"summary":"주꾸미는 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf83": {"storage":{"fridge":"1~2일 (생해산물 기준)"},"sources":["wyo"],"summary":"미더덕은 살아 있을 때 손질해서 가능한 빨리 요리하세요. 오래 둘 거라면 손질 후 냉동하세요. 냉장 기준은 1~2일이에요."},
    "sf112": {"storage":{"fridge":"1~2일 (생해산물 기준)"},"sources":["wyo"],"summary":"생 파래는 물기를 빼고 냉장해서 가능한 빨리 드세요. 한 번 먹을 양씩 나눠 냉동해도 좋아요. 냉장 기준은 1~2일이에요."},
    "sf113": {"storage":{"fridge":"1~2일 (생해산물 기준)"},"sources":["wyo"],"summary":"생 매생이는 물기를 빼고 냉장해서 가능한 빨리 드세요. 한 번 먹을 양씩 나눠 냉동해도 좋아요. 냉장 기준은 1~2일이에요."},
    "sf115": {"storage":{"fridge":"1~2일 (생해산물 기준)"},"sources":["wyo"],"summary":"생 꼬시래기는 물기를 빼고 냉장해서 가능한 빨리 드세요. 한 번 먹을 양씩 나눠 냉동해도 좋아요. 냉장 기준은 1~2일이에요."},
    "sf84": {"storage":{"fridge":"1주","freezer":"6개월"},"sources":["wt"],"summary":"명란젓은 소금에 절였지만 개봉 후에는 꼭 냉장하고, 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 냉장 기준은 1주예요."},
    "sf85": {"storage":{"fridge":"1주 (명란젓 기준)"},"sources":["wt"],"summary":"창란젓은 소금에 절였지만 개봉 후에는 꼭 냉장하고, 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 냉장 기준은 1주예요."},
    "sf86": {"storage":{"fridge":"1주 (명란젓 기준)"},"sources":["wt"],"summary":"오징어젓은 소금에 절였지만 개봉 후에는 꼭 냉장하고, 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 냉장 기준은 1주예요."},
    "sf89": {"storage":{"fridge":"1주 (명란젓 기준)"},"sources":["wt"],"summary":"낙지젓은 소금에 절였지만 개봉 후에는 꼭 냉장하고, 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 냉장 기준은 1주예요."},
    "sf90": {"storage":{"fridge":"1주 (명란젓 기준)"},"sources":["wt"],"summary":"어리굴젓은 소금에 절였지만 개봉 후에는 꼭 냉장하고, 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 냉장 기준은 1주예요."},
    "sf91": {"storage":{"fridge":"1주 (명란젓 기준)"},"sources":["wt"],"summary":"조개젓은 소금에 절였지만 개봉 후에는 꼭 냉장하고, 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 냉장 기준은 1주예요."},
    "sf87": {"storage":{"freezer":"6~12개월"},"sources":["nwa"],"summary":"새우젓은 소금에 절였지만 개봉 후에는 꼭 냉장하고, 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 냉동 기준은 6~12개월이에요."},
    "sf88": {"storage":{"freezer":"6~12개월 (새우젓 기준)"},"sources":["nwa"],"summary":"멸치젓은 소금에 절였지만 개봉 후에는 꼭 냉장하고, 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 냉동 기준은 6~12개월이에요."},
    "sf92": {"storage":{"freezer":"6~12개월 (새우젓 기준)"},"sources":["nwa"],"summary":"황석어젓은 소금에 절였지만 개봉 후에는 꼭 냉장하고, 덜어 먹을 때 깨끗한 숟가락을 쓰세요. 냉동 기준은 6~12개월이에요."},
    "sf93": {"storage":{},"sources":["wyo"],"summary":"날치알은 포장의 보관 방법과 기한을 따르고, 개봉 후에는 밀봉해서 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 2일이에요.","opened":{"fridge":"2일 (생선알 기준)"}},
    "sf94": {"storage":{},"sources":["wyo"],"summary":"연어알은 포장의 보관 방법과 기한을 따르고, 개봉 후에는 밀봉해서 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 2일이에요.","opened":{"fridge":"2일 (생선알 기준)"}},
    "sf96": {"storage":{},"sources":["wyo"],"summary":"어묵은 포장의 보관 방법과 기한을 따르고, 개봉 후에는 밀봉해서 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 3~4일이에요.","opened":{"fridge":"3~4일 (게맛살류 기준)"}},
    "sf98": {"storage":{"freezer":"2개월"},"sources":["wyo"],"summary":"과메기는 포장의 보관 방법과 기한을 따르고, 개봉 후에는 밀봉해서 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 3~4일이에요.","opened":{"fridge":"3~4일 (청어 기준)"}},
    "sf100": {"storage":{"freezer":"3~6개월 (오징어 기준)"},"sources":["mof"],"summary":"반건조 오징어는 포장의 보관 방법과 기한을 따르고, 개봉 후에는 밀봉해서 냉장하고 빨리 드세요. 냉동 기준은 3~6개월이에요."},
    "sf109": {"storage":{"room":"밀봉해서 6개월"},"sources":["jb"],"summary":"김은 습기에 약해요. 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉동하세요. 실온 기준은 밀봉해서 6개월이에요."},
    "sf111": {"storage":{"room":"밀봉해서 서늘한 곳에서 1년"},"sources":["jb"],"summary":"다시마는 습기에 약해요. 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉동하세요. 실온 기준은 밀봉해서 서늘한 곳에서 1년이에요."},
    "sf110": {"storage":{"room":"밀봉해서 서늘한 곳에서 1년 (말린 다시마 기준)"},"sources":["jb"],"summary":"미역은 습기에 약해요. 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉동하세요. 실온 기준은 밀봉해서 서늘한 곳에서 1년이에요."},
    "sf114": {"storage":{"room":"밀봉해서 서늘한 곳에서 1년 (말린 다시마 기준)"},"sources":["jb"],"summary":"톳은 습기에 약해요. 밀봉해서 서늘한 곳에 두고, 오래 둘 거라면 냉동하세요. 실온 기준은 밀봉해서 서늘한 곳에서 1년이에요."},
    "s42": {"storage":{},"sources":["fk"],"summary":"두반장은 장류를 섞어 만든 양념이라 개봉 후 냉장하고, 덜어 쓸 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 3~6개월이에요.","opened":{"fridge":"3~6개월 (굴소스·해선장 기준)"}},
    "s43": {"storage":{},"sources":["fk"],"summary":"춘장은 장류를 섞어 만든 양념이라 개봉 후 냉장하고, 덜어 쓸 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 3~6개월이에요.","opened":{"fridge":"3~6개월 (굴소스·해선장 기준)"}},
    "s44": {"storage":{},"sources":["fk"],"summary":"첨면장은 장류를 섞어 만든 양념이라 개봉 후 냉장하고, 덜어 쓸 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 3~6개월이에요.","opened":{"fridge":"3~6개월 (굴소스·해선장 기준)"}},
    "s45": {"storage":{},"sources":["kikk"],"summary":"XO소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s46": {"storage":{},"sources":["kikk"],"summary":"라조장은 장류를 섞어 만든 양념이라 개봉 후 냉장하고, 덜어 쓸 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s47": {"storage":{},"sources":["kikk"],"summary":"마라 소스는 장류를 섞어 만든 양념이라 개봉 후 냉장하고, 덜어 쓸 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s49": {"storage":{},"sources":["kikk"],"summary":"짜장 소스는 장류를 섞어 만든 양념이라 개봉 후 냉장하고, 덜어 쓸 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s52": {"storage":{},"sources":["kikk"],"summary":"케찹 마니스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s53": {"storage":{},"sources":["kikk"],"summary":"땅콩 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s54": {"storage":{},"sources":["kikk"],"summary":"사테 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s55": {"storage":{},"sources":["kikk"],"summary":"그린 커리 페이스트는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s56": {"storage":{},"sources":["kikk"],"summary":"레드 커리 페이스트는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s57": {"storage":{},"sources":["kikk"],"summary":"똠얌 페이스트는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s59": {"storage":{},"sources":["kikk"],"summary":"하리사는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s61": {"storage":{},"sources":["kikk"],"summary":"쯔유는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s62": {"storage":{},"sources":["kikk"],"summary":"폰즈는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s63": {"storage":{},"sources":["kikk"],"summary":"장어 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s64": {"storage":{},"sources":["kikk"],"summary":"오코노미야키 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s65": {"storage":{},"sources":["kikk"],"summary":"타코야키 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s66": {"storage":{},"sources":["kikk"],"summary":"고마다레 (참깨소스)는 마요네즈가 들어간 소스라 개봉 후 냉장하고, 실온에 오래 두지 마세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s67": {"storage":{},"sources":["kikk"],"summary":"초고추장은 장류를 섞어 만든 양념이라 개봉 후 냉장하고, 덜어 쓸 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s68": {"storage":{},"sources":["kikk"],"summary":"양념치킨 소스는 장류를 섞어 만든 양념이라 개봉 후 냉장하고, 덜어 쓸 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s69": {"storage":{},"sources":["kikk"],"summary":"불고기 양념은 개봉 후 냉장하세요. 날고기를 재웠던 양념은 다시 쓰지 말고 버리세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s70": {"storage":{},"sources":["kikk"],"summary":"갈비 양념은 개봉 후 냉장하세요. 날고기를 재웠던 양념은 다시 쓰지 말고 버리세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s71": {"storage":{},"sources":["kikk"],"summary":"닭갈비 양념은 개봉 후 냉장하세요. 날고기를 재웠던 양념은 다시 쓰지 말고 버리세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s72": {"storage":{},"sources":["kikk"],"summary":"떡볶이 소스는 장류를 섞어 만든 양념이라 개봉 후 냉장하고, 덜어 쓸 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s73": {"storage":{},"sources":["kikk"],"summary":"비빔장은 장류를 섞어 만든 양념이라 개봉 후 냉장하고, 덜어 쓸 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s74": {"storage":{},"sources":["kikk"],"summary":"비빔냉면 양념장은 장류를 섞어 만든 양념이라 개봉 후 냉장하고, 덜어 쓸 때 깨끗한 숟가락을 쓰세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s75": {"storage":{},"sources":["kikk"],"summary":"맛간장은 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1개월이에요.","opened":{"fridge":"1개월 (아시아 소스 기준)"}},
    "s80": {"storage":{"fridge":"개봉 후 1개월 (아시아 소스 기준)"},"sources":["kikk"],"summary":"맛술 (미림)은 산도가 높아 실온 보관해도 돼요. 뚜껑을 꼭 닫아 서늘한 곳에 두세요. 냉장 기준은 개봉 후 1개월이에요."},
    "s81": {"storage":{"fridge":"개봉 후 1개월 (아시아 소스 기준)"},"sources":["kikk"],"summary":"요리술 (청주)는 산도가 높아 실온 보관해도 돼요. 뚜껑을 꼭 닫아 서늘한 곳에 두세요. 냉장 기준은 개봉 후 1개월이에요."},
    "s60": {"storage":{},"sources":["fk"],"summary":"와사비 (튜브)는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 3~4개월이에요.","opened":{"fridge":"3~4개월 (홀스래디시 기준)"}},
    "s8": {"storage":{},"sources":["wyo"],"summary":"돈가스 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 4개월이에요.","opened":{"fridge":"4개월 (바비큐 소스 기준)"}},
    "s11": {"storage":{},"sources":["wyo"],"summary":"스테이크 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 4개월이에요.","opened":{"fridge":"4개월 (바비큐 소스 기준)"}},
    "s13": {"storage":{},"sources":["uky","vt"],"summary":"스위트 칠리소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 6개월이에요.","opened":{"fridge":"6개월 (칠리소스 기준)"}},
    "s58": {"storage":{},"sources":["uky","vt"],"summary":"삼발 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 6개월이에요.","opened":{"fridge":"6개월 (칠리소스 기준)"}},
    "s4": {"storage":{},"sources":["wyo","vt"],"summary":"허니머스터드는 마요네즈가 들어간 소스라 개봉 후 냉장하고, 실온에 오래 두지 마세요. 개봉 후 냉장 기준은 1~3개월이에요.","opened":{"fridge":"1~3개월 (드레싱 기준)"}},
    "s14": {"storage":{},"sources":["wyo","vt"],"summary":"타르타르 소스는 마요네즈가 들어간 소스라 개봉 후 냉장하고, 실온에 오래 두지 마세요. 개봉 후 냉장 기준은 2개월이에요.","opened":{"fridge":"2개월 (마요네즈 기준)"}},
    "s22": {"storage":{},"sources":["wyo","vt"],"summary":"와사비 마요는 마요네즈가 들어간 소스라 개봉 후 냉장하고, 실온에 오래 두지 마세요. 개봉 후 냉장 기준은 2개월이에요.","opened":{"fridge":"2개월 (마요네즈 기준)"}},
    "s23": {"storage":{},"sources":["wyo","vt"],"summary":"스리라차 마요는 마요네즈가 들어간 소스라 개봉 후 냉장하고, 실온에 오래 두지 마세요. 개봉 후 냉장 기준은 2개월이에요.","opened":{"fridge":"2개월 (마요네즈 기준)"}},
    "s33": {"storage":{"fridge":"2일 (직접 만든 딥소스 기준)"},"sources":["ndsu"],"summary":"홀랜다이즈 소스는 직접 만들거나 생재료로 만든 소스라 냉장하고 며칠 안에 드세요. 많으면 소분해서 냉동하세요. 냉장 기준은 2일이에요."},
    "s36": {"storage":{"fridge":"2일 (직접 만든 딥소스 기준)"},"sources":["ndsu"],"summary":"치미추리는 직접 만들거나 생재료로 만든 소스라 냉장하고 며칠 안에 드세요. 많으면 소분해서 냉동하세요. 냉장 기준은 2일이에요."},
    "s78": {"storage":{"fridge":"2일 (직접 만든 딥소스 기준)"},"sources":["ndsu"],"summary":"굴비 양념장은 직접 만들거나 생재료로 만든 소스라 냉장하고 며칠 안에 드세요. 많으면 소분해서 냉동하세요. 냉장 기준은 2일이에요."},
    "s79": {"storage":{"fridge":"2일 (직접 만든 딥소스 기준)"},"sources":["ndsu"],"summary":"양념장 (직접 만든 것)은 직접 만들거나 생재료로 만든 소스라 냉장하고 며칠 안에 드세요. 많으면 소분해서 냉동하세요. 냉장 기준은 2일이에요."},
    "s35": {"storage":{"fridge":"1~2일 (그레이비 기준)"},"sources":["uky"],"summary":"베샤멜 소스는 직접 만들거나 생재료로 만든 소스라 냉장하고 며칠 안에 드세요. 많으면 소분해서 냉동하세요. 냉장 기준은 1~2일이에요."},
    "s37": {"storage":{},"sources":["fk"],"summary":"민트 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1~2개월이에요.","opened":{"fridge":"1~2개월 (처트니 기준)"}},
    "s38": {"storage":{},"sources":["vt"],"summary":"크랜베리 소스는 개봉 전에는 서늘한 곳에, 개봉 후에는 냉장하세요. 곰팡이가 보이면 통째로 버려야 해요. 개봉 후 냉장 기준은 5~7일이에요.","opened":{"fridge":"5~7일 (과일 통조림 기준)"}},
    "s51": {"storage":{},"sources":["obl"],"summary":"피시소스 (남플라)는 개봉 후 냉장 보관하면 맛과 향이 오래 유지돼요. 개봉 후 냉장 기준은 1년이에요.","opened":{"fridge":"1년"}},
    "s76": {"storage":{},"sources":["obl"],"summary":"멸치액젓은 개봉 후 냉장 보관하면 맛과 향이 오래 유지돼요. 개봉 후 냉장 기준은 1년이에요.","opened":{"fridge":"1년 (피시소스 기준)"}},
    "s77": {"storage":{},"sources":["obl"],"summary":"까나리액젓은 개봉 후 냉장 보관하면 맛과 향이 오래 유지돼요. 개봉 후 냉장 기준은 1년이에요.","opened":{"fridge":"1년 (피시소스 기준)"}},
    "s9": {"storage":{},"sources":["fk"],"summary":"우스터 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 1년이에요.","opened":{"fridge":"1년"}},
    "s85": {"storage":{"fridge":"개봉 후 6개월 (시럽 기준)"},"sources":["vt"],"summary":"매실청은 당분이 많아 개봉 후에도 실온 보관이 가능해요. 뚜껑을 꼭 닫고 물기가 들어가지 않게 하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "s86": {"storage":{},"sources":["vt"],"summary":"유자청은 개봉 전에는 서늘한 곳에, 개봉 후에는 냉장하세요. 곰팡이가 보이면 통째로 버려야 해요. 개봉 후 냉장 기준은 6개월이에요.","opened":{"fridge":"6개월 (시럽 기준)"}},
    "s87": {"storage":{},"sources":["vt"],"summary":"레몬청은 개봉 전에는 서늘한 곳에, 개봉 후에는 냉장하세요. 곰팡이가 보이면 통째로 버려야 해요. 개봉 후 냉장 기준은 6개월이에요.","opened":{"fridge":"6개월 (시럽 기준)"}},
    "s88": {"storage":{},"sources":["vt"],"summary":"생강청은 개봉 전에는 서늘한 곳에, 개봉 후에는 냉장하세요. 곰팡이가 보이면 통째로 버려야 해요. 개봉 후 냉장 기준은 6개월이에요.","opened":{"fridge":"6개월 (시럽 기준)"}},
    "s91": {"storage":{"fridge":"개봉 후 6개월 (시럽 기준)"},"sources":["vt"],"summary":"올리고당은 당분이 많아 개봉 후에도 실온 보관이 가능해요. 뚜껑을 꼭 닫고 물기가 들어가지 않게 하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "s92": {"storage":{"fridge":"개봉 후 6개월 (시럽 기준)"},"sources":["vt"],"summary":"물엿은 당분이 많아 개봉 후에도 실온 보관이 가능해요. 뚜껑을 꼭 닫고 물기가 들어가지 않게 하세요. 냉장 기준은 개봉 후 6개월이에요."},
    "s94": {"storage":{},"sources":["vt"],"summary":"카라멜 소스는 개봉 전에는 서늘한 곳에 두고, 개봉 후에는 냉장하세요. 기한은 제품 표시를 따르세요. 개봉 후 냉장 기준은 6개월이에요.","opened":{"fridge":"6개월 (초콜릿 시럽 기준)"}},
    "s100": {"storage":{"room":"개봉 후 2~3개월 (땅콩버터 기준)"},"sources":["vt"],"summary":"초코 스프레드는 당분이 많아 개봉 후에도 실온 보관이 가능해요. 뚜껑을 꼭 닫고 물기가 들어가지 않게 하세요. 개봉 후 실온 기준은 2~3개월이에요."},
    "s108": {"storage":{},"sources":["fk"],"summary":"갈릭 버터 소스는 크림이나 치즈가 들어가 상하기 쉬워요. 개봉 후 꼭 냉장하고 빨리 드세요. 개봉 후 냉장 기준은 4일이에요.","opened":{"fridge":"4일 (파스타소스 기준)"}}
  };
  FOODS.forEach(function (f) {
    var p = P[f.id];
    if (!p) return;
    Object.assign(f.storage, p.storage);
    if (p.opened && f.opened) Object.assign(f.opened, p.opened);
    f.summary = p.summary;
    f.sources = p.sources.concat(f.sources);
  });
})();

// ---------- 2026-12-30 수정 ----------
// 곰팡이·다시 얼리기 안내 정리, 고기 부위 합치기, 새 음식 추가, 다른 이름으로 검색하기
(function () {
  Object.assign(SOURCES, {"ricerda": {"name": "농촌진흥청 쌀 저장 온도 실험 (정책브리핑)", "url": "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156529255"}, "rice110": {"name": "국민권익위 110 쌀 보관 안내", "url": "https://www.110.go.kr/data/counselView.do?num=C04_664207"}, "nutunl": {"name": "네브래스카대학교 견과류 보관 안내 (PDF, 영문)", "url": "https://food.unl.edu/newsletters/documents/nuts-snacks-ffotr.pdf"}, "nutuc": {"name": "캘리포니아대학교 견과류 보관표 (PDF, 영문)", "url": "https://ucfoodsafety.ucdavis.edu/files/48870.pdf"}, "nutclass": {"name": "캘리포니아대학교 협동확장 견과류 안내 (PDF, 영문)", "url": "https://class.ucanr.edu/sites/default/files/2023-12/391549.pdf"}, "kimchitemp": {"name": "삼성전자서비스 김치 종류별 보관 온도", "url": "https://www.samsungsvc.co.kr/solution/41730"}});
  FOODS.push.apply(FOODS, [{"id": "rice", "name": "쌀 (백미)", "cat": "grain", "summary": "쌀은 밀폐해서 냉장고에 두는 게 밥맛이 가장 오래가요. 도정일을 보고 조금씩 사세요.", "storage": {"room": "15일 (여름), 겨울은 30일 (밥맛 기준)", "fridge": "약 80일 (4℃, 밥맛 기준)", "freezer": "필요 없음"}, "recommend": "fridge", "tips": ["페트병이나 밀폐 용기에 담아 공기와 습기를 막기", "냉장고에 자리가 없으면 햇빛이 들지 않는 15℃ 이하 서늘한 곳에 두기", "새 쌀을 묵은쌀 위에 붓지 말고, 통을 비워 닦고 말린 뒤 담기"], "discard": ["곰팡이가 피거나 푸르고 검게 변했을 때 (씻거나 익혀도 먹지 않기)", "퀴퀴한 곰팡이 냄새가 날 때", "물에 젖었거나 축축해져 뭉쳤을 때"], "sources": ["ricerda", "rice110"]}, {"id": "instant-rice", "name": "즉석밥", "cat": "grain", "summary": "즉석밥은 뜯기 전에는 실온에 두고, 뜯은 뒤에는 보통 밥처럼 바로 냉장하거나 냉동하세요.", "storage": {"room": "포장 표시 기한까지", "fridge": "필요 없음", "freezer": "권장하지 않음"}, "opened": {"room": "2시간 넘기지 않기", "fridge": "1일 이내 권장", "freezer": "가능 (한 끼씩 소분)"}, "recommend": "room", "tips": ["햇빛이 들지 않고 온도 변화가 적은 찬장에 두기", "비닐이 찢어지거나 부푼 곳이 없는지 확인하고 데우기", "남은 밥은 따뜻할 때 덜어 밀폐해서 바로 냉장·냉동하기"], "discard": ["뚜껑 비닐이 부풀었거나 구멍이 났을 때", "곰팡이가 보이거나 밥 색이 변했을 때", "뜯은 뒤 실온에 2시간 넘게 둔 경우"], "sources": ["dates", "rice"]}, {"id": "ramyeon", "name": "라면 (봉지·컵)", "cat": "grain", "summary": "라면은 햇빛과 습기를 피해 실온에 두세요. 튀긴 면은 기름이 산패할 수 있어 표시된 날짜 안에 먹는 게 좋아요.", "storage": {"room": "포장 표시 기한까지", "fridge": "필요 없음", "freezer": "필요 없음"}, "opened": {"room": "밀봉해서 가능한 빨리", "fridge": "필요 없음", "freezer": "필요 없음"}, "recommend": "room", "tips": ["가스레인지 옆이나 햇빛 드는 창가를 피해 찬장에 두기", "세제나 향이 강한 물건과 떨어뜨려 두기 (면이 냄새를 잘 배어요)", "뜯은 면과 스프는 지퍼백에 밀봉하기"], "discard": ["면에서 기름 쩐내가 날 때", "봉지에 구멍이 났거나 벌레가 보일 때", "스프가 축축하게 굳고 색이 변했을 때"], "sources": ["dates", "leftovers"]}, {"id": "nuts", "name": "견과류 (호두·아몬드·땅콩)", "cat": "grain", "summary": "견과류는 기름이 많아 실온에서 쉽게 산패해요. 깐 것은 밀폐해서 냉장이나 냉동하세요.", "storage": {"room": "3~4개월 (깐 것, 서늘한 곳)", "fridge": "6~9개월 (깐 것)", "freezer": "1년 (깐 것)"}, "recommend": "fridge", "tips": ["공기를 빼고 지퍼백이나 유리병에 밀폐하기", "냄새를 잘 흡수하니 김치·생선과 떨어뜨려 두기", "한 번 먹을 양씩 나눠 두고 남은 것은 바로 닫기"], "discard": ["곰팡이가 하나라도 보일 때 (골라내지 말고 함께 담긴 것까지 버리기)", "쓴맛이나 기름 쩐내가 날 때", "눅눅하고 끈적일 때"], "sources": ["nutunl", "nutclass", "nutuc", "mold"]}, {"id": "pa-kimchi", "name": "파김치", "cat": "kimchi", "summary": "파김치는 국물이 적어 겉이 마르기 쉬워요. 꾹 눌러 담아 -1℃ 전후에 두면 맛이 오래가요.", "storage": {"room": "권장하지 않음 (빨리 시어짐)", "fridge": "-1℃ 전후가 가장 좋음", "freezer": "권장하지 않음"}, "recommend": "fridge", "tips": ["쪽파를 한 번 먹을 만큼씩 말아 담기", "윗면에 비닐을 덮어 공기를 막기", "덜 익은 맛이 좋으면 담근 날 바로 냉장하기"], "discard": ["곰팡이가 생겼을 때", "쪽파가 끈적하게 녹아내릴 때", "새콤한 냄새가 아니라 썩은 냄새가 날 때"], "sources": ["kimchitemp", "kimchi", "kimchi2"]}, {"id": "yeolmu-kimchi", "name": "열무김치", "cat": "kimchi", "summary": "열무김치는 배추김치보다 싱겁고 빨리 익어요. 알맞게 익으면 바로 냉장하고 아삭할 때 드세요.", "storage": {"room": "권장하지 않음 (빨리 시어짐)", "fridge": "0℃~-1℃ 전후, 익으면 빨리 먹기", "freezer": "권장하지 않음"}, "recommend": "fridge", "tips": ["열무를 세게 문지르지 않기 (풋내가 나요)", "여름에는 실온에 반나절~하루만 익혀 냉장하기", "국물에 잠기게 담아 0℃~-1℃에 두기"], "discard": ["국물이 끈적하게 늘어질 때", "줄기가 흐물흐물 녹을 때", "곰팡이나 썩은 냄새가 날 때"], "sources": ["kimchitemp", "kimchi", "kimchi2"]}, {"id": "chonggak-kimchi", "name": "총각김치", "cat": "kimchi", "summary": "총각김치는 무가 단단해 천천히 익어요. 무청으로 덮어 국물에 잠기게 하고 -1℃ 전후에 두세요.", "storage": {"room": "권장하지 않음 (빨리 시어짐)", "fridge": "-1℃ 전후가 가장 좋음", "freezer": "권장하지 않음"}, "recommend": "fridge", "tips": ["큰 무는 반으로 갈라 고르게 익히기", "무청을 위로 덮어 무가 마르지 않게 하기", "꺼낸 뒤 남은 무는 다시 국물에 잠기게 누르기"], "discard": ["무 속이 갈색으로 변하고 물컹할 때", "표면에 푸르거나 검은 곰팡이가 생겼을 때", "썩은 냄새가 날 때"], "sources": ["kimchitemp", "kimchi", "kimchi2"]}, {"id": "baek-kimchi", "name": "백김치", "cat": "kimchi", "summary": "백김치는 소금이 적어 배추김치보다 빨리 시고 얼기도 쉬워요. 김치냉장고에서는 약한 단계로 두세요.", "storage": {"room": "권장하지 않음 (빨리 시어짐)", "fridge": "-0.8℃ 전후가 가장 좋음", "freezer": "권장하지 않음"}, "recommend": "fridge", "tips": ["국물까지 넉넉히 부어 배추가 잠기게 하기", "김치냉장고는 약(-0.8℃ 정도) 단계로 두기", "담근 지 1~2주 안에 살얼음이 생기는지 확인하기"], "discard": ["국물이 끈적하거나 뿌옇게 늘어질 때", "분홍색이나 검은색으로 변한 곳이 있을 때", "곰팡이나 썩은 냄새가 날 때"], "sources": ["kimchitemp", "kimchi", "kimchi2"]}]);
  var KEEP = ["cabbage", "carrot", "radish", "paprika", "d55", "d56", "d57", "d58", "d59", "d60", "d61", "d62", "d63", "d64", "d65", "d66", "d71", "v32", "v33", "v35", "v36", "v43", "v45", "v46", "v49", "v50", "v57"], CUT = ["곰팡이가 넓게 퍼졌거나 속까지 번졌을 때 (작은 점은 주변과 아래를 2.5cm 이상 잘라 내기)", "곰팡이가 조금이라도 보일 때 (잘라 내지 말고 통째로 버리기)"], TIP = {"해동은 냉장실에서 하고, 녹인 고기는 다시 얼리지 않기": "해동은 냉장실에서 하고, 찬물·전자레인지로 녹인 고기는 익힌 뒤에만 다시 얼리기", "해동은 냉장실에서 하고, 녹인 건 다시 얼리지 않기": "해동은 냉장실에서 하고, 찬물·전자레인지로 녹인 건 익힌 뒤에만 다시 얼리기", "냉동 새우는 해동 후 다시 얼리지 않기": "찬물·전자레인지로 녹인 새우는 익힌 뒤에만 다시 얼리기", "해동한 게는 다시 얼리지 않기": "찬물·전자레인지로 녹인 게는 익힌 뒤에만 다시 얼리기"}, SUM = {"yakbap": "약밥은 냉장하면 떡처럼 딱딱해져요. 만든 날 드시고, 남으면 한 번 먹을 양씩 나눠 냉동하세요.", "eggs-benedict": "에그 베네딕트는 반숙 달걀과 소스가 들어가 보관에 맞지 않아요. 바로 드시고, 남으면 2시간 안에 냉장해 가능한 빨리 드세요.", "som-tam": "쏨땀은 생채소에서 물이 나와 금방 물러져요. 바로 드시고, 남으면 2시간 안에 냉장해 가능한 빨리 드세요."}, OLD = ["곰팡이 주변을 2.5cm 이상 잘라 내도 속까지 번졌을 때", "곰팡이가 2.5cm 넘게 번졌을 때"], MERGED = {"m1": "pork", "m2": "pork", "m3": "pork", "m4": "pork", "m5": "pork", "m6": "pork", "m7": "pork", "m8": "pork", "m9": "pork", "m10": "pork", "m11": "pork", "m12": "pork", "m13": "pork", "m14": "pork", "m15": "pork", "m16": "pork", "m17": "pork", "m19": "beef", "m20": "beef", "m21": "beef", "m22": "beef", "m23": "beef", "m24": "beef", "m25": "beef", "m26": "beef", "m27": "beef", "m28": "beef", "m29": "beef", "m30": "beef", "m31": "beef", "m32": "beef", "m33": "beef", "m34": "beef", "m35": "beef", "m36": "beef", "m37": "beef", "m38": "beef", "m39": "beef", "m40": "beef", "m41": "beef", "m44": "beef", "m46": "beef", "m47": "beef", "m48": "beef"};
  FOODS.forEach(function (f) {
    f.discard = f.discard.map(function (d) { return OLD.indexOf(d) === -1 ? d : (KEEP.indexOf(f.id) !== -1 ? CUT[0] : CUT[1]); });
    f.tips = f.tips.map(function (t) { return TIP[t] || t; });
    if (SUM[f.id]) f.summary = SUM[f.id];
    if (MERGED[f.id]) f.page = MERGED[f.id] + '#' + f.id;   // 부위는 돼지고기·소고기 페이지에서 보여 줘요
    if (f.id === 'leftover-tteokbokki') { f.name = '떡볶이'; f.cat = 'korean'; }
  });
})();

// 사람들이 다르게 쓰는 이름 → 푸드텔러에 등록된 이름
var FOOD_ALIAS = {"파": "대파", "돈까스": "돈가스", "떡뽁이": "떡볶이", "떡복이": "떡볶이", "떡볶기": "떡볶이", "계란": "달걀", "햇반": "즉석밥", "백미": "쌀", "호두": "견과류", "아몬드": "견과류", "땅콩": "견과류", "견과": "견과류", "캐슈넛": "견과류", "짜파게티": "라면", "신라면": "라면", "컵라면": "라면", "봉지라면": "라면", "케찹": "케첩", "알타리김치": "총각김치", "알타리": "총각김치", "쭈꾸미": "주꾸미", "짜장": "짜장면", "자장면": "짜장면", "소세지": "소시지", "후라이드치킨": "남은치킨", "치즈케익": "치즈케이크", "삼겹": "삼겹살", "돼지": "돼지고기", "오뎅": "어묵"};
function foodAlias(text) {
  var q = String(text).replace(/\s+/g, '');
  return FOOD_ALIAS[q] || q;
}

// 생채소나 찬 해물이 든 음식은 얼리면 식감이 망가져요
FOODS.forEach(function (f) {
  if (['cn50', 'cn51', 'banh-mi'].indexOf(f.id) !== -1) f.storage = Object.assign({}, f.storage, { freezer: '권장하지 않음' });
});

// ---------- 2027-01-02 수정 ----------
// 이름이나 품종만 다르고 보관 방법이 같은 음식을 한 페이지로 합쳤어요 (검색은 예전 이름 그대로 돼요)
(function () {
  var SAME = {"v27": "lettuce", "v32": "cabbage", "v2": "v1", "v53": "v54", "v55": "v54", "v56": "v54", "v57": "paprika", "v59": "v58", "fr31": "v58", "v73": "onion", "v51": "zucchini", "v77": "potato", "v76": "sweet-potato", "v81": "mushroom", "v82": "mushroom", "v83": "mushroom", "v84": "mushroom", "v85": "mushroom", "v87": "mushroom", "fr1": "apple", "fr2": "apple", "fr3": "pear", "fr5": "persimmon", "fr8": "fr6", "fr95": "tangerine", "fr10": "fr9", "fr11": "fr9", "fr12": "fr9", "fr66": "fr16", "fr19": "grape", "fr20": "grape", "fr21": "grape", "fr22": "grape", "fr33": "peach", "fr34": "peach", "fr35": "peach", "fr57": "kiwi", "fr58": "kiwi", "fr46": "mango", "fr61": "banana", "fr93": "avocado", "fr45": "fr44", "fr91": "whole-watermelon", "fr92": "whole-watermelon", "fr88": "fr87", "fr89": "fr87", "fr90": "fr87", "fr80": "fr86", "fr82": "fr86", "fr83": "fr86", "fr84": "fr86", "fr85": "fr86", "m54": "ground-meat", "m55": "ground-meat", "m56": "ground-meat", "m57": "ground-meat", "m45": "m42", "m51": "m50", "m61": "chicken", "m62": "chicken", "m63": "chicken", "m64": "chicken", "m65": "chicken", "m66": "chicken", "m67": "chicken", "m68": "chicken", "m71": "chicken", "m72": "chicken", "m78": "m77", "m79": "m77", "m83": "m82", "m94": "hotdog", "m92": "m93", "m102": "m101", "m104": "m103", "m110": "jangjorim", "leftover-jokbal": "m87", "leftover-jjajangmyeon": "cn1", "sf12": "salmon", "sf14": "cod", "sf18": "sf15", "sf49": "clam", "sf47": "oyster", "sf52": "sf51", "sf60": "shrimp", "sf61": "shrimp", "sf62": "shrimp", "sf63": "shrimp", "sf64": "shrimp", "sf70": "squid", "sf76": "sf74", "sf119": "sf116", "sf120": "sf117", "d3": "egg", "d18": "milk", "d19": "milk", "d20": "milk", "d22": "d21", "d23": "d21", "d24": "d21", "d38": "yogurt", "d40": "d39", "d43": "butter", "d44": "butter", "d45": "butter", "d30": "d29", "d98": "d93", "d91": "d89", "d85": "d84", "d57": "d56", "d80": "d79", "d69": "d68", "d70": "d68", "s88": "ginger-syrup", "s83": "s82", "s103": "s102", "s104": "s102", "s96": "s95", "s97": "s95", "s56": "s55", "s77": "s76", "s2": "s3", "s28": "s26", "s65": "s64", "s50": "s48", "s70": "s69", "s74": "s73", "cn54": "yusanseul", "cn35": "gunmandu", "cn72": "cn71", "cn73": "malatang"};
  FOODS.forEach(function (f) { if (SAME[f.id]) f.page = SAME[f.id] + '#' + f.id; });
})();
