/* Calculators for cores.html, install.html and accounts.html.
   Everything here runs in the visitor's browser. Nothing is transmitted. */

/* ---- Core return deadline -------------------------------------------
   CORE_DAYS is the single source of truth for the return window and it
   is also written into the copy on cores.html. If Derek's supplier runs
   a different window, change this number and the one sentence in the
   callout at the top of cores.html. 30 days is the industry norm and is
   PENDING CONFIRMATION against the supplier agreement. */
var CORE_DAYS = 30;

function money(n) {
  return '$' + Math.round(n).toLocaleString();
}
function el(id) { return document.getElementById(id); }

function coreCalc() {
  var d = el('core-date'), a = el('core-amt'), out = el('core-out');
  if (!d || !out) return;
  function run() {
    if (!d.value) { out.hidden = true; return; }
    var start = new Date(d.value + 'T12:00:00');
    if (isNaN(start)) { out.hidden = true; return; }
    var due = new Date(start.getTime() + CORE_DAYS * 86400000);
    var today = new Date(); today.setHours(12, 0, 0, 0);
    var left = Math.round((due - today) / 86400000);
    var amt = parseFloat(a && a.value) || 0;
    var fmt = due.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    var tone, head, note;
    if (left > 7) {
      tone = 'ok'; head = 'Return by ' + fmt;
      note = left + ' days left. Plenty of time — but the crate is easiest to deal with before it gets buried in the shop.';
    } else if (left >= 0) {
      tone = 'warn'; head = 'Return by ' + fmt;
      note = (left === 0 ? 'That is today.' : left + ' day' + (left === 1 ? '' : 's') + ' left.') +
             ' Schedule the pickup now, or call us at (469) 436-5112 and we will extend the window.';
    } else {
      tone = 'warn'; head = 'The window closed on ' + fmt;
      note = 'That was ' + Math.abs(left) + ' days ago. Call us at (469) 436-5112 before you do anything else — we have never refused an extension, but we do need to hear from you.';
    }
    out.className = 'calc-out ' + tone;
    out.innerHTML = '<b>' + head + '</b>' +
      (amt > 0 ? '<div class="calc-big">' + money(amt) + ' back to you</div>' +
                 '<p>Credited within 5 business days of the core reaching us.</p>' : '') +
      '<p>' + note + '</p>';
    out.hidden = false;
  }
  d.addEventListener('change', run); d.addEventListener('input', run);
  if (a) a.addEventListener('input', run);
}

/* ---- All-in cost estimate --------------------------------------------
   Labor figures are typical R&R ranges by job class, NOT published book
   time for a specific year and model, and the page says so plainly next
   to the result. Misc covers fluids, filters, thermostat, gaskets and
   the small parts that always come up. */
var JOBS = {
  'fwd-eng':   { label: 'front-wheel-drive engine',      lo: 10, hi: 16, mlo: 180, mhi: 380 },
  'rwd-eng':   { label: 'rear-wheel-drive engine',       lo: 8,  hi: 14, mlo: 160, mhi: 350 },
  'dsl-eng':   { label: 'diesel engine',                 lo: 16, hi: 26, mlo: 320, mhi: 650 },
  'fwd-trans': { label: 'front-wheel-drive transmission', lo: 6, hi: 10, mlo: 130, mhi: 300 },
  'rwd-trans': { label: 'rear-wheel-drive transmission',  lo: 5, hi: 9,  mlo: 130, mhi: 300 },
  'diff':      { label: 'differential or axle assembly',  lo: 3, hi: 6,  mlo: 70,  mhi: 160 }
};

function costCalc() {
  var p = el('ce-part'), r = el('ce-rate'), j = el('ce-job'), out = el('ce-out');
  if (!p || !out) return;
  function run() {
    var part = parseFloat(p.value) || 0;
    var rate = parseFloat(r.value) || 0;
    var job = JOBS[j.value] || JOBS['rwd-eng'];
    if (!part || !rate) { out.hidden = true; return; }
    var lo = part + job.lo * rate + job.mlo;
    var hi = part + job.hi * rate + job.mhi;
    out.className = 'calc-out ok';
    function row(k, v) { return '<tr><th>' + k + '</th><td>' + v + '</td></tr>'; }
    out.innerHTML =
      '<b>All-in, in your driveway</b>' +
      '<div class="calc-big">' + money(lo) + ' \u2013 ' + money(hi) + '</div>' +
      '<table class="calc-table"><tbody>' +
        row('The unit', money(part)) +
        row('Labor', job.lo + '\u2013' + job.hi + ' hrs \u00d7 ' + money(rate) + '/hr&nbsp; = &nbsp;' +
            money(job.lo * rate) + '\u2013' + money(job.hi * rate)) +
        row('Fluids, gaskets, small parts', money(job.mlo) + '\u2013' + money(job.mhi)) +
      '</tbody></table>' +
      '<p class="calc-note">Typical hours for a ' + job.label + '. This is not book time for your exact ' +
      'year and model \u2014 ask your installer for that in writing. Freight is already in the unit price; ' +
      'sales tax and any extra parts your installer finds are not.</p>';
    out.hidden = false;
  }
  [p, r].forEach(function (x) { if (x) x.addEventListener('input', run); });
  if (j) j.addEventListener('change', run);
}

/* ---- Trade account application --------------------------------------
   Builds a block of text the visitor copies and sends themselves. The
   page never transmits anything, which is stated on the page. */
function tradeForm() {
  var btn = el('tf-build'), out = el('tf-out');
  if (!btn || !out) return;
  var FIELDS = [
    ['tf-biz', 'Business'], ['tf-name', 'Contact'], ['tf-phone', 'Phone'],
    ['tf-email', 'Email'], ['tf-city', 'Location'], ['tf-vol', 'Units per month'],
    ['tf-type', 'Mostly'], ['tf-note', 'Notes']
  ];
  btn.addEventListener('click', function () {
    var lines = ['TRADE ACCOUNT APPLICATION — Advanced Powertrain Resources', ''];
    var missing = [];
    FIELDS.forEach(function (f) {
      var e = el(f[0]); if (!e) return;
      var v = (e.value || '').trim();
      if (!v && ['tf-biz', 'tf-name', 'tf-phone'].indexOf(f[0]) > -1) missing.push(f[1]);
      if (v) lines.push(f[1] + ': ' + v);
    });
    if (missing.length) {
      out.className = 'calc-out warn';
      out.innerHTML = '<b>Still need ' + missing.join(', ') + '</b><p>Fill those in and press the button again.</p>';
      out.hidden = false; return;
    }
    var text = lines.join('\n');
    out.className = 'calc-out ok';
    out.innerHTML = '<b>Ready to send</b><p>Copy this and text or email it to us.</p>' +
      '<textarea class="calc-ta" readonly rows="10"></textarea>' +
      '<div class="calc-actions"><button type="button" class="btn btn-r btn-sm" id="tf-copy">Copy</button>' +
      '<span class="calc-copied" id="tf-copied" hidden>Copied</span></div>';
    out.querySelector('.calc-ta').value = text;
    out.hidden = false;
    el('tf-copy').addEventListener('click', function () {
      var ta = out.querySelector('.calc-ta');
      function done() { var c = el('tf-copied'); if (c) { c.hidden = false; setTimeout(function(){c.hidden=true;}, 2200); } }
      try {
        navigator.clipboard.writeText(ta.value).then(done, function () { ta.select(); done(); });
      } catch (e) { ta.select(); done(); }
    });
  });
}

coreCalc(); costCalc(); tradeForm();
