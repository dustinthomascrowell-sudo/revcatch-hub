/* ===================================================================
   Local VIN decoding.

   The old lookup called the NHTSA vPIC API. A published page cannot
   make requests to outside hosts, so that call failed every time and
   the customer saw "could not reach the VIN database" on a perfectly
   good VIN. Everything below runs in the browser with no network.

   What a VIN tells us without a database:
     positions 1-3  World Manufacturer Identifier -> make
     position  9    check digit -> catches typos
     position  10   model year
     position  7    whether the year code means 1980-2009 or 2010+
   Positions 4-8 carry model, body and engine, but the encoding is the
   manufacturer's own and is not public, so we do NOT guess at them.
   We decode make and year, which are exact, then show every unit in
   the catalog that covers that vehicle.
   =================================================================== */

/* Year code -> offset from the start of a 30-year cycle. */
var VIN_CODES = 'ABCDEFGHJKLMNPRSTVWXY123456789';

function vinYear(vin) {
  var idx = VIN_CODES.indexOf(vin.charAt(9));
  if (idx < 0) return null;
  /* Position 7 is a letter on 2010-and-later VINs and a digit before. */
  var p7 = vin.charAt(6);
  var base = /[A-Z]/.test(p7) ? 2010 : 1980;
  var y = base + idx;
  /* A VIN cannot be for a year that has not happened yet (allow next
     model year, which ships early). Fall back one cycle if it is. */
  var max = new Date().getFullYear() + 1;
  while (y > max) y -= 30;
  return y;
}

/* World Manufacturer Identifiers. grp is the catalog tab group; null
   means a make we do not stock, which we say plainly rather than
   pretending to have parts for it. */
var WMI = {};
(function () {
  /* cls is the body class the WMI itself encodes (GM, Ford and FCA all
     split their manufacturer codes this way). It is what lets us tell a
     truck engine code from a car engine code when the two share a
     letter, which happens constantly on GM. */
  function add(list, make, grp, cls) {
    list.forEach(function (w) { WMI[w] = { make: make, grp: grp, cls: cls || null }; });
  }
  /* --- Stellantis / FCA / Chrysler ---------------------------------- */
  add(['1C3','2C3','3C3','1C8','2C8','3C8','1A4','1A8','2A4','2A8','3A4','3A8'],
      'Chrysler', 'dcjr', 'car');
  add(['2C4'], 'Chrysler', 'dcjr', 'suv');
  add(['1J4','1J7','1J8','1C4','3C4'], 'Jeep', 'dcjr', 'suv');
  add(['1B3','1B4','1B6','2B3','2B4','3B3','1D3','1D4','2D4','3D4'], 'Dodge', 'dcjr', 'car');
  add(['1B7','2B5','2B6','2B7','3B6','3B7','1D7','1D8','2D8','3D6','3D7'], 'Dodge', 'dcjr', 'truck');
  add(['1C6','3C6'], 'Ram', 'dcjr', 'truck');
  /* --- Ford --------------------------------------------------------- */
  add(['1FA','1FB','1FC','2FA','2FB','2FC','3FA','3FE','1ZV','1ZW','MAJ'], 'Ford', 'ford', 'car');
  add(['1FM','2FM','3FR','3FN','NM0'], 'Ford', 'ford', 'suv');
  add(['1FD','1FT','1FU','1FV','1F6','2FT'], 'Ford', 'ford', 'truck');
  add(['1LN','2LN','3LN','4LN'], 'Lincoln', 'ford', 'car');
  add(['5LM','5LT'], 'Lincoln', 'ford', 'suv');
  add(['1ME','2ME','3ME','6M8'], 'Mercury', 'ford', 'car');
  add(['4M2'], 'Mercury', 'ford', 'suv');
  /* --- General Motors ----------------------------------------------- */
  add(['1G1','2G1','3G1','1GA','1GE','6G1','KL1','KL7','KL8'], 'Chevrolet', 'gmc', 'car');
  add(['1GN','2GN','3GN','5GN','1GG'], 'Chevrolet', 'gmc', 'suv');
  add(['1GB','1GC','2GB','2GC','3GB','3GC'], 'Chevrolet', 'gmc', 'truck');
  add(['1GK','2GK','3GK'], 'GMC', 'gmc', 'suv');
  add(['1GD','1GJ','1GT','2GT','3GT','5GT'], 'GMC', 'gmc', 'truck');
  add(['1G4','2G4','3G5','LRB'], 'Buick', 'gmc', 'car');
  add(['5GA'], 'Buick', 'gmc', 'suv');
  add(['1G6','2G6','3G6'], 'Cadillac', 'gmc', 'car');
  add(['1GY'], 'Cadillac', 'gmc', 'suv');
  add(['1G2','2G2','3G2','6G2'], 'Pontiac', 'gmc', 'car');
  add(['1G8','5GZ'], 'Saturn', 'gmc', 'car');
  add(['1G3','2G3'], 'Oldsmobile', 'gmc', 'car');
  add(['5GR'], 'Hummer', 'gmc', 'suv');
  /* --- Makes we do not stock. Listed so we can name the vehicle back
         to the customer instead of saying "VIN not recognized". ------- */
  add(['JT2','JT3','JT4','JT6','JT8','JTD','JTE','JTH','JTJ','JTK','JTL','JTM','JTN',
       '2T1','2T2','2T3','4T1','4T3','4T4','5TB','5TD','5TE','5TF','3MY'], 'Toyota', null);
  add(['JH4','JHL','JHM','1HG','2HG','3HG','5FN','5FP','5FR','5J6','5KB',
       '19U','19X','2HK','2HJ','7FA'], 'Honda', null);
  add(['JN1','JN6','JN8','1N4','1N6','3N1','5N1','5N3','JNK','JNR'], 'Nissan', null);
  add(['KMH','KM8','KMF','5NP','5NM','5NT','TMA'], 'Hyundai', null);
  add(['KNA','KND','KNE','KNM','5XY','5XX','3KP'], 'Kia', null);
  add(['WVW','WV1','WV2','3VW','1VW','9BW'], 'Volkswagen', null);
  add(['WAU','WA1','TRU','93U'], 'Audi', null);
  add(['WBA','WBS','WBX','WBY','4US','5UX','5YM'], 'BMW', null);
  add(['WDB','WDC','WDD','WDF','4JG','55S'], 'Mercedes-Benz', null);
  add(['JF1','JF2','4S3','4S4'], 'Subaru', null);
  add(['JM1','JM3','3MZ','JMZ'], 'Mazda', null);
  add(['JA3','JA4','4A3','4A4','ML3'], 'Mitsubishi', null);
  add(['5YJ','7SA','7G2'], 'Tesla', null);
  add(['YV1','YV4','LVY'], 'Volvo', null);
  add(['SAL','SAJ'], 'Land Rover / Jaguar', null);
  add(['WP0','WP1'], 'Porsche', null);
})();

