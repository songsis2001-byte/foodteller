// 푸드텔러 식품 데이터
// ------------------------------------------------------------
// 식품을 추가하거나 고칠 때는 이 파일만 수정하면 돼요.
//
// [기간] 표시는 아직 확인되지 않은 자리예요.
// 반드시 식약처, 농촌진흥청, USDA FoodKeeper 같은 출처를 확인한 뒤
// "3~5일", "1~2개월"처럼 실제 값으로 바꿔 주세요.
// 확인하지 않은 숫자는 넣지 마세요.
// ------------------------------------------------------------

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
  { id: 'leftover', name: '남은 음식', korean: true }
];

// 식품 목록
// id: 주소에 쓰이는 영어 이름 (food.html?id=gochujang)
// cat: 위 CATEGORIES의 id
// popular: true면 홈 화면 "많이 찾는 식품"에 나와요
// detail: 상세 정보 (없으면 "준비 중"으로 표시돼요)
const FOODS = [
  // 채소
  { id: 'green-onion', name: '대파', cat: 'vegetable', popular: true },
  { id: 'peeled-garlic', name: '깐 마늘', cat: 'vegetable', popular: true },
  { id: 'onion', name: '양파', cat: 'vegetable' },
  { id: 'potato', name: '감자', cat: 'vegetable' },
  { id: 'lettuce', name: '상추', cat: 'vegetable' },

  // 과일
  { id: 'apple', name: '사과', cat: 'fruit' },
  { id: 'banana', name: '바나나', cat: 'fruit' },
  { id: 'strawberry', name: '딸기', cat: 'fruit' },
  { id: 'tangerine', name: '귤', cat: 'fruit' },
  { id: 'cut-watermelon', name: '자른 수박', cat: 'fruit' },

  // 육류
  { id: 'pork', name: '돼지고기', cat: 'meat' },
  { id: 'beef', name: '소고기', cat: 'meat' },
  { id: 'chicken', name: '닭고기', cat: 'meat' },
  { id: 'ground-meat', name: '다진 고기', cat: 'meat' },
  { id: 'ham-sausage', name: '햄·소시지', cat: 'meat' },

  // 해산물
  { id: 'mackerel', name: '고등어', cat: 'seafood' },
  { id: 'squid', name: '오징어', cat: 'seafood' },
  { id: 'shrimp', name: '새우', cat: 'seafood' },
  { id: 'oyster', name: '굴', cat: 'seafood' },
  { id: 'sashimi', name: '생선회', cat: 'seafood' },

  // 달걀·유제품
  { id: 'egg', name: '달걀', cat: 'dairy' },
  { id: 'milk', name: '우유', cat: 'dairy' },
  { id: 'yogurt', name: '요거트', cat: 'dairy' },
  { id: 'cheese', name: '치즈', cat: 'dairy' },
  { id: 'butter', name: '버터', cat: 'dairy' },

  // 두부·밥·떡·빵
  { id: 'tofu', name: '두부', cat: 'grain', popular: true },
  { id: 'cooked-rice', name: '밥', cat: 'grain', popular: true },
  { id: 'garaetteok', name: '가래떡', cat: 'grain' },
  { id: 'bread', name: '식빵', cat: 'grain' },
  { id: 'frozen-dumpling', name: '냉동만두', cat: 'grain' },

  // 김치·반찬
  { id: 'kimchi', name: '배추김치', cat: 'kimchi' },
  { id: 'kkakdugi', name: '깍두기', cat: 'kimchi' },
  { id: 'namul', name: '나물무침', cat: 'kimchi' },
  { id: 'anchovy-stirfry', name: '멸치볶음', cat: 'kimchi' },
  { id: 'soup-stew', name: '국·찌개', cat: 'kimchi' },

  // 장류·양념
  {
    id: 'gochujang',
    name: '고추장',
    cat: 'jang',
    popular: true,
    detail: {
      summary: '개봉 후에는 냉장 보관이 기본이에요. 젖은 숟가락이 들어가지 않게 하는 것이 가장 중요해요.',
      updated: '2026.12',
      recommend: 'fridge', // room(실온) / fridge(냉장) / freezer(냉동) 중 추천 보관법
      storage: {
        closed: { room: '[기간]', fridge: '[기간]', freezer: '[기간]' },
        opened: { room: '권장하지 않음', fridge: '[기간]', freezer: '[기간]' }
      },
      tips: [
        '물기 없는 깨끗한 숟가락으로 덜어 쓰기',
        '쓴 뒤에는 뚜껑을 꼭 닫아 냉장고 안쪽에 두기',
        '통에 개봉 날짜를 적어 두기'
      ],
      discard: [
        '표면이나 뚜껑 주변에 곰팡이가 보일 때',
        '평소와 다른 시큼하거나 쿰쿰한 냄새가 날 때',
        '통이 부풀어 있거나 거품이 생겼을 때'
      ],
      faq: [
        { q: '고추장 위에 하얀 게 생겼어요. 괜찮나요?', a: '[출처 확인 후 답변 입력]' },
        { q: '실온에 하루 뒀는데 먹어도 되나요?', a: '[출처 확인 후 답변 입력]' }
      ],
      related: ['doenjang', 'ssamjang', 'gochugaru'],
      sources: ['식품의약품안전처', '농촌진흥청', 'USDA FoodKeeper (CC0)']
    }
  },
  { id: 'doenjang', name: '된장', cat: 'jang' },
  { id: 'soy-sauce', name: '간장', cat: 'jang' },
  { id: 'gochugaru', name: '고춧가루', cat: 'jang' },
  { id: 'sesame-oil', name: '참기름', cat: 'jang' },

  // 소스
  { id: 'ketchup', name: '케첩', cat: 'sauce' },
  { id: 'mayonnaise', name: '마요네즈', cat: 'sauce' },
  { id: 'oyster-sauce', name: '굴소스', cat: 'sauce' },
  { id: 'ssamjang', name: '쌈장', cat: 'sauce' },
  { id: 'salad-dressing', name: '샐러드드레싱', cat: 'sauce' },

  // 남은 음식
  { id: 'leftover-chicken', name: '남은 치킨', cat: 'leftover', popular: true },
  { id: 'leftover-pizza', name: '남은 피자', cat: 'leftover' },
  { id: 'leftover-jjajangmyeon', name: '남은 짜장면', cat: 'leftover' },
  { id: 'leftover-jokbal', name: '남은 족발', cat: 'leftover' },
  { id: 'leftover-tteokbokki', name: '남은 떡볶이', cat: 'leftover' }
];
