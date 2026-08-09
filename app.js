'use strict';

/* =========================================================
   HH Goa 2026 · Frame / ID Card Generator
   Canvas-based composite → PNG download + X share
   ========================================================= */

const W = 1080;
const H = 1350;
const canvas = document.getElementById('frameCanvas');
const ctx = canvas.getContext('2d');

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

/* ---------- Builder Class generator (rule-based + randomized) ---------- */
const CLASS_ADJ = [
  'Full-Stack', 'AI', 'Cloud', 'API', 'Edge', '0-day', 'Cache', 'Open-Source',
  'Night', 'Surf', 'Web3', 'DevOps', 'Bare-Metal', 'Tropical', 'Kernel',
  'Ship-It', 'Mono-Repo', 'Latency', 'Beach', 'Palm-OS',
];
const CLASS_NOUN = [
  'Nomad', 'Tinkerer', 'Wizard', 'Builder', 'Rider', 'Surfer', 'Hacker',
  'Architect', 'Pirate', 'Explorer', 'Engineer', 'Captain', 'Maverick',
  'Aficionado', 'Artisan', 'Ninja', 'Farmer', 'Slinger', 'Hermit', 'Connoisseur',
];

function randomClass() {
  const a = CLASS_ADJ[(Math.random() * CLASS_ADJ.length) | 0];
  const n = CLASS_NOUN[(Math.random() * CLASS_NOUN.length) | 0];
  return a + ' ' + n;
}

/* ---------- State ---------- */
const state = {
  mode: 'single', // 'single' | 'team'
  members: [
    { photo: null, name: '', stack: '', cls: randomClass() },
    { photo: null, name: '', stack: '', cls: randomClass() },
    { photo: null, name: '', stack: '', cls: randomClass() },
  ],
};

/* ---------- Precomputed decorations ---------- */
const STARS = Array.from({ length: 52 }, () => ({
  x: Math.random() * W,
  y: Math.random() * 640,
  r: Math.random() * 2 + 0.6,
  a: Math.random() * 0.45 + 0.15,
}));

/* ---------- tiny helpers ---------- */
const escAttr = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const F = {
  display: (px, w = 700) => `${w} ${px}px "Unbounded", sans-serif`,
  body: (px, w = 500) => `${w} ${px}px "Space Grotesk", sans-serif`,
};

function rr(x, y, w, h, r) {
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawText(text, font, x, y, fill, align = 'center', ls = '') {
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  if (ls && 'letterSpacing' in ctx) ctx.letterSpacing = ls;
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
  if (ls && 'letterSpacing' in ctx) ctx.letterSpacing = '0px';
}

function chipGrad(x0, x1) {
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, '#ffd166');
  g.addColorStop(0.55, '#ff9d4d');
  g.addColorStop(1, '#ff5e62');
  return g;
}

function chip(cx, y, text, font, h, pad, fill, stroke, textFill) {
  ctx.font = font;
  const w = ctx.measureText(text).width + pad * 2;
  rr(cx - w / 2, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  ctx.fillStyle = textFill;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, y + h / 2 + 1);
}

