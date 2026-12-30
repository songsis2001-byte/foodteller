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

// 음식마다 따로 만든 페이지 주소 (/food/아이디.html)
function foodLink(food) {
  return '/food/' + (food.page || encodeURIComponent(food.id));
}

// 띄어쓰기를 무시하고 비교해요 ("깐마늘"로 검색해도 "깐 마늘"이 나오게)
function normalize(text) {
  return text.replace(/\s+/g, '').toLowerCase();
}

function chipList(foods) {
  return foods.map(function (f) {
    return '<a class="chip" href="' + foodLink(f) + '">' + esc(f.name) + '</a>';
  }).join('');
}

// ---------- 홈 화면 ----------

function initHome() {
  // 1) 많이 찾는 식품 버튼
  document.getElementById('popular-chips').innerHTML =
    // 서치 콘솔에서 실제로 많이 들어온 검색어를 바탕으로 골랐어요
    chipList(['d53', 'dakgangjeong', 'tangsuyuk', 'malatang', 'cheesecake', 'leftover-chicken', 'green-onion', 'tofu']
      .map(function (id) { return FOODS.find(function (f) { return f.id === id; }); })
      .filter(Boolean));

  // 2) 식품 개수
  const count = document.getElementById('food-count');
  if (count) count.textContent = FOODS.length + '개 식품';

  // 3) 분류 카드는 분류 페이지(/category/...) 링크로 HTML에 들어 있어요.
  //    (예전처럼 비어 있는 경우에만 만들어요)
  const grid = document.getElementById('cat-grid');
  if (grid && !grid.children.length) {
    grid.innerHTML = CATEGORIES.map(function (c) {
      const sample = FOODS.filter(function (f) { return f.cat === c.id; }).slice(0, 3).map(function (f) { return f.name; }).join(', ');
      return '<a class="cat-card' + (c.korean ? ' korean' : '') + '" href="/category/' + c.id + '">' +
        '<span class="cat-name">' + esc(c.name) + ' ›</span><span class="cat-sample">' + esc(sample) + '…</span></a>';
    }).join('');
  }

  // 4) 검색
  initSearch();
}

