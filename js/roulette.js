// 오늘 뭐 먹지? 아침·점심·저녁·야식 메뉴 룰렛
// 메뉴 목록(ROULETTE_MENUS)은 페이지 안에 들어 있어요: [보이는 이름, 음식 페이지 id, 냉장 보관 기간, 사진 있음(1/0)]
(function () {
  var data = window.ROULETTE_MENUS;
  var canvas = document.getElementById('wheel');
  if (!data || !canvas) return;
  var ctx = canvas.getContext('2d');
  var tabs = document.querySelectorAll('.meal-tab');
  var btn = document.getElementById('spin-btn');
  var result = document.getElementById('spin-result');
  var COLORS = ['#1F6B5C', '#E9F2EE', '#2F8A76', '#FFF4E0', '#164F44', '#DDEBE5'];
  var TEXT = ['#FFFFFF', '#1F2A26', '#FFFFFF', '#1F2A26', '#FFFFFF', '#1F2A26'];
  var meal = pickByTime();
  var angle = 0;          // 지금 돌림판 각도 (도)
  var wheelItems = [];    // 지금 돌림판에 올라간 12개
  var WHEEL_SIZE = 12;
  var shuffleBtn = document.getElementById('shuffle-btn');
  var spinning = false;

  function pickByTime() {
    var h = new Date().getHours();
    if (h >= 5 && h < 10) return 'breakfast';
    if (h >= 10 && h < 15) return 'lunch';
    if (h >= 15 && h < 21) return 'dinner';
    return 'late';
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function draw() {
    var items = wheelItems;
    var n = items.length;
    var size = canvas.width;
    var r = size / 2;
    var step = Math.PI * 2 / n;
    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.translate(r, r);
    for (var i = 0; i < n; i++) {
      // 0번 칸이 맨 위(포인터 자리)에서 시작해 시계 방향으로 이어져요
      var start = -Math.PI / 2 + i * step;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r - 6, start, start + step);
      ctx.closePath();
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.save();
      var mid = start + step / 2;
      // 왼쪽 절반의 글자가 거꾸로 보이지 않게 뒤집어요
      var flip = Math.cos(mid) < -0.01;
      ctx.rotate(flip ? mid + Math.PI : mid);
      ctx.fillStyle = TEXT[i % TEXT.length];
      ctx.font = '700 ' + Math.round(size / 26) + 'px "Noto Sans KR", sans-serif';
      ctx.textAlign = flip ? 'left' : 'right';
      ctx.textBaseline = 'middle';
      var label = items[i][0];
      if (label.length > 7) label = label.slice(0, 6) + '…';
      ctx.fillText(label, flip ? -(r - 22) : r - 22, 0);
      ctx.restore();
    }
    // 가운데 동그라미
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#1F6B5C';
    ctx.stroke();
    ctx.restore();
  }

  // 전체 메뉴에서 12개를 무작위로 골라요 (같은 메뉴는 한 번만)
  function sample() {
    var pool = data[meal].items.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    wheelItems = pool.slice(0, Math.min(WHEEL_SIZE, pool.length));
  }

  function reshuffle() {
    if (spinning) return;
    sample();
    angle = 0;
    canvas.style.transition = 'none';
    canvas.style.transform = 'rotate(0deg)';
    draw();
    result.hidden = true;
  }

  function setMeal(key) {
    if (spinning) return;
    meal = key;
    tabs.forEach(function (t) {
      var on = t.dataset.meal === key;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    sample();
    angle = 0;
    canvas.style.transition = 'none';
    canvas.style.transform = 'rotate(0deg)';
    draw();
    btn.textContent = data[key].label + ' 메뉴 돌리기';
    var lt = document.getElementById('menu-list-title');
    if (lt) lt.textContent = data[key].label + ' 전체 메뉴 (' + data[key].items.length + '가지)';
    result.hidden = true;
    var list = document.getElementById('menu-list');
    if (list) {
      list.innerHTML = data[key].items.map(function (it) {
        return '<a href="/food/' + esc(it[1]) + '">' + esc(it[0]) + '</a>';
      }).join('');
    }
  }

  function spin() {
    if (spinning) return;
    spinning = true;
    btn.disabled = true;
    if (shuffleBtn) shuffleBtn.disabled = true;
    result.hidden = true;
    var items = wheelItems;
    var n = items.length;
    var pick = Math.floor(Math.random() * n);
    var seg = 360 / n;
    // 고른 칸의 가운데가 맨 위 포인터에 오도록 돌려요 (칸 안에서 살짝 흔들리게)
    var jitter = (Math.random() - 0.5) * seg * 0.6;
    var target = 360 - (pick * seg + seg / 2) + jitter;
    var current = ((angle % 360) + 360) % 360;
    var delta = 360 * 6 + ((target - current + 360) % 360);
    angle += delta;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ms = reduce ? 0 : 4200;
    canvas.style.transition = ms ? 'transform ' + ms + 'ms cubic-bezier(0.12, 0.7, 0.12, 1)' : 'none';
    canvas.style.transform = 'rotate(' + angle + 'deg)';
    setTimeout(function () { show(items[pick]); }, ms + 80);
  }

  function show(it) {
    spinning = false;
    btn.disabled = false;
    if (shuffleBtn) shuffleBtn.disabled = false;
    btn.textContent = '한 번 더 돌리기';
    var photo = it[3]
      ? '<img src="/images/food/' + esc(it[1]) + '.jpg" alt="' + esc(it[0]) + ' 사진" width="160" height="120">'
      : '';
    result.innerHTML = photo +
      '<div><span class="spin-meal">오늘의 ' + esc(data[meal].label) + '</span>' +
      '<strong class="spin-name">' + esc(it[0]) + '</strong>' +
      (it[2] ? '<span class="spin-keep">남았을 때 냉장 보관: ' + esc(it[2]) + '</span>' : '') +
      '<a class="spin-link" href="/food/' + esc(it[1]) + '">레시피·보관법 보기 ›</a></div>';
    result.hidden = false;
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () { setMeal(t.dataset.meal); });
  });
  btn.addEventListener('click', spin);
  if (shuffleBtn) shuffleBtn.addEventListener('click', reshuffle);
  // 글꼴이 늦게 불러와지면 한 번 더 그려요
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  setMeal(meal);
})();
