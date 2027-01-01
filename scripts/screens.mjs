/** Frames the raw screenshots in screens/ for the site. Run: npm run screens */
import sharp from 'sharp';
const out = (name) => `src/assets/${name}.png`;
const raw = (name) => sharp(`screens/${name}`);

// The project strip: 16:10.
await raw('gallery-desktop.png').extract({ left: 280, top: 350, width: 2640, height: 1650 }).toFile(out('gallery'));
await raw('hireos-dashboard.png').extract({ left: 0, top: 0, width: 1368, height: 855 }).toFile(out('hireos'));

// The two 3D projects sit in square tiles on the home page and at full width on their own pages.
await raw('solar-system.jpg').png().toFile(out('solar'));
await raw('game-lake.png').png().toFile(out('game'));
await raw('solar-system.jpg').extract({ left: 540, top: 120, width: 830, height: 830 }).png().toFile(out('solar-square'));
await raw('game-lake.png').extract({ left: 440, top: 0, width: 1080, height: 1080 }).toFile(out('game-square'));

// Horizon is a phone app: show the part you read while moving, on a plain ground.
const W = 2000, H = 1250, phone = 720, edge = 14;
const shot = await raw('horizon-phone.png').resize({ width: phone }).png().toBuffer({ resolveWithObject: true });
const ph = shot.info.height;
const rounded = (w, h, r, fill) => Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" fill="${fill}"/></svg>`);
const screen = await sharp(shot.data).composite([{ input: rounded(phone, ph, 84, '#fff'), blend: 'dest-in' }]).png().toBuffer();
const device = await sharp(rounded(phone + edge * 2, ph + edge * 2, 98, '#1b1b1b')).composite([{ input: screen, left: edge, top: edge }]).png().toBuffer();
const visible = H - 90;
const part = await sharp(device).extract({ left: 0, top: ph + edge * 2 - visible, width: phone + edge * 2, height: visible }).png().toBuffer();
await sharp({ create: { width: W, height: H, channels: 3, background: '#e6e1d8' } })
  .composite([{ input: part, left: Math.round((W - phone) / 2 - edge), top: 0 }]).png().toFile(out('horizon'));

// Small square marks for the project switcher.
const mark = (src, box, name) => raw(src).extract(box).resize(112, 112).toFile(out(`mark-${name}`));
await mark('gallery-desktop.png', { left: 420, top: 500, width: 440, height: 440 }, 'gallery');
await sharp(Buffer.from('<svg width="112" height="112"><rect width="112" height="112" fill="#ece6da"/><rect x="36" y="36" width="40" height="40" fill="#1f4d3c"/></svg>')).png().toFile(out('mark-hireos'));
await mark('horizon-phone.png', { left: 690, top: 240, width: 260, height: 260 }, 'horizon');
await mark('solar-system.jpg', { left: 860, top: 440, width: 200, height: 200 }, 'solar');
await mark('game-lake.png', { left: 800, top: 260, width: 400, height: 400 }, 'game');

// Extra pictures for the project pages.
for (const [src, name] of [['hireos-candidates.png', 'hireos-candidates'], ['hireos-workflows.png', 'hireos-workflows'], ['solar-saturn.jpg', 'solar-saturn'], ['solar-europa.jpg', 'solar-europa'], ['game-castle.png', 'game-castle'], ['game-workshop.png', 'game-workshop'], ['firmos.png', 'firmos'], ['gallery-phone.png', 'gallery-phone'], ['horizon-phone.png', 'horizon-phone']]) {
  await raw(src).png().toFile(out(name));
}
