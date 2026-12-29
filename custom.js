/*
  Gear Order — custom items: lights, accessories, stands… the user adds because the catalog doesn't have them.

  This file knows what can be filled in for each category and turns what was typed into the same kind of object the
  catalog uses, so a custom item orders, saves, versions, shares and prints like any other. Storage, sync and the form
  are in app.js (see "Custom items").

    definition: { id: 'cu-…', k: category, f: { field: value }, off: 1 when removed from the lists, created, updated }
    category:   light | accs | stands | distro | control | power | other | grip (f.sec = the grip sheet section)
    numbers:    weights in kg, heights and lengths in m, whatever units the form showed
*/
(() => {
  const L = window.LIGHTS, A = window.ACCESSORIES, G = window.GEAR, S = window.GRIPSHEET || [];
  const typesOf = (k) => [...new Set(G.filter((g) => g.gear === k).map((g) => g.type))];
  const OTHER = (k) => (k === 'control' ? 'Other control' : 'Other');
  const PINS = [['', 'Not sure'], ['baby', 'Baby 5/8″'], ['junior', 'Junior 1-1/8″'], ['both', 'Baby + junior']];
  const YES = [['', 'No'], ['1', 'Yes']];
  const plain = (a) => a.map((x) => [x, x]);
  const mounts = (() => { const c = {}; [...L.flatMap((l) => l.mount), ...A.map((a) => a.mount).filter(Boolean)].forEach((m) => { c[m] = (c[m] || 0) + 1; });
    return Object.keys(c).filter((m) => c[m] > 1 && !/^(Baby|Junior) pin$/.test(m)).sort((x, y) => (y === 'Bowens') - (x === 'Bowens') || x.localeCompare(y)); })();

  /* Fields: [key, label, kind, options]. Kinds: text, num, kg, m (height / length), seg (few choices), sel (list), multi, area.
     `req` must be filled in; `more` sits under "More details"; `ph` is an example. */
  const T = (k, label, kind = 'text', o = {}) => ({ k, label, kind, ...o });
  const NAME = (ph) => T('name', 'Name', 'text', { req: 1, ph });
  const MAKER = (ph) => T('brand', 'Maker', 'text', { ph });
  const NOTES = T('notes', 'Notes', 'area', { ph: 'Anything the rental house should know', hint: 'Printed on the order' });
  const TYPE = (k) => T('type', 'Type', 'sel', { opts: plain([...typesOf(k).filter((t) => t !== OTHER(k)), OTHER(k)]), def: OTHER(k) }); // nothing picked: filed under Other
  const FIELDS = {
    light: [
      T('name', 'Model', 'text', { req: 1, ph: 'e.g. Skylight 600' }), MAKER('e.g. ARRI'),
      T('source', 'Source', 'seg', { opts: [['LED', 'LED'], ['HMI', 'HMI'], ['Tungsten', 'Tungsten']], def: 'LED' }),
      T('color', 'Color', 'sel', { opts: [['daylight', 'Daylight'], ['bicolor', 'Bi-color'], ['fullcolor', 'Full color'], ['tungsten', 'Tungsten']], def: 'bicolor' }),
      T('cct0', 'Color temp from', 'num', { unit: 'K', half: 1, min: 1000, max: 20000, def: 2700 }), T('cct1', 'to', 'num', { unit: 'K', half: 1, min: 1000, max: 20000, def: 6500 }),
      T('watts', 'Power draw', 'num', { req: 1, unit: 'W', min: 1, max: 100000, ph: 'e.g. 600' }),
      T('form', 'Type', 'sel', { opts: [['point', 'Point source'], ['fresnel', 'Fresnel'], ['openface', 'Open face / PAR'], ['panel', 'Panel / soft'], ['tube', 'Tube'], ['linear', 'Batten / bar'], ['mat', 'Mat'], ['pocket', 'Pocket / mini'], ['profile', 'Ellipsoidal / profile'], ['movewash', 'Moving head'], ['strobe', 'Strobe'], ['decor', 'Practical / decorative']], def: 'point' }),
      T('kg', 'Head weight', 'kg', { more: 1, half: 1 }), T('boxKg', 'Ballast / box', 'kg', { more: 1, half: 1 }),
      T('pin', 'Stand mount', 'sel', { more: 1, opts: PINS }), T('mount', 'Accessory mount', 'sel', { more: 1, opts: [['', 'None / not sure'], ...plain(mounts)], hint: 'Accessories with this mount will show for the light' }),
      T('battery', 'Runs on battery', 'seg', { more: 1, opts: YES }), T('ctl', 'Control', 'multi', { more: 1, opts: plain(['On-board', 'DMX/RDM', 'CRMX', 'Bluetooth app', 'Art-Net/sACN']) }),
      T('ip', 'Weather rating', 'text', { more: 1, ph: 'e.g. IP65' }), { ...NOTES, more: 1 }],
    accs: [
      NAME('e.g. 5′ Octa softbox'), MAKER('e.g. Chimera'),
      T('type', 'Type', 'sel', { opts: [...plain(['Softbox', 'Lantern', 'Dome', 'Diffusion', 'Grid', 'Reflector', 'Barn doors', 'Fresnel', 'Projection']), ['Speed ring', 'Speed ring'], ['Adapter', 'Adapter'], ...plain(['Rigging', 'Power', 'Cable', 'Control', 'Case']), ['Part', 'Other']], def: 'Part' }),
      T('size', 'Size', 'text', { ph: 'e.g. 5′ or 24×32″' }),
      T('fit', 'Fits', 'sel', { opts: [['any', 'Any light'], ['mount', 'Lights with one mount']], def: 'any' }),
      T('mount', 'Mount', 'sel', { opts: plain(mounts), when: ['fit', 'mount'] }),
      T('sku', 'Part number', 'text', { more: 1 }), { ...NOTES, more: 1 }],
    stands: [NAME('e.g. Long John Silver Jr'), MAKER('e.g. Matthews'), TYPE('stands'), T('pin', 'Pin', 'sel', { opts: PINS }),
      T('high', 'Max height', 'm', { half: 1 }), T('kg', 'Max load', 'kg', { half: 1 }), T('wheels', 'Wheels', 'seg', { opts: YES }), { ...NOTES, more: 1 }],
    distro: [NAME('e.g. 200 A tap box'), MAKER('e.g. Lex'), TYPE('distro'), T('amps', 'Amps', 'num', { unit: 'A', half: 1, min: 1, max: 5000 }),
      T('volts', 'Voltage', 'sel', { half: 1, opts: [['', 'Not set'], ...plain(['120 V', '120/208 V', '120/240 V', '208 V', '240 V', '480 V'])] }),
      T('conIn', 'Input', 'text', { ph: 'e.g. Camlock' }), T('conOut', 'Output', 'text', { ph: 'e.g. 6× 60 A Bates' }), T('len', 'Length', 'm', {}), { ...NOTES, more: 1 }],
    control: [NAME('e.g. Wireless DMX node'), MAKER('e.g. LumenRadio'), TYPE('control'), T('proto', 'Works with', 'multi', { opts: plain(['DMX', 'RDM', 'CRMX', 'W-DMX', 'Art-Net', 'sACN', 'Bluetooth', 'Wi-Fi']) }),
      T('uni', 'Universes', 'num', { half: 1, min: 1, max: 9999 }), T('chan', 'Channels', 'num', { half: 1, min: 1, max: 99999 }), T('pwr', 'Powered by', 'text', { more: 1, ph: 'e.g. USB-C, 120 V' }), { ...NOTES, more: 1 }],
    power: [NAME('e.g. Battery station 3600'), MAKER('e.g. Honda'), TYPE('power'), T('kw', 'Output', 'num', { unit: 'kW', half: 1, dec: 1, min: 0.01, max: 5000 }), T('amps', 'Amps', 'num', { unit: 'A', half: 1, min: 1, max: 10000 }),
      T('volts', 'Voltage', 'sel', { opts: [['', 'Not set'], ...plain(['120 V', '120/240 V', '120/208 V', '208 V 3-phase', '480 V 3-phase', '48 V DC', '28 V DC', '14.4 V DC'])] }),
      T('fuel', 'Runs on', 'sel', { opts: [['', 'Not set'], ...plain(['Gas', 'Diesel', 'Propane', 'Battery', 'House power'])] }), T('con', 'Outlets', 'text', { more: 1, ph: 'e.g. 1× 60 A Bates, 4× Edison' }), { ...NOTES, more: 1 }],
    other: [NAME('e.g. Rain hood'), MAKER(''), TYPE('other'), T('size', 'Size', 'text', { ph: 'e.g. 48″ × 25′' }), T('unit', 'Counted by', 'sel', { opts: [['', 'Each'], ...plain(['Roll', 'Sheet', 'Box', 'Bag', 'Set', 'Yard'])] }), { ...NOTES, more: 1 }],
  };
  // Grip: every sheet section has its own few fields between the name and the notes.
  const SIZE = (ph) => T('size', 'Size', 'text', { ph });
  const FABRIC = T('mat', 'Material', 'text', { ph: 'e.g. Half silk' });
  const LOAD = (o) => T('kg', 'Max load', 'kg', o);
  const SEC = {
    stands: ['g-stands', 'e.g. 60″ C-stand', [T('pin', 'Pin', 'sel', { opts: PINS }), T('high', 'Max height', 'm', { half: 1 }), LOAD({ half: 1 }), T('wheels', 'Wheels', 'seg', { opts: YES })]],
    flags: ['flags', 'e.g. Cookie, 24×36', [SIZE('e.g. 24×36″'), FABRIC]],
    oh: ['flags', 'e.g. 16×16 frame', [SIZE('e.g. 16×16′'), FABRIC]],
    bounce: ['flags', 'e.g. 6×6 Ultrabounce', [SIZE('e.g. 6×6′'), FABRIC]],
    bags: ['wood', 'e.g. 50 lb shot bag', [T('kg', 'Weight', 'kg')]],
    rail: ['rigging', 'e.g. 14′ Speedrail', [T('len', 'Length', 'm', { half: 1 }), T('dia', 'Diameter', 'text', { half: 1, ph: 'e.g. 1½″' })]],
    boxes: ['wood', 'e.g. Family set', [SIZE('e.g. 4×4×12″')]],
    ladders: ['g-carts', 'e.g. 16′ A-frame ladder', [T('high', 'Height', 'm', { half: 1 }), LOAD({ half: 1 })]],
    hw: ['hardware', 'e.g. Super mafer', [T('fits', 'Fits', 'text', { ph: 'e.g. Baby pin, 2″ pipe' }), LOAD()]],
    carts: ['g-carts', 'e.g. Scenery cart', [SIZE('e.g. 30×60″'), T('wheels', 'Wheels', 'seg', { opts: YES })]],
    exp: ['g-exp', 'e.g. Pink gaffer tape', [SIZE('e.g. 2″ × 55 yd'), T('unit', 'Counted by', 'sel', { opts: [['', 'Each'], ...plain(['Roll', 'Sheet', 'Box', 'Bag', 'Set', 'Yard'])] })]],
  };
  const KINDS = { light: 'light', accs: 'accessory', stands: 'stand', distro: 'distro item', control: 'control item', power: 'power item', other: 'item', grip: 'grip item' };
  const SECNAME = { stands: 'stand', flags: 'flag or scrim', oh: 'overhead', bounce: 'bounce or mirror', bags: 'sandbag', rail: 'speedrail or pipe', boxes: 'box or cribbing', ladders: 'ladder or parallel', hw: 'hardware', carts: 'cart', exp: 'expendable' };
  const fields = (k, sec = '') => (k !== 'grip' ? FIELDS[k] : [NAME((SEC[sec] || SEC.hw)[1]), MAKER('e.g. Matthews'), ...(SEC[sec] || SEC.hw)[2], { ...NOTES, more: 1 }]);
  const noun = (k, sec) => (k === 'grip' ? SECNAME[sec] || 'grip item' : KINDS[k]);

  /* Definitions also arrive from the account and from shared links, so every value is checked: known fields only, choices
     from their list, numbers in range, and text without characters that could be read as markup. */
  const txt = (v, n) => String(v ?? '').replace(/[<>\u0000-\u0009\u000b-\u001f\u007f]/g, '').replace(/"/g, '″').slice(0, n).trim();
  function clean(d) {
    if (!d || typeof d !== 'object' || !/^cu-[a-z0-9]{6,24}$/.test(d.id || '') || !Object.hasOwn(KINDS, d.k)) return null;
    const src = d.f && typeof d.f === 'object' ? d.f : {}, f = {};
    if (d.k === 'grip') f.sec = Object.hasOwn(SEC, src.sec) ? src.sec : 'hw';
    fields(d.k, f.sec).forEach((x) => { let v = src[x.k];
      if (v == null || v === '') return;
      if (x.kind === 'num' || x.kind === 'kg' || x.kind === 'm') { v = +v; if (!Number.isFinite(v) || v <= 0) return; v = Math.min(x.max ?? 10000, Math.max(x.min ?? 0, v)); f[x.k] = Math.round(v * 1000) / 1000; }
      else if (x.kind === 'multi') { const a = (Array.isArray(v) ? v : []).filter((y) => x.opts.some(([o]) => o === y)); if (a.length) f[x.k] = [...new Set(a)]; }
      else if (x.opts) { if (x.opts.some(([o]) => o === v)) f[x.k] = v; }
      else { v = txt(x.kind === 'area' ? v : String(v).replace(/\s+/g, ' '), x.kind === 'area' ? 400 : 80); if (v) f[x.k] = v; } });
    if (d.k === 'accs' && /^[a-z0-9-]{3,60}$/i.test(src.lid || '')) f.lid = src.lid; // "Fits: this light only"
    if (d.k === 'accs' && src.fit === 'light' && f.lid) f.fit = 'light';
    if (!f.name) return null;
    return { id: d.id, k: d.k, f, ...(d.off ? { off: 1 } : {}), created: +d.created || 0, updated: +d.updated || 0 };
  }

  const API = { imp: () => true };
  const KG_LB = 2.20462, M_FT = 3.28084, r1 = (n) => String(Math.round(n * 10) / 10);
  const kgTxt = (v) => (API.imp() ? `${r1(v * KG_LB)} lb` : `${r1(v)} kg`), mTxt = (v) => (API.imp() ? `${r1(v * M_FT)}′` : `${r1(v)} m`);
  const pinTxt = { baby: 'Baby 5/8″', junior: 'Junior 1-1/8″', both: 'Junior 1-1/8″ + baby 5/8″' };
  // The one-line description under a name, and in brackets on the order.
  function metaOf(d) {
    const f = d.f, bag = d.k === 'grip' && f.sec === 'bags';
    return [f.size, f.mat, pinTxt[f.pin], f.high && (f.sec === 'ladders' ? mTxt(f.high) : `to ${mTxt(f.high)}`), f.wheels && 'wheels', f.kw && `${f.kw} kW`, f.amps && `${f.amps} A`, f.volts, f.fuel,
      f.conIn && `in: ${f.conIn}`, f.conOut && `out: ${f.conOut}`, f.con, f.len && mTxt(f.len), f.dia, f.fits && `fits ${f.fits}`, (f.proto || []).join(' / '),
      f.uni && `${f.uni} universe${f.uni === 1 ? '' : 's'}`, f.chan && `${f.chan} ch`, f.pwr, f.kg && (bag ? kgTxt(f.kg) : `holds ${kgTxt(f.kg)}`), f.unit && `per ${f.unit.toLowerCase()}`, f.notes?.replace(/\s+/g, ' ')].filter(Boolean).join(' · ');
  }
  // Brightness tier: what catalog lights of the same source and about the same wattage have.
  const BASE = L.map((l) => [l.source, l.powerW, l.tier]);
  const tierOf = (src, w) => { const near = BASE.filter((x) => x[0] === src && x[1] > 0).map((x) => [Math.abs(Math.log(x[1] / w)), x[2]]).sort((a, b) => a[0] - b[0]).slice(0, 5).map((x) => x[1]).sort(); return near[near.length >> 1] || 1; };
  const ACAT = { Softbox: 'Softboxes & lanterns', Lantern: 'Softboxes & lanterns', Dome: 'Softboxes & lanterns', Rigging: 'Rigging', Power: 'Power & cables', Cable: 'Power & cables', Control: 'Control', Case: 'Cases', 'Speed ring': 'Rings & adapters', Adapter: 'Rings & adapters', Part: 'Modifier parts' };
  function item(d) {
    const f = d.f;
    if (d.k === 'light') {
      const col = f.color || (f.source === 'HMI' ? 'daylight' : f.source === 'Tungsten' ? 'tungsten' : 'bicolor');
      const def = { daylight: [5600, 5600], tungsten: [3200, 3200], bicolor: [2700, 6500], fullcolor: [2700, 6500] }[col];
      const c = [f.cct0 || f.cct1 || def[0], f.cct1 || f.cct0 || def[1]].sort((x, y) => x - y), w = f.watts || 1;
      return { id: d.id, custom: true, brand: f.brand || 'Custom', model: f.name, series: '', source: f.source || 'LED', color: col, form: f.form || 'point', cct: c, cri: null, tlci: null, tm30: null, powerW: w,
        battery: f.battery ? 'Yes' : null, ip: f.ip || null, headKg: f.kg ?? null, boxKg: f.boxKg ?? 0, beam: '', mount: [f.mount, f.pin === 'both' ? 'Junior pin' : f.pin && (f.pin === 'baby' ? 'Baby pin' : 'Junior pin'), f.pin === 'both' && 'Baby pin'].filter(Boolean),
        control: f.ctl || [], noise: null, photo: [], tier: tierOf(f.source || 'LED', w), notes: f.notes || '' };
    }
    if (d.k === 'accs') return { id: d.id, custom: true, brand: f.brand || 'Custom', name: `${f.name}${f.size ? `, ${f.size}` : ''}`, type: f.type || 'Part', cat: ACAT[f.type || 'Part'] || 'Optics', sku: f.sku || '', desc: f.notes || '', src: 'custom',
      ...(f.fit === 'light' ? { fits: [f.lid] } : f.fit === 'mount' && f.mount ? { mount: f.mount } : { anyFit: true, fits: [] }) };
    const sec = d.k === 'grip' ? S.find((s) => s.k === f.sec) || { t: 'Custom' } : null;
    return { id: d.id, custom: true, gear: sec ? SEC[f.sec][0] : d.k, type: sec ? sec.t : f.type || OTHER(d.k), name: f.brand && !f.name.toLowerCase().startsWith(f.brand.toLowerCase()) ? `${f.brand} ${f.name}` : f.name, brand: '', meta: metaOf(d), gearItem: true,
      ...(f.pin ? { pin: f.pin === 'both' ? 'junior' : f.pin } : {}), ...(f.kg ? { kg: f.kg } : {}) };
  }

  Object.assign(API, { fields, noun, clean, item, SEC, KINDS, newId: () => `cu-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8).padEnd(6, '0')}` });
  window.Custom = API;
})();
