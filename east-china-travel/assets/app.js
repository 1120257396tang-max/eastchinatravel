(function () {
  'use strict';

  /* ---------- language ---------- */
  function isZh() { return document.documentElement.lang.indexOf('zh') === 0; }
  function applyLanguage(lang) {
    document.documentElement.lang = lang;
    try { localStorage.setItem('jg-lang', lang); } catch (e) {}
    document.querySelectorAll('[data-cn]').forEach(function (el) {
      var cn = el.getAttribute('data-cn');
      if (lang.indexOf('zh') === 0) {
        if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el.textContent);
        el.textContent = cn;
      } else {
        var en = el.getAttribute('data-en');
        if (en !== null) el.textContent = en;
      }
    });
    document.querySelectorAll('[data-cn-ph]').forEach(function (el) {
      if (lang.indexOf('zh') === 0) {
        if (!el.hasAttribute('data-en-ph')) el.setAttribute('data-en-ph', el.getAttribute('placeholder'));
        el.setAttribute('placeholder', el.getAttribute('data-cn-ph'));
      } else {
        var p = el.getAttribute('data-en-ph');
        if (p !== null) el.setAttribute('placeholder', p);
      }
    });
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.lang === (lang.indexOf('zh') === 0 ? 'zh' : 'en'));
    });
  }

  /* ---------- currency ---------- */
  var RATES = { CNY: 1, USD: 0.139, EUR: 0.128 };
  var SYM = { CNY: '¥', USD: '$', EUR: '€' };
  var cache = new WeakMap();
  function convertFor(cur) {
    var rate = RATES[cur] || 1, sym = SYM[cur] || '¥';
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node;
    while ((walker.nextNode())) {
      node = walker.currentNode;
      var original = cache.get(node);
      if (original === undefined) { original = node.nodeValue; cache.set(node, original); }
      var out = rewrite(original, rate, sym);
      if (out !== node.nodeValue) node.nodeValue = out;
    }
  }
  function rewrite(text, rate, sym) {
    // match ¥1,234 / ¥1,234–5,678 / ¥30-200 etc.
    return text.replace(/¥\s?([0-9][0-9,]*(?:[–\-~][0-9][0-9,]*)?)/g, function (_, num) {
      return num.split('–').map(function (n) {
        var v = parseInt(n.replace(/,/g, ''), 10);
        if (isNaN(v)) return n;
        var converted = Math.round(v * rate);
        if (converted >= 1000) converted = Math.round(converted / 100) * 100;
        return sym + converted.toLocaleString('en-US');
      }).join('–');
    });
  }
  function applyCurrency(cur) {
    try { localStorage.setItem('jg-cur', cur); } catch (e) {}
    document.querySelectorAll('.cur-select button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.cur === cur);
    });
    var curSel = document.getElementById('cur-select');
    if (curSel) curSel.value = cur;
    convertFor(cur);
  }

  /* ---------- init controls ---------- */
  var savedLang = 'en';
  try { savedLang = localStorage.getItem('jg-lang') || 'en'; } catch (e) {}
  /* ---------- price estimate disclaimer (price pages, at bottom of main) ---------- */
  function injectPriceDisclaimer() {
    if (document.getElementById('price-disclaimer')) return;
    var main = document.querySelector('main');
    if (!main) return;
    var seg = location.pathname.split('/').filter(Boolean)[0] || 'index';
    var path = seg.toLowerCase().replace(/\.html$/, '');
    var pricePages = ['city', 'food', 'shopping', 'routes', 'prepare'];
    if (pricePages.indexOf(path) < 0 && !document.querySelector('[class*="price"], .budget, .spot-fee')) return;
    var box = document.createElement('div');
    box.id = 'price-disclaimer';
    box.className = 'price-disclaimer';
    box.innerHTML =
      '<div class="pd-tag" data-cn="价格说明">PRICE ESTIMATES</div>' +
      '<p data-cn="本页所有价格仅为估算，仅供行程预算参考。估算依据：2026 年景区/交通/商户官方及主流预订平台公开价目，按淡旺季、平日与节假日、票种与渠道差异整理为区间；外币金额以人民币为基准按固定参考汇率换算（1 CNY ≈ 0.139 USD ≈ 0.128 EUR），未计支付手续费与实时汇率波动。实际价格以官方购票页及当日公告为准。">' +
      'All prices on this page are estimates for budgeting only. Basis: officially published 2026 fares and mainstream booking platforms, shown as ranges reflecting peak/off-peak seasons, weekdays vs. holidays, ticket types and channel differences. Foreign-currency figures are converted from CNY at a fixed reference rate (1 CNY ≈ 0.139 USD ≈ 0.128 EUR) and exclude payment fees and live exchange-rate changes. Always confirm the actual price on the official booking page.</p>' +
      '<p class="pd-checked"><b data-cn="最后核对：2026 年 12 月">Last checked: Dec 2026</b> · ' +
      '<a href="https://www.nia.gov.cn/" target="_blank" rel="noopener" data-cn="国家移民管理局 ↗">NIA ↗</a> · ' +
      '<a href="https://www.12306.cn/en/index.html" target="_blank" rel="noopener">12306 ↗</a> · ' +
      '<a href="https://www.chinatax.gov.cn/" target="_blank" rel="noopener" data-cn="国家税务总局 ↗">STA ↗</a></p>';
    main.appendChild(box);
  }

  /* ---------- floating WhatsApp contact button (visible on every page) ---------- */
  function injectWaFloat() {
    if (document.getElementById('wa-float')) return;
    var waUrl = 'https://wa.me/8615572494967?text=Hi!%20I%27d%20like%20a%20custom%20itinerary%20and%20quote%20for%20East%20China.';
    var icon = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.5 8.5 3.5 15.5c0 2.3.6 4.5 1.8 6.4L3 29l7.3-2.2c1.8 1 3.8 1.5 5.7 1.5 7 0 12.5-5.5 12.5-12.5S23 3 16 3zm0 22.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-4.3 1.3 1.3-4.2-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C5.7 9.7 10.3 5.2 16 5.2c2.7 0 5.3 1.1 7.2 3 1.9 1.9 3 4.5 3 7.2 0 5.7-4.6 10.4-10.2 10.4zm5.7-7.8c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.3z"/></svg>';
    var box = document.createElement('div');
    box.id = 'wa-float';
    box.className = 'wa-float';
    box.innerHTML =
      '<div class="wa-float-card">' +
      '<button type="button" class="wa-float-close" aria-label="Close">×</button>' +
      '<div class="wa-float-kicker">TAILOR-MADE TRAVEL</div>' +
      '<div class="wa-float-title" data-cn="定制你的华东行程">Plan your East China trip</div>' +
      '<p class="wa-float-text" data-cn="通过 WhatsApp 联系我们，获取专属行程方案与报价。">Message us on WhatsApp for a tailor-made itinerary and quote.</p>' +
      '<a class="wa-float-cta" href="' + waUrl + '" target="_blank" rel="noopener"><span data-cn="在 WhatsApp 上联系我们">Chat with us on WhatsApp</span></a>' +
      '<div class="wa-float-num">+86 155 7249 4967</div>' +
      '</div>' +
      '<button type="button" class="wa-float-btn" aria-label="WhatsApp">' + icon +
      '<span data-cn="WhatsApp 咨询">WhatsApp</span></button>';
    document.body.appendChild(box);
    var btn = box.querySelector('.wa-float-btn');
    var close = box.querySelector('.wa-float-close');
    btn.addEventListener('click', function () { box.classList.toggle('open'); });
    close.addEventListener('click', function () { box.classList.remove('open'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') box.classList.remove('open'); });
  }

  /* ---------- delegate purpose switch buttons on every page, including static city pages ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('.mode-tab') : null;
    if (!btn) return;
    var scope = btn.closest('.mode-section') || btn.closest('.container') || document;
    var mode = btn.getAttribute('data-mode');
    if (!mode) return;
    scope.querySelectorAll('.mode-tab').forEach(function (b) {
      b.classList.toggle('active', b === btn);
    });
    scope.querySelectorAll('.mode-panel').forEach(function (p) {
      p.classList.toggle('active', p.getAttribute('data-panel') === mode);
    });
    try { localStorage.setItem('jg-mode', mode); } catch (err) {}
  });

  injectPriceDisclaimer();
  injectWaFloat();
  applyLanguage(savedLang);

  document.querySelectorAll('.lang-switch button').forEach(function (b) {
    b.addEventListener('click', function () {
      applyLanguage(b.dataset.lang);
      // re-run currency after language swap (text nodes replaced)
      try { applyCurrency(localStorage.getItem('jg-cur') || 'CNY'); } catch (e) {}
      if (window.CG && window.CG.renderCity) window.CG.renderCity();
      if (window.CG && window.CG.renderRouteBuilder) window.CG.renderRouteBuilder(true);
      if (window.CG && window.CG.renderVisa) window.CG.renderVisa();
    });
  });
  document.querySelectorAll('.cur-select button').forEach(function (b) {
    b.addEventListener('click', function () { applyCurrency(b.dataset.cur); });
  });
  var curSel = document.getElementById('cur-select');
  if (curSel) curSel.addEventListener('change', function () { applyCurrency(curSel.value); });
  var savedCur = 'CNY';
  try { savedCur = localStorage.getItem('jg-cur') || 'CNY'; } catch (e) {}
  applyCurrency(savedCur);

  /* ---------- nav toggle ---------- */
  var toggle = document.querySelector('.nav-toggle');
  if (toggle) toggle.addEventListener('click', function () {
    document.querySelector('.nav-links').classList.toggle('open');
  });

  /* ---------- active nav ---------- */
  var here = (location.pathname.split('/').pop() || 'index').toLowerCase().replace(/\.html$/, '');
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = (a.getAttribute('href') || '').replace(/^\.\//, '').toLowerCase();
    if ((href === 'index' || href === '') && (here === 'index' || here === '')) a.classList.add('active');
    else if (href && href === here) a.classList.add('active');
  });

  /* ---------- reveal ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .08 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  /* ---------- copy buttons ---------- */
  document.querySelectorAll('.copy-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var text = b.dataset.copy || b.closest('.phrase-row').querySelector('.phrase-cn').textContent;
      if (navigator.clipboard) navigator.clipboard.writeText(text);
      var old = b.textContent; b.textContent = '✓';
      setTimeout(function () { b.textContent = old; }, 1200);
    });
  });

  /* ---------- route builder ---------- */
  var RB = { selected: [], taste: 'all', order: 'smart' };
  var RB_TAGS = {
    shanghai: ['classic', 'food'], suzhou: ['classic', 'history', 'food'],
    wuxi: ['nature', 'food'], changzhou: ['nature', 'history'],
    hangzhou: ['nature', 'history', 'food'], nanjing: ['history', 'food'],
    yangzhou: ['history', 'food'], wuzhen: ['history', 'classic'],
    huangshan: ['nature'], hongcun: ['nature', 'history']
  };
  var RB_NAMES = {
    shanghai: ['Shanghai', '上海'], suzhou: ['Suzhou', '苏州'], wuxi: ['Wuxi', '无锡'],
    changzhou: ['Changzhou', '常州'], hangzhou: ['Hangzhou', '杭州'], nanjing: ['Nanjing', '南京'],
    yangzhou: ['Yangzhou', '扬州'], wuzhen: ['Wuzhen', '乌镇'],
    huangshan: ['Huangshan', '黄山'], hongcun: ['Hongcun', '宏村']
  };
  var RB_XY = {
    shanghai: [121.47, 31.23], suzhou: [120.62, 31.30], wuxi: [120.30, 31.57],
    changzhou: [119.95, 31.81], hangzhou: [120.16, 30.27], nanjing: [118.80, 32.06],
    yangzhou: [119.42, 32.39], wuzhen: [120.49, 30.75],
    huangshan: [118.34, 29.72], hongcun: [117.99, 30.05]
  };
  function T(en, zh) { return isZh() ? zh : en; }
  function rbEsc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rbCities() { return (window.CG && window.CG.CITIES) || []; }
  function rbFind(id) { return rbCities().filter(function (c) { return c.id === id; })[0]; }
  function rbName(id) { var v = RB_NAMES[id]; return v ? T(v[0], v[1]) : id; }
  function rbDist(a, b) {
    var p = RB_XY[a], q = RB_XY[b];
    if (!p || !q) return 200;
    var rad = Math.PI / 180;
    var dLat = (q[1] - p[1]) * rad, dLon = (q[0] - p[0]) * rad;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(p[1] * rad) * Math.cos(q[1] * rad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  }
  function rbSoft(id) { return id === 'wuzhen' || id === 'huangshan' || id === 'hongcun' || id === 'yangzhou'; }
  function rbMode(a, b) { return (rbSoft(a) || rbSoft(b)) ? 'road' : 'rail'; }
  function rbHours(a, b, mode) {
    var d = rbDist(a, b);
    var h = mode === 'rail' ? (d / 205 + 0.2) : (d / 65 + 0.4);
    return Math.max(0.5, Math.round(h * 10) / 10);
  }
  function rbDays(c) {
    var m = String(pickText(c.days)).match(/\d+(?:\.\d+)?/g) || ['1'];
    var v = m.map(Number);
    return v.length > 1 ? Math.round((v[0] + v[1]) / 2 * 10) / 10 : v[0];
  }
  function rbBudget(c) {
    var m = String(pickText(c.budget)).match(/[\d,]+/g) || ['600'];
    var v = m.map(function (x) { return parseInt(x.replace(/,/g, ''), 10) || 0; });
    return { lo: v[0] || 600, hi: v.length > 1 ? v[1] : (v[0] || 900) };
  }
  function pickText(x) {
    if (x && typeof x === 'object') return isZh() ? x.zh : x.en;
    return x;
  }
  function rbOrder(ids) {
    if (RB.order === 'mine' || ids.length < 3) return ids.slice();
    var rest = ids.slice(), start;
    if (rest.indexOf('shanghai') >= 0) start = 'shanghai';
    else {
      var best = rest[0], bestSum = Infinity;
      rest.forEach(function (a) {
        var sum = rest.reduce(function (t, b) { return t + (a === b ? 0 : rbDist(a, b)); }, 0);
        if (sum < bestSum) { bestSum = sum; best = a; }
      });
      start = best;
    }
    var out = [start];
    rest.splice(rest.indexOf(start), 1);
    while (rest.length) {
      var last = out[out.length - 1];
      var next = rest.reduce(function (b, c) { return rbDist(last, c) < rbDist(last, b) ? c : b; }, rest[0]);
      out.push(next);
      rest.splice(rest.indexOf(next), 1);
    }
    return out;
  }
  function rbTagLabel(t) {
    return { classic: T('City', '都市'), nature: T('Nature', '山水'), history: T('History', '人文'), food: T('Food', '美食') }[t] || t;
  }
  function rbRenderGrid() {
    var grid = document.getElementById('rb-grid');
    if (!grid) return;
    var cs = rbCities();
    if (!cs.length) return;
    grid.innerHTML = cs.map(function (c) {
      var tags = RB_TAGS[c.id] || [];
      var dim = (RB.taste !== 'all' && tags.indexOf(RB.taste) < 0) ? ' dim' : '';
      var on = RB.selected.indexOf(c.id) >= 0;
      return '<button type="button" class="rb-city' + (on ? ' on' : '') + dim + '" data-city="' + c.id + '" aria-pressed="' + on + '">' +
        '<span class="rb-num">' + (on ? RB.selected.indexOf(c.id) + 1 : '') + '</span>' +
        '<img src="' + c.img + '" loading="lazy" decoding="async" alt="' + rbEsc(rbName(c.id)) + ', East China">' +
        '<span class="rb-city-body"><b>' + rbEsc(rbName(c.id)) + '</b><small>' +
        rbEsc(pickText(c.region)) + ' · ' + rbEsc(pickText(c.days)) + ' · ' + tags.map(rbTagLabel).join(' / ') + '</small></span></button>';
    }).join('');
    grid.querySelectorAll('.rb-city').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.dataset.city, i = RB.selected.indexOf(id);
        if (i >= 0) RB.selected.splice(i, 1); else RB.selected.push(id);
        try { localStorage.setItem('jg-route-cities', RB.selected.join(',')); } catch (e) {}
        rbRenderGrid(); rbRenderSelection(); rbClearResult();
      });
    });
  }
  function rbRenderSelection() {
    var box = document.getElementById('rb-selected'), cnt = document.getElementById('rb-count');
    if (!box) return;
    var n = RB.selected.length;
    if (cnt) cnt.textContent = T(n + ' selected · choose at least 2', '已选 ' + n + ' 座 · 至少选 2 座');
    if (!n) { box.innerHTML = '<span class="rb-empty">' + T('No cities yet', '还没有选择城市') + '</span>'; return; }
    box.innerHTML = RB.selected.map(function (id, i) {
      var c = rbFind(id);
      return '<span class="rb-pill">' + (i + 1) + '. ' + rbEsc(rbName(id)) + '<i data-remove="' + id + '" aria-label="remove">×</i></span>';
    }).join('');
    box.querySelectorAll('[data-remove]').forEach(function (x) {
      x.addEventListener('click', function () {
        RB.selected = RB.selected.filter(function (id) { return id !== x.dataset.remove; });
        try { localStorage.setItem('jg-route-cities', RB.selected.join(',')); } catch (e) {}
        rbRenderGrid(); rbRenderSelection(); rbClearResult();
      });
    });
  }
  function rbClearResult() {
    var host = document.getElementById('rb-result');
    if (host) host.innerHTML = '';
  }
  function rbBuild(noScroll) {
    var host = document.getElementById('rb-result');
    if (!host) return;
    if (RB.selected.length < 2) {
      host.innerHTML = '<div class="callout"><b>' + T('Pick at least two cities.', '请至少选择两座城市。') + '</b></div>';
      return;
    }
    var ids = rbOrder(RB.selected.slice());
    var names = ids.map(rbName);
    var totalDays = 0, lo = 0, hi = 0, dayHtml = '', dayNo = 1;
    ids.forEach(function (id) {
      var c = rbFind(id);
      if (!c) return;
      var d = rbDays(c), b = rbBudget(c);
      totalDays += d; lo += d * b.lo; hi += d * b.hi;
      var plan = (c.plan || []).map(function (p) {
        var items = (p.items || []).map(function (x) { return '<li>' + rbEsc(pickText(x)) + '</li>'; }).join('');
        return '<div><strong>' + rbEsc(pickText(p.k)) + '</strong><ul>' + items + '</ul></div>';
      }).join('');
      var end = dayNo + d - 1;
      var label = T('Days ' + dayNo + '–' + end, '第 ' + dayNo + '–' + end + ' 天');
      dayHtml += '<div class="rb-day"><h4>' + label + ' · ' + rbEsc(rbName(id)) + '</h4>' + plan + '</div>';
      dayNo = end + 1;
    });
    totalDays = Math.round(totalDays * 10) / 10;
    var budgetLo = Math.round(lo / 100) * 100, budgetHi = Math.round(hi / 100) * 100;
    var chain = ids.map(function (id, i) {
      var c = rbFind(id);
      return '<a class="rb-stop" href="/city/' + id + '">' + rbEsc(rbName(id)) + '</a>' +
        (i < ids.length - 1 ? '<span class="rb-arrow">→</span>' : '');
    }).join('');
    var legs = '';
    for (var i = 0; i < ids.length - 1; i++) {
      var mode = rbMode(ids[i], ids[i + 1]), hrs = rbHours(ids[i], ids[i + 1], mode);
      var detail = mode === 'rail'
        ? T('High-speed rail · book on 12306', '高铁 · 在 12306 订票')
        : T('Intercity coach or private transfer', '城际班车或包车');
      legs += '<div class="rb-leg"><b>' + names[i] + ' → ' + names[i + 1] + '</b><span>' +
        T('about ', '约 ') + hrs + T(' h', ' 小时') + ' · ' + detail + '</span></div>';
    }
    var budgetText = '¥' + budgetLo.toLocaleString('en-US') + '–' + budgetHi.toLocaleString('en-US');
    host.innerHTML =
      '<div class="rb-summary"><span class="rb-k">' + T('YOUR ROUTE', '为你生成的线路') + '</span>' +
      '<h3>' + names.join(' → ') + '</h3>' +
      '<div class="rb-stats">' +
      '<div class="rb-stat"><b>' + totalDays + '</b><span>' + T('DAYS', '天') + '</span></div>' +
      '<div class="rb-stat"><b>' + ids.length + '</b><span>' + T('CITIES', '城市') + '</span></div>' +
      '<div class="rb-stat"><b>' + budgetText + '</b><span>' + T('EST. BUDGET / PERSON', '人均预算参考') + '</span></div>' +
      '<div class="rb-stat"><b>' + (ids.length - 1) + '</b><span>' + T('INTERCITY LEGS', '城际段') + '</span></div>' +
      '</div></div>' +
      '<div class="rb-chain">' + chain + '</div>' +
      '<div class="rb-subhead">' + T('DAY BY DAY', '逐日安排') + '</div>' +
      '<div class="rb-days">' + dayHtml + '</div>' +
      '<div class="rb-subhead">' + T('GETTING BETWEEN CITIES', '城市间交通') + '</div>' +
      '<div class="rb-legs">' + legs + '</div>' +
      '<p class="rb-note">' + T(
        'Suggested entry: ' + names[0] + '; exit: ' + names[names.length - 1] + '. Budget covers city stays and daily spending only — international flights are excluded. All timings are estimates; verify trains on 12306 before booking.',
        '建议从' + names[0] + '入境、从' + names[names.length - 1] + '离开。预算仅含城市段住宿与日常开销，不含往返中国的大交通。车程为估算值，订票前请在 12306 核实。') + '</p>'; +
      '<button type="button" class="btn btn-ghost rb-copy" data-cn="复制行程清单">Copy itinerary checklist</button>';
    var copyBtn = host.querySelector('.rb-copy');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      var lines = [
        'East China Travel — ' + names.join(' -> '),
        T(totalDays + ' days · ' + ids.length + ' cities · est. ' + budgetText + ' / person', totalDays + ' 天 · ' + ids.length + ' 城 · 人均预算约 ' + budgetText),
        '',
        T('DAY BY DAY', '逐日安排'),
        dayHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
        '',
        T('INTERCITY TRANSPORT', '城市间交通'),
        legs.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
        '',
        T('PRE-DEPARTURE CHECKLIST', '出发清单'),
        '- ' + T('Passport (6+ months validity) & visa / visa-free proof', '护照（有效期 6 个月以上）与签证/免签证明'),
        '- ' + T('Alipay & WeChat Pay linked to an international card', '支付宝与微信支付绑定国际银行卡'),
        '- ' + T('12306 account with passport details; eSIM or local SIM', '12306 护照账号；eSIM 或本地电话卡'),
        '- ' + T(' attraction reservations, hotel confirmations, travel insurance', '景点实名预约、酒店确认单、旅行保险'),
        '',
        T('Prices are estimates; verify on official booking pages. Last checked: Dec 2026.', '价格仅为估算，以官方购票页为准。最后核对：2026 年 12 月。')
      ].join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lines).then(function () { copyBtn.textContent = isZh() ? '已复制 ✓' : 'Copied ✓'; });
      } else {
        var ta = document.createElement('textarea'); ta.value = lines; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); copyBtn.textContent = isZh() ? '已复制 ✓' : 'Copied ✓'; } catch (e) {}
        document.body.removeChild(ta);
      }
    });
    try { applyCurrency(localStorage.getItem('jg-cur') || 'CNY'); } catch (e) { applyCurrency('CNY'); }
    if (!noScroll) host.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function rbRenderAll(keepResult) {
    rbRenderGrid();
    rbRenderSelection();
    if (!keepResult) rbClearResult();
  }
  function initRouteBuilder() {
    var host = document.getElementById('rb-grid');
    if (!host) return;
    try {
      var saved = localStorage.getItem('jg-route-cities') || '';
      RB.selected = saved.split(',').filter(function (id) { return id && rbFind(id); });
    } catch (e) {}
    rbRenderAll();
    document.querySelectorAll('#rb-tastes .rb-chip').forEach(function (b) {
      b.addEventListener('click', function () {
        RB.taste = b.dataset.taste;
        document.querySelectorAll('#rb-tastes .rb-chip').forEach(function (x) { x.classList.toggle('active', x === b); });
        rbRenderGrid();
      });
    });
    document.querySelectorAll('[data-order]').forEach(function (b) {
      b.addEventListener('click', function () {
        RB.order = b.dataset.order;
        document.querySelectorAll('[data-order]').forEach(function (x) { x.classList.toggle('active', x === b); });
        rbClearResult();
      });
    });
    var clear = document.getElementById('rb-clear');
    if (clear) clear.addEventListener('click', function () {
      RB.selected = [];
      try { localStorage.setItem('jg-route-cities', ''); } catch (e) {}
      rbRenderAll();
    });
    var build = document.getElementById('rb-build');
    if (build) build.addEventListener('click', rbBuild);
  }
  initRouteBuilder();

  /* ---------- Visa passport checker ---------- */
  var passport = document.getElementById('passport-select');
  if (passport) {
    /* Country / region list: MFA country directory + mainland China and China's HK/Macao/Taiwan regions. */
    var allCountries = [
      "Afghanistan|阿富汗","Albania|阿尔巴尼亚","Algeria|阿尔及利亚","Andorra|安道尔","Angola|安哥拉","Antigua and Barbuda|安提瓜和巴布达","Argentina|阿根廷","Armenia|亚美尼亚","Australia|澳大利亚","Austria|奥地利","Azerbaijan|阿塞拜疆","Bahamas|巴哈马","Bahrain|巴林","Bangladesh|孟加拉国","Barbados|巴巴多斯","Belarus|白俄罗斯","Belgium|比利时","Belize|伯利兹","Benin|贝宁","Bhutan|不丹","Bolivia|玻利维亚","Bosnia and Herzegovina|波黑","Botswana|博茨瓦纳","Brazil|巴西","Brunei|文莱","Bulgaria|保加利亚","Burkina Faso|布基纳法索","Burundi|布隆迪","Cabo Verde|佛得角","Cambodia|柬埔寨","Cameroon|喀麦隆","Canada|加拿大","Central African Republic|中非","Chad|乍得","Chile|智利","China|中国内地","Colombia|哥伦比亚","Comoros|科摩罗","Congo (Brazzaville)|刚果（布）","Congo (Kinshasa)|刚果（金）","Cook Islands|库克群岛","Costa Rica|哥斯达黎加","Cote d'Ivoire|科特迪瓦","Croatia|克罗地亚","Cuba|古巴","Cyprus|塞浦路斯","Czechia|捷克","Denmark|丹麦","Djibouti|吉布提","Dominica|多米尼克","Dominican Republic|多米尼加","Ecuador|厄瓜多尔","Egypt|埃及","El Salvador|萨尔瓦多","Equatorial Guinea|赤道几内亚","Eritrea|厄立特里亚","Estonia|爱沙尼亚","Eswatini|斯威士兰","Ethiopia|埃塞俄比亚","Fiji|斐济","Finland|芬兰","France|法国","Gabon|加蓬","Gambia|冈比亚","Georgia|格鲁吉亚","Germany|德国","Ghana|加纳","Greece|希腊","Grenada|格林纳达","Guatemala|危地马拉","Guinea|几内亚","Guinea-Bissau|几内亚比绍","Guyana|圭亚那","Haiti|海地","Honduras|洪都拉斯","Hong Kong, China|中国香港","Hungary|匈牙利","Iceland|冰岛","India|印度","Indonesia|印度尼西亚","Iran|伊朗","Iraq|伊拉克","Ireland|爱尔兰","Israel|以色列","Italy|意大利","Jamaica|牙买加","Japan|日本","Jordan|约旦","Kazakhstan|哈萨克斯坦","Kenya|肯尼亚","Kiribati|基里巴斯","Kuwait|科威特","Kyrgyzstan|吉尔吉斯斯坦","Laos|老挝","Latvia|拉脱维亚","Lebanon|黎巴嫩","Lesotho|莱索托","Liberia|利比里亚","Libya|利比亚","Liechtenstein|列支敦士登","Lithuania|立陶宛","Luxembourg|卢森堡","Macao, China|中国澳门","Madagascar|马达加斯加","Malawi|马拉维","Malaysia|马来西亚","Maldives|马尔代夫","Mali|马里","Malta|马耳他","Marshall Islands|马绍尔群岛","Mauritania|毛里塔尼亚","Mauritius|毛里求斯","Mexico|墨西哥","Micronesia|密克罗尼西亚联邦","Moldova|摩尔多瓦","Monaco|摩纳哥","Mongolia|蒙古","Montenegro|黑山","Morocco|摩洛哥","Mozambique|莫桑比克","Myanmar|缅甸","Namibia|纳米比亚","Nauru|瑙鲁","Nepal|尼泊尔","Netherlands|荷兰","New Zealand|新西兰","Nicaragua|尼加拉瓜","Niger|尼日尔","Nigeria|尼日利亚","Niue|纽埃","North Korea|朝鲜","North Macedonia|北马其顿","Norway|挪威","Oman|阿曼","Pakistan|巴基斯坦","Palau|帕劳","Palestine|巴勒斯坦","Panama|巴拿马","Papua New Guinea|巴布亚新几内亚","Paraguay|巴拉圭","Peru|秘鲁","Philippines|菲律宾","Poland|波兰","Portugal|葡萄牙","Qatar|卡塔尔","Romania|罗马尼亚","Russia|俄罗斯","Rwanda|卢旺达","Samoa|萨摩亚","San Marino|圣马力诺","Sao Tome and Principe|圣多美和普林西比","Saudi Arabia|沙特阿拉伯","Senegal|塞内加尔","Serbia|塞尔维亚","Seychelles|塞舌尔","Sierra Leone|塞拉利昂","Singapore|新加坡","Slovakia|斯洛伐克","Slovenia|斯洛文尼亚","Solomon Islands|所罗门群岛","Somalia|索马里","South Africa|南非","South Korea|韩国","South Sudan|南苏丹","Spain|西班牙","Sri Lanka|斯里兰卡","St Kitts and Nevis|圣基茨和尼维斯","St Lucia|圣卢西亚","St Vincent and the Grenadines|圣文森特和格林纳丁斯","Sudan|苏丹","Suriname|苏里南","Sweden|瑞典","Switzerland|瑞士","Syria|叙利亚","Taiwan, China|中国台湾","Tajikistan|塔吉克斯坦","Tanzania|坦桑尼亚","Thailand|泰国","Timor-Leste|东帝汶","Togo|多哥","Tonga|汤加","Trinidad and Tobago|特立尼达和多巴哥","Tunisia|突尼斯","Turkey|土耳其","Turkmenistan|土库曼斯坦","Tuvalu|图瓦卢","Uganda|乌干达","Ukraine|乌克兰","United Arab Emirates|阿联酋","UK|英国","Uruguay|乌拉圭","USA|美国","Uzbekistan|乌兹别克斯坦","Vanuatu|瓦努阿图","Vatican City|梵蒂冈","Venezuela|委内瑞拉","Vietnam|越南","Yemen|也门","Zambia|赞比亚","Zimbabwe|津巴布韦"
    ];
    allCountries.forEach(function (item) {
      var parts = item.split('|');
      var option = document.createElement('option');
      option.value = parts[0];
      option.setAttribute('data-en', parts[0]);
      option.setAttribute('data-cn', parts[1]);
      option.textContent = isZh() ? parts[1] : parts[0];
      passport.appendChild(option);
    });

    /* Official policy lists, verified December 2026. */
    var visaFree30 = ['Austria','Belgium','Bulgaria','Canada','Croatia','Cyprus','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Iceland','Ireland','Italy','Japan','Latvia','Liechtenstein','Luxembourg','Malta','Monaco','Montenegro','Netherlands','New Zealand','North Macedonia','Australia','Norway','Poland','Portugal','Romania','Russia','Saudi Arabia','Slovakia','Slovenia','Spain','Sweden','Switzerland','South Korea','UK','Andorra','Brunei','Argentina','Brazil','Chile','Kuwait','Oman','Peru','Uruguay','Bahrain'];
    var transit240 = ['Albania','Austria','Belarus','Belgium','Bosnia and Herzegovina','Bulgaria','Croatia','Cyprus','Czechia','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Iceland','Ireland','Italy','Latvia','Lithuania','Luxembourg','Malta','Monaco','Montenegro','Netherlands','North Macedonia','Norway','Poland','Portugal','Romania','Russia','Serbia','Slovakia','Slovenia','Spain','Sweden','Switzerland','Ukraine','UK','USA','Canada','Brazil','Mexico','Argentina','Chile','Australia','New Zealand','Brunei','Indonesia','Japan','Kyrgyzstan','Qatar','Singapore','South Korea','United Arab Emirates','Vietnam'];
    var mutual29 = ['Albania','United Arab Emirates','Azerbaijan','Antigua and Barbuda','Barbados','Bahamas','Belarus','Bosnia and Herzegovina','Dominica','Ecuador','Fiji','Grenada','Georgia','Kazakhstan','Qatar','Maldives','Malaysia','Mauritius','Samoa','Serbia','Seychelles','San Marino','Suriname','Solomon Islands','Thailand','Tonga','Uzbekistan','Singapore','Armenia'];
    var hainan61 = ['Albania','Argentina','Australia','Austria','Belarus','Belgium','Bosnia and Herzegovina','Brazil','Brunei','Bulgaria','Canada','Chile','Croatia','Cyprus','Czechia','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Indonesia','Iceland','Ireland','Italy','Japan','Kazakhstan','Latvia','Lithuania','Luxembourg','Malaysia','Malta','Mexico','Monaco','Montenegro','Netherlands','New Zealand','North Macedonia','Norway','Philippines','Poland','Portugal','Qatar','South Korea','Romania','Russia','Serbia','Singapore','Slovakia','Slovenia','Spain','Sweden','Switzerland','Thailand','Ukraine','United Arab Emirates','UK','USA','Kyrgyzstan','Vietnam'];
    var chinaRegions = ['China','Hong Kong, China','Macao, China','Taiwan, China'];

    function setBi(id, en, cn) {
      var el = document.getElementById(id);
      el.dataset.en = en; el.dataset.cn = cn;
      el.textContent = isZh() ? cn : en;
    }
    function checkPassport() {
      var c = passport.value;
      if (!c) {
        setBi('checker-title', 'Select your passport', '选择你的护照');
        setBi('checker-status', 'Select your passport to see your route', '选择护照以查看入境方式');
        setBi('checker-body', 'Pick a country above to see which entry route usually applies. Always reconfirm with the National Immigration Administration before you fly.', '在上方选择国籍，查看通常适用的入境方式。出行前请再次向国家移民管理局核实。');
        document.getElementById('checker-list').innerHTML = '';
        return;
      }
      var kind;
      if (c === 'China') kind = 'china';
      else if (chinaRegions.indexOf(c) > -1) kind = 'region';
      else if (visaFree30.indexOf(c) > -1) kind = 'unilateral';
      else if (mutual29.indexOf(c) > -1) kind = 'mutual';
      else if (transit240.indexOf(c) > -1) kind = 'transit';
      else if (hainan61.indexOf(c) > -1) kind = 'hainan';
      else kind = 'visa';

      var meta = {
        china: {
          enTitle: 'Domestic travel', cnTitle: '国内行程', enStatus: 'NO VISA', cnStatus: '无需签证',
          enBody: 'A trip within mainland China does not involve a Chinese visa. Carry the ID or residence documents required for domestic travel.',
          cnBody: '中国内地之间的行程不涉及来华签证。请按国内旅行要求携带身份证件或居留证件。',
          enList: ['Carry your passport or residence permit', 'Hotel registration still applies', 'Check domestic transport ID rules'],
          cnList: ['随身携带护照或居留证件', '住宿登记仍需办理', '国内交通按证件要求购票']
        },
        region: {
          enTitle: 'Separate entry rules', cnTitle: '适用另行规定', enStatus: 'CHECK LOCAL RULES', cnStatus: '请查专项规定',
          enBody: c + ' is part of China. Entry between the region and the mainland follows separate document and permit rules, not the foreign visa policy.',
          cnBody: c + '是中国的一部分。该地居民进入内地适用专门的证件与签注规定，不适用外国人来华签证政策。',
          enList: ['Use the correct travel document', 'Check the local permit rules', 'Confirm with the immigration authority'],
          cnList: ['使用符合规定的旅行证件', '确认当地签注或出入境规定', '出行前向出入境管理部门核实']
        },
        unilateral: {
          enTitle: 'Visa-free 30 days', cnTitle: '免签停留30天', enStatus: 'NO VISA NEEDED', cnStatus: '无需签证',
          enBody: 'Ordinary passport holders of ' + c + ' may enter visa-free for business, tourism, family visits, exchange or transit for up to 30 days. The policy for 49 countries runs to 31 Dec 2028; Brunei has no end date.',
          cnBody: c + '普通护照持有人可免签入境经商、旅游、探亲访友、交流或过境，停留不超过30天。49国政策现行至2028年12月31日，文莱不设期限。',
          enList: ['Valid ordinary passport', 'Entry by air, land or sea', 'Hotel or non-hotel registration still required', 'No work, study or journalism'],
          cnList: ['持有效普通护照', '空港、陆路、海路口岸均可', '住宿登记仍需办理', '不得工作、学习或采访']
        },
        mutual: {
          enTitle: 'Visa-free by treaty', cnTitle: '互免签证协定', enStatus: 'NO VISA NEEDED', cnStatus: '无需签证',
          enBody: 'Ordinary passport holders of ' + c + ' may enter visa-free under a bilateral mutual visa-waiver agreement. The permitted stay follows that treaty and is usually a short stay; confirm the exact limit before travel.',
          cnBody: c + '普通护照持有人可根据双边互免签证协定免签来华。停留期限按具体协定执行，通常为短期停留；出行前请核实具体天数。',
          enList: ['Valid ordinary passport', 'Stay within the treaty limit', 'Hotel or non-hotel registration still required', 'No work, study or journalism'],
          cnList: ['持有效普通护照', '停留不得超过协定规定期限', '住宿登记仍需办理', '不得工作、学习或采访']
        },
        transit: {
          enTitle: '240-hour transit', cnTitle: '240小时过境免签', enStatus: 'ONWARD TICKET NEEDED', cnStatus: '需联程客票',
          enBody: 'Holders of ' + c + ' passports can use the 240-hour transit visa-free scheme: enter via one of 65 designated ports with a confirmed onward ticket to a third country or region within 240 hours, and stay within the permitted areas of 24 provinces. The "third country/region" includes Hong Kong, China; Macao, China and Taiwan, China when listed on the onward ticket.',
          cnBody: c + '护照可适用240小时过境免签：持240小时内前往第三国或地区的确定联程客票，从65个指定口岸入境，并在24个省份的规定区域内停留。联程票目的地所含的第三地包括中国香港、中国澳门、中国台湾地区。',
          enList: ['Onward ticket to a third country/region (incl. Hong Kong, China / Macao, China / Taiwan, China)', 'Clock starts 00:00 the day after entry', 'Major ports include Beijing Capital/Daxing, Shanghai Pudong/Hongqiao, Guangzhou Baiyun, Chengdu Tianfu, Hangzhou Xiaoshan, Nanjing Lukou and Xi\'an Xianyang', 'Stay within the 24-province permitted area; cross-province travel must stay inside allowed zones', 'Passport valid at least 3 months'],
          cnList: ['需有前往第三国/地区的联程客票（含中国香港、中国澳门、中国台湾地区）', '自入境次日零时起算', '主要口岸含北京首都/大兴、上海浦东/虹桥、广州白云、成都天府、杭州萧山、南京禄口、西安咸阳等', '限在24省规定区域内活动，跨省亦不得超出允许范围', '护照有效期不少于3个月']
        },
        hainan: {
          enTitle: 'Hainan 30 days only', cnTitle: '仅海南30天免签', enStatus: 'REGIONAL WAIVER', cnStatus: '区域性免签',
          enBody: 'Ordinary passport holders of ' + c + ' may enter Hainan visa-free for up to 30 days for tourism, business, family visits and similar short stays. This does not cover the rest of mainland China.',
          cnBody: c + '普通护照持有人可免签进入海南，停留不超过30天，适用于旅游、商务、探亲等短期事由。该政策不覆盖中国内地其他地区。',
          enList: ['Enter through an open port in Hainan', 'Stay within Hainan Province', 'Not valid for the rest of mainland China', 'Check the latest NIA notice'],
          cnList: ['从海南对外开放口岸入境', '仅限海南省行政区域内停留', '不适用于内地其他地区', '出发前核对移民局最新公告']
        },
        visa: {
          enTitle: 'Visa required', cnTitle: '需要提前办签证', enStatus: 'APPLY BEFORE ARRIVAL', cnStatus: '行前办理签证',
          enBody: 'No national visa waiver appears to apply to ' + c + ' ordinary passports. A 24-hour airside transit is available at all open ports; otherwise apply for the appropriate Chinese visa before travel. Cruise or tour-group schemes may also fit.',
          cnBody: '暂未查到适用于' + c + '普通护照的全国性免签政策。所有开放口岸均提供24小时不出口岸限定区域的过境免签；其他行程请在出行前办理相应签证，也可查看邮轮或团体免签是否适用。',
          enList: ['Allow processing time before you book', 'Passport valid at least 6 months is commonly advised', '24-hour airside transit is available to all nationalities', 'Check cruise or group-tour schemes'],
          cnList: ['预留签证办理时间', '通常建议护照有效期6个月以上', '各国旅客均可适用24小时口岸限定区域内过境', '可查看邮轮或团体免签政策']
        }
      };
      var m = meta[kind];
      setBi('checker-title', m.enTitle, m.cnTitle);
      setBi('checker-status', m.enStatus, m.cnStatus);
      setBi('checker-body', m.enBody, m.cnBody);
      var l = document.getElementById('checker-list');
      // 每条要点都链接到对应的详解板块；涉及官方政策的指向移民局公告
      var NIA = 'https://www.nia.gov.cn/n741440/n741577/c1829939/content.html';
      var GUIDE = '/prepare#visa';
      // 按 kind + 索引决定跳转目标
      var linkMap = {
        china:    [GUIDE, '/prepare#arrival', GUIDE],
        region:   [GUIDE, GUIDE, NIA],
        unilateral:[GUIDE, GUIDE, '/prepare#arrival', GUIDE],
        mutual:   [GUIDE, NIA, '/prepare#arrival', GUIDE],
        transit:  [GUIDE, GUIDE, GUIDE, GUIDE, NIA],
        hainan:   [GUIDE, GUIDE, GUIDE, NIA],
        visa:     [GUIDE, GUIDE, GUIDE, NIA]
      };
      var urls = linkMap[kind] || [];
      l.innerHTML = m.enList.map(function (x, i) {
        var url = urls[i] || GUIDE;
        var external = /^https?:/.test(url);
        var attrs = ' href="' + url + '"' + (external ? ' target="_blank" rel="noopener"' : '');
        return '<li><a class="checker-link"' + attrs +
          ' data-en="' + x.replace(/"/g, '&quot;') + '" data-cn="' + m.cnList[i].replace(/"/g, '&quot;') + '">' +
          (isZh() ? m.cnList[i] : x) + '</a></li>';
      }).join('');
      var t = ptype ? ptype.value : 'ordinary';
      var typeNote = {
        ordinary:  ['', ''],
        official:  ['Official / diplomatic passports follow separate visa and waiver rules — confirm directly with the NIA or a Chinese embassy before travel.', '公务、外交护照适用单独的签证与免签安排，出行前请直接向国家移民管理局或中国使领馆核实。'],
        minor:     ['Minors under 18 need a valid passport of their own plus parent/guardian consent; some waivers and arrival forms require both parents\' details.', '未满 18 岁未成年人须持本人有效护照，并准备监护人同意材料；部分免签与入境填报需提供父母信息。'],
        dual:      ['Dual nationals: check which passport you will use to enter and leave mainland China; entry waivers are judged by the passport presented at the border, and Chinese visa rules may apply to the other nationality.', '双国籍人士：请确认进出中国内地使用的证件；免签按入境时出示的护照国籍判定，另一国籍可能仍受中国签证规定约束。']
      }[t] || ['', ''];
      var box = document.getElementById('checker-note');
      if (box) {
        box.innerHTML = (typeNote[0]
          ? '<p class="checker-type-note" data-en="' + typeNote[0].replace(/"/g, '&quot;') + '" data-cn="' + typeNote[1].replace(/"/g, '&quot;') + '">' + (isZh() ? typeNote[1] : typeNote[0]) + '</p>'
          : '') +
          '<p class="checker-verified"><span data-cn="政策核对：2026 年 12 月">Last checked: Dec 2026</span> · <a href="' + NIA + '" target="_blank" rel="noopener" data-cn="移民局官方原文 ↗">Official NIA policy ↗</a></p>';
      }
    }
    /* Searchable passport list (200+ entries) */
    var search = document.getElementById('passport-search');
    if (search) {
      search.addEventListener('input', function () {
        var q = search.value.trim().toLowerCase();
        Array.prototype.forEach.call(passport.options, function (opt) {
          if (!opt.value) { opt.hidden = false; return; }
          var en = (opt.getAttribute('data-en') || opt.textContent || '').toLowerCase();
          var cn = (opt.getAttribute('data-cn') || '').toLowerCase();
          opt.hidden = !!(q && en.indexOf(q) < 0 && cn.indexOf(q) < 0);
        });
      });
    }
    var ptype = document.getElementById('passport-type');
    if (ptype) ptype.addEventListener('change', checkPassport);
    passport.addEventListener('change', checkPassport);
    checkPassport();
  }

  window.CG = window.CG || {};
  window.CG.renderVisa = function () { if (typeof checkPassport === 'function') checkPassport(); };

  /* exposed for city.js */
  window.CG = window.CG || {};
  window.CG.applyCurrency = applyCurrency;
  window.CG.applyLanguage = applyLanguage;
  window.CG.renderRouteBuilder = function (keepResult) {
    rbRenderAll(keepResult);
    var host = document.getElementById('rb-result');
    if (keepResult && host && host.innerHTML) rbBuild(true);
  };
  window.CG.isZh = isZh;
})();

