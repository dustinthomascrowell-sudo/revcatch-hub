/* ===================================================================
   Part number / unit search.

   Searches everything printed on a unit: its name, its tag, its spec
   pills, its fitment line, and its part number. Part numbers come from
   the supplier sheet and are not loaded yet, so the `pn` field is
   empty on every SKU today and nothing will match on one. The search
   is wired for them: the moment a pn lands on a product it becomes
   searchable with no other change. Everything else -- 4L60E, 68RFE,
   LM7, Dana 44, 5.7 HEMI -- matches now, because that is what is
   actually in the catalog.
   =================================================================== */

function allUnits() {
  var out = [];
  if (typeof products === 'undefined') return out;
  Object.keys(products).forEach(function (tab) {
    products[tab].forEach(function (p) { out.push({ p: p, kind: tab }); });
  });
  return out;
}

/* Normalise so "4L60-E", "4l60e" and "4L60 E" all find the 4L60E. */
function sq(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9.]/g, ''); }

function searchUnits(q) {
  var raw = String(q || '').trim();
  if (raw.length < 2) return null;
  var nq = sq(raw);
  var words = raw.toUpperCase().split(/\s+/).filter(function (w) { return w.length > 1; });

  return allUnits().map(function (u) {
    var p = u.p;
    var hay = [p.pn || '', p.name, p.tag, p.fits].concat(p.specs || []).join(' ');
    var nhay = sq(hay);
    var score = 0;
    /* A part number is an exact-identity match, so it outranks everything. */
    if (p.pn && sq(p.pn) === nq) score += 1000;
    if (nhay.indexOf(nq) > -1) score += 100;
    words.forEach(function (w) { if (nhay.indexOf(sq(w)) > -1) score += 10; });
    return { u: u, score: score };
  }).filter(function (r) { return r.score > 0; })
    .sort(function (a, b) { return b.score - a.score; })
    .map(function (r) { return r.u; });
}

function runPartSearch() {
  var q = document.getElementById('pn-input').value;
  var out = document.getElementById('pn-out');
  var grid = document.getElementById('pn-grid');
  if (!out || !grid) return;
  grid.innerHTML = '';

  var hits = searchUnits(q);
  if (hits === null) {
    out.hidden = true;
    return;
  }
  out.hidden = false;

  if (!hits.length) {
    out.className = 'pn-out miss';
    out.innerHTML = '<b>Not in the catalog</b>' +
      '<p>Nothing we stock matches “' + q.trim().replace(/[<>&]/g, '') + '”. That does not mean we ' +
      'cannot get it — we add units on request all the time. Call or text us the number and we will ' +
      'tell you straight away whether we can source it and what it costs.</p>';
    return;
  }

  out.className = 'pn-out hit';
  out.innerHTML = '<b>✓ ' + hits.length + ' in the catalog</b>' +
    '<p>Everything below is a unit we stock and can drop-ship.</p>';
  hits.slice(0, 50).forEach(function (m, i) {
    var card = document.createElement('div');
    card.className = 'product-card vin-match exact' + (m.p.ford ? ' ford' : '');
    card.innerHTML = unitCardHTML(m.p, m.kind, i, '✓ IN THE CATALOG', 'exact');
    grid.appendChild(card);
  });
  if (hits.length > 24) {
    var more = document.createElement('p');
    more.className = 'pn-more';
    more.textContent = 'Showing the 50 closest of ' + hits.length + '. Narrow the search to see the rest.';
    grid.appendChild(more);
  }
}

function clearPartSearch() {
  var i = document.getElementById('pn-input');
  if (i) i.value = '';
  var o = document.getElementById('pn-out');
  if (o) o.hidden = true;
  var g = document.getElementById('pn-grid');
  if (g) g.innerHTML = '';
}
