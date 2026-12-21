// 푸드텔러 화면 동작
// index.html(홈)과 food.html(식품 상세) 둘 다 이 파일을 써요.

// ---------- 공통 도우미 ----------

// 글자 속 <, > 같은 특수문자를 안전하게 바꿔요
function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function findFood(id) {
  return FOODS.find(function (f) { return f.id === id; });
}

function findCategory(id) {
  return CATEGORIES.find(function (c) { return c.id === id; });
}

function foodLink(food) {
  return 'food.html?id=' + encodeURIComponent(food.id);
}

// 띄어쓰기를 무시하고 비교해요 ("깐마늘"로 검색해도 "깐 마늘"이 나오게)
function normalize(text) {
  return text.replace(/\s+/g, '').toLowerCase();
}

// ---------- 홈 화면 ----------

function initHome() {
  // 1) 많이 찾는 식품 버튼
  const chips = document.getElementById('popular-chips');
  chips.innerHTML = FOODS
    .filter(function (f) { return f.popular; })
    .map(function (f) { return '<a class="chip" href="' + foodLink(f) + '">' + esc(f.name) + '</a>'; })
    .join('');

  // 2) 식품 개수
  document.getElementById('food-count').textContent = FOODS.length + '개 식품';

  // 3) 분류 카드
  const grid = document.getElementById('cat-grid');
  grid.innerHTML = CATEGORIES.map(function (c) {
    const sample = FOODS
      .filter(function (f) { return f.cat === c.id; })
      .slice(0, 3)
      .map(function (f) { return f.name; })
      .join(', ');
    return '<button type="button" class="cat-card' + (c.korean ? ' korean' : '') + '" data-cat="' + c.id + '">' +
      '<span class="cat-name">' + esc(c.name) + '</span>' +
      '<span class="cat-sample">' + esc(sample) + '…</span>' +
      '</button>';
  }).join('');

  // 분류 카드를 누르면 그 분류의 식품 목록을 보여 줘요
  grid.addEventListener('click', function (e) {
    const card = e.target.closest('.cat-card');
    if (!card) return;
    showCategory(card.dataset.cat);
  });

  // 4) 검색
  initSearch();
}

function showCategory(catId) {
  const cat = findCategory(catId);
  const box = document.getElementById('cat-foods');
  const cards = document.querySelectorAll('.cat-card');

  cards.forEach(function (card) {
    card.classList.toggle('active', card.dataset.cat === catId);
  });

  document.getElementById('cat-foods-title').textContent = cat.name;
  document.getElementById('cat-foods-list').innerHTML = FOODS
    .filter(function (f) { return f.cat === catId; })
    .map(function (f) { return '<a class="chip" href="' + foodLink(f) + '">' + esc(f.name) + '</a>'; })
    .join('');

  box.hidden = false;
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function initSearch() {
  const input = document.getElementById('search');
  const list = document.getElementById('search-results');

  input.addEventListener('input', function () {
    const q = normalize(input.value);
    if (!q) {
      list.hidden = true;
      list.innerHTML = '';
      return;
    }

    const matches = FOODS.filter(function (f) { return normalize(f.name).includes(q); }).slice(0, 8);

    if (matches.length === 0) {
      list.innerHTML = '<li class="search-empty">아직 등록되지 않은 식품이에요.</li>';
    } else {
      list.innerHTML = matches.map(function (f) {
        return '<li><a href="' + foodLink(f) + '">' + esc(f.name) +
          '<span class="cat-label">' + esc(findCategory(f.cat).name) + '</span></a></li>';
      }).join('');
    }
    list.hidden = false;
  });

  // 엔터를 누르면 첫 번째 결과로 이동해요
  input.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    const first = list.querySelector('a');
    if (first) window.location.href = first.getAttribute('href');
  });

  // 검색창 밖을 누르면 결과 목록을 닫아요
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.search-box')) list.hidden = true;
  });
}

// ---------- 식품 상세 화면 ----------

