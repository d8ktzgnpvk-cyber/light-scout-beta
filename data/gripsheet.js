/*
  Gear Order — the grip Sheet (beta). Its sections and lines follow a key grip's paper order form
  (the A Stage grip order: stands, flags, overheads by frame size, speedrail, apple boxes, ladders, hardware,
  carts, expendables). Lines that match an item already in data/gear.js use that item; the rest are added here
  as new grip items, so they also show in the Grip › Browse steps and order, save and print like any other gear.

    window.GRIPSHEET = [{ k, t, rows: [[id, label]] | subs: [[title, rows]] | grid: { cols, rows, cell: [[id|null]] , extra } }]
*/
(() => {
  const G = window.GEAR, A = window.ACCESSORIES, have = new Map(G.map((g) => [g.id, g]));
  const slug = (s) => s.toLowerCase().replace(/[¼]/g, 'q').replace(/[½]/g, 'h').replace(/[″"]/g, 'in').replace(/[′']/g, 'ft').replace(/×/g, 'x').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  // One line: an existing gear id (written without 'g-'), or a new item made from the label.
  // Lighting items with the same name (hi roller, taco cart, 216…) get a grip copy of their own, so the
  // Sheet only ever changes grip numbers and never touches what the gaffer ordered.
  const GRIP = new Set(['g-stands', 'hardware', 'rigging', 'flags', 'wood', 'g-carts', 'g-exp']);
  const it = (gear, type, id, label, meta = '') => {
    let gid = `g-${id}`;
    if (have.has(gid) && !GRIP.has(have.get(gid).gear)) gid = `g-gr-${id}`;
    if (!have.has(gid)) { const g = { id: gid, gear, type, name: label, meta }; G.push(g); A.push({ ...g, brand: '', gearItem: true }); have.set(gid, g); }
    return [gid, label];
  };
  const rows = (gear, type, list) => list.map((x) => (Array.isArray(x) ? it(gear, type, x[0], x[1], x[2]) : it(gear, type, `${slug(type)}-${slug(x)}`, x)));

  // ── Stands ──
  const STANDS = rows('g-stands', 'Stands', [
    ['ha-short', 'Short head & arm', '20″ gobo arm with grip head'], ['ha', 'Head & arm', '40″ gobo arm with grip head'],
    ['cs-20', 'Low century stand'], ['cs-40', 'Century stand (C-stand)'], ['g-lowboy', 'Low combo stand'], ['g-combo', 'Combo stand, steel 3-riser'],
    ['wheels-combo', 'Combo wheels (set)'], ['gh-45', '4½″ Grip head (lollipop)'], ['med-roller', 'Medium hi roller'], ['hi-roller', 'Hi roller'],
    ['g-hihi', 'Hi-hi roller'], ['g-mombo', 'Mombo combo'], ['wheels-mombo', 'Mombo combo wheels (set)'], ['roadrunner', 'Road runner'],
    ['menace', 'Max menace arm'], ['super-avenger', 'Super avenger', 'Overhead stand'], ['long-john', 'Long John Silver', 'Overhead stand'],
  ]);

  // ── Flags & scrims: type × size ──
  const FLS = ['18×24', '24×36', '4×4'], FLT = ['Empty frame', 'Single scrim', 'Double scrim', 'Silk', 'Solid', 'Refrasil flag', 'Wood kook', 'Celo kook'];
  const FLMAP = { '18×24|Solid': 'flag-1824', '24×36|Solid': 'flag-2436', '24×36|Single scrim': 'net-s-2436', '24×36|Double scrim': 'net-d-2436', '24×36|Silk': 'silk-2436', '4×4|Empty frame': 'fr-4' };
  const FLAGS = { cols: FLS, rows: FLT, cell: FLT.map((t) => FLS.map((s) => (s === '4×4' && t === 'Solid' ? null
    : it('flags', 'Flags & scrims', FLMAP[`${s}|${t}`] || `fl-${slug(s)}-${slug(t)}`, `${s} ${t.toLowerCase()}`)[0]))) };
  const FLOPPY = rows('flags', 'Floppies', [['flag-4848', '4×4 Solid floppy'], ['fl-4x4-ub-floppy', '4×4 Ultrabounce floppy'], ['fl-4x4-bm-floppy', '4×4 Bleached muslin floppy'],
    ['fl-18x48-floppy', '18×48 Solid floppy'], ['fl-24x48-floppy', '24×48 Solid floppy'], ['fl-24x60-floppy', '24×60 Solid floppy'], ['fl-24x72-floppy', '24×72 Solid floppy']]);
  const SMALLFL = rows('flags', 'Small flags', [['flex-arm', 'Flex arm'], ['dots', 'Finger & dot set'], ['flex-flags', 'Flex arm flag set']]);

  // ── Overheads: fabric × frame size ──
  const OHS = ['6×6', '8×8', '12×12', '12×20', '20×20'];
  const FAB = [['Frame', 'frame'], ['Single net', 'Single net'], ['Double net', 'Double net'], ['Silk', 'Silk'], ['Solid', 'Solid'], ['Grifflon', 'Black/white Grifflon'],
    ['Ultrabounce', 'Black/white Ultrabounce'], ['Bleached muslin', 'Bleached muslin'], ['Unbleached muslin', 'Unbleached muslin'], ['Silver lamé', 'Silver lamé'],
    ['Magic cloth', 'Magic cloth'], ['Day gray', 'Day gray'], ['Checkerboard lamé', 'Checkerboard lamé'], ['Silver microwave', 'Silver microwave'],
    ['¼ Silent grid', 'Quarter silent grid'], ['½ Silent grid', 'Half silent grid'], ['Full silent grid', 'Full silent grid'], ['½ Soft frost', 'Half soft frost'],
    ['Chroma green', 'Chromakey green screen'], ['Digital green', 'Digital green screen'], ['Chroma blue', 'Chromakey blue screen'], ['Digital blue', 'Digital blue screen'], ['Camo net', 'Camo net']];
  const FRAME = { '6×6': 'fr-6', '8×8': 'fr-8', '12×12': 'fr-12', '12×20': 'fr-1220', '20×20': 'fr-20' };
  const OH = { cols: OHS, rows: FAB.map(([s]) => s), cell: FAB.map(([s, full]) => OHS.map((z, i) => {
    if ((s === 'Day gray' && i === 0) || (s === 'Checkerboard lamé' && i !== 0)) return null;
    return it('flags', `Overheads ${z}`, s === 'Frame' ? FRAME[z] : `oh-${slug(z)}-${slug(s)}`, `${z} ${s === 'Frame' ? 'frame' : full}`)[0];
  })) };
  const FRPARTS = rows('flags', 'Frame parts', [['stick-8', '8′ Stick (square stock)'], ['stick-12', '12′ Stick (square stock)'], ['ear-1', '1″ Square stock ear'],
    ['oh20-corners', '20×20 Corners (set of 4)'], ['oh20-slider-ear', '20×20 Slider ear 1¼″'], ['oh20-clamp-ear', '20×20 Clamp-on ear'], ['oh20-coupler', '20×20 Coupler']]);

  // ── Bounces & mirrors ──
  const BOUNCE = rows('flags', 'Bounce & mirrors', [['bb-2x2', '2×2 White/silver bounce board'], ['bb-2x4', '2×4 White/silver bounce board'], ['bb-4x4', '4×4 White/silver bounce board'],
    ['mirror-12', '12×12″ Mirror with plate'], ['mirror-24', '24×24″ Mirror'], ['reflector-leaf', '4×4 Silver leaf reflector'], ['mirror-4x4', '4×4 Mirror'], ['reflector-box', 'Reflector box']]);

  // ── Sandbags ──
  const BAGS = rows('wood', 'Sandbags', [['shot-20', '20 lb Shotbag'], ['sand-20', '20 lb Sandbag'], ['g-sand-35', '35 lb Sandbag']]);

  // ── Speedrail & pipe: length × kind ──
  const LEN = ['6″', '12″', '18″', '24″', '30″', '36″', '42″', '4′', '6′', '8′', '10′', '12′', '20′'];
  const SRMAP = { '6′': 'speedrail-6', '12′': 'speedrail-12', '20′': 'speedrail-20' };
  const RAIL = { cols: ['Speedrail', 'Steel pipe'], rows: LEN, cell: LEN.map((n) => [
    it('rigging', 'Speedrail & pipe', SRMAP[n] || `sr-${slug(n)}`, `Speedrail ${n}`, '1¼″')[0],
    ['6′', '8′', '10′', '12′', '20′'].includes(n) ? it('rigging', 'Speedrail & pipe', `pipe-${slug(n)}`, `Steel pipe ${n}`)[0] : null]) };
  const FITTINGS = rows('rigging', 'Fittings', [['fit-short-cross', 'Short cross fitting'], ['fit-split-cross', 'Split cross fitting'], ['fit-swivel-t', 'Swivel T fitting'],
    ['fit-vfoot', 'Vertical foot'], ['fit-hfoot', 'Horizontal foot'], ['cheese-swivel', 'Swivel cheeseborough'], ['cheese-fixed', 'Solid cheeseborough'],
    ['burger-swivel', 'Swivel pro burger'], ['burger-solid', 'Solid pro burger']]);

  // ── Apple boxes & cribbing ──
  const BOXES = rows('wood', 'Apple boxes & cribbing', [['apple-pan', 'Pancake apple box'], ['apple-qtr', 'Quarter apple box'], ['apple-half', 'Half apple box'], ['apple-full', 'Full apple box'],
    ['swamp-box', 'Swamp box'], ['cup-blocks', 'Cup blocks'], ['crib-1x3', 'Crate of 1×3 cribbing'], ['cribbing', 'Crate of 2×4 cribbing'], ['wedges', 'Crate of wedges'],
    ['stair-blocks', 'Stair blocks'], ['basso-full', 'Full basso blocks (set of 12)'], ['basso-half', 'Half basso blocks (set of 12)']]);

  // ── Ladders & parallels ──
  const LADDERS = rows('g-carts', 'Ladders & parallels', [['ladder-4', '4′ Ladder'], ['ladder-6', '6′ Ladder'], ['ladder-8', '8′ Ladder'], ['ladder-10', '10′ Ladder'], ['ladder-12', '12′ Ladder'],
    ['ladder-ext-32', '32′ Extension ladder'], ['ladder-aframe', 'Rolling A-frame ladder'], ['parallel-3', '3′ Parallel (complete)'], ['parallel-6', '6′ Parallel (complete)'],
    ['parallel-deck', 'Additional parallel deck'], ['parallel-wheels', 'Parallel wheels (set of 4)'], ['parallel-jacks', 'Leveling jacks (set of 4)']]);

  // ── Hardware ──
  const HW = rows('hardware', 'Clamps & hardware', [['grip-clip-1', '#1 Grip clip'], ['grip-clip-2', '#2 Grip clip'], ['grip-clip-3', '#3 Grip clip'], ['speed-clip-w', '1¼″ White speed clip'], ['speed-clip-b', '1¼″ Black speed clip'],
    ['card-end', 'End jaw Cardellini'], ['card-ctr', 'Center jaw Cardellini'], ['holder-1x3', '1×3 Holder'], ['holder-2x4-ear', '2×4 Holder w/ ear'], ['holder-2x4-pin', '2×4 Holder w/ pin'],
    ['spreader-2x4', '2×4 Wall spreader (complete)'], ['spreader-sr', '1¼″ Speedrail wall spreader'], ['nail-baby', 'Baby nail-on plate'], ['offset-baby', 'Baby offset arm'], ['pipe-baby', 'Baby pipe hanger'],
    ['grid-baby', 'Baby grid clamp'], ['nail-jr', 'Jr nail-on plate'], ['offset-jr', 'Jr offset arm'], ['pipe-jr', 'Jr pipe hanger'], ['grid-jr', 'Jr grid clamp'],
    ['cc-baby-4', '4″ C-clamp w/ pin'], ['cc-baby-6', '6″ C-clamp w/ pin'], ['cc-baby-8', '8″ C-clamp w/ pin'], ['cc-jr-8', '8″ C-clamp w/ Jr'], ['cc-baby-10', '10″ C-clamp w/ pin'],
    ['cc-jr-10', '10″ C-clamp w/ Jr'], ['cc-baby-12', '12″ C-clamp w/ pin'], ['cc-jr-12', '12″ C-clamp w/ Jr'], ['branch-gag', 'Branch gag'], ['speed-cclamp', '1¼″ Speed C-clamp'],
    ['chain-vise', 'Chain vise grip'], ['chain-vise-pin', 'Chain vise grip w/ pin'], ['platypus', 'Beadboard holder (platypus)'], ['foam-plate', 'Swivel foamcore/mirror plate'], ['bull-prick', 'Bull prick'],
    ['ratchet-1', '1″ Ratchet strap'], ['moto-strap', '1″ Motorcycle strap'], ['condor-mount', 'Condor mount'], ['ear-ext-18k', '18K Ear extensions (set of 3)'], ['grip-saver', 'Grip saver'],
    ['stirrup-s', 'Short stirrup'], ['stirrup-l', 'Long stirrup'], ['trapeze-jr', 'Jr trapeze'], ['meat-axe', 'Meat axe'], ['meat-axe-mini', 'Mini meat axe'], ['spud', 'Spud adapter'],
    ['furn-12', '12″ Furniture clamp'], ['furn-18', '18″ Furniture clamp'], ['furn-24', '24″ Furniture clamp'], ['furn-pin', 'Furniture clamp baby pin'],
    ['bar-18', '18″ Bar clamp'], ['bar-24', '24″ Bar clamp'], ['bar-36', '36″ Bar clamp'], ['bar-pin', 'Bar clamp baby pin'], ['norms-pin', 'Norms pin'],
    ['truss-shotgun', '1¼″ Shotgun truss bracket'], ['truss-shotgun-ear', '1¼″ Shotgun truss bracket w/ ear'], ['truss-tri', '1¼″ Triangle truss bracket'],
    ['truss-tri-ear', '1¼″ Triangle truss bracket w/ ear'], ['truss-tri-jr', '1¼″ Triangle truss bracket w/ Jr pin'], ['furn-pad', 'Furniture pad'], ['safety-cable', 'Safety cables']]);

  // ── Carts ──
  const CARTS = rows('g-carts', 'Carts', [['cart-taco', 'Taco cart'], ['cart-doesall', 'Does-all cart'], ['gc-flag', '4×4 Cart'], ['gc-sand', 'Sandbag cart'], ['flag-box', 'Flag box'],
    ['milk-crate', 'Milk crate'], ['mag-liner', 'Mag liner'], ['dolly-doorway', 'Doorway dolly (complete)'], ['dolly-western', 'Western dolly (complete)']]);

  // ── Expendables ──
  const X = (type, list) => [type, rows('g-exp', type, list)];
  const EXP = [
    X('Gel', ['Full CTO', 'Half CTO', 'Quarter CTO', 'Eighth CTO', 'Full CTB', 'Half CTB', 'Quarter CTB', 'Eighth CTB', '.15 ND', '.3 ND', '.6 ND', '.9 ND', '1.2 ND', '129', '216', '250', '251',
      '253 Hampshire frost', 'Full grid cloth', 'Half grid cloth', 'Quarter grid cloth', 'Opal', 'Half soft frost', '48″ 1000H Tracing paper', '72″ 1000H Tracing paper',
      'Rosco black scrim', 'Rosco silver scrim', 'Heat shield', 'Silver soft reflector', 'Silver super soft reflector', 'Thin silver', 'Thin gold']),
    X('Tape', ['1″ White camera tape', '2″ White gaffer tape', '2″ Grey gaffer tape', '2″ Black gaffer tape', '1″ Low-tack blue tape', '2″ Low-tack blue tape', '2″ Photo matte black tape',
      '¾″ ATG tape', '2″ J-Lar tape', 'Chroma green tape 4″', 'Chroma blue tape 4″', 'Digital green tape 4″', 'Digital blue tape 4″']),
    X('Line & sprays', ['Hank of ¼″ multiline', 'Hank of ⅜″ multiline', 'Hank of ½″ multiline', 'Box of ¼″ multiline', 'Box of ⅜″ multiline', 'Box of ½″ multiline',
      '#8 White sash cord', '#8 Spotted sash cord', '#8 Black sash cord', 'White mason line', 'Black mason line', 'White streaks and tips', 'Brown streaks and tips', 'Black streaks and tips',
      'Silicone spray', 'WD-40', 'Pledge', ['g-dull', 'Dulling spray'], 'Spray 77 adhesive', 'Spray 90 adhesive', 'Baby powder']),
    X('Cards, foam & plastic', [['blackwrap', '24″ Blackwrap'], 'Dull silver showcard', 'Shiny silver showcard', 'Dull gold showcard', 'Shiny gold showcard', ['showcard', 'Black/white showcard'],
      ['foamcore', '4×8 Black/white foamcore'], '4×8 Black/black foamcore', '4×8 White/white foamcore', ['beadboard', '4×8×1″ Beadboard'], '4×8×1″ Foamular',
      '20×100 Clear visqueen (6 mil)', '20×100 Black visqueen (6 mil)']),
    X('Fabric by the yard', ['Duvetyne (per yard)', 'Bleached muslin (per yard)', 'Unbleached muslin (per yard)', 'Chroma green screen (per yard)', 'Chroma blue screen (per yard)',
      'Digital green screen (per yard)', 'Digital blue screen (per yard)']),
    X('Nails, screws & pins', ['#8 Box nail (per lb)', '#8 Double-head nail (per lb)', '#16 Box nail (per lb)', '#16 Double-head nail (per lb)', '1″ Drywall screw (box)', '1¼″ Drywall screw (box)',
      '1⅝″ Drywall screw (box)', '2″ Drywall screw (box)', '2½″ Drywall screw (box)', '3″ Drywall screw (box)', 'Grip chain (box)', 'Stove pipe wire (roll)', '¼″ Staples (box)',
      '5/16″ Staples (box)', '⅜″ Staples (box)', '½″ Staples (box)', '9/16″ Staples (box)', 'Clothes pins (bag)', 'Safety pins (box)', 'Push pins (box)', '1″ Crutch tips', 'Cotter pin safetys']),
  ];

  const S = [
    { k: 'stands', t: 'Stands', subs: [[null, STANDS]] },
    { k: 'flags', t: 'Flags & scrims', grid: FLAGS, subs: [['Floppies', FLOPPY], ['Small flags', SMALLFL]] },
    { k: 'oh', t: 'Overheads', grid: OH, subs: [['Frame parts', FRPARTS]] },
    { k: 'bounce', t: 'Bounces & mirrors', subs: [[null, BOUNCE]] },
    { k: 'bags', t: 'Sandbags', subs: [[null, BAGS]] },
    { k: 'rail', t: 'Speedrail & pipe', grid: RAIL, subs: [['Fittings', FITTINGS]] },
    { k: 'boxes', t: 'Apple boxes & cribbing', subs: [[null, BOXES]] },
    { k: 'ladders', t: 'Ladders & parallels', subs: [[null, LADDERS]] },
    { k: 'hw', t: 'Hardware', subs: [[null, HW]] },
    { k: 'carts', t: 'Carts', subs: [[null, CARTS]] },
    { k: 'exp', t: 'Expendables', subs: EXP },
  ];
  // Every other grip item in the catalog goes at the end of the section it belongs to, so nothing in the
  // Browse steps (or in a starter truck) is missing from the Sheet.
  const used = new Set(S.flatMap((s) => [...s.subs.flatMap(([, r]) => r.map(([id]) => id)), ...(s.grid ? s.grid.cell.flat().filter(Boolean) : [])]));
  const home = (g) => ({ 'g-stands': 'stands', rigging: 'rail', 'g-exp': 'exp', hardware: 'hw' }[g.gear]
    || (g.gear === 'flags' ? (/Bounce|textile/i.test(g.type) ? 'bounce' : /frame|rag/i.test(g.type) ? 'oh' : 'flags')
      : g.gear === 'wood' ? (/sand|shot/.test(g.id) ? 'bags' : 'boxes') : g.gear === 'g-carts' ? (/ladder/.test(g.id) ? 'ladders' : 'carts') : ''));
  G.filter((g) => !used.has(g.id) && home(g)).forEach((g) => { const s = S.find((x) => x.k === home(g)); let m = s.subs.find(([t]) => t === 'More');
    if (!m) s.subs.push(m = ['More', []]); m[1].push([g.id, g.name]); });
  window.GRIPSHEET = S;
})();