/* Standard North American check digit. Returns true, false, or null
   when the VIN is not from a region that uses one. */
function vinCheckOk(vin) {
  if (!/^[1-5]/.test(vin)) return null;
  var T = { A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,J:1,K:2,L:3,M:4,N:5,P:7,R:9,
            S:2,T:3,U:4,V:5,W:6,X:7,Y:8,Z:9 };
  var W = [8,7,6,5,4,3,2,10,0,9,8,7,6,5,4,3,2];
  var sum = 0;
  for (var i = 0; i < 17; i++) {
    var c = vin.charAt(i);
    var v = /[0-9]/.test(c) ? parseInt(c, 10) : T[c];
    if (v === undefined) return false;
    sum += v * W[i];
  }
  var r = sum % 11;
  return vin.charAt(8) === (r === 10 ? 'X' : String(r));
}

/* Decode as far as a VIN alone allows. */
function decodeVinLocal(vin) {
  if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(vin)) {
    return { ok: false, reason: /[IOQ]/.test(vin)
      ? 'A VIN never contains the letters I, O or Q — those are 1, 0 and 0. Check the characters and try again.'
      : 'That does not look like a 17-character VIN. Check it against the door-jamb sticker and try again.' };
  }
  var wmi = WMI[vin.substring(0, 3)] || null;
  var year = vinYear(vin);
  var check = vinCheckOk(vin);
  var res = {
    ok: true,
    vin: vin,
    year: year,
    make: wmi ? wmi.make : null,
    grp: wmi ? wmi.grp : null,
    cls: wmi ? wmi.cls : null,
    code: vin.charAt(7),
    known: !!wmi,
    checkFailed: check === false
  };
  res.engine = wmi && wmi.grp ? engineFromCode(res) : null;
  return res;
}

/* ---- Matching the catalog ------------------------------------------
   Year coverage comes from the year range printed on each unit, which
   is the same text the customer reads on the card. A unit with no year
   range in its fitment line (the crate engines) is not year-limited. */
function fitsYear(p, year) {
  if (!year) return true;
  var f = p.fits || '';
  /* "2003-2008" */
  var m = f.match(/(\d{4})\s*[\u2013\u2014-]\s*(\d{4})/);
  if (m) return year >= +m[1] && year <= +m[2];
  /* "2014+", "2019 and up" -- still in production, no end year */
  var open = f.match(/(\d{4})\s*(?:\+|and up|on|onward)/i);
  if (open) return year >= +open[1];
  var one = f.match(/(\d{4})/);
  if (one) return year === +one[1];
  return true;
}


/* Every unit we carry for this vehicle, engines first. */
function unitsFor(grp, year) {
  var order = ['engines', 'trans', 'diff', 'perf'];
  var out = [];
  order.forEach(function (cat) {
    var tab = grp + '-' + cat;
    var list = (typeof products !== 'undefined' && products[tab]) || [];
    list.forEach(function (p) {
      if (fitsYear(p, year)) out.push({ p: p, kind: tab, cat: cat });
    });
  });
  return out;
}

/* Engines in the catalog that match a displacement the VIN gave us.
   Product names start with the displacement ("5.3L Vortec LM7 Engine"),
   which is the same number the customer reads on the card. */
function enginesMatching(grp, year, disp) {
  var list = (typeof products !== 'undefined' && products[grp + '-engines']) || [];
  return list.filter(function (p) {
    if (!fitsYear(p, year)) return false;
    var m = (p.name || '').match(/^(\d+\.\d+)\s*L/i);
    return m && Math.abs(parseFloat(m[1]) - disp) < 0.05;
  });
}

/* Everything else we carry for the year. The VIN does not encode the
   transmission, the axle ratio or the differential, so these are
   offered as "fits your year", never as a confirmed match. */
function otherUnitsFor(grp, year) {
  var out = [];
  ['trans', 'diff', 'perf'].forEach(function (cat) {
    var tab = grp + '-' + cat;
    ((typeof products !== 'undefined' && products[tab]) || []).forEach(function (p) {
      if (fitsYear(p, year)) out.push({ p: p, kind: tab, cat: cat });
    });
  });
  return out;
}