function showCategory(catId) {
  const cat = findCategory(catId);
  const box = document.getElementById('cat-foods');

  document.querySelectorAll('.cat-card').forEach(function (card) {
    card.classList.toggle('active', card.dataset.cat === catId);
  });

  document.getElementById('cat-foods-title').textContent = cat.name;
  document.getElementById('cat-foods-list').innerHTML =
    chipList(FOODS.filter(function (f) { return f.cat === catId; }));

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

    // '돈까스'→'돈가스'처럼 다르게 쓰는 이름도 찾고, 이름이 딱 맞거나 앞에서 맞는 음식을 먼저 보여줘요
    const q2 = typeof foodAlias === 'function' ? normalize(foodAlias(q)) : q;
    const rank = function (f) { const n = normalize(f.name.replace(/\s*\(.*?\)/g, '')); return n === q || n === q2 ? 0 : n.startsWith(q) || n.startsWith(q2) ? 1 : 2; };
    const matches = FOODS.filter(function (f) { const n = normalize(f.name); return n.includes(q) || n.includes(q2); })
      .map(function (f, i) { return { f: f, i: i, r: rank(f) }; })
      .sort(function (a, b) { return a.r - b.r || a.i - b.i; })
      .slice(0, 8).map(function (x) { return x.f; });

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
  const id = main.dataset.foodId || new URLSearchParams(window.location.search).get('id');
  // 미리 만들어 둔 음식 페이지면 화면은 그대로 두고 버튼과 사진만 연결해요
  if (main.dataset.prerendered) {
    const pre = findFood(id);
    if (pre) { bindDetail(main, pre); loadPhotos(pre); }
    return;
  }
  const food = id ? findFood(id) : null;

  // 없는 식품이면 안내 화면
  if (!food) {
    main.innerHTML =
      '<div class="empty-state"><h1>식품을 찾을 수 없어요</h1>' +
      '<p>주소가 잘못되었거나 아직 등록되지 않은 식품이에요.</p>' +
      '<a class="btn" href="/">홈으로 가기</a></div>';
    return;
  }

  const cat = findCategory(food.cat);
  document.title = food.name + ' 보관법 - 푸드텔러';
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', food.name + ' 보관법: ' + food.summary);

  let html =
    '<section class="detail-top">' +
      '<nav class="breadcrumb" aria-label="위치"><a href="/">홈</a><span aria-hidden="true">›</span>' +
      '<a href="/category/' + cat.id + '">' + esc(cat.name) + '</a><span aria-hidden="true">›</span>' +
      '<span class="current">' + esc(food.name) + '</span></nav>' +
      '<h1>' + esc(food.name) + ' 보관법</h1>' +
      '<p>' + esc(food.summary) + '</p>' +
      (cat.korean ? '<div class="badges"><span class="badge korean">한국 식품</span></div>' : '') +
    '</section>' +
    '<section class="section photos-section" id="photos" hidden><h2>' + esc(food.name) + ' 사진</h2>' +
      '<div class="photo-grid" id="photo-grid"></div>' +
      '<p class="note photo-note">사진은 위키미디어 공용의 자유 이용 사진을 자동으로 불러와요. 음식과 다른 사진이 나올 수도 있어요.</p></section>';

  // 음식 설명 (describe.js가 있을 때만)
  if (typeof DESCRIBE !== 'undefined' && DESCRIBE[food.id]) {
    const d = DESCRIBE[food.id];
    const raw = ['vegetable', 'fruit', 'meat', 'seafood', 'dairy', 'grain', 'jang', 'sauce', 'alcohol'].indexOf(food.cat) !== -1;
    html += '<section class="section describe"><h2>' + esc(food.name) + ', 어떤 ' + (raw ? '식품' : '음식') + '인가요?</h2><dl class="desc-list">' +
      '<div class="desc-row"><dt>모양</dt><dd>' + esc(d.look) + '</dd></div>' +
      '<div class="desc-row"><dt>맛</dt><dd>' + esc(d.taste) + '</dd></div>' +
      (d.pair ? '<div class="desc-row"><dt>' + esc(d.pairLabel || '곁들이면 좋아요') + '</dt><dd>' + esc(d.pair) + '</dd></div>' : '') +
      '</dl></section>';
  }

  // 보관 기간 (개봉 후 정보가 있는 식품만 버튼이 생겨요)
  html += '<section class="section"><h2>보관 기간 한눈에</h2>';
  if (food.opened) {
    html += '<div class="tabs" role="tablist" aria-label="개봉 여부">' +
      '<button type="button" class="tab" role="tab" data-state="storage" aria-selected="false">개봉 전</button>' +
      '<button type="button" class="tab" role="tab" data-state="opened" aria-selected="true">개봉 후</button>' +
      '</div>';
  }
  html += '<div id="storage-list" class="storage-list"></div>' +
    '<p class="note">보관 기간은 일반적인 참고값이에요. 냉동 기간은 안전이 아니라 맛을 기준으로 한 값이에요.</p></section>';

  // 보관 방법
  html += '<section class="section"><h2>이렇게 보관하세요</h2><ol class="steps">' +
    food.tips.map(function (t, i) {
      return '<li><span class="num">' + (i + 1) + '</span><span>' + esc(t) + '</span></li>';
    }).join('') + '</ol></section>';

  // 버리는 신호
  html += '<section class="section"><h2>이럴 땐 버리세요</h2><div class="danger">' +
    '<div class="danger-head"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2l8.5 15H1.5z" fill="none" stroke="#A3372A" stroke-width="2" stroke-linejoin="round"/><line x1="10" y1="8" x2="10" y2="11.5" stroke="#A3372A" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="14.3" r="1.1" fill="#A3372A"/></svg>이런 신호가 보이면 먹지 마세요</div>' +
    '<ul>' + food.discard.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
    '<p class="note"><a href="/guide-spoilage">상했는지 확인하는 법 자세히 보기 ›</a></p></section>';

  // 배달·조리 음식 버리는 법
  let extraSources = [];
  if (typeof DISPOSAL_CATS !== 'undefined' && DISPOSAL_CATS.indexOf(food.cat) !== -1) {
    const d = disposalTips(food);
    const list = function (items) { return '<ul class="dispose-list">' + items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; };
    html += '<section class="section"><h2>배달 음식 버리는 법</h2>' +
      '<div class="dispose"><h3><span class="dot food"></span>음식물 쓰레기</h3>' + list(d.food) + '</div>' +
      '<div class="dispose"><h3><span class="dot general"></span>일반 쓰레기 (종량제 봉투)</h3>' + list(d.general) + '</div>' +
      '<div class="dispose"><h3><span class="dot recycle"></span>용기·포장재</h3>' + list(d.containers) + '</div>' +
      '<p class="note">음식물 쓰레기 기준은 시·군·구 조례로 정해져 조금씩 달라요. 헷갈리면 구청이나 "내 손안의 분리배출" 앱에서 확인하세요.</p></section>';
    extraSources = ['waste', 'waste2'];
  }

  // 집밥 레시피 (자세한 레시피가 있으면 그걸 먼저 보여 줘요)
  const detail = (typeof RECIPES_DETAIL !== 'undefined') ? RECIPES_DETAIL[food.name] : null;
  const recipe = detail || ((typeof RECIPES !== 'undefined') ? RECIPES[food.name] : null);
  const heatClassOf = function (h) { return /센불/.test(h) ? 'high' : /중불/.test(h) ? 'mid' : /약불/.test(h) ? 'low' : /오븐/.test(h) ? 'oven' : 'prep'; };
  if (recipe) {
    // 자세한 레시피 순서: [제목, 불 세기, 설명, 참고 번호 배열 또는 '이렇게 되면 다음으로' 확인 문장]
    const steps = detail
      ? detail.steps.map(function (st) { return { title: st[0], heat: st[1], text: st[2], refs: Array.isArray(st[3]) ? st[3] : [], check: typeof st[3] === 'string' ? st[3] : '' }; })
      : recipe.steps.map(function (st) { return { title: '', heat: st.heat, text: st.text, refs: [], check: '' }; });
    const sources = (detail && detail.sources) || [];
    // 재료는 '# 바닥' 처럼 #으로 시작하면 소제목이 돼요
    const ingHtml = (function () {
      let out = '', open = false;
      recipe.ingredients.forEach(function (t) {
        if (t.charAt(0) === '#') { if (open) out += '</ul>'; out += '<p class="ing-group">' + esc(t.replace(/^#\s*/, '')) + '</p><ul class="ingredients">'; open = true; }
        else { if (!open) { out += '<ul class="ingredients">'; open = true; } out += '<li>' + esc(t) + '</li>'; }
      });
      return out + (open ? '</ul>' : '');
    })();
    const toolsHtml = (detail && detail.tools && detail.tools.length)
      ? '<h3>필요한 도구</h3><ul class="recipe-tools">' + detail.tools.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '';
    const skillsHtml = (detail && detail.skills && detail.skills.length)
      ? '<h3>미리 알아 두면 쉬워요</h3><dl class="recipe-skills">' + detail.skills.map(function (k) { return '<div><dt>' + esc(k[0]) + '</dt><dd>' + esc(k[1]) + '</dd></div>'; }).join('') + '</dl>' : '';
    const tipsList = (detail && detail.tips && detail.tips.length)
      ? '<div class="recipe-tip"><strong>실패하지 않는 팁</strong><ul>' + detail.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' : '';
    const refLink = function (n) {
      const src = sources[n - 1];
      return src ? '<a class="ref" href="' + esc(src[1]) + '" target="_blank" rel="noopener" title="' + esc(src[0]) + '">[' + n + ']</a>' : '';
    };
    html += '<section class="section recipe"><h2>집밥 레시피</h2>' +
      '<div class="recipe-meta"><span>' + esc(recipe.serving) + '</span><span>' + esc(recipe.time) + '</span></div>' +
      toolsHtml +
      '<h3>재료</h3>' + ingHtml +
      skillsHtml +
      '<h3>만드는 법</h3><ol class="recipe-steps">' + steps.map(function (st, i) {
        return '<li><span class="num">' + (i + 1) + '</span><div>' +
          (st.title ? '<strong class="step-title">' + esc(st.title) + '</strong> ' : '') +
          '<span class="heat ' + heatClassOf(st.heat) + '">' + esc(st.heat) + '</span>' +
          '<p>' + esc(st.text) + (st.refs.length ? ' ' + st.refs.map(refLink).join('') : '') + '</p>' +
          (st.check ? '<p class="step-check"><span>이렇게 되면 OK</span>' + esc(st.check) + '</p>' : '') + '</div></li>';
      }).join('') + '</ol>' +
      tipsList +
      (recipe.tip ? '<div class="recipe-tip"><strong>팁</strong> ' + esc(recipe.tip) + '</div>' : '') +
      (sources.length
        ? '<h3>참고한 레시피</h3><ol class="recipe-sources">' + sources.map(function (s) { return '<li><a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a></li>'; }).join('') + '</ol>' +
          '<p class="note">위 레시피들을 비교해 푸드텔러가 쉽게 다시 정리했어요. 불 세기와 시간은 화구에 따라 조금씩 달라요.</p>'
        : '<p class="note">여러 요리 사이트와 가정식 조리법을 참고해 푸드텔러가 쉽게 다시 정리했어요. 불 세기와 시간은 화구에 따라 조금씩 달라요. ' +
          '<a href="https://www.10000recipe.com/recipe/list.html?q=' + encodeURIComponent(food.name.replace(/\s*\(.*?\)/g, '')) + '" target="_blank" rel="noopener">다른 레시피 더 보기 (만개의레시피) ›</a></p>') +
      '</section>';
  }

  // 같은 분류의 다른 식품
  const related = FOODS.filter(function (f) { return f.cat === food.cat && f.id !== food.id; }).slice(0, 6);
  if (related.length) {
    html += '<section class="section"><h2>' + esc(cat.name) + ' 다른 식품</h2><div class="related">' +
      related.map(function (f) { return '<a href="' + foodLink(f) + '">' + esc(f.name) + '</a>'; }).join('') +
      '</div></section>';
  }

  // 출처와 안내
  html += '<section class="sources"><h2>참고 자료</h2><ul class="source-list">' +
    food.sources.concat(extraSources).map(function (key) {
      const s = SOURCES[key];
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a></li>';
    }).join('') + '</ul>' +
    '<p class="disclaimer">보관 기간은 일반적인 참고용 가이드입니다. 포장에 적힌 보관 방법과 날짜를 먼저 따르고, 냄새·색·상태가 이상하면 드시지 마세요.</p></section>';

  main.innerHTML = html;
  renderStorage(food, food.opened || food.storage);
  bindDetail(main, food);
  loadPhotos(food);
}

// 개봉 전/후 버튼을 연결해요
function bindDetail(main, food) {
  // 개봉 전/후 버튼
  const tabs = main.querySelectorAll('.tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
      renderStorage(food, food[tab.dataset.state]);
    });
  });
}

