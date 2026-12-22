/* ============================================================
   BUILD TYPES — what is actually in the crate.
   Component lists follow standard industry definitions:
     short block  = block, crank, rods, pistons (no heads)
     long block   = short block + heads assembled, oil pump, gaskets
     complete     = drop-in; runs once you add fluids
   Every SKU resolves to exactly one of these, and the product
   image is chosen to MATCH the build so the picture can never
   contradict the badge.
   ============================================================ */

var BUILDS = {
  short: {
    key: 'short',
    badge: 'SHORT BLOCK',
    tone: 'warn',
    sub: 'Bare rotating assembly. You supply and install the cylinder heads.',
    yes: [
      'Engine block, align-honed and decked',
      'Crankshaft, reground and balanced',
      'Connecting rods with new bearings',
      'New pistons and rings',
      'Camshaft and lifters (cam-in-block engines)',
      'Freeze plugs and gallery plugs'
    ],
    no: [
      'Cylinder heads — not included',
      'Oil pump',
      'Gasket set',
      'Timing set and covers',
      'Intake and exhaust manifolds',
      'All accessories and fuel system'
    ]
  },
  long: {
    key: 'long',
    badge: 'COMPLETE LONG BLOCK',
    tone: 'ok',
    sub: 'Heads are on it, fully assembled. Bolt your accessories over and run it.',
    yes: [
      'Cylinder heads — assembled with valves, springs and retainers',
      'Block, crankshaft, connecting rods, pistons and bearings',
      'Camshaft and complete timing set',
      'Oil pump and pickup',
      'Front and rear covers',
      'Complete gasket and seal set'
    ],
    no: [
      'Intake and exhaust manifolds',
      'Fuel system and injectors',
      'Turbocharger',
      'Alternator, A/C compressor, power steering pump',
      'Flywheel or flexplate',
      'Sensors and wiring harness'
    ]
  },
  complete: {
    key: 'complete',
    badge: 'COMPLETE DROP-IN ENGINE',
    tone: 'ok',
    sub: 'Fully dressed. Set it in, hook it up, add fluids and go.',
    yes: [
      'Everything in the long block, fully assembled',
      'Intake manifold and throttle body fitted',
      'Fuel system and injectors installed',
      'Turbocharger mounted (on turbo applications)',
      'Alternator, water pump and accessory drive',
      'Oil pan, valve covers and front cover'
    ],
    no: [
      'Engine oil and coolant',
      'Exhaust manifolds or headers downstream of the turbo',
      'Flywheel or flexplate',
      'Engine control module and harness',
      'Starter and A/C compressor on some applications'
    ]
  },
  trans: {
    key: 'trans',
    badge: 'COMPLETE REMANUFACTURED UNIT',
    tone: 'ok',
    sub: 'Fully assembled transmission, dyno-tested before it ships.',
    yes: [
      'Complete transmission assembly, remanufactured to OEM spec',
      'All new frictions, steels, bands and seals',
      'Remanufactured valve body',
      'New solenoids and pressure switches',
      'Updated to latest OEM revision level',
      'Dyno-tested before shipment'
    ],
    no: [
      'Torque converter — sold separately, ask when you order',
      'Transmission cooler and lines',
      'External wiring harness',
      'Transmission fluid',
      'Shift linkage and mounts'
    ]
  },
  diff: {
    key: 'diff',
    badge: 'COMPLETE AXLE ASSEMBLY',
    tone: 'ok',
    sub: 'Assembled carrier, set up and backlash-checked before it ships.',
    yes: [
      'Housing with ring and pinion installed and shimmed',
      'New carrier and pinion bearings',
      'New pinion seal and crush sleeve',
      'Differential case — open, limited-slip or locker as ordered',
      'Backlash and pattern set on the bench',
      'Gear ratio stamped and tagged'
    ],
    no: [
      'Axle shafts',
      'Brake components and hardware',
      'Cover gasket and gear oil',
      'ABS tone ring and sensors',
      'Driveshaft and U-joints'
    ]
  },
  perf: {
    key: 'perf',
    badge: 'COMPLETE CRATE ENGINE',
    tone: 'hot',
    sub: 'Built, dressed and dyno-tested. Swap-ready, induction fitted.',
    yes: [
      'Fully assembled engine, blueprinted and balanced',
      'Forged or upgraded rotating assembly where specified',
      'Performance camshaft and valvetrain',
      'Intake manifold or supercharger fitted',
      'Front accessory drive and damper',
      'Dyno sheet supplied with the engine'
    ],
    no: [
      'Engine control module and calibration',
      'Wiring harness',
      'Headers and exhaust',
      'Transmission and flexplate',
      'Fuel pump and lines',
      'Engine oil and coolant'
    ]
  }
};

/* Resolve a SKU to its build. An explicit p.build always wins; otherwise
   diesels ship complete and every other engine is a long block — which is
   how this catalog is sourced today. */
