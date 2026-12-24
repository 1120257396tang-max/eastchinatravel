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
    var path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var pricePages = ['city.html', 'food.html', 'shopping.html', 'routes.html', 'prepare.html'];
    if (pricePages.indexOf(path) < 0 && !document.querySelector('[class*="price"], .budget, .spot-fee')) return;
    var box = document.createElement('div');
    box.id = 'price-disclaimer';
    box.className = 'price-disclaimer';
    box.innerHTML =
      '<div class="pd-tag" data-cn="价格说明">PRICE ESTIMATES</div>' +
      '<p data-cn="本页所有价格仅为估算，仅供行程预算参考。估算依据：2026 年景区/交通/商户官方及主流预订平台公开价目，按淡旺季、平日与节假日、票种与渠道差异整理为区间；外币金额以人民币为基准按固定参考汇率换算（1 CNY ≈ 0.139 USD ≈ 0.128 EUR），未计支付手续费与实时汇率波动。实际价格以官方购票页及当日公告为准。">' +
      'All prices on this page are estimates for budgeting only. Basis: officially published 2026 fares and mainstream booking platforms, shown as ranges reflecting peak/off-peak seasons, weekdays vs. holidays, ticket types and channel differences. Foreign-currency figures are converted from CNY at a fixed reference rate (1 CNY ≈ 0.139 USD ≈ 0.128 EUR) and exclude payment fees and live exchange-rate changes. Always confirm the actual price on the official booking page.</p>';
    main.appendChild(box);
  }

  applyLanguage(savedLang);
  injectPriceDisclaimer();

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
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    if (a.getAttribute('href') === here) a.classList.add('active');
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

  /* ---------- destination filters ---------- */
  document.querySelectorAll('.filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.dataset.filter;
      document.querySelectorAll('.dest-card').forEach(function (card) {
        card.style.display = (f === 'all' || card.dataset.region === f) ? '' : 'none';
      });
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
        '<img src="' + c.img + '" alt="">' +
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
      return '<a class="rb-stop" href="city.html#' + id + '">' + rbEsc(rbName(id)) + '</a>' +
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
        '建议从' + names[0] + '入境、从' + names[names.length - 1] + '离开。预算仅含城市段住宿与日常开销，不含往返中国的大交通。车程为估算值，订票前请在 12306 核实。') + '</p>';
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
        setBi('checker-status', 'Waiting for input', '等待输入');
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
          enBody: 'Holders of ' + c + ' passports can use the 240-hour transit visa-free scheme: arrive at one of 65 designated ports with a confirmed onward ticket to a third country or region within 240 hours, and stay only within the permitted areas of 24 provinces.',
          cnBody: c + '护照可适用240小时过境免签：持240小时内前往第三国或地区的确定联程客票，从65个指定口岸入境，并在24个省份的规定区域内停留。',
          enList: ['Onward ticket to a third country/region', 'Clock starts 00:00 the day after entry', 'Stay within the allowed area', 'Passport valid at least 3 months'],
          cnList: ['需前往第三国/地区的联程客票', '自入境次日零时起算', '不得超出规定停留区域', '护照有效期不少于3个月']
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
      var GUIDE = 'prepare.html#visa';
      // 按 kind + 索引决定跳转目标
      var linkMap = {
        china:    [GUIDE, 'prepare.html#arrival', GUIDE],
        region:   [GUIDE, GUIDE, NIA],
        unilateral:[GUIDE, GUIDE, 'prepare.html#arrival', GUIDE],
        mutual:   [GUIDE, NIA, 'prepare.html#arrival', GUIDE],
        transit:  [GUIDE, GUIDE, GUIDE, GUIDE],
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
    }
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

