// 분류 페이지 검색 (초성 검색 지원)
// "ㄷ" → 대파, 달래 / "ㄷㅍ" → 대파 / "대ㅍ" → 대파 / "다" → 달래(입력 중)도 찾아요.
(function () {
  var CHO = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  var BASE = 0xAC00, LAST = 0xD7A3;

  function isSyllable(ch) { var c = ch.charCodeAt(0); return c >= BASE && c <= LAST; }
  function choOf(ch) { return CHO[Math.floor((ch.charCodeAt(0) - BASE) / 588)]; }
  function hasJong(ch) { return (ch.charCodeAt(0) - BASE) % 28 !== 0; }
  function clean(text) { return String(text).toLowerCase().replace(/[\s()·,\-]/g, ''); }

  // 글자 하나 비교: q(검색 글자)가 t(음식 이름 글자)와 맞는지
  function charMatch(q, t, isLastChar) {
    if (q === t) return true;
    if (CHO.indexOf(q) !== -1) return isSyllable(t) && choOf(t) === q;      // 초성만 입력
    if (isLastChar && isSyllable(q) && isSyllable(t) && !hasJong(q)) {
      // 입력 중인 마지막 글자: "다" → "달", "닭"
      return Math.floor((q.charCodeAt(0) - BASE) / 28) === Math.floor((t.charCodeAt(0) - BASE) / 28);
    }
    return false;
  }

  // 맞으면 시작 위치, 안 맞으면 -1
  function matchAt(query, name) {
    for (var start = 0; start + query.length <= name.length; start++) {
      var ok = true;
      for (var i = 0; i < query.length; i++) {
        if (!charMatch(query[i], name[start + i], i === query.length - 1)) { ok = false; break; }
      }
      if (ok) return start;
    }
    return -1;
  }

  // 점수가 낮을수록 위에 보여요: 앞글자부터 맞는 이름 → 목록에서 앞에 있는(많이 찾는) 음식
  function search(items, raw, limit) {
    var q = clean(raw);
    if (!q) return [];
    var found = [];
    items.forEach(function (it, idx) {
      var pos = matchAt(q, clean(it.name));
      if (pos !== -1) found.push({ item: it, score: (pos === 0 ? 0 : 100000) + pos * 10000 + idx });
    });
    found.sort(function (a, b) { return a.score - b.score; });
    return found.slice(0, limit).map(function (f) { return f.item; });
  }

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  var input = document.getElementById('cat-search');
  var list = document.getElementById('cat-search-results');
  var catList = document.querySelector('.cat-list');
  if (!input || !list || !catList) return;

  var catName = input.getAttribute('data-cat-name') || '이 분류';
  var catItems = Array.prototype.map.call(catList.querySelectorAll('li'), function (li) {
    var a = li.querySelector('a');
    return { name: a.querySelector('strong').textContent, href: a.getAttribute('href'), li: li };
  });

  // 이 분류에 없을 때만 전체 음식 목록(foods.js)을 불러와요
  var allItems = null, loading = false;
  function loadAll(done) {
    if (allItems) return done();
    if (loading) return;
    loading = true;
    var s = document.createElement('script');
    s.src = '/js/foods.js?v=20261230a';
    s.onload = function () {
      try {
        var names = {};
        (CATEGORIES || []).forEach(function (c) { names[c.id] = c.name; });
        allItems = FOODS.map(function (f) {
          return { name: f.name, href: '/food/' + (f.page || f.id), cat: names[f.cat] || '' };
        });
      } catch (e) { allItems = []; }
      done();
    };
    s.onerror = function () { allItems = []; done(); };
    document.head.appendChild(s);
  }

  var active = -1;
  function links() { return list.querySelectorAll('a'); }
  function setActive(i) {
    var all = links();
    if (!all.length) return;
    active = (i + all.length) % all.length;
    all.forEach(function (a, n) { a.classList.toggle('active', n === active); });
  }

  function render() {
    var q = input.value;
    active = -1;
    var hits = search(catItems, q, 8);

    // 아래 음식 목록도 함께 걸러 보여 줘요
    var shown = q.trim() ? search(catItems, q, catItems.length) : catItems;
    catItems.forEach(function (it) { it.li.hidden = shown.indexOf(it) === -1; });

    if (!clean(q)) { list.hidden = true; list.innerHTML = ''; return; }

    if (hits.length) {
      list.innerHTML = hits.map(function (it) {
        return '<li><a href="' + it.href + '">' + esc(it.name) + '</a></li>';
      }).join('');
      list.hidden = false;
      return;
    }

    list.innerHTML = '<li class="search-empty">' + esc(catName) + '에는 없어요. 다른 분류에서 찾는 중…</li>';
    list.hidden = false;
    loadAll(function () {
      if (input.value !== q) return render();
      var other = search(allItems, q, 8);
      list.innerHTML = other.length
        ? '<li class="search-note">다른 분류에 있어요</li>' + other.map(function (it) {
            return '<li><a href="' + it.href + '">' + esc(it.name) + '<span class="cat-label">' + esc(it.cat) + '</span></a></li>';
          }).join('')
        : '<li class="search-empty">아직 등록되지 않은 식품이에요.</li>';
    });
  }

  input.addEventListener('input', render);
  input.addEventListener('focus', function () { if (clean(input.value)) render(); });

  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Escape') { list.hidden = true; }
    else if (e.key === 'Enter') {
      if (e.isComposing) return;   // 한글 조합 중 엔터는 무시
      var all = links();
      var target = all[active] || all[0];
      if (target) window.location.href = target.getAttribute('href');
    }
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.cat-search')) list.hidden = true;
  });
})();