function buildFor(p, tabId) {
  if (p && p.build && BUILDS[p.build]) return BUILDS[p.build];
  var t = tabId || '';
  if (t.indexOf('-trans') > -1) return BUILDS.trans;
  if (t.indexOf('-diff') > -1) return BUILDS.diff;
  if (t.indexOf('-perf') > -1) return BUILDS.perf;
  var hay = p ? (p.name + ' ' + p.fits + ' ' + (p.specs || []).join(' ')) : '';
  if (/cummins|power ?stroke|duramax|ecodiesel|diesel/i.test(hay)) return BUILDS.complete;
  return BUILDS.long;
}

/* Back-compat for any caller that still passes only a tab id. */
function inclFor(tabId) { return buildFor(null, tabId); }

function inclCardHTML(p, tabId, uid) {
  var d = buildFor(p, tabId);
  return '<div class="incl incl-' + d.tone + '">' +
    '<div class="incl-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>' + d.badge + '</div>' +
    '<button class="incl-toggle" type="button" onclick="toggleIncl(\'' + uid + '\',event)">What\'s included<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>' +
    '<div class="incl-body" id="incl-' + uid + '">' + inclListsHTML(d) + '</div>' +
  '</div>';
}

function inclListsHTML(d) {
  return '<p class="incl-sub">' + d.sub + '</p><div class="incl-cols">' +
    '<div class="incl-col yes"><span class="incl-h">Included</span><ul>' +
      d.yes.map(function (s) { return '<li>' + s + '</li>'; }).join('') +
    '</ul></div>' +
    '<div class="incl-col no"><span class="incl-h">Not included</span><ul>' +
      d.no.map(function (s) { return '<li>' + s + '</li>'; }).join('') +
    '</ul></div>' +
  '</div>';
}

function toggleIncl(uid, e) {
  if (e) { e.stopPropagation(); }
  var el = document.getElementById('incl-' + uid);
  if (!el) return;
  var open = el.classList.toggle('open');
  var btn = el.previousElementSibling;
  if (btn) btn.classList.toggle('open', open);
}

/* ---- Image variation -------------------------------------------------
   One base photo repeated across 28 engines reads as a stock-photo
   catalog. Where variants exist (v8ohv_a/_b/...), spread them across the
   SKUs that share a base key so consecutive cards show different angles. */
function imgFor(p, idx) {
  var base = p && p.imgKey;
  if (!base || typeof imgData === 'undefined') return '';
  var variants = [];
  for (var i = 0; i < 6; i++) {
    var k = base + '_' + 'abcdef'[i];
    if (imgData[k]) variants.push(imgData[k]);
  }
  if (!variants.length) return imgData[base] || '';
  return variants[(idx || 0) % variants.length];
}

/* How many distinct photos exist for this SKU's base key. */
function imgVariantCount(p) {
  var base = p && p.imgKey;
  if (!base || typeof imgData === 'undefined') return 0;
  var n = 0;
  for (var i = 0; i < 6; i++) { if (imgData[base + '_' + 'abcdef'[i]]) n++; }
  return n || (imgData[base] ? 1 : 0);
}

/* Even with two or three real angles, a key used on 40 SKUs still
   repeats. Once the variants are exhausted we give the repeats a different
   crop of the same photo, so no two cards in a row read as the same
   picture. Crop only -- never a mirror: some of these blocks carry cast
   lettering on the valve covers and a flipped photo prints it backwards. */
function imgCls(p, idx) {
  var n = imgVariantCount(p);
  if (n < 1) return 'product-img';
  var phase = Math.floor((idx || 0) / n) % 4;
  return 'product-img' + (phase ? ' iv' + phase : '');
}

/* ---- Financing estimate ---------------------------------------------- */
/* Flip FINANCING_LIVE to false to hide every monthly-payment figure
   site-wide until a lender account is actually active. */
var FINANCING_LIVE = true;
var FIN_APR = 0.1499;
var FIN_MONTHS = 36;

function monthlyPayment(price) {
  var r = FIN_APR / 12;
  return Math.round((price * r) / (1 - Math.pow(1 + r, -FIN_MONTHS)));
}

function monthlyHTML(price) {
  if (!FINANCING_LIVE) return '';
  return '<div class="product-fin">or <b>$' + monthlyPayment(price).toLocaleString() +
    '/mo</b> <span>est. &middot; ' + FIN_MONTHS + ' mo</span> <a href="financing.html">Financing</a></div>';
}

/* ---- Cylinder layout label ------------------------------------------- */
/* An inline-4 is an I4, not a "V4". NHTSA gives a config string when it
   knows one; fall back to cylinder count. */
function cylLabel(cyl, config) {
  var n = parseInt(cyl, 10);
  if (!n) return '';
  var c = (config || '').toLowerCase();
  if (c.indexOf('in-line') > -1 || c.indexOf('inline') > -1 || c.indexOf('straight') > -1) return 'I' + n;
  if (c.indexOf('v-shaped') > -1 || c.indexOf('v-type') > -1) return 'V' + n;
  if (c.indexOf('flat') > -1 || c.indexOf('boxer') > -1) return 'H' + n;
  if (n <= 5) return 'I' + n;
  return 'V' + n;
}
