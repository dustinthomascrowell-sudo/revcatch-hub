/* ============================================================
   BUILD TIERS — "what do I actually get for $4,000?"
   A long-block photo on a $4k engine makes it look like you're
   getting less than you are. So where a complete drop-in build
   is offered, the card lets you switch between them and the
   PHOTO, PRICE and PARTS LIST all change together.

   COMPLETE_UPLIFT is an estimate pending the supplier sheet.
   Set TIERS_LIVE = false to hide the whole feature.
   ============================================================ */
var TIERS_LIVE = true;
var COMPLETE_UPLIFT = 1.35;
var SHORT_BLOCK_FACTOR = 0.70;   /* short blocks price at ~70 % of long block */

function completePrice(base) { return Math.round((base * COMPLETE_UPLIFT) / 50) * 50; }
function shortBlockPrice(base) { return Math.round((base * SHORT_BLOCK_FACTOR) / 50) * 50; }

/* A complete tier is offered only where we hold a correct photo of a
   complete engine with the SAME cylinder layout — never a V8 photo on
   a V6 listing. */
function completeImgKey(p, tabId) {
  if (!p || (tabId || '').indexOf('-engines') === -1) return null;
  var d = buildFor(p, tabId);
  if (d.key === 'complete') return null;          // already ships complete
  var k = p.imgKey || '';
  if (k === 'v8ohv' || k === 'v8gm' || k === 'v8mopar' || k === 'v8sohc' || k === 'v8dohc') return 'perfna';
  return null;                                     // no matching complete photo yet
}

function tierControlHTML(p, tabId, uid) {
  if (!TIERS_LIVE) return '';
  var t = tabId || '';
  /* Short block: engine tabs only, not perf crates, not units that already ship as complete (diesels). */
  var isEngineTab = t.indexOf('-engines') > -1 && t.indexOf('-perf') === -1;
  var d = buildFor(p, tabId);
  var showShort = isEngineTab && d.key === 'long';
  /* Complete drop-in: only when a matching complete photo exists. */
  var ck = completeImgKey(p, tabId);
  var showComplete = !!ck;
  if (!showShort && !showComplete) return '';

  /* Inject short-block tier colour once. */
  if (!document._sbStyle) {
    var s = document.createElement('style');
    s.textContent = '.tier.tier-short{background:rgba(245,158,11,.12);border-color:rgba(245,158,11,.35);color:#92400e}' +
      '.tier.tier-short.on{background:#d97706;border-color:#d97706;color:#fff}';
    document.head.appendChild(s);
    document._sbStyle = true;
  }

  var lp = p.price, sp = shortBlockPrice(p.price), cp = completePrice(p.price);
  var html = '<div class="tiers" data-uid="' + uid + '">';
  if (showShort) {
    html += '<button type="button" class="tier tier-short" onclick="pickTier(\'' + uid + '\',\'short\',event)">' +
      '<span class="tn">Short Block</span><span class="tp">$' + sp.toLocaleString() + '</span></button>';
  }
  html += '<button type="button" class="tier on" onclick="pickTier(\'' + uid + '\',\'long\',event)">' +
    '<span class="tn">Long Block</span><span class="tp">$' + lp.toLocaleString() + '</span></button>';
  if (showComplete) {
    html += '<button type="button" class="tier" onclick="pickTier(\'' + uid + '\',\'complete\',event)">' +
      '<span class="tn">Complete Drop-In</span><span class="tp">$' + cp.toLocaleString() + '</span></button>';
  }
  html += '</div>';
  return html;
}

function pickTier(uid, tier, e) {
  if (e) e.stopPropagation();
  var card = document.querySelector('[data-cardid="' + uid + '"]');
  if (!card) return;
  var base = parseInt(card.getAttribute('data-base'), 10);
  var tab = card.getAttribute('data-tab');
  var longImg = card.getAttribute('data-img-long');
  var compImg = card.getAttribute('data-img-complete');
  var isComplete = tier === 'complete';
  var isShort = tier === 'short';
  var price = isComplete ? completePrice(base) : isShort ? shortBlockPrice(base) : base;

  card.querySelectorAll('.tiers .tier').forEach(function (b) {
    var fn = b.getAttribute('onclick') || '';
    b.classList.toggle('on', fn.indexOf("'" + tier + "'") > -1);
  });

  var img = card.querySelector('.product-img');
  if (img && imgData[isComplete ? compImg : longImg]) {
    img.src = imgData[isComplete ? compImg : longImg];
  }
  var pe = card.querySelector('.product-price');
  if (pe) pe.textContent = '$' + price.toLocaleString();
  var fin = card.querySelector('.product-fin');
  if (fin) fin.outerHTML = monthlyHTML(price);

  var d = isComplete ? BUILDS.complete : isShort ? BUILDS.short : BUILDS.long;
  var badge = card.querySelector('.incl-badge');
  if (badge) badge.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>' + d.badge;
  var body = card.querySelector('.incl-body');
  if (body) {
    var wasOpen = body.classList.contains('open');
    body.innerHTML = inclListsHTML(d);
    body.classList.toggle('open', wasOpen);
  }
  var btn = card.querySelector('.btn-order');
  if (btn) btn.setAttribute('onclick', btn.getAttribute('onclick')
    .replace(/,\s*\d+\s*,/, ',' + price + ',')
    .replace(/'(long|complete|short)'\)/, "'" + d.key + "')"));
}

/* ---- Last-8 VIN -------------------------------------------------------
   Suppliers often ask for the last 8 because that is what is on their
   paperwork. It is NOT enough to decode an engine: the engine code lives
   at position 8, which the last 8 does not include. What it DOES carry is
   position 10 — the model year. So take the year, prefill the finder and
   let them pick make and model from there. */
var VIN_YEAR = {A:2010,B:2011,C:2012,D:2013,E:2014,F:2015,G:2016,H:2017,J:2018,
  K:2019,L:2020,M:2021,N:2022,P:2023,R:2024,S:2025,T:2026,V:2027,W:2028,X:2029,
  Y:2000,1:2001,2:2002,3:2003,4:2004,5:2005,6:2006,7:2007,8:2008,9:2009};

function partialVin(last8) {
  var y = VIN_YEAR[last8.charAt(0)];
  var err = document.getElementById('vin-error');
  if (!y) {
    showVinError('That does not look like the last 8 of a VIN. Check it and try again, or enter all 17.');
    return;
  }
  var alt = y >= 2010 ? y - 30 : null;   // the letter codes repeat every 30 years
  var sel = document.getElementById('fx-year');
  if (sel) {
    sel.value = String(y);
    sel.dispatchEvent(new Event('change'));
  }
  if (err) {
    err.className = 'vin-error-box vin-partial';
    err.innerHTML = '<b>Model year ' + y + '.</b> The last 8 digits carry the year but not the engine code — ' +
      'that one lives earlier in the VIN. We have set the year for you, so just pick your make and model above.' +
      (alt ? ' <span class="vin-alt">(If it is actually a ' + alt + ', change the year — VIN letters repeat every 30 years.)</span>' : '');
    err.style.display = '';
  }
  var f = document.getElementById('finder');
  if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