/* ===== destination travel-purpose filter (destinations page only) ===== */
(function () {
  'use strict';

  function B(en, zh) { return { en: en, zh: zh }; }
  function zh() { return !!(window.CG && window.CG.isZh && window.CG.isZh()); }
  function txt(b) { return zh() ? b.zh : b.en; }

  var ORDER = ['travel', 'business', 'special'];
  var PURPOSES = {
    travel: {
      title: B('Travel', '旅行'),
      items: B('Culture & heritage · Family travel · Food · City life · Nature & outdoors', '文化旅行 · 家庭旅行 · 美食 · 城市生活 · 自然体验'),
      intro: B('Gardens, tea hills, old lanes, markets and mountains — the classic reasons to come, at an easy high-speed-rail pace.', '园林、茶山、老巷、集市与山水——最经典的来华理由，用高铁串成从容的节奏。')
    },
    business: {
      title: B('Business', '商务'),
      items: B('Business visits · Company & factory tours · Market research · Supply chain & trade', '商务访问 · 企业参访 · 市场考察 · 供应链和贸易相关行程'),
      intro: B('Established business hotels, exhibition venues and supplier access along the Shanghai–Nanjing–Hangzhou corridor.', '沪宁杭走廊上成熟的商务酒店、会展场地与供应链资源，适合高效拜访与考察。')
    },
    special: {
      title: B('Special Trips', '特殊行程'),
      items: B('Photo shoots · Anniversaries · Wedding trips · Wellness & care · Extended stays', '旅拍 · 纪念日 · 婚礼相关旅行 · 康养照护 · 长期停留'),
      intro: B('Purpose-built China stays for photography, milestones, restorative care or a longer chapter living here.', '为旅拍、人生纪念、康养照护或长期停留而设计的中国之行，节奏由你决定。')
    }
  };

  var FIT = {
    shanghai: 'travel business special',
    suzhou: 'travel business special',
    wuxi: 'travel business',
    changzhou: 'travel business',
    hangzhou: 'travel business special',
    nanjing: 'travel business special',
    yangzhou: 'travel special',
    wuzhen: 'travel business special',
    huangshan: 'travel special',
    hongcun: 'travel special'
  };

  var TOP = {
    travel: ['hangzhou', 'suzhou', 'shanghai'],
    business: ['shanghai', 'suzhou', 'hangzhou'],
    special: ['hangzhou', 'wuzhen', 'huangshan']
  };

  var WHY = {
    shanghai: {
      travel: B('Two airports, the Bund, Wukang Road and world-class dining — the easiest start.', '两大机场、外滩、武康路与顶级餐饮，最省心的第一站。'),
      business: B('Lujiazui, Jing’an, two airports and four rail hubs — the business capital.', '陆家嘴、静安、两大机场与四座高铁站——华东商务中枢。'),
      special: B('International hospitals, long-stay serviced apartments and wedding venues.', '国际医疗、长住服务式公寓与婚礼场地资源齐备。')
    },
    suzhou: {
      travel: B('Classical gardens, canals and teahouses, 25 minutes from Shanghai.', '古典园林、水巷与茶馆，距上海仅 25 分钟高铁。'),
      business: B('SIP near Jinji Lake hosts many foreign firms; Shanghai Hongqiao is half an hour away.', '金鸡湖工业园区外资企业云集，半小时直达上海虹桥。'),
      special: B('Garden wedding ceremonies, old-town photo shoots and quiet long-stay lanes.', '园林婚礼、老城旅拍与安静的长住街巷。')
    },
    wuxi: {
      travel: B('Taihu lake views, the Lingshan Grand Buddha and old-canal evenings.', '太湖风光、灵山大佛与古运河夜色。'),
      business: B('A lakeside manufacturing hub on the Shanghai–Nanjing line.', '沪宁线上的太湖制造重镇，供应商拜访顺路。')
    },
    changzhou: {
      travel: B('Tianning Temple, Qingguo Lane and a full-day family theme park.', '天宁寺、青果巷，还有适合亲子的整日主题乐园。'),
      business: B('Industrial parks between Nanjing and Shanghai for same-day supplier visits.', '宁沪之间的工业园区，适合当日往返考察。')
    },
    hangzhou: {
      travel: B('West Lake, Longjing tea, Lingyin Temple, Chenghuang Pavilion and Xixi Wetland.', '西湖、龙井、灵隐寺、城隍阁与西溪湿地。'),
      business: B('Digital economy and e-commerce hub with strong conference facilities.', '数字经济与电商重镇，会展设施成熟。'),
      special: B('Lakeside anniversary and wedding settings, wellness retreats and tea-country long stays.', '湖畔纪念日与婚礼、康养静修，以及茶乡长住。')
    },
    nanjing: {
      travel: B('Ming Xiaoling, Sun Yat-sen Mausoleum, Niushou Mountain and the Qinhuai night boat.', '明孝陵、中山陵、牛首山与秦淮夜游。'),
      business: B('Provincial capital with government, universities and a growing tech scene.', '省会资源集中，政府、高校与科技产业考察便利。'),
      special: B('Historic photo locations, commemorative visits and calm riverside stays.', '厚重历史中的旅拍与纪念之旅，河畔安静宜住。')
    },
    yangzhou: {
      travel: B('Morning tea, Slender West Lake, Daming Temple and classical gardens.', '早茶、瘦西湖、大明寺与古典园林。'),
      special: B('Slow canals, restorative gardens and a gentle pace for wellbeing or longer stays.', '慢运河、养心园林与舒缓节奏，适合康养与长住。')
    },
    wuzhen: {
      travel: B('Whitewashed houses, stone bridges, old workshops and night-lit canals.', '白墙黛瓦、石桥、老作坊与灯火水巷。'),
      business: B('Real MICE credentials — the Wuzhen Summit venue sits inside the scenic zone.', '世界互联网大会级会展经验，会场就在景区内。'),
      special: B('Atmospheric water-town photo shoots, intimate weddings and anniversary evenings.', '氛围感十足的水乡旅拍、小型婚礼与纪念日之夜。')
    },
    huangshan: {
      travel: B('Granite peaks, Guest-Greeting Pine, cloud seas and hot springs.', '花岗岩群峰、迎客松、云海与温泉。'),
      special: B('Sunrise photo shoots, mountain wellness and slow-base extended stays.', '云海日出旅拍、山间温泉康养与山脚慢住。')
    },
    hongcun: {
      travel: B('Moon Pond, South Lake, bagua lanes and nightly fish lanterns.', '月沼、南湖、八卦巷与夜间鱼灯。'),
      special: B('Hui old-house photo shoots, quiet artist residencies and long village stays.', '徽派老宅旅拍、安静创作与古村长住。')
    }
  };

  var templates = [];
  var chips = [];
  var summary = null;
  var detail = null;
  var grid = null;

  function currentMode() {
    var on = document.querySelector('.mode-chip.active');
    return on ? on.getAttribute('data-mode') : 'all';
  }

  function setBi(el, en, cn) {
    if (!el) return;
    el.textContent = zh() ? cn : en;
    el.setAttribute('data-en', en);
    el.setAttribute('data-cn', cn);
  }

  function cleanClone(node) {
    var c = node.cloneNode(true);
    c.removeAttribute('data-page-node-id');
    c.removeAttribute('data-pnid-children');
    var walk = document.createTreeWalker(c, NodeFilter.SHOW_COMMENT);
    var notes = [];
    while (walk.nextNode()) {
      if ((walk.currentNode.nodeValue || '').indexOf('pnid:') >= 0) notes.push(walk.currentNode);
    }
    notes.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
    c.querySelectorAll('[data-page-node-id]').forEach(function (x) { x.removeAttribute('data-page-node-id'); });
    return c;
  }

  function makeCard(tpl, city, mode) {
    var c = cleanClone(tpl);
    c.classList.add('reveal', 'in', 'mode-on');
    var pick = document.createElement('span');
    pick.className = 'mode-pick';
    setBi(pick, 'TOP PICK', '优先推荐');
    var why = document.createElement('span');
    why.className = 'mode-why';
    var w = (WHY[city] || {})[mode];
    if (w) setBi(why, w.en, w.zh);
    var overlay = c.querySelector('.overlay');
    if (overlay) { overlay.appendChild(pick); overlay.appendChild(why); }
    if ((TOP[mode] || []).indexOf(city) >= 0) c.classList.add('mode-top');
    return c;
  }

  function apply() {
    if (!grid || !templates.length) return;
    var mode = currentMode();
    var regionBtn = document.querySelector('.filter.active[data-filter]');
    var region = regionBtn ? regionBtn.getAttribute('data-filter') : 'all';
    var groups = mode === 'all' ? ORDER : [mode];
    var total = 0;
    grid.innerHTML = '';

    groups.forEach(function (g, gi) {
      var p = PURPOSES[g];
      var cities = templates.filter(function (tpl) {
        var city = tpl.getAttribute('data-city') || '';
        var inline = tpl.getAttribute('data-purpose');
        var fits = (inline !== null && inline !== undefined ? inline : (FIT[city] || '')).split(' ');
        var okMode = fits.indexOf(g) >= 0;
        var okRegion = region === 'all' || tpl.getAttribute('data-region') === region;
        return okMode && okRegion;
      });
      cities.sort(function (a, b) {
        var ia = (TOP[g] || []).indexOf(a.getAttribute('data-city'));
        var ib = (TOP[g] || []).indexOf(b.getAttribute('data-city'));
        if (ia < 0) ia = 99;
        if (ib < 0) ib = 99;
        return ia - ib;
      });
      if (!cities.length) return;
      total += cities.length;

      var section = document.createElement('div');
      section.className = 'dest-group';
      var head = document.createElement('div');
      head.className = 'dest-group-head';
      head.innerHTML =
        '<div class="dgh-top"><span class="dgh-num">0' + (ORDER.indexOf(g) + 1) + '</span>' +
        '<h3></h3></div><p class="dgh-items"></p><p class="dgh-intro"></p>';
      head.querySelector('h3').textContent = txt(p.title);
      head.querySelector('h3').setAttribute('data-cn', p.title.zh);
      head.querySelector('h3').setAttribute('data-en', p.title.en);
      var items = head.querySelector('.dgh-items');
      items.textContent = txt(p.items);
      items.setAttribute('data-cn', p.items.zh);
      items.setAttribute('data-en', p.items.en);
      var intro = head.querySelector('.dgh-intro');
      intro.textContent = txt(p.intro);
      intro.setAttribute('data-cn', p.intro.zh);
      intro.setAttribute('data-en', p.intro.en);
      section.appendChild(head);

      var row = document.createElement('div');
      row.className = 'dest-row';
      cities.forEach(function (tpl) {
        var city = tpl.getAttribute('data-city') || '';
        row.appendChild(makeCard(tpl, city, g));
      });
      section.appendChild(row);
      grid.appendChild(section);
    });

    if (total === 0) {
      setBi(summary, 'No cities match this purpose and region combination.', '当前目的与地区组合暂无匹配城市。');
    } else if (mode === 'all') {
      setBi(summary, 'Three travel purposes · ' + total + ' city matches shown, grouped by purpose.', '三大旅行目的方向 · 共 ' + total + ' 个城市匹配，按方向分组排列。');
    } else {
      setBi(summary, PURPOSES[mode].title.en + ' · ' + total + ' city matches · top three marked as TOP PICK.', PURPOSES[mode].title.zh + ' · ' + total + ' 座城市匹配 · 前三名已标注为优先推荐。');
    }
    if (detail) {
      if (mode === 'all') {
        detail.innerHTML = '';
      } else {
        var p = PURPOSES[mode];
        detail.innerHTML = '<span class="pd-label"></span><span class="pd-items"></span>';
        var l = detail.querySelector('.pd-label');
        l.textContent = txt(p.title);
        l.setAttribute('data-cn', p.title.zh);
        l.setAttribute('data-en', p.title.en);
        var it = detail.querySelector('.pd-items');
        it.textContent = txt(p.items);
        it.setAttribute('data-cn', p.items.zh);
        it.setAttribute('data-en', p.items.en);
      }
    }

    if (total === 0) {
      var empty = document.createElement('div');
      empty.className = 'dest-empty';
      empty.innerHTML = '<p class="de-title"></p><p class="de-sub"></p><button type="button" class="de-reset"></button>';
      setBi(empty.querySelector('.de-title'), 'No cities match this combination yet', '该组合暂无匹配城市');
      setBi(empty.querySelector('.de-sub'), 'All cities here are still worth a look — try another purpose or region.', '换个旅行目的或地区试试，华东还有不少好地方。');
      var reset = empty.querySelector('.de-reset');
      setBi(reset, 'Show all purposes →', '查看全部目的 →');
      reset.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('active'); });
        var allChip = chips.filter(function (c) { return c.getAttribute('data-mode') === 'all'; })[0];
        if (allChip) allChip.classList.add('active');
        document.querySelectorAll('.filter').forEach(function (b) { b.classList.remove('active'); });
        var allRegion = document.querySelector('.filter[data-filter="all"]');
        if (allRegion) allRegion.classList.add('active');
        apply();
      });
      grid.appendChild(empty);
    }

    try {
      if (mode === 'all') localStorage.removeItem('jg-mode');
      else localStorage.setItem('jg-mode', mode);
    } catch (e) {}
  }

  function init() {
    grid = document.querySelector('.dest-grid');
    chips = Array.prototype.slice.call(document.querySelectorAll('.mode-chip'));
    summary = document.getElementById('mode-summary');
    detail = document.getElementById('purpose-detail');
    if (!grid || !chips.length) return;

    templates = Array.prototype.slice.call(grid.querySelectorAll('.dest-card'));
    templates.forEach(function (card) {
      var href = card.getAttribute('href') || '';
      var m = href.match(/\/city\/([a-z]+)/) || href.match(/#([a-z]+)/);
      if (m && !card.getAttribute('data-city')) card.setAttribute('data-city', m[1]);
      if (/\/city\/[a-z]+$/.test(href)) card.setAttribute('href', href + '/');
    });

    // Support deep links from the homepage: destinations?purpose=travel|business|special
    var fromUrl = '';
    try {
      var q = new URLSearchParams(location.search).get('purpose') || '';
      if (PURPOSES[q] || q === 'all') fromUrl = q;
    } catch (e) {}
    var start = fromUrl || 'all';
    chips.forEach(function (chip) {
      chip.classList.toggle('active', chip.getAttribute('data-mode') === start);
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        apply();
      });
    });

    document.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest && e.target.closest('.filter');
      if (!btn) return;
      document.querySelectorAll('.filter').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      apply();
    });
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.addEventListener('click', function () { apply(); });
    });

    apply();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