// ---------- 음식 사진 ----------
// 1) 직접 확인해서 고정한 사진(PHOTO_PINS)이 있으면 그 사진만 보여줘요.
// 2) 없으면 한국어 위키백과에서 그 음식 글에 실린 사진 중
//    파일 이름에 음식 이름(한국어·영어)이 들어간 사진만 골라요.
// 3) 맞는 사진이 없거나 PHOTO_HIDE에 있는 음식이면 사진 칸을 아예 숨겨요.
const KO_WIKI_API = 'https://ko.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*';
// 파일 이름에 들어가 있어도 음식을 구분해 주지 못하는 흔한 영어 단어
const PHOTO_GENERIC_WORDS = ['food', 'fruit', 'fruits', 'raw', 'meat', 'korean', 'dish', 'fresh', 'glass', 'bottle',
  'whole', 'slice', 'slices', 'sliced', 'pieces', 'chunks', 'cup', 'jar', 'style', 'fried', 'with', 'and', 'the', 'cut'];
// 아이콘·국기·지도·그림 같은 파일은 빼요
const PHOTO_SKIP = /\.(svg|gif|webm|ogv|ogg|tif|tiff|pdf)$|logo|icon|flag|map|emoji|twemoji|diagram|drawing|illustration|painting|blanco|köhler|kohler|herbarium|distribution|blossom|flower|bloom|seedling|solanum|allium|citrus|brassica|prunus|malus|pyrus|cucumis|ipomoea|daucus|lactuca|spinacia|capsicum|infobox|wikibooks|wiktionary|commons-|disambig|question mark|picto|symbol|chart|graph|output/i;

