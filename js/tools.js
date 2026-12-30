// 푸드텔러 도구 모음
// 1) 보관 기한 계산기 + 내 냉장고 메모 (storage-guide.html)
// 2) 재료 원가 계산기 (recipe-guide.html)
// 3) 이건 어디에 버려요? (disposal-guide.html)
(function () {
  'use strict';

  // ---------- 공통: 한글 초성 검색 ----------
  var CHO = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  var BASE = 0xAC00;
  function isSyl(ch) { var c = ch.charCodeAt(0); return c >= BASE && c <= 0xD7A3; }
  function clean(t) { return String(t).toLowerCase().replace(/[\s()·,\-]/g, ''); }
  function charMatch(q, t, last) {
    if (q === t) return true;
    if (CHO.indexOf(q) !== -1) return isSyl(t) && CHO[Math.floor((t.charCodeAt(0) - BASE) / 588)] === q;
    if (last && isSyl(q) && isSyl(t) && (q.charCodeAt(0) - BASE) % 28 === 0) {
      return Math.floor((q.charCodeAt(0) - BASE) / 28) === Math.floor((t.charCodeAt(0) - BASE) / 28);
    }
    return false;
  }
  function matchAt(q, name) {
    for (var s = 0; s + q.length <= name.length; s++) {
      var ok = true;
      for (var i = 0; i < q.length; i++) if (!charMatch(q[i], name[s + i], i === q.length - 1)) { ok = false; break; }
      if (ok) return s;
    }
    return -1;
  }
  function hangulSearch(items, raw, limit, key) {
    var q = clean(raw);
    if (!q) return [];
    var found = [];
    items.forEach(function (it, idx) {
      var names = [it[key || 'name']].concat(it.alias || []);
      var best = -1;
      names.forEach(function (n) { var p = matchAt(q, clean(n)); if (p !== -1 && (best === -1 || p < best)) best = p; });
      if (best !== -1) found.push({ it: it, score: (best === 0 ? 0 : 100000) + best * 10000 + idx });
    });
    found.sort(function (a, b) { return a.score - b.score; });
    return found.slice(0, limit).map(function (f) { return f.it; });
  }
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key) || 'null');
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }
  function won(n) { return Math.round(n).toLocaleString('ko-KR') + '원'; }

  // 검색창 + 자동완성 목록을 붙여 주는 함수
  function autocomplete(input, list, items, onPick, render) {
    var active = -1, hits = [];
    function draw() {
      hits = hangulSearch(items, input.value, 8);
      active = -1;
      if (!clean(input.value)) { list.hidden = true; list.innerHTML = ''; return; }
      list.innerHTML = hits.length
        ? hits.map(function (it, i) { return '<li><a href="#" data-i="' + i + '">' + render(it) + '</a></li>'; }).join('')
        : '<li class="search-empty">찾는 항목이 없어요. 다른 이름으로 검색해 보세요.</li>';
      list.hidden = false;
    }
    function pick(i) { if (hits[i]) { list.hidden = true; onPick(hits[i]); } }
    input.addEventListener('input', draw);
    input.addEventListener('focus', function () { if (clean(input.value)) draw(); });
    input.addEventListener('keydown', function (e) {
      var links = list.querySelectorAll('a');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!links.length) return;
        active = (active + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
        links.forEach(function (a, n) { a.classList.toggle('active', n === active); });
      } else if (e.key === 'Enter') {
        if (e.isComposing) return;
        e.preventDefault();
        pick(active >= 0 ? active : 0);
      } else if (e.key === 'Escape') { list.hidden = true; }
    });
    list.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a) return;
      e.preventDefault();
      pick(Number(a.getAttribute('data-i')));
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.search-box')) list.hidden = true;
    });
  }

  // ============================================================
  // 1) 보관 기한 계산기
  // ============================================================
  var UNIT_DAYS = { '시간': 1 / 24, '일': 1, '주': 7, '개월': 30, '년': 365 };

  // "3~4일" → {min:3, max:4}, "1일 이내" → {min:1,max:1}, "당일" → 0. 숫자가 없으면 null
  function parseDuration(text) {
    if (!text) return null;
    if (/당일/.test(text)) return { min: 0, max: 0 };
    var m = text.match(/(\d+(?:\.\d+)?)\s*(?:~\s*(\d+(?:\.\d+)?))?\s*(시간|일|주|개월|년)/);
    if (!m) return null;
    var u = UNIT_DAYS[m[3]];
    var a = Number(m[1]) * u, b = (m[2] ? Number(m[2]) : Number(m[1])) * u;
    return { min: a, max: b, hours: m[3] === '시간' };
  }
  function addDays(date, days) { var d = new Date(date.getTime()); d.setTime(d.getTime() + days * 86400000); return d; }
  function fmtDate(d) {
    var w = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + w + ')';
  }
  function todayStart() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function dateInput(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function daysLeft(end) { return Math.round((end - todayStart()) / 86400000); }
  function dLabel(n) { return n > 0 ? 'D-' + n : n === 0 ? '오늘까지' : (-n) + '일 지남'; }

  function initStorageTool() {
    var input = document.getElementById('st-food');
    if (!input || typeof FOODS === 'undefined') return;
    var list = document.getElementById('st-food-results');
    var dateEl = document.getElementById('st-date');
    var out = document.getElementById('st-result');
    var modes = document.getElementById('st-modes');
    var chosen = null, mode = null;
    var LABEL = { room: '실온', fridge: '냉장', freezer: '냉동' };

    dateEl.value = dateInput(todayStart());

    autocomplete(input, list, FOODS, function (food) {
      chosen = food;
      input.value = food.name;
      mode = parseDuration(food.storage.fridge) ? 'fridge' : (food.recommend || 'fridge');
      drawModes();
      calc();
    }, function (f) { return esc(f.name); });

    function drawModes() {
      modes.innerHTML = ['room', 'fridge', 'freezer'].map(function (k) {
        return '<button type="button" class="seg' + (k === mode ? ' on' : '') + '" data-k="' + k + '">' + LABEL[k] + '</button>';
      }).join('');
      modes.hidden = false;
    }
    modes.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      mode = b.getAttribute('data-k');
      drawModes();
      calc();
    });
    dateEl.addEventListener('change', calc);

    function calc() {
      if (!chosen) return;
      var text = chosen.storage[mode] || '';
      var d = parseDuration(text);
      var start = dateEl.value ? new Date(dateEl.value + 'T00:00:00') : todayStart();
      var html = '<p class="tool-food"><strong>' + esc(chosen.name) + '</strong> · ' + LABEL[mode] + ' 보관</p>' +
        '<p class="tool-text">안내: ' + esc(text || '정보 없음') + '</p>';
      if (d && !d.hours) {
        var a = addDays(start, d.min), b = addDays(start, d.max);
        var left = daysLeft(b);
        html += '<p class="tool-big">' + (d.min === d.max ? fmtDate(b) : fmtDate(a) + ' ~ ' + fmtDate(b)) + '까지</p>' +
          '<p class="tool-d ' + (left < 0 ? 'over' : left <= 1 ? 'soon' : '') + '">' + dLabel(left) + '</p>' +
          '<button type="button" class="tool-btn" id="st-save">내 냉장고 메모에 추가</button>';
        chosenEnd = b;
      } else if (d && d.hours) {
        html += '<p class="tool-big">실온에서는 ' + (d.max * 24) + '시간 안에 먹거나 냉장·냉동하세요.</p>';
        chosenEnd = null;
      } else {
        html += '<p class="tool-note">이 방법은 정해진 날짜가 없어요. 위 안내와 포장에 적힌 날짜를 따르세요.</p>';
        chosenEnd = null;
      }
      html += '<p class="tool-link"><a href="/food/' + (chosen.page || encodeURIComponent(chosen.id)) + '">' + esc(chosen.name) + ' 보관법 자세히 보기 ›</a></p>';
      out.innerHTML = html;
      out.hidden = false;
      var save = document.getElementById('st-save');
      if (save) save.addEventListener('click', function () {
        var memo = store('ft-fridge') || [];
        memo.push({ id: chosen.id, name: chosen.name, mode: LABEL[mode], end: chosenEnd.getTime() });
        store('ft-fridge', memo);
        drawMemo();
        save.textContent = '추가했어요 ✓';
        save.disabled = true;
      });
    }
    var chosenEnd = null;

    // 내 냉장고 메모 (이 브라우저에만 저장돼요)
    var memoBox = document.getElementById('st-memo');
    function drawMemo() {
      var memo = (store('ft-fridge') || []).sort(function (a, b) { return a.end - b.end; });
      if (!memo.length) { memoBox.innerHTML = '<p class="tool-note">아직 적어 둔 음식이 없어요. 위에서 계산한 뒤 "내 냉장고 메모에 추가"를 눌러 보세요.</p>'; return; }
      memoBox.innerHTML = '<ul class="memo-list">' + memo.map(function (m, i) {
        var left = daysLeft(new Date(m.end));
        return '<li><span class="memo-name"><a href="/food/' + encodeURIComponent(m.id) + '">' + esc(m.name) + '</a> <em>' + esc(m.mode) + '</em></span>' +
          '<span class="tool-d ' + (left < 0 ? 'over' : left <= 1 ? 'soon' : '') + '">' + dLabel(left) + '</span>' +
          '<button type="button" class="memo-del" data-t="' + m.end + '" data-n="' + esc(m.name) + '" aria-label="' + esc(m.name) + ' 지우기">✕</button></li>';
      }).join('') + '</ul>';
    }
    memoBox.addEventListener('click', function (e) {
      var b = e.target.closest('.memo-del');
      if (!b) return;
      var memo = store('ft-fridge') || [];
      var t = Number(b.getAttribute('data-t')), n = b.getAttribute('data-n');
      var i = memo.findIndex(function (m) { return m.end === t && m.name === n; });
      if (i !== -1) memo.splice(i, 1);
      store('ft-fridge', memo);
      drawMemo();
    });
    drawMemo();
  }

  // ============================================================
  // 2) 재료 원가 계산기
  // ============================================================
  // 같은 종류끼리 바꿀 수 있는 단위 (기준: g, ml)
  var UNITS = {
    g: ['w', 1], kg: ['w', 1000],
    ml: ['v', 1], L: ['v', 1000], '큰술': ['v', 15], '작은술': ['v', 5], '컵': ['v', 200]
  };
  var UNIT_LIST = ['g', 'kg', 'ml', 'L', '큰술', '작은술', '컵', '개', '모', '대', '포기', '줌', '장', '봉지', '마리', '쪽', '공기'];

  function parseFraction(s) {
    if (s.indexOf('/') !== -1) { var p = s.split('/'); return Number(p[0]) / Number(p[1]); }
    return Number(s);
  }
  // "두부 1/2모 (150g)" → {name:'두부', amount:150, unit:'g'}  (괄호 안 g·ml가 있으면 그걸 써요)
  var LIQUID = /간장|기름|식용유|액젓|식초|물엿|올리고당|맛술|청주|소주|와인|우유|생크림|육수|국물|물|소스|드레싱|술/;
  function parseIngredient(text) {
    var paren = text.match(/\(\s*(\d+(?:\.\d+)?)\s*(kg|g|ml|L|l)\s*\)/);
    var t = text.replace(/\(.*?\)/g, ' ').trim();
    var m = t.match(/^(.*?)\s*(\d+(?:\.\d+)?(?:\/\d+)?)\s*(kg|g|ml|L|l|큰술|작은술|컵|개|모|대|포기|줌|장|봉지|팩|마리|쪽|공기)/);
    var name = m ? (m[1].trim() || t) : (t.replace(/\s*(약간|조금|적당량|한 줌).*$/, '').trim() || t);
    var amount = '', unit = 'g';
    if (m) { amount = parseFraction(m[2]); unit = m[3] === 'l' ? 'L' : m[3] === '팩' ? '봉지' : m[3]; }
    if (paren && !UNITS[unit]) {          // "1/2모 (150g)" → 150g
      amount = Number(paren[1]); unit = paren[2] === 'l' ? 'L' : paren[2];
    }
    // 마트에서 사는 단위: 무게·부피 단위면 g 또는 ml, 세는 단위면 그대로
    var buyUnit = UNITS[unit] ? (UNITS[unit][0] === 'v' || LIQUID.test(name) ? (LIQUID.test(name) ? 'ml' : 'g') : 'g') : unit;
    return { name: name, amount: amount, unit: unit, buyUnit: buyUnit };
  }
  function toBase(n, unit) { var u = UNITS[unit]; return u ? [u[0], n * u[1]] : [unit, n]; }

  function initCostTool() {
    var input = document.getElementById('cc-recipe');
    if (!input) return;
    var list = document.getElementById('cc-recipe-results');
    var body = document.getElementById('cc-rows');
    var out = document.getElementById('cc-result');
    var servEl = document.getElementById('cc-serving');
    var delivEl = document.getElementById('cc-delivery');
    var prices = store('ft-prices') || {};

    var recipes = [];
    if (typeof FOODS !== 'undefined') {
      FOODS.forEach(function (f) {
        var r = (typeof RECIPES_DETAIL !== 'undefined' && RECIPES_DETAIL[f.name]) || (typeof RECIPES !== 'undefined' && RECIPES[f.name]);
        if (r) recipes.push({ name: f.name, id: f.id, r: r });
      });
    }

    function unitSelect(cls, val) {
      return '<select class="' + cls + '">' + UNIT_LIST.map(function (u) {
        return '<option' + (u === val ? ' selected' : '') + '>' + u + '</option>';
      }).join('') + '</select>';
    }
    function addRow(ing) {
      ing = ing || { name: '', amount: '', unit: 'g' };
      var saved = prices[ing.name] || {};
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td data-label="재료"><input class="c-name" type="text" value="' + esc(ing.name) + '" placeholder="재료"></td>' +
        '<td class="pair" data-label="쓰는 양"><input class="c-use" type="number" min="0" step="any" inputmode="decimal" value="' + esc(ing.amount) + '" placeholder="0">' + unitSelect('c-use-u', ing.unit) + '</td>' +
        '<td data-label="구입 가격(원)"><input class="c-price" type="number" min="0" step="10" inputmode="numeric" value="' + esc(saved.price || '') + '" placeholder="예: 3,000"></td>' +
        '<td class="pair" data-label="구입한 양 (포장 용량)"><input class="c-buy" type="number" min="0" step="any" inputmode="decimal" value="' + esc(saved.buy || '') + '" placeholder="예: 500">' + unitSelect('c-buy-u', saved.unit || ing.buyUnit || ing.unit) + '</td>' +
        '<td class="c-cost" data-label="원가">-</td>' +
        '<td class="c-del"><button type="button" class="memo-del" aria-label="이 재료 지우기">✕</button></td>';
      body.appendChild(tr);
    }

    autocomplete(input, list, recipes, function (it) {
      input.value = it.name;
      body.innerHTML = '';
      it.r.ingredients.forEach(function (t) { if (t.charAt(0) !== '#') addRow(parseIngredient(t)); });
      var s = String(it.r.serving).match(/(\d+)\s*인분/);
      servEl.value = s ? s[1] : 1;
      document.getElementById('cc-link').innerHTML = '<a href="/food/' + encodeURIComponent(it.id) + '">' + esc(it.name) + ' 레시피 보기 ›</a> · 분량: ' + esc(it.r.serving);
      calc();
    }, function (it) { return esc(it.name); });

    document.getElementById('cc-add').addEventListener('click', function () { addRow(); });
    body.addEventListener('click', function (e) {
      if (e.target.closest('.memo-del')) { e.target.closest('tr').remove(); calc(); }
    });
    body.addEventListener('input', calc);
    body.addEventListener('change', calc);
    servEl.addEventListener('input', calc);
    delivEl.addEventListener('input', calc);

    function calc() {
      var total = 0, counted = 0, missing = 0, approxN = 0;
      body.querySelectorAll('tr').forEach(function (tr) {
        var name = tr.querySelector('.c-name').value.trim();
        var use = Number(tr.querySelector('.c-use').value);
        var price = Number(tr.querySelector('.c-price').value);
        var buy = Number(tr.querySelector('.c-buy').value);
        var uu = tr.querySelector('.c-use-u').value, bu = tr.querySelector('.c-buy-u').value;
        var cell = tr.querySelector('.c-cost');
        if (name && price && buy) prices[name] = { price: price, buy: buy, unit: bu };
        if (!price || !buy || !use) { cell.textContent = '-'; if (name) missing++; return; }
        var a = toBase(use, uu), b = toBase(buy, bu);
        var approx = false;
        if (a[0] !== b[0] && UNITS[uu] && UNITS[bu]) approx = true;   // 무게 ↔ 부피는 1ml ≈ 1g으로 어림
        else if (a[0] !== b[0]) { cell.textContent = '단위 확인'; cell.title = '쓰는 양과 구입한 양의 단위가 서로 바뀌지 않아요 (예: g ↔ 개). 단위를 같게 맞춰 주세요.'; missing++; return; }
        var cost = price * a[1] / b[1];
        cell.textContent = won(cost) + (approx ? '*' : '');
        cell.title = approx ? '무게와 부피를 1ml ≈ 1g으로 어림해서 계산했어요' : '';
        if (approx) approxN++;
        total += cost; counted++;
      });
      store('ft-prices', prices);
      var serv = Math.max(1, Number(servEl.value) || 1);
      if (!counted) { out.innerHTML = '<p class="tool-note">재료마다 구입 가격과 구입한 양(포장 용량)을 넣으면 원가가 계산돼요.</p>'; return; }
      var per = total / serv;
      var html = '<p class="tool-food">계산된 재료 ' + counted + '개' + (missing ? ' · 빈칸 ' + missing + '개는 빠졌어요' : '') + '</p>' +
        '<p class="tool-big">전체 ' + won(total) + ' · 1인분 ' + won(per) + '</p>' +
        (approxN ? '<p class="tool-note">* 표시는 무게와 부피(예: 큰술 ↔ g)를 1ml ≈ 1g으로 어림한 값이에요.</p>' : '');
      var deliv = Number(delivEl.value);
      if (deliv > 0) {
        var diff = deliv - per;
        html += '<p class="tool-text">배달 1인분 ' + won(deliv) + '과 비교하면 ' +
          (diff >= 0 ? '<strong>' + won(diff) + ' 아껴요</strong> (' + Math.round(diff / deliv * 100) + '%)' : '<strong>' + won(-diff) + ' 더 들어요</strong>') + '.</p>';
      }
      out.innerHTML = html;
    }
    calc();
  }

  // ============================================================
  // 3) 이건 어디에 버려요?
  // ============================================================
  // t: food(음식물) / general(일반 종량제) / recycle(분리배출) / depends(지역마다 다름)
  var BIN = [
    ['닭 뼈', 'general', '소·돼지·닭 뼈는 딱딱해서 일반 쓰레기예요. 붙은 살은 떼어 음식물로 버려요.', ['치킨 뼈', '닭뼈']],
    ['돼지 뼈', 'general', '족발·감자탕·갈비 뼈 모두 일반 쓰레기예요.', ['족발 뼈', '갈비 뼈', '감자탕 뼈']],
    ['소 뼈', 'general', '사골·갈비 뼈는 일반 쓰레기예요.', ['사골']],
    ['생선 큰 뼈', 'general', '굵고 뾰족한 생선 뼈와 머리뼈는 일반 쓰레기예요. 잔가시는 지역마다 달라요.', ['생선 가시', '생선뼈']],
    ['생선 내장', 'food', '물기를 빼고 음식물로 버려요. 복어 내장은 일반 쓰레기예요.', []],
    ['조개 껍데기', 'general', '조개·굴·꼬막·홍합·소라·전복 껍데기는 일반 쓰레기예요.', ['홍합 껍데기', '굴 껍데기', '꼬막 껍데기', '전복 껍데기', '소라 껍데기']],
    ['게 껍데기', 'general', '게·가재·랍스터 같은 갑각류의 딱딱한 껍데기는 일반 쓰레기예요.', ['게딱지', '꽃게']],
    ['새우 껍질', 'depends', '서울시 기준으로는 갑각류 껍데기라 일반 쓰레기예요. 일부 지역은 음식물로 받기도 해요.', ['새우 머리']],
    ['달걀 껍데기', 'general', '달걀·메추리알·오리알 껍데기는 일반 쓰레기예요.', ['계란 껍데기', '메추리알 껍데기']],
    ['양파 껍질', 'general', '양파·마늘·생강의 마른 껍질과 뿌리는 일반 쓰레기예요.', ['양파 뿌리']],
    ['마늘 껍질', 'general', '마른 껍질은 일반 쓰레기예요.', []],
    ['대파 뿌리', 'general', '쪽파·대파·미나리 뿌리는 일반 쓰레기예요.', ['쪽파 뿌리', '미나리 뿌리']],
    ['고추씨', 'general', '서울시 표준안 기준 일반 쓰레기예요.', ['고추 꼭지']],
    ['옥수수 껍질', 'general', '옥수수 껍질과 속대는 일반 쓰레기예요.', ['옥수수대', '옥수숫대']],
    ['복숭아 씨', 'general', '복숭아·살구·자두·감·아보카도처럼 큰 씨는 일반 쓰레기예요.', ['살구 씨', '자두 씨', '감 씨', '아보카도 씨', '망고 씨']],
    ['호두 껍데기', 'general', '호두·밤·땅콩·도토리 껍데기는 일반 쓰레기예요.', ['밤 껍질', '땅콩 껍질', '견과류 껍데기']],
    ['파인애플 껍질', 'general', '딱딱한 파인애플·코코넛 껍질은 일반 쓰레기예요.', ['코코넛 껍질']],
    ['귤 껍질', 'depends', '부드러워서 대부분 음식물로 받아요. 지역에 따라 다를 수 있어요.', ['귤껍질', '오렌지 껍질']],
    ['바나나 껍질', 'depends', '대부분 음식물로 받지만 일부 지역은 일반 쓰레기로 안내해요.', []],
    ['수박 껍질', 'food', '작게 잘라 물기를 빼고 음식물로 버리면 부피가 줄어요.', ['멜론 껍질']],
    ['사과 껍질', 'food', '사과·배·포도 껍질은 음식물이에요.', ['배 껍질', '포도 껍질']],
    ['딸기 꼭지', 'food', '딸기·토마토 꼭지는 부드러워서 음식물이에요.', ['토마토 꼭지']],
    ['배추 겉잎', 'food', '흙이 많이 묻지 않았다면 음식물이에요.', ['상추', '시든 채소']],
    ['남은 밥', 'food', '물기를 빼고 음식물로 버려요.', ['밥']],
    ['남은 국물', 'food', '건더기는 체에 걸러 음식물로 버리고, 국물은 짜지 않은 만큼만 하수구로 흘려 보내요. 기름이 많은 국물은 굳혀서 일반 쓰레기로 버려요.', ['찌개 국물', '라면 국물']],
    ['김치', 'food', '양념을 물에 한 번 헹궈 짠기를 줄인 뒤 음식물로 버려요.', ['김칫국물']],
    ['된장·고추장 덩어리', 'general', '짠 장류 덩어리는 일반 쓰레기예요.', ['된장', '고추장', '쌈장']],
    ['곰팡이 핀 음식', 'general', '곰팡이가 핀 음식은 일반 쓰레기로 버리는 지역이 많아요.', ['곰팡이']],
    ['티백', 'general', '차 티백과 찻잎 찌꺼기는 일반 쓰레기예요.', ['녹차 찌꺼기', '찻잎']],
    ['커피 찌꺼기', 'general', '원두 찌꺼기는 일반 쓰레기예요. 말려서 탈취제로 써도 좋아요.', ['원두 찌꺼기', '커피박']],
    ['한약 찌꺼기', 'general', '한약재 찌꺼기는 일반 쓰레기예요.', ['한약재']],
    ['튀김 기름', 'general', '하수구에 붓지 말고 키친타월이나 신문지에 흡수시키거나 굳혀서 일반 쓰레기로 버려요. 많으면 주민센터 폐식용유 수거함을 찾아보세요.', ['식용유', '폐식용유']],
    ['플라스틱 배달 용기', 'recycle', '음식을 비우고 물로 헹궈 플라스틱으로 분리배출해요. 씻어도 지워지지 않는 빨간 얼룩이 심하면 일반 쓰레기예요.', ['배달 용기', '반찬통']],
    ['비닐봉지', 'recycle', '음식물을 털어 비닐류로 분리배출해요.', ['비닐']],
    ['랩', 'recycle', '음식물이 많이 묻지 않았다면 비닐류로 분리배출해요.', ['랩 비닐']],
    ['스티로폼 용기', 'recycle', '깨끗하면 스티로폼으로 분리배출해요. 음식이 배어 지워지지 않으면 일반 쓰레기예요.', ['스티로폼']],
    ['피자 박스', 'recycle', '깨끗한 부분은 종이류로, 기름이 밴 부분은 찢어서 일반 쓰레기로 버려요.', ['치킨 박스', '종이 박스']],
    ['종이컵', 'recycle', '내용물을 비우고 헹궈 종이컵·종이팩 수거함이나 종이류로 내놓아요. 지역 안내를 따르세요.', []],
    ['우유팩', 'recycle', '헹궈서 펼쳐 말린 뒤 종이팩으로 따로 모아요. 일반 종이와 섞지 마세요.', ['종이팩', '두유팩']],
    ['캔', 'recycle', '내용물을 비우고 캔류로 분리배출해요.', ['음료 캔', '맥주 캔', '참치 캔']],
    ['유리병', 'recycle', '헹궈서 유리병으로 내놓아요. 소주·맥주병은 마트에서 빈 병 보증금을 돌려받을 수 있어요.', ['소주병', '맥주병', '소스병']],
    ['페트병', 'recycle', '라벨을 떼고 헹군 뒤 찌그러뜨려 뚜껑을 닫아 내놓아요. 투명 페트병은 따로 모아요.', ['생수병', '음료 페트병']],
    ['나무젓가락', 'general', '나무젓가락과 이쑤시개는 일반 쓰레기예요.', ['이쑤시개', '젓가락']],
    ['일회용 숟가락', 'general', '작은 플라스틱 숟가락·포크는 선별이 어려워 일반 쓰레기로 버리라고 안내하는 곳이 많아요.', ['플라스틱 숟가락', '포크']],
    ['물티슈', 'general', '물티슈와 냅킨, 휴지는 일반 쓰레기예요. 물티슈는 플라스틱 섬유가 섞여 있어요.', ['냅킨', '휴지']],
    ['영수증', 'general', '감열지 영수증은 재활용이 안 돼 일반 쓰레기예요.', []],
    ['아이스팩', 'general', '젤 아이스팩은 일반 쓰레기예요. 물만 든 아이스팩은 물을 버리고 비닐류로 내놓아요. 주민센터 수거함이 있으면 이용하세요.', ['보냉팩']],
    ['소스 통', 'recycle', '작은 플라스틱 소스 통도 비우고 헹구면 플라스틱이에요. 너무 지저분하면 일반 쓰레기예요.', ['소스 용기', '양념 통']],
    ['컵라면 용기', 'recycle', '종이 컵라면 용기는 헹궈 종이류로, 스티로폼 용기는 깨끗하면 스티로폼으로 내놓아요. 국물 자국이 심하면 일반 쓰레기예요.', []],
    ['은박 용기', 'general', '음식이 묻은 알루미늄 호일과 은박 용기는 일반 쓰레기로 안내하는 곳이 많아요.', ['알루미늄 호일', '호일']]
  ];
  var BIN_LABEL = {
    food: ['음식물 쓰레기', 'b-food'],
    general: ['일반 쓰레기 (종량제 봉투)', 'b-general'],
    recycle: ['분리배출 (재활용)', 'b-recycle'],
    depends: ['지역마다 달라요', 'b-depends']
  };

  function initBinTool() {
    var input = document.getElementById('bin-q');
    if (!input) return;
    var list = document.getElementById('bin-results');
    var out = document.getElementById('bin-result');
    var items = BIN.map(function (b) { return { name: b[0], t: b[1], note: b[2], alias: b[3] }; });

    function show(it) {
      input.value = it.name;
      var l = BIN_LABEL[it.t];
      out.innerHTML = '<p class="bin-badge ' + l[1] + '">' + l[0] + '</p><p class="tool-food"><strong>' + esc(it.name) + '</strong></p><p class="tool-text">' + esc(it.note) + '</p>';
      out.hidden = false;
    }
    autocomplete(input, list, items, show, function (it) {
      return esc(it.name) + '<span class="cat-label">' + BIN_LABEL[it.t][0] + '</span>';
    });

    // 자주 헷갈리는 것 버튼
    var quick = document.getElementById('bin-quick');
    if (quick) quick.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var it = items.filter(function (x) { return x.name === b.textContent; })[0];
      if (it) show(it);
    });
  }

  initStorageTool();
  initCostTool();
  initBinTool();
})();