/* ---------- background: tropical sunset / beach-hacker ---------- */
function drawBackground() {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#0d0618');
  sky.addColorStop(0.42, '#2b0f47');
  sky.addColorStop(0.68, '#8f2d5d');
  sky.addColorStop(0.85, '#ff7a4d');
  sky.addColorStop(1, '#ffc96b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // stars
  for (const s of STARS) {
    ctx.globalAlpha = s.a;
    ctx.fillStyle = '#ffe9c9';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // faint hacker grid dots
  ctx.fillStyle = 'rgba(255,209,102,0.10)';
  for (let x = 44; x < W; x += 46) {
    for (let y = 56; y < 460; y += 46) {
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // setting sun (peeks out below the badge)
  const glow = ctx.createRadialGradient(540, 960, 10, 540, 960, 250);
  glow.addColorStop(0, 'rgba(255,209,102,0.55)');
  glow.addColorStop(1, 'rgba(255,209,102,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(300, 700, 480, 400);
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(540, 960, 118, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff3d6';
  ctx.beginPath();
  ctx.arc(540, 960, 86, 0, Math.PI * 2);
  ctx.fill();

  // water
  const water = ctx.createLinearGradient(0, 1000, 0, H);
  water.addColorStop(0, '#0b2c4d');
  water.addColorStop(1, '#05101f');
  ctx.fillStyle = water;
  ctx.fillRect(0, 1000, W, H - 1000);

  // waves
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.beginPath();
  for (let x = 0; x <= W; x += 8) {
    const y = 1022 + Math.sin(x / 42) * 7;
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255,209,102,0.18)';
  ctx.beginPath();
  for (let x = 0; x <= W; x += 8) {
    const y = 1056 + Math.sin(x / 30 + 2) * 5;
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();

  // palm silhouettes
  drawPalm(64, 1012, 430, 1);
  drawPalm(1014, 1012, 480, -1);
  drawPalm(1022, 1016, 230, -1);
  drawPalm(52, 1016, 250, 1);
}

function drawPalm(x, baseY, h, flip) {
  const topX = x + flip * 6;
  const topY = baseY - h;
  ctx.strokeStyle = 'rgba(16,7,26,0.96)';
  ctx.lineCap = 'round';

  // trunk
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.bezierCurveTo(
    x + flip * 26, baseY - h * 0.5,
    x + flip * 14, baseY - h * 0.85,
    topX, topY
  );
  ctx.lineWidth = Math.max(6, h * 0.045);
  ctx.stroke();

  // fronds
  const n = 7;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const ang = -Math.PI + Math.PI * t;
    const len = h * 0.42 * (0.75 + 0.25 * Math.sin(Math.PI * t));
    const dx = Math.cos(ang) * len * flip;
    const dy = -Math.abs(Math.sin(ang)) * len + 8;
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(topX + dx * 0.5, topY + dy * 0.35, topX + dx, topY + dy);
    ctx.lineWidth = 5;
    ctx.stroke();
  }
}

/* ---------- header: wordmark + dates ---------- */
function drawHeader() {
  drawText('🌴 HACKER HOUSE GOA 🌴', F.body(28, 600), W / 2, 92, 'rgba(255,209,102,0.95)', 'center', '3px');

  ctx.font = F.display(112, 800);
  const w1 = ctx.measureText('HH').width;
  const w2 = ctx.measureText('GOA').width;
  const total = w1 + 26 + w2;
  const x0 = (W - total) / 2;

  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#fff7e0';
  ctx.fillText('HH', x0, 196);
  const grad = ctx.createLinearGradient(x0 + w1 + 26, 0, x0 + total, 0);
  grad.addColorStop(0, '#ffd166');
  grad.addColorStop(1, '#ff7a4d');
  ctx.fillStyle = grad;
  ctx.fillText('GOA', x0 + w1 + 26, 196);

  // "2026" pill
  ctx.font = F.display(34, 800);
  const yw = ctx.measureText('2026').width;
  const pillW = yw + 44;
  const pillX = x0 + total + 26;
  const pillY = 122;
  rr(pillX, pillY, pillW, 62, 31);
  ctx.fillStyle = chipGrad(pillX, pillX + pillW);
  ctx.fill();
  ctx.strokeStyle = 'rgba(20,8,32,0.6)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#20102e';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('2026', pillX + pillW / 2, pillY + 32);

  // dates chip
  chip(W / 2, 246, 'GOA, INDIA · 28–31 OCT 2026', F.body(28, 600), 58, 36,
    'rgba(255,209,102,0.10)', 'rgba(255,209,102,0.75)', '#ffd166');
}

/* ---------- photo compositing ---------- */
function drawCoverCircle(img, cx, cy, r) {
  const d = r * 2;
  const scale = Math.max(d / img.width, d / img.height);
  const sw = d / scale;
  const sh = d / scale;
  const sx = (img.width - sw) / 2;
  const sy = (img.height - sh) / 2;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(img, sx, sy, sw, sh, cx - r, cy - r, d, d);
  ctx.restore();

  // soft vignette so the ring blends in
  const v = ctx.createRadialGradient(cx, cy, r * 0.55, cx, cy, r);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(10,4,20,0.35)');
  ctx.fillStyle = v;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawPlaceholder(cx, cy, r) {
  const g = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
  g.addColorStop(0, '#3a1664');
  g.addColorStop(1, '#1e0b3a');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a2a92';
  ctx.beginPath();
  ctx.arc(cx, cy - r * 0.32, r * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx, cy + r * 0.62, r * 0.52, r * 0.58, 0, 0, Math.PI * 2);
  ctx.fill();
}

/* ---------- badge ring ---------- */
function badgeRing(cx, cy, r) {
  // r = photo radius; decorative rings hug the photo
  ctx.setLineDash([16, 13]);
  ctx.strokeStyle = 'rgba(255,209,102,0.75)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  const rg = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  rg.addColorStop(0, '#ffd166');
  rg.addColorStop(0.5, '#ff7a4d');
  rg.addColorStop(1, '#e8405a');
  ctx.strokeStyle = rg;
  ctx.lineWidth = Math.max(8, r * 0.09);
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.1, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,247,224,0.85)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.045, 0, Math.PI * 2);
  ctx.stroke();
}

/* ---------- single mode ---------- */
function drawSingle() {
  const m = state.members[0];
  const cx = W / 2;
  const cy = 630;

  badgeRing(cx, cy, 236);

  if (m.photo) drawCoverCircle(m.photo, cx, cy, 236);
  else drawPlaceholder(cx, cy, 236);

  // decorative accents just outside the ring
  drawText('✷', F.body(42, 400), cx + 342, cy - 118, 'rgba(255,209,102,0.9)');
  drawText('🌴', F.body(46, 400), cx - 342, cy + 150, 'rgba(255,209,102,0.95)');

  // name (auto-shrink for long names)
  const name = m.name.trim() || 'Your Name';
  let size = 58;
  ctx.font = F.display(size, 700);
  let nw = ctx.measureText(name).width;
  while (nw > 940 && size > 32) {
    size -= 4;
    ctx.font = F.display(size, 700);
    nw = ctx.measureText(name).width;
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.lineJoin = 'round';
  // dark outline so the name stays readable over the sunset glow
  ctx.strokeStyle = 'rgba(13,6,24,0.85)';
  ctx.lineWidth = 7;
  ctx.strokeText(name, W / 2, 1002);
  ctx.fillStyle = m.name.trim() ? '#fff7e0' : 'rgba(255,247,224,0.45)';
  ctx.fillText(name, W / 2, 1002);

  // stack / role
  const stack = m.stack.trim() || 'Builder';
  ctx.shadowColor = 'rgba(13,6,24,0.7)';
  ctx.shadowBlur = 8;
  drawText(stack, F.body(30, 500), W / 2, 1052, 'rgba(255,247,224,0.85)', 'center', '2px');
  ctx.shadowBlur = 0;

  // builder class chip
  chip(W / 2, 1092, m.cls, F.body(28, 600), 62, 42,
    chipGrad(W / 2 - 320, W / 2 + 320), 'rgba(20,8,32,0.55)', '#20102e');
}

/* ---------- team mode ---------- */
function drawTeam() {
  const used = state.members
    .slice(0, 3)
    .filter((m) => m.photo || m.name.trim() || m.stack.trim());
  const count = Math.min(3, Math.max(2, used.length));
  const r = count === 3 ? 158 : 210;
  const gap = 48;
  const diam = r * 2;
  const rowW = count * diam + (count - 1) * gap;
  const startX = (W - rowW) / 2 + r;
  const cy = 640;

  chip(W / 2, 340, 'HH GOA 2026 · TEAM FRAME', F.body(26, 600), 54, 32,
    'rgba(255,209,102,0.10)', 'rgba(255,209,102,0.75)', '#ffd166');

  for (let i = 0; i < count; i++) {
    const m = used[i] || state.members[i];
    const cx = startX + i * (diam + gap);

    badgeRing(cx, cy, r - 10);

    if (m.photo) drawCoverCircle(m.photo, cx, cy, r - 10);
    else drawPlaceholder(cx, cy, r - 10);

    // name
    const name = m.name.trim() || 'Teammate ' + (i + 1);
    let size = r > 200 ? 34 : 30;
    ctx.font = F.display(size, 700);
    let nw = ctx.measureText(name).width;
    const maxW = diam * 0.95;
    while (nw > maxW && size > 18) {
      size -= 2;
      ctx.font = F.display(size, 700);
      nw = ctx.measureText(name).width;
    }
    ctx.fillStyle = '#fff7e0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(name, cx, cy + r + 58);

    // stack
    const stack = m.stack.trim() || 'Builder';
    drawText(stack, F.body(22, 500), cx, cy + r + 96, 'rgba(255,247,224,0.8)', 'center', '1px');

    // builder class chip
    chip(cx, cy + r + 116, m.cls, F.body(20, 600), 44, 26,
      chipGrad(cx - 140, cx + 140), 'rgba(20,8,32,0.55)', '#20102e');
  }
}

/* ---------- footer ---------- */
function drawFooter() {
  ctx.strokeStyle = 'rgba(255,247,224,0.18)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(60, 1250);
  ctx.lineTo(W - 60, 1250);
  ctx.stroke();

  drawText('#FrameInGoa', F.body(28, 700), 64, 1292, '#ffd166', 'left');
  const hs = ctx.measureText('#FrameInGoa').width;
  drawText(' · hhgoa.com', F.body(22, 500), 64 + hs + 6, 1292, 'rgba(255,247,224,0.7)', 'left');
  drawText('HOSTED BY 2:47PM STUDIO', F.body(20, 600), W - 64, 1292, 'rgba(255,247,224,0.6)', 'right', '2px');
}

/* ---------- master draw ---------- */
function drawFrame() {
  drawBackground();
  drawHeader();
  if (state.mode === 'team') drawTeam();
  else drawSingle();
  drawFooter();
}

/* =========================================================
   UI wiring
   ========================================================= */
const memberCards = $('#memberCards');

function renderMembers() {
  const count = state.mode === 'single' ? 1 : 3;
  let html = '';
  for (let i = 0; i < count; i++) {
    const m = state.members[i];
    html += `
      <article class="member-card" data-member="${i}">
        <div class="member-head">
          <h3>${state.mode === 'single' ? 'You' : 'Member ' + (i + 1)}</h3>
          <button type="button" class="icon-btn dice-btn" data-dice="${i}"
            title="Regenerate builder class" aria-label="Regenerate builder class">🎲</button>
        </div>
        <div class="dz-wrap">
          <label class="dropzone ${m.photo ? 'has-photo' : ''}" data-drop="${i}">
            <input type="file" accept="image/*" data-file="${i}" class="sr-input"
              aria-label="Upload photo for ${state.mode === 'single' ? 'your frame' : 'member ' + (i + 1)}">
            ${m.photo
              ? `<img class="dz-preview" src="${m.photo.src}" alt="Uploaded photo preview">`
              : `<span class="dz-icon" aria-hidden="true">📷</span><span class="dz-text">Upload photo<small>drag & drop or click</small></span>`}
          </label>
          ${m.photo ? `<button type="button" class="dz-remove" data-remove="${i}" title="Remove photo" aria-label="Remove photo">✕</button>` : ''}
        </div>
        <div class="field">
          <label for="name-${i}">Name</label>
          <input id="name-${i}" type="text" data-name="${i}" value="${escAttr(m.name)}"
            placeholder="Ada Lovelace" maxlength="28">
        </div>
        <div class="field">
          <label for="stack-${i}">Stack / Role</label>
          <input id="stack-${i}" type="text" data-stack="${i}" value="${escAttr(m.stack)}"
            placeholder="TypeScript · Node · Postgres">
        </div>
        <div class="field">
          <label for="class-${i}">Builder Class</label>
          <input id="class-${i}" type="text" data-class="${i}" value="${escAttr(m.cls)}">
        </div>
      </article>`;
  }
  memberCards.innerHTML = html;
}

/* --- photo upload (file input + drag & drop) --- */
function loadPhotoFile(file, i) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      state.members[i].photo = img;
      renderMembers();
      drawFrame();
      toast('Photo added 🌴');
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

memberCards.addEventListener('change', (e) => {
  const input = e.target.closest('input[type=file]');
  if (!input || !input.files || !input.files[0]) return;
  const i = +input.dataset.file;
  const file = input.files[0];
  if (!file.type.startsWith('image/')) {
    toast('Please choose an image file 📷');
    return;
  }
  loadPhotoFile(file, i);
  input.value = '';
});

memberCards.addEventListener('dragover', (e) => {
  const dz = e.target.closest('.dropzone');
  if (!dz) return;
  e.preventDefault();
  dz.classList.add('drag');
});

memberCards.addEventListener('dragleave', (e) => {
  const dz = e.target.closest('.dropzone');
  if (dz) dz.classList.remove('drag');
});

memberCards.addEventListener('drop', (e) => {
  const dz = e.target.closest('.dropzone');
  if (!dz) return;
  e.preventDefault();
  dz.classList.remove('drag');
  const file = e.dataTransfer.files && e.dataTransfer.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    toast('Please drop an image file 📷');
    return;
  }
  loadPhotoFile(file, +dz.dataset.drop);
});

/* --- dice: regenerate builder class --- */
memberCards.addEventListener('click', (e) => {
  const remove = e.target.closest('[data-remove]');
  if (remove) {
    e.preventDefault();
    const i = +remove.dataset.remove;
    state.members[i].photo = null;
    renderMembers();
    drawFrame();
    toast('Photo removed');
    return;
  }
  const dice = e.target.closest('[data-dice]');
  if (!dice) return;
  const i = +dice.dataset.dice;
  state.members[i].cls = randomClass();
  renderMembers();
  drawFrame();
});

/* --- text inputs --- */
let drawTimer;
function scheduleDraw() {
  clearTimeout(drawTimer);
  drawTimer = setTimeout(drawFrame, 120);
}

memberCards.addEventListener('input', (e) => {
  const t = e.target;
  const i = t.dataset.name !== undefined
    ? +t.dataset.name
    : t.dataset.stack !== undefined
      ? +t.dataset.stack
      : t.dataset.class !== undefined
        ? +t.dataset.class
        : -1;
  if (i < 0) return;
  if (t.dataset.name !== undefined) state.members[i].name = t.value;
  else if (t.dataset.stack !== undefined) state.members[i].stack = t.value;
  else state.members[i].cls = t.value;
  scheduleDraw();
});

/* --- mode switch --- */
const modeBtns = $$('.mode-btn');
modeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.mode = btn.dataset.mode;
    modeBtns.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    renderMembers();
    drawFrame();
  });
});

/* --- download PNG --- */
$('#downloadBtn').addEventListener('click', () => {
  drawFrame();
  const filename = `hh-goa-frame-2026${state.mode === 'team' ? '-team' : ''}.png`;
  if (typeof canvas.toBlob === 'function') {
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      toast('Frame downloaded 🎉');
    }, 'image/png');
  } else {
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast('Frame downloaded 🎉');
  }
});

/* --- share to X --- */
$('#shareBtn').addEventListener('click', () => {
  const name = state.members[0].name.trim() || 'a builder';
  const cls = state.members[0].cls || 'Builder';
  const text = state.mode === 'team'
    ? `Our crew is locked in for HH Goa 2026 🌴🔥 #FrameInGoa`
    : `I'm a "${cls}" — ${name} is locked in for HH Goa 2026 🌴🔥 #FrameInGoa`;
  const url =
    'https://twitter.com/intent/tweet?text=' +
    encodeURIComponent(text) +
    '&url=' + encodeURIComponent('https://hhgoa.com') +
    '&hashtags=' + encodeURIComponent('FrameInGoa,HHGoa2026');
  window.open(url, '_blank', 'noopener');
  toast('Opening X…');
});

/* --- toast --- */
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* --- boot --- */
renderMembers();
drawFrame();
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(drawFrame); // redraw once web fonts are loaded
}
window.addEventListener('load', drawFrame);