const STORAGE_INFO = {
  room: {
    label: '실온',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="#9A5B13" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" stroke="#9A5B13" stroke-width="2" stroke-linecap="round"/></svg>'
  },
  fridge: {
    label: '냉장',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3" fill="none" stroke="#2A5598" stroke-width="2"/><line x1="6" y1="9" x2="18" y2="9" stroke="#2A5598" stroke-width="2"/><line x1="9" y1="12" x2="9" y2="16" stroke="#2A5598" stroke-width="2" stroke-linecap="round"/></svg>'
  },
  freezer: {
    label: '냉동',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5" fill="none" stroke="#1F6A7A" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  }
};

function initDetail() {
  const main = document.getElementById('food-detail');
  const id = new URLSearchParams(window.location.search).get('id');
  const food = id ? findFood(id) : null;

  // 없는 식품이면 안내 화면
  if (!food) {
    main.innerHTML =
      '<div class="empty-state"><h1>식품을 찾을 수 없어요</h1>' +
      '<p>주소가 잘못되었거나 아직 등록되지 않은 식품이에요.</p>' +
      '<a class="btn" href="index.html">홈으로 가기</a></div>';
    return;
  }

  const cat = findCategory(food.cat);
  document.title = food.name + ' 보관법 - 푸드텔러';

  const top =
    '<section class="detail-top">' +
      '<nav class="breadcrumb" aria-label="위치"><a href="index.html">홈</a><span aria-hidden="true">›</span>' +
      '<span>' + esc(cat.name) + '</span><span aria-hidden="true">›</span>' +
      '<span class="current">' + esc(food.name) + '</span></nav>' +
      '<h1>' + esc(food.name) + ' 보관법</h1>';

  // 상세 정보가 아직 없는 식품
  if (!food.detail) {
    main.innerHTML = top +
      '<p>' + esc(food.name) + ' 보관 정보를 준비하고 있어요. 곧 채워 넣을게요.</p></section>' +
      '<div class="section"><a class="btn" href="index.html">다른 식품 보기</a></div>';
    return;
  }

  const d = food.detail;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', food.name + ' 보관법: ' + d.summary);

  let html = top +
    '<p>' + esc(d.summary) + '</p>' +
    '<div class="badges">' +
      (cat.korean ? '<span class="badge korean">한국 식품</span>' : '') +
      '<span class="badge">마지막 확인 ' + esc(d.updated) + '</span>' +
    '</div></section>';

  // 보관 기간
  html +=
    '<section class="section"><h2>보관 기간 한눈에</h2>' +
    '<div class="tabs" role="tablist" aria-label="개봉 여부">' +
      '<button type="button" class="tab" role="tab" data-state="closed" aria-selected="false">개봉 전</button>' +
      '<button type="button" class="tab" role="tab" data-state="opened" aria-selected="true">개봉 후</button>' +
    '</div>' +
    '<div id="storage-list" class="storage-list"></div>' +
    '<p class="note">보관 기간은 보관 상태에 따라 달라질 수 있어요.</p></section>';

  // 보관 방법
  html += '<section class="section"><h2>이렇게 보관하세요</h2><ol class="steps">' +
    d.tips.map(function (t, i) {
      return '<li><span class="num">' + (i + 1) + '</span><span>' + esc(t) + '</span></li>';
    }).join('') + '</ol></section>';

  // 버리는 신호
  html += '<section class="section"><h2>이럴 땐 버리세요</h2><div class="danger">' +
    '<div class="danger-head"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2l8.5 15H1.5z" fill="none" stroke="#A3372A" stroke-width="2" stroke-linejoin="round"/><line x1="10" y1="8" x2="10" y2="11.5" stroke="#A3372A" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="14.3" r="1.1" fill="#A3372A"/></svg>이런 신호가 보이면 먹지 마세요</div>' +
    '<ul>' + d.discard.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div></section>';

  // 광고 자리
  html += '<section class="section"><!-- 애드센스 승인 후 광고 코드 --><div class="ad-slot">광고 영역</div></section>';

  // 자주 묻는 질문
  if (d.faq && d.faq.length) {
    html += '<section class="section"><h2>자주 묻는 질문</h2>' +
      d.faq.map(function (f) {
        return '<details class="faq"><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>';
      }).join('') + '</section>';
  }

  // 함께 보면 좋은 식품
  const related = (d.related || []).map(findFood).filter(Boolean);
  if (related.length) {
    html += '<section class="section"><h2>함께 보면 좋은 식품</h2><div class="related">' +
      related.map(function (f) { return '<a href="' + foodLink(f) + '">' + esc(f.name) + '</a>'; }).join('') +
      '</div></section>';
  }

  // 출처와 안내
  html += '<section class="sources"><h2>참고 자료</h2><p>' + esc(d.sources.join(', ')) + '</p>' +
    '<p class="disclaimer">보관 기간은 일반적인 참고용 가이드입니다. 포장에 적힌 보관 방법과 날짜를 먼저 따르고, 상태가 이상하면 드시지 마세요.</p></section>';

  main.innerHTML = html;

  // 개봉 전/후 버튼
  const tabs = main.querySelectorAll('.tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
      renderStorage(d, tab.dataset.state);
    });
  });
  renderStorage(d, 'opened');
}

// 실온/냉장/냉동 카드를 그려요
function renderStorage(d, state) {
  const values = d.storage[state];
  document.getElementById('storage-list').innerHTML = ['room', 'fridge', 'freezer'].map(function (key) {
    const info = STORAGE_INFO[key];
    const isRec = d.recommend === key;
    return '<div class="storage ' + key + (isRec ? ' recommend' : '') + '">' +
      '<div class="icon">' + info.icon + '</div>' +
      '<div><span class="label">' + info.label + (isRec ? ' · 추천' : '') + '</span>' +
      '<span class="value">' + esc(values[key]) + '</span></div></div>';
  }).join('');
}

// ---------- 어느 화면인지 보고 시작 ----------

if (document.getElementById('food-detail')) {
  initDetail();
} else {
  initHome();
}