// 음식 이름에서 사진 파일 이름과 비교할 낱말을 만들어요
function photoTokens(food) {
  const ko = food.name.replace(/\s*\(.*?\)\s*/g, ' ').trim();
  const tokens = [ko.replace(/\s/g, '')];
  ko.split(/[\s·]+/).forEach(function (w) { if (w.length >= 2) tokens.push(w); });
  const term = (typeof photoTerm === 'function' && photoTerm(food.name)) || '';
  term.toLowerCase().split(/[^a-z]+/).forEach(function (w) {
    if (w.length >= 4 && PHOTO_GENERIC_WORDS.indexOf(w) === -1) tokens.push(w);
  });
  return tokens.map(function (t) { return t.toLowerCase(); })
    .filter(function (t, i, arr) { return arr.indexOf(t) === i; });
}
// 파일 이름이 음식과 관련 있는지 봐요
function photoMatches(fileTitle, tokens) {
  const name = fileTitle.replace(/^[^:]+:/, '').replace(/[_\-]/g, ' ').toLowerCase();
  if (PHOTO_SKIP.test(name)) return false;
  const compact = name.replace(/\s/g, '');
  return tokens.some(function (t) {
    if (/[가-힣]/.test(t)) return compact.indexOf(t) !== -1;
    // 영어는 낱말 단위로 비교해요 (단수·복수 둘 다: tomato / tomatoes)
    const stem = t.replace(/(es|s)$/, '');
    return new RegExp('(^|[^a-z])' + stem + '(s|es)?([^a-z]|$)').test(name);
  });
}
// 위키백과에서 찾아볼 글 제목 후보 (예: "깐 마늘" → 깐 마늘, 깐마늘, 마늘)
function wikiTitles(food) {
  const ko = food.name.replace(/\s*\(.*?\)\s*/g, ' ').replace(/[·]/g, ' ').trim();
  const list = [ko, ko.replace(/\s/g, '')];
  const words = ko.split(/\s+/);
  if (words.length > 1) words.slice().reverse().forEach(function (w) { if (w.length >= 2) list.push(w); });
  return list.filter(function (t, i, arr) { return t && arr.indexOf(t) === i; });
}
// 한국어 위키백과 글에 실린 사진 목록을 가져와요
function wikiArticlePhotos(food) {
  const titles = wikiTitles(food);
  const url = KO_WIKI_API + '&redirects=1&prop=pageprops|images&ppprop=disambiguation&imlimit=max&titles=' +
    encodeURIComponent(titles.join('|'));
  return fetch(url).then(function (r) { return r.json(); }).then(function (data) {
    const q = data && data.query ? data.query : {};
    const pages = q.pages || [];
    // 넘겨주기(redirect)·표기 정리를 따라가서 원래 제목 순서대로 맞춰요
    const resolve = function (t) {
      (q.normalized || []).forEach(function (n) { if (n.from === t) t = n.to; });
      (q.redirects || []).forEach(function (n) { if (n.from === t) t = n.to; });
      return t;
    };
    for (let i = 0; i < titles.length; i++) {
      const page = pages.find(function (p) { return p.title === resolve(titles[i]); });
      // 없는 글·동음이의어 글은 건너뛰어요
      if (!page || page.missing || (page.pageprops && page.pageprops.disambiguation !== undefined)) continue;
      return (page.images || []).map(function (im) { return im.title; });
    }
    return [];
  }).catch(function () { return []; });
}
// 사진 파일의 주소·작성자·라이선스를 가져와요 (위키백과·위키미디어 공용 둘 다 돼요)
function photoInfo(titles, api) {
  if (!titles.length) return Promise.resolve([]);
  const url = api + '&titles=' + encodeURIComponent(titles.join('|')) +
    '&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=480';
  return fetch(url).then(function (r) { return r.json(); }).then(function (data) {
    let pages = data && data.query && data.query.pages ? data.query.pages : [];
    if (!Array.isArray(pages)) pages = Object.values(pages);
    const norm = function (t) { return t.replace(/^[^:]+:/, '').replace(/_/g, ' '); };
    return titles.map(function (t) {
      return pages.find(function (p) { return norm(p.title) === norm(t); });
    }).filter(function (p) {
      const info = p && p.imageinfo && p.imageinfo[0];
      return info && info.thumburl && /jpeg|png|webp/.test(info.mime || 'image/jpeg');
    });
  }).catch(function () { return []; });
}
function commonsByTitles(titles) {
  return photoInfo(titles, 'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*');
}

