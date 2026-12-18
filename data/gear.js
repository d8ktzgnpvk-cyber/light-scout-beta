/*
  Gear Order — general gear (not tied to one light): stands, distro, control, power, other; and grip.
  Generic item types with sizes (brand models can come later). Each item joins window.ACCESSORIES with `gear` set,
  so it orders, saves, versions and shares exactly like an order's own (loose) accessories.

    gear:  step (Lighting tab) or category (Grip tab) — see GEAR_STEPS in app.js
    type:  filter group inside the step
    meta:  one short line of specs
    pin:   'baby' | 'junior' (stands)       kg: max load (stands)       amps: rating (distro/power)
*/
(() => {
  const G = [];
  const add = (gear, type, rows) => rows.forEach(([id, name, meta, x]) => G.push({ id: `g-${id}`, gear, type, name, meta, ...(x || {}) }));

  // ───────── Lighting › Stands ─────────
  add('stands', 'Baby stands', [
    ['kit-stand', 'Kit stand, aluminium', 'Baby 5/8″ · triple riser · to 10′ · 5 kg', { pin: 'baby', kg: 5 }],
    ['baby-2r', 'Baby stand, double riser', 'Baby 5/8″ · steel · to 7′', { pin: 'baby', kg: 9 }],
    ['beefy-baby', 'Beefy baby, triple riser', 'Baby 5/8″ · steel · to 12′4″ · 10 kg', { pin: 'baby', kg: 10 }],
    ['beefy-baby-rml', 'Beefy baby, Rocky Mountain leg', 'Baby 5/8″ · levelling leg for slopes and stairs', { pin: 'baby', kg: 10 }],
    ['lowboy-baby', 'Low boy baby', 'Baby 5/8″ · low angle · to 3′', { pin: 'baby', kg: 9 }],
    ['baby-roller', 'Baby roller', 'Baby 5/8″ · wheels · to 11′', { pin: 'baby', kg: 14 }],
    ['preemie', 'Mini / preemie stand', 'Baby 5/8″ · tabletop · to 3′', { pin: 'baby', kg: 4 }],
  ]);
  add('stands', 'Junior / combo', [
    ['low-combo', 'Low combo stand', 'Junior 1-1/8″ · double riser · to 6′3″ · 25 kg', { pin: 'junior', kg: 25 }],
    ['combo-2r', 'Combo stand, double riser', 'Junior 1-1/8″ + pop-up baby pin · to 9′ · 36 kg', { pin: 'junior', kg: 36 }],
    ['combo-3r', 'Combo stand, triple riser', 'Junior 1-1/8″ + pop-up baby pin · to 12′4″ · 36 kg', { pin: 'junior', kg: 36 }],
    ['combo-3r-alu', 'Combo stand, triple riser, aluminium', 'Junior 1-1/8″ · lighter · to 12′ · 23 kg', { pin: 'junior', kg: 23 }],
    ['senior', 'Senior stand', 'Junior 1-1/8″ · heavy duty · 10K/12K class', { pin: 'junior', kg: 60 }],
  ]);
  add('stands', 'Rollers & overhead', [
    ['junior-roller', 'Junior roller', 'Junior 1-1/8″ · wheels · to 11′8″', { pin: 'junior', kg: 36 }],
    ['med-roller', 'Medium overhead roller', 'Junior 1-1/8″ · wheels · triple riser', { pin: 'junior', kg: 45 }],
    ['hi-roller', 'Hi roller', 'Junior 1-1/8″ · wheels · to 14′', { pin: 'junior', kg: 45 }],
    ['hi-hi-roller', 'Hi-hi roller', 'Junior 1-1/8″ · wheels · to 17′', { pin: 'junior', kg: 45 }],
    ['wide-base', 'Wide-base overhead roller', 'Junior 1-1/8″ · wheels · for 9K–18K heads', { pin: 'junior', kg: 70 }],
    ['mombo', 'Mombo combo', 'Junior 1-1/8″ · 4 risers · to 24′', { pin: 'junior', kg: 45 }],
    ['mini-mombo', 'Mini mombo', 'Junior 1-1/8″ · 4 risers · to 18′', { pin: 'junior', kg: 36 }],
  ]);
  add('stands', 'Crank stands', [
    ['crank', 'Crank stand', 'Junior 1-1/8″ · geared · to 13′ · 70 kg', { pin: 'junior', kg: 70 }],
    ['minivator', 'Mini-Vator / Crankovator', 'Junior 1-1/8″ · geared · to 11′', { pin: 'junior', kg: 45 }],
    ['roadrunner', 'Roadrunner wind-up', 'Junior 1-1/8″ · heavy wind-up · to 22′', { pin: 'junior', kg: 90 }],
  ]);
  add('stands', 'Stand add-ons', [
    ['wheels-combo', 'Wheel set, combo stand', 'Set of 3 locking wheels'],
    ['wheels-mombo', 'Wheel set, mombo', 'Set of 3 locking wheels'],
    ['ext-baby', 'Stand extension, baby', 'Baby 5/8″ · adds about 2′'],
    ['ext-junior', 'Stand extension, junior', 'Junior 1-1/8″ · adds about 2′'],
    ['jr-baby-adapt', 'Junior-to-baby adapter', 'Turns a junior receiver into a baby pin'],
    ['triple-header-baby', 'Triple header, baby', 'Three baby pins on one stand'],
    ['triple-header-jr', 'Triple header, junior', 'Three junior receivers on one stand'],
    ['boom-light', 'Lightweight boom arm', 'Baby 5/8″ · for small heads'],
  ]);
  add('stands', 'Sandbags', [
    ['sand-15', 'Sandbag, 15 lb', 'Shot / sand'],
    ['sand-25', 'Sandbag, 25 lb', 'Shot / sand'],
    ['sand-35', 'Sandbag, 35 lb', 'Shot / sand'],
  ]);

  // ───────── Lighting › Distro ─────────
  add('distro', 'Feeder', [
    ['cam-20-25', 'Camlock feeder 2/0, 25′', '5-wire set · 2/0', { amps: 300 }],
    ['cam-20-50', 'Camlock feeder 2/0, 50′', '5-wire set · 2/0', { amps: 300 }],
    ['cam-20-100', 'Camlock feeder 2/0, 100′', '5-wire set · 2/0', { amps: 300 }],
    ['cam-40-50', 'Camlock feeder 4/0, 50′', '5-wire set · 4/0', { amps: 400 }],
    ['cam-40-100', 'Camlock feeder 4/0, 100′', '5-wire set · 4/0', { amps: 400 }],
    ['cam-2-50', 'Camlock feeder #2, 50′', '5-wire set · #2', { amps: 150 }],
    ['cam-tails', 'Camlock tails', '5-wire tie-in tails'],
    ['cam-tee', 'Camlock tee / turnaround', 'Split or join feeder'],
  ]);
  add('distro', 'Boxes', [
    ['spider-400', 'Spider box, 400 A', 'Camlock in & through · 100 A Bates outs', { amps: 400 }],
    ['spider-200', 'Spider box, 200 A', 'Camlock in & through', { amps: 200 }],
    ['bull-200', 'Bull switch, 200 A', 'Camlock · main disconnect', { amps: 200 }],
    ['bull-100', 'Bull switch, 100 A', '100 A Bates · disconnect', { amps: 100 }],
    ['lunch-100', 'Lunch box, 100 A', '100 A Bates in · 5 × 20 A duplex', { amps: 100 }],
    ['gang-60', 'Gang box, 60 A', '60 A Bates in · 20 A Edison outs', { amps: 60 }],
    ['spider-l21', 'L21-30 spider box', 'Event style · L21-30 in & through', { amps: 30 }],
  ]);
  add('distro', 'Bates cable', [
    ['b100-25', '100 A Bates, 25′', 'Stage pin · #2', { amps: 100 }],
    ['b100-50', '100 A Bates, 50′', 'Stage pin · #2', { amps: 100 }],
    ['b100-100', '100 A Bates, 100′', 'Stage pin · #2', { amps: 100 }],
    ['b60-25', '60 A Bates, 25′', 'Stage pin · #6', { amps: 60 }],
    ['b60-50', '60 A Bates, 50′', 'Stage pin · #6', { amps: 60 }],
    ['b60-100', '60 A Bates, 100′', 'Stage pin · #6', { amps: 60 }],
  ]);
  add('distro', 'Stingers', [
    ['st-10', 'Stinger 10′', '12/3 · 20 A Edison', { amps: 20 }],
    ['st-25', 'Stinger 25′', '12/3 · 20 A Edison', { amps: 20 }],
    ['st-50', 'Stinger 50′', '12/3 · 20 A Edison', { amps: 20 }],
    ['st-100', 'Stinger 100′', '12/3 · 20 A Edison', { amps: 20 }],
    ['zip-50', 'Zip cord, 50′ hank', 'With add-a-taps'],
  ]);
  add('distro', 'Socapex & twist-lock', [
    ['soca-50', 'Socapex 19-pin, 50′', '6 circuits'],
    ['soca-100', 'Socapex 19-pin, 100′', '6 circuits'],
    ['soca-break-ed', 'Socapex breakout to Edison', '6 × Edison'],
    ['soca-break-sp', 'Socapex breakout to stage pin', '6 × 20 A stage pin'],
    ['l21-50', 'L21-30 cable, 50′', 'Twist-lock · 3-phase', { amps: 30 }],
    ['l630-50', 'L6-30 cable, 50′', 'Twist-lock · 208/240 V', { amps: 30 }],
  ]);
  add('distro', 'Splitters & adapters', [
    ['sp-100-60', 'Splitter 100 A → 2 × 60 A', 'Bates', { amps: 100 }],
    ['sp-100-100', 'Siamese 100 A → 2 × 100 A', 'Bates'],
    ['sp-60-20', 'Splitter 60 A → 2 × 20 A', 'Bates to Edison ("Y")', { amps: 60 }],
    ['three-fer', '3-fer 60 A → 3 × 20 A', 'Bates to Edison', { amps: 60 }],
    ['ad-100-60', 'Adapter 100 A → 60 A', 'Bates'],
    ['pig-bates-ed', 'Bates → Edison pigtail', '20 A stage pin to Edison'],
    ['ad-ed-bates', 'Edison → Bates pigtail', 'Edison to 20 A stage pin'],
    ['woodhead', 'Woodhead 60 A adapter', 'Twist-lock'],
    ['cube', 'Cube tap', '3-way Edison'],
    ['ground-lift', 'Ground lifter', '3-to-2 prong'],
    ['quad', 'Quad box', '4 × Edison on 12/3'],
  ]);
  add('distro', 'Safety', [
    ['gfci-20', 'GFCI, 20 A inline', 'Edison'],
    ['gfci-60', 'GFCI, 60 A', 'Bates'],
    ['xover-3', 'Cable crossover, 3-channel', 'Yellow jacket'],
    ['xover-5', 'Cable crossover, 5-channel', 'For feeder'],
    ['cable-mat', 'Cable mat', 'Floor protection'],
  ]);

  // ───────── Lighting › Control ─────────
  add('control', 'Consoles', [
    ['ma3-light', 'grandMA3 light', 'MA Lighting · console'],
    ['ma3-full', 'grandMA3 full-size', 'MA Lighting · console'],
    ['ma3-onpc', 'grandMA3 onPC + command wing', 'MA Lighting · laptop console'],
    ['eos-ionxe', 'ETC Ion Xe', 'ETC Eos family · console'],
    ['eos-gio', 'ETC Gio @5', 'ETC Eos family · console'],
    ['eos-element', 'ETC Element 2', 'ETC · console'],
    ['chamsys', 'ChamSys MagicQ MQ80', 'ChamSys · console'],
    ['hog', 'High End Hog 4', 'High End Systems · console'],
  ]);
  add('control', 'Tablet / app', [
    ['ipad', 'iPad control kit', 'Tablet · Luminair / Blackout'],
    ['luminair', 'Luminair (app)', 'iOS lighting control'],
    ['blackout', 'Blackout (app)', 'iOS lighting control'],
  ]);
  add('control', 'Wireless DMX', [
    ['crmx-tx', 'CRMX transmitter', 'LumenRadio / Ratpac AKS+ · 1 universe'],
    ['crmx-tx-multi', 'CRMX transmitter, multi-universe', 'LumenRadio Stardust · up to 8 universes'],
    ['crmx-rx', 'CRMX receiver', 'Ratpac Cintenna 2 / LumenRadio · per light'],
    ['crmx-moonlite', 'Battery CRMX transceiver', 'LumenRadio MoonLite · on a light or cart'],
    ['art7', 'Astera ART7', 'Astera wireless DMX transmitter'],
    ['crmx-ant', 'CRMX antenna kit', 'Stand mount'],
  ]);
  add('control', 'Network & data', [
    ['node-2', 'Art-Net / sACN node, 2-port', 'Ethernet to DMX'],
    ['node-8', 'Art-Net / sACN node, 8-port', 'Ethernet to DMX'],
    ['opto', 'DMX opto-splitter', '1 in · 6 out'],
    ['switch', 'Network switch', 'Gigabit · PoE'],
    ['dmx5-25', 'DMX cable 5-pin, 25′', 'XLR5'],
    ['dmx5-50', 'DMX cable 5-pin, 50′', 'XLR5'],
    ['dmx5-100', 'DMX cable 5-pin, 100′', 'XLR5'],
    ['dmx-3-5', 'DMX adapter 3-pin ↔ 5-pin', 'Turnaround'],
    ['dmx-term', 'DMX terminator', 'XLR5'],
    ['etherc-100', 'Ethercon cable, 100′', 'Cat6'],
  ]);
  add('control', 'Dimmers', [
    ['dim-1k', 'Hand dimmer, 1K', 'Squeezer · 1000 W'],
    ['dim-2k', 'Hand dimmer, 2K', 'Squeezer · 2000 W'],
    ['dim-6k', 'Dimmer, 6K', 'Single channel'],
    ['dim-12k', 'Dimmer, 12K', 'Single channel · Ratpac'],
    ['dim-6x24', 'Dimmer pack 6 × 2.4 kW', 'Quiet film dimmer · Edison'],
    ['dim-3x12', 'Dimmer pack 3 × 12 kW', 'Quiet film dimmer'],
    ['dim-24', 'Dimmer rack, 24-channel', 'Ratpac Duo / ETC Sensor'],
    ['dim-led', 'Low-wattage LED dimmer', 'Ratpac 12 × 200'],
    ['variac', 'Variac', 'Manual dimmer'],
  ]);
  add('control', 'Other control', [
    ['dmx-tester', 'DMX tester', 'Swisson / Enttec'],
    ['media-srv', 'Pixel mapping / media server', 'Effects and pixel tape'],
  ]);

  // ───────── Lighting › Power ─────────
  add('power', 'Generators', [
    ['gen-2k', 'Inverter generator, 2,200 W', 'Putt-putt · quiet · Edison', { amps: 18 }],
    ['gen-3k', 'Inverter generator, 3,000 W', 'Putt-putt · quiet', { amps: 25 }],
    ['gen-7k', 'Inverter generator, 7,000 W', 'Putt-putt · 60 A out', { amps: 58 }],
    ['tow-400', 'Tow plant, 400 A', '3-phase · Camlock out', { amps: 400 }],
    ['tow-600', 'Tow plant, 600 A', '3-phase · Camlock out', { amps: 600 }],
    ['tow-1000', 'Tow plant, 1,000 A', '3-phase · Camlock out', { amps: 1000 }],
    ['tow-1400', 'Tow plant, 1,400 A', '3-phase · Camlock out', { amps: 1400 }],
  ]);
  add('power', 'Battery', [
    ['bat-station', 'Battery power station', 'Silent · ~2 kWh · Edison', { amps: 20 }],
    ['bat-cart', 'Battery cart', 'Silent · ~10 kWh · Bates out', { amps: 60 }],
  ]);
  add('power', 'Tie-in', [
    ['tie-in', 'Tie-in kit', 'Electrician-installed · Camlock tails'],
    ['transformer', 'Step-down transformer', '480 V → 208/120 V'],
    ['transfer', 'Transfer switch', 'Generator / shore power'],
  ]);

  // ───────── Lighting › Other ─────────
  add('other', 'Carts', [
    ['cart-head', 'Head / lamp cart', 'Magliner or Backstage'],
    ['cart-cable', 'Cable cart', 'Stingers and Bates'],
    ['cart-distro', 'Distro cart', 'Boxes and feeder'],
    ['cart-stand', 'Combo-stand cart', 'Holds about 10 stands'],
    ['cart-gel', 'Gel / expendables cart', ''],
    ['cart-dimmer', 'Dimmer / control cart', 'Console and nodes'],
    ['cart-taco', 'Taco cart', 'Mixed G&E'],
  ]);
  add('other', 'Globes', [
    ['bulb-spare', 'Spare lamps kit', 'Globes for tungsten heads'],
    ['bulb-practical', 'Practical bulbs kit', 'Household LED / tungsten'],
  ]);
  add('other', 'Gel & diffusion', [
    ['gel-cto', 'Full CTO', 'Roll'], ['gel-cto-h', '½ CTO', 'Roll'], ['gel-cto-q', '¼ CTO', 'Roll'], ['gel-cto-e', '⅛ CTO', 'Roll'],
    ['gel-ctb', 'Full CTB', 'Roll'], ['gel-ctb-h', '½ CTB', 'Roll'], ['gel-ctb-q', '¼ CTB', 'Roll'], ['gel-ctb-e', '⅛ CTB', 'Roll'],
    ['gel-pg', 'Full plus green', 'Roll'], ['gel-pg-h', '½ plus green', 'Roll'], ['gel-pg-q', '¼ plus green', 'Roll'], ['gel-pg-e', '⅛ plus green', 'Roll'],
    ['gel-mg', 'Full minus green', 'Roll'], ['gel-mg-h', '½ minus green', 'Roll'], ['gel-mg-q', '¼ minus green', 'Roll'], ['gel-mg-e', '⅛ minus green', 'Roll'],
    ['gel-nd', 'ND .3', 'Roll'], ['gel-nd-6', 'ND .6', 'Roll'], ['gel-nd-9', 'ND .9', 'Roll'], ['gel-nd-12', 'ND 1.2', 'Roll'],
    ['gel-216', '216 full white diffusion', 'Roll'],
    ['gel-250', '250 half white diffusion', 'Roll'],
    ['gel-251', '251 quarter white diffusion', 'Roll'],
    ['gel-grid', 'Full grid cloth', 'Roll'], ['gel-grid-h', '½ grid cloth', 'Roll'], ['gel-grid-q', '¼ grid cloth', 'Roll'],
    ['gel-hampshire', 'Hampshire frost 253', 'Roll'],
    ['gel-opal', 'Opal 410', 'Roll'],
  ]);
  add('other', 'Expendables', [
    ['tape-gaff', 'Gaffer tape, 2″ black', 'Roll'], ['tape-gaff-w', 'Gaffer tape, 2″ white', 'Roll'], ['tape-gaff-g', 'Gaffer tape, 2″ grey', 'Roll'],
    ['tape-paper', 'Paper tape, 1″ black', 'Roll'], ['tape-paper-2', 'Paper tape, 2″ black', 'Roll'],
    ['blackwrap', 'Black wrap, 24″', 'Roll'], ['blackwrap-12', 'Black wrap, 12″', 'Roll'],
    ['cinefoil', 'Cinefoil, 24″', 'Roll'], ['cinefoil-12', 'Cinefoil, 12″', 'Roll'],
    ['c47', 'C-47s', 'Box'],
    ['elec-tape', 'Electrical tape', 'Coloured set'],
    ['tie-line', 'Tie-line', 'Black #4'],
  ]);

  // ───────── Grip ─────────
  add('g-stands', 'C-stands', [
    ['cs-40', 'C-stand 40″ w/ arm & head', 'Baby 5/8″ · sliding leg'],
    ['cs-20', 'C-stand 20″ w/ arm & head', 'Baby 5/8″'],
    ['cs-30', 'C-stand 30″', 'Baby 5/8″'],
    ['cs-turtle', 'C-stand, turtle base', 'Removable riser'],
    ['cs-plus', 'C+ stand', 'Spring-loaded risers'],
  ]);
  add('g-stands', 'Stands', [
    ['g-combo', 'Combo stand, triple riser', 'Junior 1-1/8″ · for frames and arms'],
    ['g-hihi', 'Hi-hi roller', 'For overhead frames'],
    ['g-mombo', 'Mombo combo', '4 risers · to 24′'],
    ['g-lowboy', 'Low boy combo', 'Junior · low'],
  ]);
  add('hardware', 'Heads & arms', [
    ['gh-25', 'Grip head, 2.5″', 'Gobo head'], ['gh-45', 'Grip head, 4.5″', 'Lollipop'],
    ['ga-20', 'Gobo arm, 20″', ''], ['ga-40', 'Gobo arm, 40″', ''],
    ['offset-baby', 'Offset arm, baby', ''], ['offset-jr', 'Offset arm, junior', ''],
    ['side-baby', 'Side arm, baby', ''], ['side-jr', 'Side arm, junior', ''],
    ['drop-baby', 'Drop-down arm, baby', ''], ['drop-jr', 'Drop-down arm, junior', ''],
    ['menace', 'Menace arm kit', 'Junior · 8′–12′'],
  ]);
  add('hardware', 'Clamps', [
    ['mafer', 'Mafer clamp', 'Baby pin'], ['super-mafer', 'Super mafer', 'Baby pin'],
    ['card-end', 'Cardellini, end jaw', ''], ['card-ctr', 'Cardellini, centre jaw', ''],
    ['cc-baby-6', 'C-clamp 6″, baby pins', ''], ['cc-baby-8', 'C-clamp 8″, baby pins', ''], ['cc-jr-8', 'C-clamp 8″, junior receiver', ''], ['cc-jr-10', 'C-clamp 10″, junior receiver', ''],
    ['pipe-baby', 'Pipe clamp, baby', ''], ['pipe-jr', 'Pipe clamp, junior', ''],
    ['chain-vise', 'Chain vise grip', 'Baby pin'], ['scissor', 'Scissor clip', 'Drop ceiling'],
    ['cheese-swivel', 'Cheeseborough, swivel', ''], ['cheese-fixed', 'Cheeseborough, fixed', ''],
    ['spring-1', 'Spring clamps #1', ''], ['spring-2', 'Spring clamps #2', ''], ['spring-3', 'Spring clamps #3', ''],
    ['platypus', 'Platypus / bead-board holder', ''], ['magic-arm', 'Magic arm with super clamp', ''],
  ]);
  add('hardware', 'Pins & mounts', [
    ['spud', 'Spud adapter, junior → baby', ''], ['pin-90', '90° baby pin', ''],
    ['nail-baby', 'Nail-on plate, baby', ''], ['nail-jr', 'Nail-on plate, junior', ''],
    ['spreader-2x4', 'Wall spreader, 2×4', ''], ['polecat-m', 'Pole cat, medium', '4′–8′'], ['polecat-l', 'Pole cat, large', '8′–15′'],
    ['suction', 'Suction cup mount', ''], ['safety-cable', 'Safety cable', 'Rated'],
  ]);
  add('rigging', 'Rigging', [
    ['speedrail-6', 'Speedrail 6′', '1-1/4″'], ['speedrail-12', 'Speedrail 12′', '1-1/4″'], ['speedrail-20', 'Speedrail 20′', '1-1/4″'],
    ['sr-fittings', 'Speedrail fittings kit', 'Tees, elbows, swivels'], ['truss-10', 'Box truss 10′', '12″'],
    ['car-rig', 'Car rig kit', 'Hostess tray / hood mount'], ['chain-motor', 'Chain motor, 1 ton', ''],
  ]);
  add('flags', 'Flags & nets', [
    ['flag-1824', 'Flag 18×24, solid', ''], ['flag-2436', 'Flag 24×36, solid', ''], ['flag-4848', 'Floppy 4×4', ''],
    ['net-s-2436', 'Single net 24×36', ''], ['net-d-2436', 'Double net 24×36', ''], ['silk-2436', 'Silk 24×36', ''],
    ['dots', 'Dots & fingers kit', ''], ['cookie', 'Cucoloris (cookie)', ''],
  ]);
  add('flags', 'Frames & rags', [
    ['fr-4', '4×4 frame', 'Empty, flat stock'], ['fr-6', '6×6 frame', 'Square stock; rags ordered separately'], ['fr-8', '8×8 frame', 'Complete, square stock'],
    ['fr-12', '12×12 frame', 'Complete, square stock'], ['fr-20', '20×20 frame', 'Complete with corners and ears'], ['fr-1220', '12×20 frame', 'Complete with corners and ears'],
    ['rag-ub', 'Ultrabounce rag', 'Size to frame'], ['rag-grif', 'Griffolyn', 'Size to frame'],
  ]);
  add('flags', 'Bounce & textiles', [
    ['showcard', 'Show card, black/white', 'One side each'], ['beadboard', 'Bead board 4×8', ''], ['foamcore', 'Foam core 4×8', ''],
    ['mirror', 'Mirror board 42×42', ''], ['duvetyne', 'Duvetyne', 'Roll'], ['muslin', 'Muslin, bleached', 'Roll'], ['muslin-n', 'Muslin, natural (unbleached)', 'Roll'],
  ]);
  add('wood', 'Wood & weights', [
    ['apple-full', 'Apple box, full', ''], ['apple-half', 'Apple box, half', ''], ['apple-qtr', 'Apple box, quarter', ''], ['apple-pan', 'Pancake', ''],
    ['cribbing', 'Cribbing crate', ''], ['wedges', 'Wedge crate', ''], ['ply', 'Plywood 4×8', '3/4″'],
    ['g-sand-25', 'Sandbag, 25 lb', ''], ['g-sand-35', 'Sandbag, 35 lb', ''], ['shot-15', 'Shot bag, 15 lb', ''],
  ]);
  add('g-carts', 'Grip carts', [
    ['gc-cstand', 'C-stand cart', ''], ['gc-flag', 'Flag cart', '4×4 / 2×3'], ['gc-frame', 'Frame / rag cart', ''],
    ['gc-apple', 'Apple box cart', ''], ['gc-sand', 'Sandbag cart', ''], ['gc-muscle', 'Muscle cart', ''], ['gc-9crate', '9-crate cart', ''],
    ['ladder-6', 'Ladder 6′', ''], ['ladder-8', 'Ladder 8′', ''], ['ladder-12', 'Ladder 12′', ''],
  ]);
  add('g-exp', 'Grip expendables', [
    ['g-gaff', 'Gaffer tape, 2″', ''], ['g-sash', 'Sash cord #8', '100′'], ['g-trick', 'Trick line', ''],
    ['g-zip', 'Zip ties', ''], ['g-dull', 'Dulling spray', ''], ['g-streaks', 'Streaks n Tips', ''],
  ]);

  window.GEAR = G;
  (window.ACCESSORIES ||= []).push(...G.map((g) => ({ ...g, brand: '', gearItem: true })));
})();
