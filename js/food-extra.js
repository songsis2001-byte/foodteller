// 음식 페이지: "언제까지 먹을 수 있을까?" 계산기와 공유 버튼
(function () {
  var UNIT_DAYS = { '시간': 1 / 24, '일': 1, '주': 7, '개월': 30, '년': 365 };
  var LABEL = { room: '실온', fridge: '냉장', freezer: '냉동' };

  function parseDuration(text) {
    if (!text) return null;
    if (/당일/.test(text)) return { min: 0, max: 0 };
    var m = text.match(/(\d+(?:\.\d+)?)\s*(?:~\s*(\d+(?:\.\d+)?))?\s*(시간|일|주|개월|년)/);
    if (!m) return null;
    var u = UNIT_DAYS[m[3]];
    var a = Number(m[1]) * u, b = (m[2] ? Number(m[2]) : Number(m[1])) * u;
    return { min: a, max: b, hours: m[3] === '시간', raw: m[0] };
  }
  function todayStart() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function addDays(date, days) { return new Date(date.getTime() + days * 86400000); }
  function fmt(d) {
    var w = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + w + ')';
  }
  function iso(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // ---------- 계산기 ----------
  document.querySelectorAll('.x-calc').forEach(function (box) {
    var dateEl = box.querySelector('.x-date');
    var modesEl = box.querySelector('.x-modes');
    var out = box.querySelector('.x-out');
    var avail = ['room', 'fridge', 'freezer'].filter(function (m) { return parseDuration(box.dataset[m]); });
    if (!avail.length) { box.closest('section').hidden = true; return; }
    var mode = avail.indexOf('fridge') !== -1 ? 'fridge' : avail[0];
    dateEl.value = iso(todayStart());

    modesEl.innerHTML = avail.map(function (m) {
      return '<button type="button" class="seg" data-mode="' + m + '">' + LABEL[m] + '</button>';
    }).join('');
    function paint() {
      modesEl.querySelectorAll('button').forEach(function (b) {
        var on = b.dataset.mode === mode;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var text = box.dataset[mode];
      var d = parseDuration(text);
      var start = dateEl.value ? new Date(dateEl.value + 'T00:00:00') : todayStart();
      if (d.hours) {
        out.innerHTML = '<strong>' + LABEL[mode] + '에서는 ' + esc(d.raw) + ' 안</strong>에 냉장고에 넣거나 드세요.<br><span>기준: ' + esc(text) + '</span>';
        return;
      }
      var a = addDays(start, Math.floor(d.min)), b = addDays(start, Math.floor(d.max));
      var left = Math.round((b - todayStart()) / 86400000);
      var badge = left > 0 ? 'D-' + left : left === 0 ? '오늘까지' : (-left) + '일 지났어요';
      var cls = left < 0 ? 'over' : left <= 1 ? 'soon' : '';
      var range = (d.min === d.max) ? fmt(b) + '까지' : fmt(a) + ' ~ ' + fmt(b) + '까지';
      if (d.max === 0) range = fmt(start) + ' 당일';
      out.innerHTML = '<strong>' + LABEL[mode] + ' 보관: ' + range + '</strong> <span class="tool-d ' + cls + '">' + badge + '</span>' +
        '<br><span>기준: ' + esc(text) + (left < 0 ? ' · 기간이 지났다면 먹지 마세요.' : '') + '</span>';
    }
    modesEl.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-mode]');
      if (!b) return;
      mode = b.dataset.mode;
      paint();
    });
    dateEl.addEventListener('change', paint);
    paint();
  });

  // ---------- 공유 ----------
  document.querySelectorAll('[data-x="share"]').forEach(function (sec) {
    var msg = sec.querySelector('.x-share-msg');
    var url = location.origin + location.pathname;
    var title = document.title;
    var nativeBtn = sec.querySelector('[data-share="native"]');
    if (!navigator.share && nativeBtn) nativeBtn.hidden = true;
    sec.addEventListener('click', function (e) {
      var b = e.target.closest('[data-share]');
      if (!b) return;
      if (b.dataset.share === 'native' && navigator.share) {
        navigator.share({ title: title, url: url }).catch(function () {});
        return;
      }
      var done = function () { msg.textContent = '링크를 복사했어요. 카카오톡이나 문자에 붙여 넣어 보내세요.'; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { msg.textContent = url; });
      } else {
        msg.textContent = url;
      }
    });
  });
})();