function loadPhotos(food) {
  const hidden = typeof PHOTO_HIDE !== 'undefined' && PHOTO_HIDE.indexOf(food.name) !== -1;
  if (hidden) return;
  const pinned = (typeof PHOTO_PINS !== 'undefined' && PHOTO_PINS[food.name]) || [];
  // 0) 푸드텔러가 직접 골라 사이트에 저장한 Pixabay 사진
  const local = !pinned.length && typeof PHOTO_LOCAL !== 'undefined' && PHOTO_LOCAL[food.id];
  if (local) {
    const isCommons = local[0] === 'c';
    const isGongu = local[0] === 'g';
    const isOwn = local[0] === 'f';
    const grid = document.getElementById('photo-grid');
    grid.classList.add('single');
    grid.innerHTML =
      (isOwn
        ? '<figure class="photo"><a href="/images/food/' + esc(food.id) + '.jpg" target="_blank" rel="noopener">'
        : isGongu
        ? '<figure class="photo"><a href="https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=' + esc(String(local[1])) + '&amp;menuNo=200023" target="_blank" rel="noopener">'
        : isCommons
        ? '<figure class="photo"><a href="https://commons.wikimedia.org/wiki/' + encodeURIComponent(local[1]).replace(/%3A/g, ':') + '" target="_blank" rel="noopener">'
        : '<figure class="photo"><a href="https://pixabay.com/photos/id-' + esc(String(local[0])) + '/" target="_blank" rel="noopener">') +
      '<img src="/images/food/' + esc(food.id) + '.jpg" alt="' + esc(food.name) + ' 사진" loading="lazy"></a>' +
      '<figcaption>' + (isOwn
        ? '푸드텔러 · 참고용 이미지'
        : isGongu
        ? esc(String(local[2]).slice(0, 40)) + ' · ' + esc(local[3]) + ' · 한국저작권위원회 공유마당'
        : isCommons
        ? esc(String(local[2]).slice(0, 40)) + ' · ' + esc(local[3]) + ' · 위키미디어 공용'
        : esc(String(local[1]).slice(0, 40)) + ' · Pixabay') + '</figcaption></figure>';
    const n = document.querySelector('#photos .photo-note');
    if (n) n.textContent = isOwn
      ? '푸드텔러가 준비한 참고용 이미지예요. 실제 음식과 모양이 조금 다를 수 있어요.'
      : isGongu
      ? '푸드텔러가 직접 확인해서 고른 공유마당의 자유 이용 사진이에요. 사진을 누르면 원본과 이용 조건을 볼 수 있어요.'
      : isCommons
      ? '푸드텔러가 직접 확인해서 고른 위키미디어 공용의 자유 이용 사진이에요. 사진을 누르면 원본과 라이선스를 볼 수 있어요.'
      : '푸드텔러가 직접 확인해서 고른 Pixabay 무료 사진이에요. 실제 음식과 모양이 조금 다를 수 있어요.';
    document.getElementById('photos').hidden = false;
    return;
  }
  if (pinned.length) {
    commonsByTitles(pinned).then(function (list) { show(list.slice(0, 3), true); });
    return;
  }
  const tokens = photoTokens(food);
  wikiArticlePhotos(food).then(function (files) {
    const good = files.filter(function (f) { return photoMatches(f, tokens); }).slice(0, 6);
    return photoInfo(good, KO_WIKI_API);
  }).then(function (list) { show(list.slice(0, 3), false); });

  function show(picks, checked) {
    if (!picks.length) return; // 맞는 사진이 없으면 사진 칸을 숨긴 채로 둬요
    const strip = function (h) { const d = document.createElement('div'); d.innerHTML = h || ''; return (d.textContent || '').trim(); };
    document.getElementById('photo-grid').innerHTML = picks.map(function (p) {
      const info = p.imageinfo[0];
      const meta = info.extmetadata || {};
      const artist = strip(meta.Artist && meta.Artist.value) || '작성자 미상';
      const license = strip(meta.LicenseShortName && meta.LicenseShortName.value) || '라이선스 확인';
      return '<figure class="photo"><a href="' + esc(info.descriptionurl) + '" target="_blank" rel="noopener">' +
        '<img src="' + esc(info.thumburl) + '" alt="' + esc(food.name) + ' 사진" loading="lazy"></a>' +
        '<figcaption>' + esc(artist.slice(0, 40)) + ' · ' + esc(license) + '</figcaption></figure>';
    }).join('');
    const note = document.querySelector('#photos .photo-note');
    if (note) note.textContent = checked
      ? '푸드텔러가 직접 확인한 위키미디어 공용의 자유 이용 사진이에요.'
      : '한국어 위키백과의 ' + food.name.replace(/\s*\(.*?\)\s*/g, '') + ' 관련 글에 실린 자유 이용 사진이에요.';
    document.getElementById('photos').hidden = false;
  }
}

// 실온/냉장/냉동 카드를 그려요
function renderStorage(food, values) {
  document.getElementById('storage-list').innerHTML = ['room', 'fridge', 'freezer'].map(function (key) {
    const info = STORAGE_INFO[key];
    const isRec = food.recommend === key;
    return '<div class="storage ' + key + (isRec ? ' recommend' : '') + '">' +
      '<div class="icon">' + info.icon + '</div>' +
      '<div><span class="label">' + info.label + (isRec ? ' · 추천' : '') + '</span>' +
      '<span class="value">' + esc(values[key]) + '</span></div></div>';
  }).join('');
}

// ---------- 어느 화면인지 보고 시작 ----------

if (document.getElementById('food-detail')) {
  initDetail();
} else if (document.getElementById('cat-grid')) {
  initHome();
}
