// Regenerates the pre-painted scene pieces the site loads instead of painting them on the visitor's device:
//   seasons/<season>-boat.webp    spring, summer, autumn: the boat cut-out (bakeBoat in index.html)
//   seasons/<season>-garden.webp  all four seasons: the garden patch (paintGarden in index.html)
// Only needed if a season plate, bakeBoat or paintGarden changes.
//
//   python3 -m http.server 8000          (in the repo root, in another terminal)
//   node tools/bake-scene.js             (needs Playwright; writes PNGs to /tmp/scene-bake)
//   python3 tools/bake-scene.py          (packs them into the .webp files above)
//
// It prints each season's boat ripple colors (hi, lo); copy them into BOAT_COL in index.html.
const { chromium } = require('playwright');
const fs = require('fs');
const DIR = '/tmp/scene-bake';
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1456, height: 813 } });
  await p.goto('http://127.0.0.1:8000/');
  const out = await p.evaluate(async () => {
    scene.boatSrc = []; [0, 1, 2].forEach(i => scene.bakeBoat(i));
    while (![0, 1, 2].every(i => scene.boatSrc[i])) await new Promise(r => setTimeout(r, 100));
    const boats = [0, 1, 2].map(i => { const s = scene.boatSrc[i];
      return { hi: s.hi, lo: s.lo, parts: Object.fromEntries(['boat', 'refl', 'rope', 'bg'].map(k => [k, s[k].toDataURL('image/png')])) }; });
    const gardens = scene.seasons.map(s => { const c = document.createElement('canvas'); c.width = 640; c.height = 400;
      scene.paintGarden(c, s.name); return [s.name, c.toDataURL('image/png')]; });
    return { boats, gardens };
  });
  fs.mkdirSync(DIR, { recursive: true });
  const png = (f, url) => fs.writeFileSync(`${DIR}/${f}`, Buffer.from(url.split(',')[1], 'base64'));
  ['spring', 'summer', 'autumn'].forEach((name, i) => {
    for (const [k, url] of Object.entries(out.boats[i].parts)) png(`${name}-boat-${k}.png`, url);
    console.log(name, 'hi', out.boats[i].hi, 'lo', out.boats[i].lo);
  });
  out.gardens.forEach(([name, url]) => png(`${name}-garden.png`, url));
  await b.close();
})();
