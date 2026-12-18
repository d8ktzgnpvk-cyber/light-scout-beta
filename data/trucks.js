/*
  Gear Order — starter truck packages and kits (beta).
  Typical contents, put together from published rental-house truck lists (grip and G&E 1-, 3-, 5-ton packages)
  and common gaffer kits. They are starting points: duplicate one to make it yours, then edit and save.

    kind:  'truck' | 'kit'        dept: 'grip' | 'electric' | 'ge'
    c:     [[id, qty], …]  ids are lights (data/lights.js) or gear (data/gear.js, written here without the 'g-' prefix)
*/
(() => {
  const g = (rows) => rows.map(([id, n]) => [`g-${id}`, n]);
  const L = (rows) => rows; // light ids as they are

  const GRIP_1 = g([
    ['cs-40', 10], ['cs-20', 4], ['g-combo', 4], ['g-lowboy', 2], ['ga-40', 4], ['gh-45', 2], ['offset-baby', 2],
    ['mafer', 4], ['card-end', 4], ['cc-baby-6', 2], ['pipe-baby', 2], ['chain-vise', 2], ['spud', 4], ['pin-90', 2], ['nail-baby', 4], ['magic-arm', 2],
    ['flag-1824', 4], ['flag-2436', 4], ['flag-4848', 2], ['net-s-2436', 2], ['net-d-2436', 2], ['silk-2436', 2], ['dots', 1], ['cookie', 1],
    ['fr-4', 2], ['fr-6', 1], ['showcard', 6], ['beadboard', 4], ['foamcore', 4], ['duvetyne', 1],
    ['apple-full', 4], ['apple-half', 4], ['apple-qtr', 4], ['apple-pan', 4], ['wedges', 1], ['cribbing', 1],
    ['g-sand-25', 20], ['shot-15', 6], ['gc-cstand', 1], ['gc-flag', 1], ['ladder-6', 1], ['ladder-8', 1],
    ['spring-1', 10], ['spring-2', 10], ['g-gaff', 6], ['g-sash', 2], ['g-zip', 1], ['g-trick', 1],
  ]);
  const GRIP_3 = g([
    ['cs-40', 20], ['cs-20', 6], ['cs-turtle', 2], ['g-combo', 8], ['g-lowboy', 4], ['g-hihi', 2], ['g-mombo', 2],
    ['ga-20', 4], ['ga-40', 8], ['gh-45', 4], ['offset-baby', 4], ['offset-jr', 2], ['side-baby', 2], ['side-jr', 2], ['drop-baby', 2], ['menace', 1],
    ['mafer', 8], ['super-mafer', 2], ['card-end', 6], ['card-ctr', 4], ['cc-baby-6', 4], ['cc-baby-8', 2], ['cc-jr-8', 2], ['pipe-baby', 4], ['pipe-jr', 2],
    ['chain-vise', 4], ['scissor', 4], ['cheese-swivel', 4], ['cheese-fixed', 4], ['spud', 6], ['pin-90', 4], ['nail-baby', 6], ['nail-jr', 4],
    ['spreader-2x4', 2], ['polecat-m', 2], ['polecat-l', 2], ['magic-arm', 4], ['safety-cable', 10],
    ['speedrail-6', 4], ['speedrail-12', 4], ['sr-fittings', 1],
    ['flag-1824', 8], ['flag-2436', 8], ['flag-4848', 6], ['net-s-2436', 4], ['net-d-2436', 4], ['silk-2436', 4], ['dots', 1], ['cookie', 2],
    ['fr-4', 4], ['fr-6', 2], ['fr-8', 2], ['fr-12', 1], ['rag-ub', 2], ['rag-grif', 2],
    ['showcard', 10], ['beadboard', 6], ['foamcore', 6], ['mirror', 2], ['duvetyne', 2], ['muslin', 1],
    ['apple-full', 8], ['apple-half', 8], ['apple-qtr', 8], ['apple-pan', 8], ['wedges', 2], ['cribbing', 2], ['ply', 2],
    ['g-sand-25', 40], ['g-sand-35', 10], ['shot-15', 10],
    ['gc-cstand', 2], ['gc-flag', 1], ['gc-frame', 1], ['gc-apple', 1], ['gc-sand', 1], ['gc-muscle', 1], ['ladder-6', 1], ['ladder-8', 2], ['ladder-12', 1],
    ['spring-1', 20], ['spring-2', 20], ['spring-3', 10], ['platypus', 4],
    ['g-gaff', 12], ['g-sash', 4], ['g-zip', 2], ['g-trick', 2], ['g-dull', 2], ['g-streaks', 1],
  ]);
  const GRIP_5 = GRIP_3.map(([id, n]) => [id, Math.ceil(n * 1.5)]).concat(g([
    ['fr-20', 1], ['fr-1220', 1], ['speedrail-20', 4], ['truss-10', 2], ['car-rig', 1], ['gc-9crate', 1],
  ]));
  // 10-ton: a rough step up from the 5-ton (half again), plus the big-frame and rigging kit a 10-ton usually adds.
  const GRIP_10 = GRIP_5.map(([id, n]) => [id, Math.ceil(n * 1.5)]).concat(g([
    ['oh-20x20-silk', 1], ['oh-20x20-solid', 1], ['oh-20x20-ultrabounce', 1], ['oh-12x20-silk', 1], ['oh-12x20-solid', 1],
    ['oh-12x12-full-silent-grid', 1], ['oh-12x12-h-silent-grid', 1], ['long-john', 2], ['super-avenger', 2],
    ['ladder-10', 2], ['ladder-ext-32', 1], ['ladder-aframe', 1], ['parallel-6', 1], ['basso-full', 1], ['basso-half', 1],
    ['oh20-corners', 2], ['oh20-slider-ear', 8], ['dolly-doorway', 1],
  ]));

  const ELEC_STANDS = g([['beefy-baby', 10], ['kit-stand', 6], ['combo-3r', 8], ['low-combo', 2], ['junior-roller', 2], ['hi-roller', 2], ['crank', 1], ['sand-25', 30], ['triple-header-baby', 1]]);
  const ELEC_DISTRO = g([
    ['cam-20-50', 4], ['cam-20-100', 4], ['cam-tails', 1], ['spider-400', 2], ['bull-200', 1],
    ['b100-50', 4], ['b100-100', 2], ['b60-50', 6], ['b60-25', 4], ['lunch-100', 4], ['gang-60', 2],
    ['st-25', 20], ['st-50', 20], ['st-100', 6], ['sp-100-60', 2], ['sp-60-20', 4], ['three-fer', 4],
    ['ad-100-60', 2], ['pig-bates-ed', 6], ['cube', 10], ['ground-lift', 10], ['quad', 4], ['gfci-20', 4], ['gfci-60', 1], ['xover-3', 6],
  ]);
  const ELEC_CONTROL = g([['crmx-tx', 1], ['crmx-rx', 8], ['ipad', 1], ['dmx5-25', 6], ['dmx5-50', 4], ['dim-1k', 6], ['dim-2k', 4], ['dim-6x24', 1]]);
  const ELEC_OTHER = g([
    ['cart-head', 2], ['cart-cable', 1], ['cart-distro', 1], ['cart-stand', 1], ['cart-gel', 1], ['bulb-spare', 1], ['bulb-practical', 1],
    ['gel-cto', 1], ['gel-ctb', 1], ['gel-pg', 1], ['gel-nd', 1], ['gel-216', 1], ['gel-250', 1], ['gel-251', 1], ['gel-grid', 1], ['gel-hampshire', 1], ['gel-opal', 1],
    ['tape-gaff', 10], ['blackwrap', 4], ['cinefoil', 2], ['c47', 2], ['elec-tape', 1], ['tie-line', 2],
  ]);
  const ELEC_LIGHTS = L([
    ['ar-m18', 2], ['ar-m40', 2], ['k5-joker2-800', 2], ['k5-joker2-1600', 1],
    ['ar-t1', 4], ['ar-t2', 2], ['mr-tweenie-ii', 4], ['mr-inbetweenie', 2], ['mr-baby-junior', 2],
    ['ar-skypanel-s60-c', 4], ['ap-ls-600d-pro', 2], ['as-titan-tube', 8], ['kf-freestyle-41', 2],
  ]);

  window.TRUCKS = [
    { id: 'st-grip-1', kind: 'truck', dept: 'grip', size: '1-ton', name: '1-Ton Grip Package',
      desc: 'Cube-truck grip package: C-stands, flags, a few frames, apples and bags. Small crews, commercials, run-and-gun days.', c: GRIP_1 },
    { id: 'st-grip-3', kind: 'truck', dept: 'grip', size: '3-ton', name: '3-Ton Grip Package',
      desc: 'A full day-to-day grip truck: 20 C-stands, mombos, 6×6 to 12×12 frames and rags, speedrail and pole cats.', c: GRIP_3 },
    { id: 'st-grip-5', kind: 'truck', dept: 'grip', size: '5-ton', name: '5-Ton Grip Package',
      desc: 'Features and episodic: the 3-ton kit half again, plus 20×20 and 12×20 frames, truss and a car rig kit.', c: GRIP_5 },
    { id: 'st-grip-10', kind: 'truck', dept: 'grip', size: '10-ton', name: '10-Ton Grip Package',
      desc: 'Big features and stage work: the 5-ton kit half again, plus 20×20 and 12×20 rags, overhead stands, parallels and taller ladders.', c: GRIP_10 },
    { id: 'st-elec-3', kind: 'truck', dept: 'electric', size: '3-ton', name: '3-Ton Electric Package',
      desc: 'HMI, tungsten and LED heads with stands, 400 A of distro, wireless DMX, dimmers, carts and gel.', c: [...ELEC_LIGHTS, ...ELEC_STANDS, ...ELEC_DISTRO, ...ELEC_CONTROL, ...ELEC_OTHER] },
    { id: 'st-ge-5', kind: 'truck', dept: 'ge', size: '5-ton', name: '5-Ton G&E Package',
      desc: 'Grip and electric on one truck: the 3-ton grip package plus the 3-ton electric lights, stands, distro and control.', c: [...ELEC_LIGHTS, ...ELEC_STANDS, ...ELEC_DISTRO, ...ELEC_CONTROL, ...ELEC_OTHER, ...GRIP_3] },
    { id: 'st-kit-hmi', kind: 'kit', dept: 'electric', name: 'HMI Kit · 2× M40 + M90',
      desc: 'The classic daylight punch: two M40s and an M90 with stands, bags and Bates runs.', c: [['ar-m40', 2], ['ar-m90', 1], ...g([['combo-3r', 2], ['wide-base', 1], ['sand-25', 6], ['b60-50', 2], ['b100-50', 1], ['b100-100', 1]])] },
    { id: 'st-kit-tung', kind: 'kit', dept: 'electric', name: 'Tungsten Fresnel Kit',
      desc: 'ARRI T1 and T2 with Tweenies and Inbetweenies, stands, stingers and hand dimmers.', c: [['ar-t2', 2], ['ar-t1', 2], ['mr-tweenie-ii', 2], ['mr-inbetweenie', 2], ...g([['beefy-baby', 6], ['combo-3r', 2], ['sand-25', 8], ['st-25', 8], ['st-50', 4], ['dim-1k', 4], ['dim-2k', 2]])] },
    { id: 'st-kit-tubes', kind: 'kit', dept: 'electric', name: 'Astera Titan Tube Kit · 8',
      desc: 'Eight Titan Tubes with the ART7 transmitter, a tablet and baby stands.', c: [['as-titan-tube', 8], ...g([['art7', 1], ['ipad', 1], ['kit-stand', 8], ['sand-15', 8]])] },
    { id: 'st-kit-putt', kind: 'kit', dept: 'electric', name: 'Putt-Putt Power Kit',
      desc: 'A quiet 7,000 W inverter generator with a 60 A run, gang box and stingers.', c: g([['gen-7k', 1], ['b60-50', 2], ['gang-60', 1], ['st-50', 6], ['st-25', 6], ['gfci-20', 2], ['xover-3', 2]]) },
  ];
})();
