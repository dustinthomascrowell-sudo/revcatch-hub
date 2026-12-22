/* ===================================================================
   VIN position 8 -> engine.

   Position 8 is the engine code, and unlike positions 4-7 it IS
   published. The tables below are transcribed from manufacturer-facing
   references, not from memory:

     Gen 3 Hemi (Chrysler/Dodge/Jeep/Ram)
       Summit Racing SR-05421
     GM Gen 3 and Gen 4 LS, car and truck
       Summit Racing SR-04755
     GM Gen 5 LT and EcoTec3
       Summit Racing SR-04915
     Ford Modular 2V / 3V / 4V
       Summit Racing SR-05480
     Ford Power Stroke diesel
       NorCal Diesel Performance Power Stroke VIN chart
     GM L84 / L87 (2019+, not in Summit's table)
       cross-checked across independent reman and used-engine
       listings, which agree on VIN D for the 5.3L L84 and VIN L
       for the 6.2L L87

   The same letter means different engines for different makes, and on
   GM it means different engines for car and truck in the SAME year, so
   every row is scoped by group, by year range, and where needed by the
   body class the WMI encodes. A letter we have not verified returns
   nothing and the page falls back to make and year rather than
   guessing at an engine.

   Fields: c code  y [first,last]  d displacement L  n display name
           cls body classes this row applies to (omit = any)
   =================================================================== */
