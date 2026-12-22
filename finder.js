/* Year / Make / Model parts finder. Reads window.FITMENT (built from the
   live catalog) so the dropdowns can never offer something we don't stock. */
(function () {
  var F = window.FITMENT;
  if (!F) return;

  var elY = document.getElementById('fx-year');
  var elMk = document.getElementById('fx-make');
  var elMd = document.getElementById('fx-model');
  var elGo = document.getElementById('fx-go');
  var elOut = document.getElementById('fx-out');
  if (!elY || !elMk || !elMd || !elGo) return;

  function opt(el, label, value, disabled) {
    var o = document.createElement('option');
    o.textContent = label;
    o.value = value === undefined ? '' : value;
    if (disabled) o.disabled = true;
    el.appendChild(o);
  }

  function reset(el, placeholder) {
    el.innerHTML = '';
    opt(el, placeholder, '');
    el.disabled = true;
  }

  /* Year: newest first — people are usually looking up a recent truck. */
  reset(elY, 'Year');
  elY.disabled = false;
  for (var y = F.years[1]; y >= F.years[0]; y--) opt(elY, String(y), String(y));
  reset(elMk, 'Make');
  reset(elMd, 'Model');

  function makesForYear(year) {
    var out = [];
    Object.keys(F.makes).sort().forEach(function (mk) {
      var any = Object.keys(F.makes[mk]).some(function (md) {
        var e = F.makes[mk][md];
        return year >= e.y0 && year <= e.y1;
      });
      if (any) out.push(mk);
    });
    return out;
  }

  function modelsFor(year, mk) {
    var ms = F.makes[mk] || {};
    return Object.keys(ms).filter(function (md) {
      var e = ms[md];
      return year >= e.y0 && year <= e.y1;
    }).sort();
  }

  elY.addEventListener('change', function () {
    reset(elMk, 'Make'); reset(elMd, 'Model'); elGo.disabled = true;
    if (!elY.value) return;
    var mks = makesForYear(+elY.value);
    elMk.disabled = false;
    if (!mks.length) { reset(elMk, 'No makes for that year'); return; }
    mks.forEach(function (mk) { opt(elMk, mk, mk); });
  });

  elMk.addEventListener('change', function () {
    reset(elMd, 'Model'); elGo.disabled = true;
    if (!elMk.value) return;
    var mds = modelsFor(+elY.value, elMk.value);
    elMd.disabled = false;
    mds.forEach(function (md) { opt(elMd, md, md); });
  });

  elMd.addEventListener('change', function () {
    elGo.disabled = !elMd.value;
  });

  elGo.addEventListener('click', function () {
    var year = +elY.value, mk = elMk.value, md = elMd.value;
    if (!year || !mk || !md) return;
    var e = (F.makes[mk] || {})[md];
    if (!e) return;

    var seen = {}, hits = [];
    e.refs.forEach(function (r) {
      var list = products[r.t];
      if (!list || !list[r.i]) return;
      var key = r.t + ':' + r.i;
      if (seen[key]) return;
      seen[key] = 1;
      hits.push({ p: list[r.i], tab: r.t });
    });

    /* Engines first, then transmissions — matches how people shop. */
    hits.sort(function (a, b) {
      var ae = a.tab.indexOf('-trans') > -1 ? 1 : 0;
      var be = b.tab.indexOf('-trans') > -1 ? 1 : 0;
      return ae - be || a.p.price - b.p.price;
    });

    renderFinderResults(hits, year, mk, md);
  });

  function renderFinderResults(hits, year, mk, md) {
    var veh = year + ' ' + mk + ' ' + md;
    if (!hits.length) {
      elOut.innerHTML = '<div class="fx-msg no-match">We don\'t show a stock unit for the ' + veh +
        ' — call or text us and we\'ll source it.</div>';
      elOut.style.display = '';
      elOut.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    var nEng = hits.filter(function (h) { return h.tab.indexOf('-trans') === -1; }).length;
    var nTr = hits.length - nEng;
    var parts = [];
    if (nEng) parts.push(nEng + ' engine' + (nEng > 1 ? 's' : ''));
    if (nTr) parts.push(nTr + ' transmission' + (nTr > 1 ? 's' : ''));

    var html = '<div class="fx-msg matched">&#10003; ' + parts.join(' and ') +
      ' available for your <b>' + veh + '</b></div><div class="product-grid">';

    hits.forEach(function (h, i) {
      var p = h.p, isFord = h.tab.indexOf('ford') === 0;
      var save = Math.round(((p.msrp - p.price) / p.msrp) * 100);
      html += '<div class="product-card' + (isFord ? ' ford' : '') + '">' +
        '<div class="vin-badge' + (isFord ? ' ford' : '') + '">&#10003; Fits Your ' + veh + '</div>' +
        (p.imgKey ? '<div class="product-img-wrap"><img src="' + imgFor(p, i) + '" class="' + imgCls(p, i) + '" alt="' + p.name + '" loading="lazy"></div>' : '') +
        '<div class="product-tag' + (isFord ? ' ford' : '') + '">' + p.tag + '</div>' +
        '<div class="product-name">' + p.name + '</div>' +
        '<div class="product-fits">' + p.fits + '</div>' +
        inclCardHTML(p, h.tab, 'fx-' + i) +
        '<div class="product-specs">' + p.specs.map(function (s) { return '<span class="spec-pill">' + s + '</span>'; }).join('') +
        '<span class="spec-pill">3yr/100K Warranty</span><span class="spec-pill">Free Drop-Ship</span></div>' +
        '<div class="ship-note">&#128666; Ships in 2&ndash;4 business days</div>' +
        '<div class="product-bottom"><div class="product-price-block">' +
        '<div class="product-price">$' + p.price.toLocaleString() + '</div>' +
        '<div class="product-strike">Comp: $' + p.msrp.toLocaleString() + '</div>' +
        '<div class="product-save">You save ~$' + (p.msrp - p.price).toLocaleString() + ' (' + save + '% off)</div>' +
        monthlyHTML(p.price) +
        '</div><button class="btn-order' + (isFord ? ' ford' : '') + '" onclick="openModal(\'' +
        p.name.replace(/'/g, "\\'") + ' — ' + p.fits.substring(0, 50).replace(/'/g, "\\'") + '\',' +
        p.price + ',\'' + h.tab + '\',\'' + buildFor(p, h.tab).key + '\')">Order Now</button></div></div>';
    });

    html += '</div>';
    elOut.innerHTML = html;
    elOut.style.display = '';
    elOut.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
})();
