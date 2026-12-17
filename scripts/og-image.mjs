// Makes public/og-image.jpeg, the 1200 x 630 card that X, LinkedIn, Slack, and Discord
// show for a shared weproxa.com link. Run it with `pnpm og-image` after the app icon,
// the main window screenshot, or the wording below changes, then raise the `?v=` in
// astro.config.mjs so those sites fetch the new card.
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const WIDTH = 1200;
const HEIGHT = 630;

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const ICON = root('marketing/app-icon.png');
const SCREENSHOT = root('src/assets/home/main-window.png');
const OUTPUT = root('public/og-image.jpeg');

const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const background = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#17181c"/>
      <stop offset="1" stop-color="#1e1b4b"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.2" r="0.7">
      <stop offset="0" stop-color="#6366f1" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#6366f1" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <rect width="100%" height="100%" fill="url(#glow)"/>
</svg>`);

const text = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <text x="72" y="268" font-family="${FONT}" font-size="78" font-weight="700" fill="#ffffff">WePROXA</text>
  <text x="74" y="330" font-family="${FONT}" font-size="34" font-weight="500" fill="#c7d2fe">HTTP/HTTPS proxy debugger</text>
  <text x="74" y="374" font-family="${FONT}" font-size="34" font-weight="500" fill="#c7d2fe">for macOS, Windows, and Linux</text>
  <text x="74" y="444" font-family="${FONT}" font-size="24" fill="#c0c2c7">Inspect, mock, and replay traffic.</text>
  <text x="74" y="478" font-family="${FONT}" font-size="24" fill="#c0c2c7">Read AI calls. Connect AI agents.</text>
  <text x="74" y="566" font-family="${FONT}" font-size="26" font-weight="600" fill="#ffffff">weproxa.com</text>
</svg>`);

const icon = await sharp(ICON).resize(104, 104).png().toBuffer();

// The window starts right of the text and runs off the card's right and bottom edges.
const SHOT_LEFT = 600;
const SHOT_TOP = 150;
const shot = await sharp(SCREENSHOT).resize({ width: 860 }).png().toBuffer();
const visibleShot = await sharp(shot)
  .extract({ left: 0, top: 0, width: WIDTH - SHOT_LEFT, height: HEIGHT - SHOT_TOP })
  .toBuffer();

await sharp(background)
  .composite([
    { input: visibleShot, left: SHOT_LEFT, top: SHOT_TOP },
    { input: icon, left: 68, top: 96 },
    { input: text, left: 0, top: 0 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(OUTPUT);

console.log(`Wrote ${OUTPUT}`);