/* ===== destination travel-style filter (destinations.html only) ===== */
(function () {
  'use strict';

  function B(en, zh) { return { en: en, zh: zh }; }
  function zh() { return !!(window.CG && window.CG.isZh && window.CG.isZh()); }

  var MODES = {
    biz: B('Business', '商务'),
    trip: B('Bleisure', '差旅'),
    vaca: B('Vacation', '度假'),
    tour: B('Discovery', '旅行')
  };

  // Curated fit: which cities genuinely suit each purpose (not every city in every mode).
  var FIT = {
    shanghai: 'biz trip tour',
    suzhou: 'biz vaca tour',
    wuxi: 'trip vaca tour',
    changzhou: 'trip vaca',
    hangzhou: 'biz trip vaca tour',
    nanjing: 'biz trip tour',
    yangzhou: 'vaca tour',
    wuzhen: 'biz vaca tour',
    huangshan: 'biz trip vaca tour',
    hongcun: 'trip vaca tour'
  };

  // The three strongest matches are ranked first and marked when a mode is selected.
  var TOP = {
    biz: ['shanghai', 'suzhou', 'hangzhou'],
    trip: ['shanghai', 'hangzhou', 'nanjing'],
    vaca: ['hangzhou', 'suzhou', 'wuzhen'],
    tour: ['shanghai', 'hangzhou', 'nanjing']
  };

  var WHY = {
    shanghai: {
      biz: B('Two airports, four rail hubs, Lujiazui and Jing’an meeting rooms — the easiest business base in East China.', '两大机场、四座高铁站，陆家嘴与静安会议室齐备——华东最方便的商务基地。'),
      trip: B('Half a day on the Bund, or a 25-minute rail hop to Suzhou between meetings.', '会议间隙半天逛外滩，或花 25 分钟高铁去苏州。'),
      tour: B('Yu Garden, Wukang Road and the Bund — old and new China in one walkable city.', '豫园、武康路、外滩——一座城里看完新旧中国。')
    },
    suzhou: {
      biz: B('Jinji Lake business hotels and a 25-minute rail link to Shanghai’s Hongqiao hub.', '金鸡湖商务酒店，25 分钟高铁直达上海虹桥。'),
      vaca: B('Stay inside the old town, linger in one garden and take a slow canal boat.', '住老城、慢逛一座园林、坐一段手摇船。'),
      tour: B('Humble Administrator’s Garden, Suzhou Museum, Lingering Garden and canal boats.', '拙政园、苏州博物馆、留园与水巷游船。')
    },
    wuxi: {
      trip: B('Turtle Head Park fills a free afternoon; continue by rail the same evening.', '鼋头渚填满空档下午，当晚可继续乘高铁出发。'),
      vaca: B('Wake to Taihu lake views, then take the old-canal boat at night.', '醒来就是太湖景，夜里坐古运河游船。'),
      tour: B('Taihu views, the Lingshan Grand Buddha and Nanchang Street by the old canal.', '太湖风光、灵山大佛与古运河南长街。')
    },
    changzhou: {
      trip: B('Tianning Temple and Qingguo Lane fit neatly into a free afternoon.', '天宁寺与青果巷，正好填满一个空档下午。'),
      vaca: B('China Dinosaur Park anchors a family-friendly, easy-paced short break.', '中华恐龙园是亲子短假的快乐核心。')
    },
    hangzhou: {
      biz: B('Wulin and lakeside conference venues, one hour by rail from Shanghai.', '武林与湖滨会展场地，高铁一小时到上海。'),
      trip: B('West Lake at dusk and a Longjing tea stop fit into a work-trip evening.', '西湖黄昏与龙井品茶，出差晚上就能安排。'),
      vaca: B('Lakeside mornings, tea hills, a slow day at Xixi Wetland and one deliberately empty afternoon.', '湖边清晨、茶山、西溪慢游，再特意留一个空白下午。'),
      tour: B('Su Causeway, Three Pools, Longjing tea, Lingyin Temple, Hu Xueyan\'s Former Residence, Chenghuang Pavilion and Xixi Wetland.', '苏堤、三潭印月、龙井村、灵隐寺、胡雪岩故居、城隍阁与西溪湿地。')
    },
    nanjing: {
      biz: B('Xinjiekou business hotels and a Confucius Temple client dinner with history.', '新街口商务酒店，夫子庙客户晚宴有历史氛围。'),
      trip: B('Walk a stretch of Ming city wall or the Presidential Palace between meetings.', '会议间隙走一段明城墙，或逛总统府。'),
      tour: B('Sun Yat-sen Mausoleum, Ming Xiaoling, Ming walls, Nanjing Museum, Niushou Mountain and a night boat on the Qinhuai.', '中山陵、明孝陵、明城墙、南京博物院、牛首山与秦淮夜游。')
    },
    yangzhou: {
      vaca: B('Morning tea, Ge Garden rockeries and long canal-side evenings.', '早茶、个园假山与漫长的运河傍晚。'),
      tour: B('Morning tea, Slender West Lake, Daming Temple, Ge and He gardens, Dongguan old street.', '早茶、瘦西湖、大明寺、个园何园与东关老街。')
    },
    wuzhen: {
      biz: B('Conference facilities inside the scenic zones — Wuzhen Summit credentials.', '景区内就有会场，世界互联网大会级会展经验。'),
      vaca: B('Sleep in the West Zone, take the night boat, wake over quiet stone bridges.', '住西栅、坐夜游船，在安静石桥间醒来。'),
      tour: B('West Zone canals, old workshops, stone bridges and a quieter East Zone.', '西栅水巷与老作坊、石桥，再加安静的东栅。')
    },
    huangshan: {
      biz: B('Summit or base hotels with meeting rooms for incentive trips and team offsites.', '山顶或山脚带会议室的酒店，适合奖励旅游与团队静修。'),
      trip: B('Two days by high-speed rail, cable cars up, Hongcun added on the way back.', '高铁两天可达，索道上山，回程顺访宏村。'),
      vaca: B('Sunrise over the clouds, a hot spring at Tangkou and a slow rest day.', '云海日出、汤口温泉，再加一个慢休息日。'),
      tour: B('Granite peaks, Guest-Greeting Pine, cloud sea and an Hui village at the foot.', '花岗岩群峰、迎客松、云海，山脚还有徽派古村。')
    },
    hongcun: {
      trip: B('An easy half-to-full-day add-on from Huangshan North station.', '距黄山北站约一小时，半日到一日都好安排。'),
      vaca: B('Sleep in a converted old house; dusk by the Moon Pond with no agenda.', '住改造老宅，黄昏坐在月沼边什么都不安排。'),
      tour: B('Hongcun Moon Pond and South Lake, Chengkan bagua lanes and Tangmo water street with night fish lanterns.', '宏村月沼南湖、呈坎八卦巷与唐模水街，还有夜间鱼灯。')
    }
  };

  var cards = [];
  var chips = [];
  var summary = null;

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

  function apply() {
    var mode = currentMode();
    var regionBtn = document.querySelector('.filter.active[data-filter]');
    var region = regionBtn ? regionBtn.getAttribute('data-filter') : 'all';
    var top = TOP[mode] || [];
    var shown = 0;

    cards.forEach(function (card) {
      var city = card.getAttribute('data-city') || '';
      var fits = (FIT[city] || '').split(' ');
      var okMode = mode === 'all' || fits.indexOf(mode) >= 0;
      var okRegion = region === 'all' || card.getAttribute('data-region') === region;
      var show = okMode && okRegion;
      card.style.display = show ? '' : 'none';
      card.style.order = (show && mode !== 'all') ? (top.indexOf(city) < 0 ? 20 : top.indexOf(city)) : '';
      card.classList.toggle('mode-on', show && mode !== 'all');
      card.classList.toggle('mode-top', show && top.indexOf(city) >= 0);
      var why = card.querySelector('.mode-why');
      if (why && show && mode !== 'all') {
        var w = (WHY[city] || {})[mode];
        if (w) setBi(why, w.en, w.zh);
      }
      if (show) shown++;
    });

    if (mode === 'all') {
      setBi(summary, 'Pick a travel style to see the best-fit cities.', '选择玩法方向，查看最适合的城市。');
    } else {
      setBi(summary,
        shown + ' cities fit ' + MODES[mode].en + ' · top three marked as TOP PICK.',
        shown + ' 座城市适合' + MODES[mode].zh + ' · 前三名已标注为优先推荐。');
    }

    try {
      if (mode === 'all') localStorage.removeItem('jg-mode');
      else localStorage.setItem('jg-mode', mode);
    } catch (e) {}
  }

  function init() {
    cards = Array.prototype.slice.call(document.querySelectorAll('.dest-card'));
    chips = Array.prototype.slice.call(document.querySelectorAll('.mode-chip'));
    summary = document.getElementById('mode-summary');
    if (!cards.length || !chips.length) return;

    cards.forEach(function (card) {
      var m = (card.getAttribute('href') || '').match(/#([a-z]+)/);
      if (m) card.setAttribute('data-city', m[1]);
      var overlay = card.querySelector('.overlay');
      if (!overlay) return;
      var pick = document.createElement('span');
      pick.className = 'mode-pick';
      setBi(pick, 'TOP PICK', '优先推荐');
      var why = document.createElement('span');
      why.className = 'mode-why';
      overlay.appendChild(pick);
      overlay.appendChild(why);
    });

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        apply();
      });
    });

    // Province filters are wired in app.js; re-apply the style filter after them.
    document.addEventListener('click', function (e) {
      if (e.target && e.target.classList && e.target.classList.contains('filter')) apply();
    });
    // Language switch is wired in app.js; refresh generated bilingual labels after it.
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.addEventListener('click', function () { apply(); });
    });

    apply();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