var ENGINE_CODES = {

  /* ---- Chrysler / Dodge / Jeep / Ram ------------------------------- */
  dcjr: [
    { c:'D', y:[2003,2008], d:5.7, n:'5.7L HEMI (EZA)',              cls:['truck'] },
    { c:'2', y:[2005,2008], d:5.7, n:'5.7L HEMI (EZB)' },
    { c:'H', y:[2005,2008], d:5.7, n:'5.7L HEMI (EZB)',              cls:['car'] },
    { c:'T', y:[2009,2026], d:5.7, n:'5.7L HEMI (EZC/EZD/EZE/EZH)' },
    { c:'2', y:[2012,2018], d:5.7, n:'5.7L HEMI (EZF)',              cls:['truck'] },
    { c:'3', y:[2006,2008], d:6.1, n:'6.1L HEMI SRT (ESF)' },
    { c:'W', y:[2005,2010], d:6.1, n:'6.1L HEMI SRT (ESF)' },
    { c:'J', y:[2012,2026], d:6.4, n:'6.4L HEMI (ESA/ESB)' },
    { c:'9', y:[2015,2026], d:6.2, n:'6.2L Supercharged HEMI (ESD/ESJ)' }
  ],

  /* ---- Ford / Lincoln / Mercury ------------------------------------ */
  ford: [
    /* Modular 2V */
    { c:'W', y:[1992,2012], d:4.6, n:'4.6L Modular 2V' },
    { c:'6', y:[1997,2014], d:4.6, n:'4.6L Modular 2V' },
    { c:'9', y:[1992,2012], d:4.6, n:'4.6L Modular 2V',              cls:['car'] },
    { c:'X', y:[1996,2004], d:4.6, n:'4.6L Modular 2V',              cls:['car'] },
    { c:'L', y:[1997,2014], d:5.4, n:'5.4L Triton 2V' },
    { c:'M', y:[1997,2014], d:5.4, n:'5.4L Triton 2V' },
    { c:'Z', y:[1997,2016], d:5.4, n:'5.4L Triton 2V' },
    /* Modular 3V */
    { c:'5', y:[2004,2014], d:5.4, n:'5.4L Triton 3V' },
    { c:'V', y:[2004,2010], d:5.4, n:'5.4L Triton 3V',               cls:['truck'] },
    { c:'8', y:[2006,2010], d:4.6, n:'4.6L Modular 3V' },
    { c:'H', y:[2005,2009], d:4.6, n:'4.6L Modular 3V',              cls:['car'] },
    /* Power Stroke diesel */
    { c:'F', y:[1994,2003], d:7.3, n:'7.3L Power Stroke diesel',     cls:['truck','suv'] },
    { c:'P', y:[2003,2010], d:6.0, n:'6.0L Power Stroke diesel',     cls:['truck','suv'] },
    { c:'R', y:[2008,2010], d:6.4, n:'6.4L Power Stroke diesel',     cls:['truck'] },
    { c:'T', y:[2011,2016], d:6.7, n:'6.7L Power Stroke diesel',     cls:['truck'] }
  ],

  /* ---- Chevrolet / GMC / Buick / Cadillac / Pontiac ----------------- */
  gmc: [
    /* Gen 3 car */
    { c:'G', y:[1997,2004], d:5.7, n:'5.7L LS1',                     cls:['car'] },
    { c:'S', y:[2001,2005], d:5.7, n:'5.7L LS6',                     cls:['car'] },
    /* Gen 3 truck */
    { c:'V', y:[1999,2007], d:4.8, n:'4.8L Vortec 4800 (LR4)',       cls:['truck','suv'] },
    { c:'T', y:[1999,2007], d:5.3, n:'5.3L Vortec 5300 (LM7)',       cls:['truck','suv'] },
    { c:'Z', y:[1999,2007], d:5.3, n:'5.3L Vortec 5300 (L59)',       cls:['truck','suv'] },
    { c:'P', y:[2002,2007], d:5.3, n:'5.3L Vortec 5300 (LM4)',       cls:['truck','suv'] },
    { c:'B', y:[2002,2007], d:5.3, n:'5.3L Vortec 5300 H.O. (L33)',  cls:['truck','suv'] },
    { c:'U', y:[1999,2007], d:6.0, n:'6.0L Vortec 6000 (LQ4)',       cls:['truck','suv'] },
    { c:'N', y:[2002,2007], d:6.0, n:'6.0L Vortec HO 6000 (LQ9)',    cls:['truck','suv'] },
    /* Gen 4 truck */
    { c:'C', y:[2007,2013], d:4.8, n:'4.8L Vortec 4800 (LY2)',       cls:['truck','suv'] },
    { c:'A', y:[2007,2013], d:4.8, n:'4.8L Vortec 4800 (L20)',       cls:['truck','suv'] },
    { c:'J', y:[2007,2013], d:5.3, n:'5.3L Vortec 5300 (LY5)',       cls:['truck','suv'] },
    { c:'0', y:[2007,2013], d:5.3, n:'5.3L Vortec 5300 (LMG)',       cls:['truck','suv'] },
    { c:'4', y:[2007,2013], d:5.3, n:'5.3L Vortec 5300 (LMF)',       cls:['truck','suv'] },
    { c:'M', y:[2007,2013], d:5.3, n:'5.3L Vortec 5300 (LH6)',       cls:['truck','suv'] },
    { c:'3', y:[2007,2013], d:5.3, n:'5.3L Vortec 5300 (LC9)',       cls:['truck','suv'] },
    { c:'7', y:[2007,2013], d:5.3, n:'5.3L Vortec 5300 (LC9)',       cls:['truck','suv'] },
    { c:'L', y:[2007,2013], d:5.3, n:'5.3L Vortec 5300 (LH8)',       cls:['truck','suv'] },
    { c:'K', y:[2007,2013], d:6.0, n:'6.0L Vortec 6000 (LY6)',       cls:['truck','suv'] },
    { c:'G', y:[2007,2013], d:6.0, n:'6.0L Vortec 6000 (L96)',       cls:['truck','suv'] },
    { c:'Y', y:[2007,2013], d:6.0, n:'6.0L Vortec Max (L76)',        cls:['truck','suv'] },
    { c:'8', y:[2007,2013], d:6.2, n:'6.2L Vortec 6200 (L92)',       cls:['truck','suv'] },
    { c:'2', y:[2007,2013], d:6.2, n:'6.2L Vortec 6200 (L9H)',       cls:['truck','suv'] },
    { c:'F', y:[2007,2013], d:6.2, n:'6.2L Vortec 6200 (L94)',       cls:['truck','suv'] },
    /* Gen 4 car */
    { c:'U', y:[2005,2009], d:6.0, n:'6.0L LS2',                     cls:['car'] },
    { c:'W', y:[2008,2013], d:6.2, n:'6.2L LS3',                     cls:['car'] },
    { c:'J', y:[2010,2013], d:6.2, n:'6.2L L99',                     cls:['car'] },
    { c:'E', y:[2006,2013], d:7.0, n:'7.0L LS7',                     cls:['car'] },
    { c:'P', y:[2009,2015], d:6.2, n:'6.2L Supercharged LSA',        cls:['car'] },
    /* Gen 5. Summit's table predates the DFM engines, so the L84 and
       L87 rows below come from reman and used-engine listings instead,
       which agree across many independent sellers: 5.3L L84 is VIN D
       and 6.2L L87 is VIN L, both from 2019. */
    { c:'C', y:[2014,2019], d:5.3, n:'5.3L EcoTec3 (L83)',           cls:['truck','suv'] },
    { c:'D', y:[2019,2026], d:5.3, n:'5.3L EcoTec3 DFM (L84)',       cls:['truck','suv'] },
    { c:'R', y:[2014,2026], d:5.3, n:'5.3L EcoTec3 eAssist (L8B)',   cls:['truck','suv'] },
    { c:'J', y:[2014,2020], d:6.2, n:'6.2L EcoTec3 (L86)',           cls:['truck','suv'] },
    { c:'L', y:[2019,2026], d:6.2, n:'6.2L EcoTec3 DFM (L87)',       cls:['truck','suv'] },
    { c:'7', y:[2014,2026], d:6.2, n:'6.2L LT1',                     cls:['car'] },
    { c:'6', y:[2015,2026], d:6.2, n:'6.2L Supercharged LT4',        cls:['car'] }
  ]
};

/* Resolve a decoded VIN to one engine, or null when we cannot be sure.
   Several rows can share a letter; we keep only those whose year range
   and body class both fit. If that still leaves more than one distinct
   displacement we return nothing rather than pick one. */
function engineFromCode(d) {
  var rows = ENGINE_CODES[d.grp];
  if (!rows || !d.year || !d.code) return null;
  var hits = rows.filter(function (r) {
    if (r.c !== d.code) return false;
    if (d.year < r.y[0] || d.year > r.y[1]) return false;
    if (r.cls && d.cls && r.cls.indexOf(d.cls) === -1) return false;
    return true;
  });
  if (!hits.length) return null;
  var disps = {};
  hits.forEach(function (h) { disps[h.d] = 1; });
  if (Object.keys(disps).length > 1) return null;      /* genuinely ambiguous */
  return {
    disp: hits[0].d,
    name: hits.length === 1 ? hits[0].n : hits[0].d + 'L',
    variants: hits.map(function (h) { return h.n; })
  };
}
