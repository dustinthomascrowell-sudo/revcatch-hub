const products=Object.assign({},window.P1,window.P2,window.P3||{});
function renderGrid(tabId) {
  const grid = document.getElementById('grid-' + tabId);
  if (!grid || grid.children.length > 0) return;
  const items = products[tabId];
  const isFordTab = tabId.startsWith('ford-');
  items.forEach((p, idx) => {
    const save = Math.round(((p.msrp - p.price) / p.msrp) * 100);
    const uid = tabId + '-' + idx;
    const card = document.createElement('div');
    card.className = 'product-card' + (isFordTab ? ' ford' : '');
    const ck = completeImgKey(p, tabId);
    card.setAttribute('data-cardid', uid);
    card.setAttribute('data-base', p.price);
    card.setAttribute('data-tab', tabId);
    card.setAttribute('data-img-long', p.imgKey || '');
    if (ck) card.setAttribute('data-img-complete', ck);
    card.innerHTML =
      (p.imgKey ? '<div class="product-img-wrap"><img src="' + imgFor(p, idx) + '" class="' + imgCls(p, idx) + '" alt="' + p.name + '" loading="lazy" onerror="this.parentElement.style.display=\'none\'"></div>' : '') +
      '<div class="product-tag' + (isFordTab ? ' ford' : '') + '">' + p.tag + '</div>' +
      '<div class="product-name">' + p.name + '</div>' +
      '<div class="product-fits">' + p.fits + '</div>' +
      inclCardHTML(p, tabId, uid) +
      '<div class="product-specs">' + p.specs.map(s => '<span class="spec-pill">' + s + '</span>').join('') +
      '<span class="spec-pill">3yr/100K Warranty</span>' +
      '<span class="spec-pill">Free Drop-Ship</span></div>' +
      '<div class="ship-note">🚚 Ships in 2–4 business days</div>' +
      tierControlHTML(p, tabId, uid) +
      '<div class="product-bottom">' +
        '<div class="product-price-block">' +
          '<div class="product-price">$' + p.price.toLocaleString() + '</div>' +
          '<div class="product-strike">Comp: $' + p.msrp.toLocaleString() + '</div>' +
          '<div class="product-save">You save ~$' + (p.msrp - p.price).toLocaleString() + ' (' + save + '% off)</div>' +
          monthlyHTML(p.price) +
        '</div>' +
        '<button class="btn-order' + (isFordTab ? ' ford' : '') + '" onclick="openModal(\'' + p.name.replace(/'/g,"\\'") + ' — ' + p.fits.substring(0,50).replace(/'/g,"\\'") + '\',' + p.price + ',\'' + tabId + '\',\'' + buildFor(p, tabId).key + '\')">Order Now</button>' +
      '</div>';
    grid.appendChild(card);
  });
}

renderGrid('dcjr-engines');

function switchTab(tabId, btn, brand) {
  document.querySelectorAll('.tab').forEach(t => { t.classList.remove('active'); t.classList.remove('active-ford'); });
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add(brand === 'ford' ? 'active-ford' : 'active');
  document.getElementById(tabId).classList.add('active');
  renderGrid(tabId);
}

let currentProduct = '', currentPrice = 0;

function openModal(product, price, tabId, buildKey) {
  currentProduct = product; currentPrice = price;
  document.getElementById('modal-product-name').textContent = product;
  document.getElementById('modal-price').textContent = '$' + price.toLocaleString();
  const mi = document.getElementById('modal-includes');
  if (mi) {
    const d = (buildKey && BUILDS[buildKey]) || buildFor(null, tabId);
    mi.innerHTML = '<div class="incl-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>' + d.badge + '</div>' +
      '<p class="incl-sub">' + d.sub + '</p>' + inclListsHTML(d);
  }
  const mm = document.getElementById('modal-monthly');
  if (mm) mm.innerHTML = monthlyHTML(price);
  document.getElementById('modal-form-state').style.display = '';
  document.getElementById('modal-success').style.display = 'none';
  ['f-name','f-phone','f-email','f-address','f-vehicle'].forEach(id => { document.getElementById(id).value = ''; });
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) { if (e.target === document.getElementById('modal')) closeModalBtn(); }
function closeModalBtn() { document.getElementById('modal').classList.remove('open'); document.body.style.overflow = ''; }

function submitOrder() {
  const name = document.getElementById('f-name').value.trim();
  const phone = document.getElementById('f-phone').value.trim();
  const email = document.getElementById('f-email').value.trim();
  const address = document.getElementById('f-address').value.trim();
  const req = [['f-name',name],['f-phone',phone],['f-email',email],['f-address',address]];
  let bad = false;
  req.forEach(function(p){
    const el = document.getElementById(p[0]);
    if (!p[1]) { el.style.borderColor = '#e01b24'; bad = true; }
    else { el.style.borderColor = ''; }
  });
  let warn = document.getElementById('f-warn');
  if (bad) {
    if (!warn) {
      warn = document.createElement('p');
      warn.id = 'f-warn';
      warn.style.cssText = 'color:#ff8f95;font-size:13px;text-align:center;margin-top:12px;';
      document.querySelector('#modal-form-state .btn-submit').insertAdjacentElement('afterend', warn);
    }
    warn.textContent = 'Please fill in all required fields.';
    return;
  }
  if (warn) warn.remove();
  const vehicle = document.getElementById('f-vehicle').value.trim();
  const orderNum = 'APR-' + Date.now().toString().slice(-6);

  /* This page has no server, so it cannot transmit the order. Rather than
     showing a "we'll call you" screen for a message that was never sent,
     it hands the customer the finished text to send themselves. When this
     moves onto hosting that can run server-side code, post this same
     string and keep the rest of the screen as-is. */
  const lines = [
    'ORDER REQUEST ' + orderNum,
    'Advanced Powertrain Resources',
    '',
    'Unit:     ' + currentProduct,
    'Price:    $' + Number(currentPrice).toLocaleString() + ' (free freight, lower 48)',
    '',
    'Name:     ' + name,
    'Phone:    ' + phone,
    'Email:    ' + email,
    'Ship to:  ' + address
  ];
  if (vehicle) lines.push('Vehicle:  ' + vehicle);
  const ta = document.getElementById('order-text');
  if (ta) ta.value = lines.join('\n');

  document.getElementById('modal-form-state').style.display = 'none';
  document.getElementById('modal-success').style.display = 'block';

  const btn = document.getElementById('order-copy');
  if (btn && !btn.dataset.wired) {
    btn.dataset.wired = '1';
    btn.addEventListener('click', function () {
      const t = document.getElementById('order-text');
      const flag = document.getElementById('order-copied');
      function done() { if (flag) { flag.hidden = false; setTimeout(function(){ flag.hidden = true; }, 2200); } }
      try {
        navigator.clipboard.writeText(t.value).then(done, function(){ t.select(); done(); });
      } catch (e) { t.select(); done(); }
    });
  }
}

function scrollToProducts() { document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' }); }
function filterByBrand(group) {
  const tabs = document.querySelectorAll('.tab');
  if (group === 'cdjr') { switchTab('dcjr-engines', tabs[0]); }
  else if (group === 'ford') { switchTab('ford-engines', tabs[2], 'ford'); }
  else if (group === 'gmc') { switchTab('gmc-engines', tabs[4]); }
  document.getElementById('catalog').scrollIntoView({behavior:'smooth'});
}

/* Shared card renderer so VIN results, search results and the catalog
   all show the same card. `badge` is the coloured strip across the top. */
function unitCardHTML(p, kind, uid, badge, badgeCls) {
  const save = Math.round(((p.msrp - p.price) / p.msrp) * 100);
  const f = !!p.ford;
  return (badge ? '<div class="vin-badge' + (badgeCls ? ' ' + badgeCls : (f ? ' ford' : '')) + '">' + badge + '</div>' : '') +
    (p.imgKey ? '<div class="product-img-wrap"><img src="' + imgFor(p, uid) + '" class="' + imgCls(p, uid) + '" alt="' + p.name + '" loading="lazy"></div>' : '') +
    '<div class="product-tag' + (f ? ' ford' : '') + '">' + p.tag + '</div>' +
    '<div class="product-name">' + p.name + '</div>' +
    '<div class="product-fits">' + p.fits + '</div>' +
    inclCardHTML(p, kind, 'u-' + kind + '-' + uid) +
    '<div class="product-specs">' + p.specs.map(s => '<span class="spec-pill">' + s + '</span>').join('') +
    '<span class="spec-pill">3yr/100K Warranty</span><span class="spec-pill">Free Drop-Ship</span></div>' +
    '<div class="ship-note">🚚 Ships in 2–4 business days</div>' +
    '<div class="product-bottom"><div class="product-price-block">' +
    '<div class="product-price">$' + p.price.toLocaleString() + '</div>' +
    '<div class="product-strike">Comp: $' + p.msrp.toLocaleString() + '</div>' +
    '<div class="product-save">You save ~$' + (p.msrp - p.price).toLocaleString() + ' (' + save + '% off)</div>' +
    monthlyHTML(p.price) +
    '</div><button class="btn-order' + (f ? ' ford' : '') + '" onclick="openModal(\'' + p.name.replace(/'/g, "\\'") + ' — ' + p.fits.substring(0, 50).replace(/'/g, "\\'") + '\',' + p.price + ',\'' + kind + '\',\'' + buildFor(p, kind).key + '\')">Order Now</button></div>';
}

function decodeVin() {
  const vin = document.getElementById('vin-input').value.trim().toUpperCase();
  if (vin.length === 8) { partialVin(vin); return; }

  document.getElementById('vin-output').style.display = 'none';
  document.getElementById('vin-error').style.display = 'none';

  const d = decodeVinLocal(vin);
  if (!d.ok) { showVinError(d.reason); return; }
  if (!d.known) {
    showVinError('We could not place that VIN. Double-check it against the door-jamb sticker — ' +
      'or call or text us the number and we will look it up by hand.');
    return;
  }
  if (!d.grp) {
    showVinError('That is a ' + (d.year ? d.year + ' ' : '') + d.make +
      '. We stock Dodge, Chrysler, Jeep, Ram, Ford, Lincoln, Mercury, Chevrolet and GMC. ' +
      'Call or text us anyway — we can often source outside the catalog.');
    return;
  }

  const label = (d.year ? d.year + ' ' : '') + d.make;
  const eng = d.engine;

  const chips = [];
  if (d.year) chips.push('Model year ' + d.year);
  chips.push('Engine code ' + d.code);
  if (eng) chips.push(eng.disp.toFixed(1) + 'L');
  if (d.checkFailed) chips.push('Check digit does not match');

  document.getElementById('vin-vehicle-card').innerHTML =
    '<div class="vin-vehicle-year">' + (d.year || '') + '</div>' +
    '<div class="vin-vehicle-name">' + d.make.toUpperCase() + (eng ? ' · ' + eng.name : '') + '</div>' +
    '<div class="vin-vehicle-specs">' + chips.map(c => '<span class="vin-spec-chip">' + c + '</span>').join('') + '</div>';
  document.getElementById('vin-output').style.display = '';

  const grid = document.getElementById('vin-matches-grid');
  grid.innerHTML = '';
  const host = grid.parentElement;
  [...host.querySelectorAll('.vin-scopenote,.vin-checkwarn,.vin-section,.vin-section-grid,.vin-nostock')].forEach(n => n.remove());

  if (d.checkFailed) {
    const w = document.createElement('div');
    w.className = 'vin-checkwarn';
    w.textContent = 'Heads up: the check digit on that VIN does not add up, which usually means a character ' +
      'got mistyped. Everything below may be for the wrong vehicle. Worth re-reading it off the sticker.';
    host.insertBefore(w, grid);
  }

  /* ---- engines: exact, from the VIN's own engine code ---------------- */
  const engHits = eng ? enginesMatching(d.grp, d.year, eng.disp) : [];

  if (eng) {
    setVinMsg('✓ ' + d.year + ' ' + d.make.toUpperCase() + ' · ' + eng.name, 'matched');
    const note = document.createElement('div');
    note.className = 'vin-scopenote';
    note.innerHTML = 'Engine read straight from <b>position 8 of your VIN</b>, so the engine below is the ' +
      'one in your truck. The transmission and differential are <b>not encoded in a VIN</b> by any ' +
      'manufacturer — those are listed separately further down, and we will confirm yours off the tag ' +
      'on the unit when you call.';
    host.insertBefore(note, grid);
  } else {
    setVinMsg('✓ ' + label + ' · engine code ' + d.code, 'matched');
    const note = document.createElement('div');
    note.className = 'vin-scopenote';
    note.innerHTML = 'We read the make and year exactly, but <b>engine code "' + d.code + '" is not in our ' +
      'table for ' + d.make + ' ' + d.year + '</b> — so rather than guess, everything we carry for your ' +
      'year is below. Text us the VIN and we will pin the engine down and add the code so the next person ' +
      'gets it instantly.';
    host.insertBefore(note, grid);
  }

  function section(title, sub, items, badge, badgeCls) {
    if (!items.length) return;
    const h = document.createElement('div');
    h.className = 'vin-section';
    h.innerHTML = '<h3>' + title + '</h3>' + (sub ? '<p>' + sub + '</p>' : '');
    host.insertBefore(h, grid);
    const g = document.createElement('div');
    g.className = 'product-grid vin-section-grid';
    items.forEach(function (m, i) {
      const card = document.createElement('div');
      card.className = 'product-card vin-match' + (m.p.ford ? ' ford' : '') + (badgeCls === 'exact' ? ' exact' : '');
      card.innerHTML = unitCardHTML(m.p, m.kind, i, badge, badgeCls);
      g.appendChild(card);
    });
    host.insertBefore(g, grid);
  }

  if (eng && engHits.length) {
    section('Your engine', 'Matched to engine code ' + d.code + ' on your VIN.',
      engHits.map(p => ({ p: p, kind: d.grp + '-engines' })),
      '✓ EXACT MATCH · ' + eng.name, 'exact');
  } else if (eng) {
    const n = document.createElement('div');
    n.className = 'vin-nostock';
    n.innerHTML = '<b>We do not stock a ' + eng.name + ' yet.</b> That is the engine in your vehicle — ' +
      'we read it off your VIN — we just do not have a remanufactured one on the shelf for it. ' +
      'Call or text us: this is exactly the kind of unit we add to the catalog on request.';
    host.insertBefore(n, grid);
  }

  const others = otherUnitsFor(d.grp, d.year);
  const byCat = { trans: [], diff: [], perf: [] };
  others.forEach(m => byCat[m.cat].push(m));
  section('Transmissions that fit your year',
    'Not encoded in any VIN — confirm yours off the tag on the case, or call us with the VIN.',
    byCat.trans, 'FITS ' + d.year + ' ' + d.make.toUpperCase(), 'maybe');
  section('Differentials and axles',
    'Also not in the VIN. We will confirm your ratio and axle code before anything ships.',
    byCat.diff, 'FITS ' + d.year + ' ' + d.make.toUpperCase(), 'maybe');
  section('Performance crate engines',
    'Swap units — not year-limited.',
    byCat.perf, 'SWAP UNIT', 'maybe');

  setTimeout(function () {
    const out = document.getElementById('vin-output');
    if (out && out.style.display !== 'none') out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 60);
}

function setVinMsg(msg, cls) {
  const el = document.getElementById('vin-match-msg');
  el.textContent = msg; el.className = 'vin-match-msg ' + cls;
  setTimeout(function(){
    const out = document.getElementById('vin-output');
    if (out && out.style.display !== 'none') out.scrollIntoView({behavior:'smooth', block:'start'});
  }, 80);
}
function showVinError(msg) {
  const el = document.getElementById('vin-error');
  el.className = 'vin-error-box';
  el.textContent = msg; el.style.display = '';
  document.getElementById('vin-output').style.display = 'none';
  document.getElementById('vin-btn').disabled = false;
  document.getElementById('vin-btn').textContent = 'Look Up VIN';
}

const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
reveals.forEach(r => observer.observe(r));