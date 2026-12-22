/* Brand row + category row instead of 12 tabs in one scrolling strip.
   Twelve tabs ran off the right edge; nobody scrolls a tab bar. */
var PK = { brand: 'dcjr', cat: 'engines' };

function pkApply() {
  var id = PK.brand + '-' + PK.cat;
  document.querySelectorAll('.tab-panel').forEach(function (p) { p.classList.remove('active'); });
  var panel = document.getElementById(id);
  if (!panel) return;
  panel.classList.add('active');
  renderGrid(id);
  document.querySelectorAll('.pk-brand').forEach(function (b) {
    b.classList.toggle('on', b.getAttribute('data-brand') === PK.brand);
    b.classList.toggle('ford', PK.brand === 'ford');
  });
  document.querySelectorAll('.pk-cat').forEach(function (b) {
    b.classList.toggle('on', b.getAttribute('data-cat') === PK.cat);
    b.classList.toggle('ford', PK.brand === 'ford');
  });
  var n = panel.querySelectorAll('.product-card').length;
  var c = document.getElementById('pk-count');
  if (c) c.textContent = n + (n === 1 ? ' unit' : ' units');
}
function pickBrand(b) { PK.brand = b; pkApply(); }
function pickCat(c) { PK.cat = c; pkApply(); }

/* Brand pills above the picker jump straight to that brand's engines. */
function filterByBrand(group) {
  PK.brand = group; PK.cat = 'engines'; pkApply();
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', pkApply);
if (document.readyState !== 'loading') pkApply();
