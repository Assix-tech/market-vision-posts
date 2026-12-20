// Motor de Reels Market Vision no estilo Apollo (mesma linguagem do Reel leadlovers aprovado): 1080×1920, 30 fps.
// Gancho no preto com cursor rosa + blocos de 1 quadro; clarão 2+1; cards 3D (three.js) entram pela direita e tombam na saída;
// tudo chega com exponencial sem rebote; borrão só nas transições. O conteúdo vem de window.R (roteiros/*.js).
const W = 1080, H = 1920, FPS = 30, R0 = window.R, DUR = R0.dur;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, u) => a + (b - a) * u;
const chega = (t, t0, tau) => t <= t0 ? 0 : 1 - Math.exp(-(t - t0) / tau);
const acel = (t, t0, r = 2.1) => t <= t0 ? 0 : Math.pow(r, (t - t0) * FPS) - 1;
const TXT = 0.093, ENTRA = 0.14, GIRA = 0.1, MORPH = 0.07, ZOOM = 0.053;
const ROSA = '#FF1A9E', ROSA2 = '#FF2464', ESCURO = '#181A23', CLARO = '#FFF5F8', TINTA = '#2B2B30', LINHA = '#FFE6F2';
const O = (px) => `700 ${px}px O`, I = (w, px) => `${w} ${px}px I`;
function rr(c, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
const semSombra = c => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0; };
const pulso = (t, t0) => t < t0 ? 0 : chega(t, t0, ZOOM) * (1 - 0.07 * Math.sin(Math.PI * cl((t - t0 - 0.1) / 0.45)));
const CASAL = new Image(); CASAL.src = 'casal.png';

const out = document.getElementById('c'), o = out.getContext('2d');
const acc = document.createElement('canvas'); acc.width = W; acc.height = H; const a2 = acc.getContext('2d');
const RR = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
RR.setPixelRatio(1); RR.setSize(W, H, false); RR.outputColorSpace = THREE.SRGBColorSpace; RR.setClearColor(0, 0);
const fov = 30, dist = (H / 2) / Math.tan(fov * Math.PI / 360);
const cam = new THREE.PerspectiveCamera(fov, W / H, 10, 30000); cam.position.set(0, 0, dist);
const S = new THREE.Scene();
function Card(w, h, draw, m = 60, k = 2) {
  const cv = document.createElement('canvas'); cv.width = Math.ceil((w + 2 * m) * k); cv.height = Math.ceil((h + 2 * m) * k);
  const c = cv.getContext('2d'), tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w + 2 * m, h + 2 * m), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false }));
  S.add(mesh); let chave = null;
  return { mesh, set({ x, y, s, rx, ry, st, ordem }) {
    const k2 = JSON.stringify(st);
    if (k2 !== chave) { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.setTransform(k, 0, 0, k, k * m, k * m); draw(c, w, h, st); tx.needsUpdate = true; chave = k2; }
    mesh.position.set(x - W / 2, H / 2 - y, 0); mesh.rotation.set(rx, ry, 0); mesh.scale.set(s, s, 1); mesh.renderOrder = ordem; mesh.visible = true; } };
}
function entrada(t, t0, xf, x0 = xf + 620) { return { x: mix(x0, xf, chega(t, t0, ENTRA)), ry: 0.35 * (1 - chega(t, t0, GIRA)) }; }
function saida(t, t0) { const q = (t - t0) * FPS; return { dx: 6 * acel(t, t0), rx: t > t0 ? -Math.min(1.5, 0.12 * (Math.pow(1.45, q + 1) - 1)) : 0, ry: q > 5.3 ? Math.min(1.57, (q - 5.3) * 2.2) : 0 }; }

// palavra chega pela direita com borrão horizontal (sem fade)
function palavra(c, txt, x, y, u, cor) {
  if (u <= 0) return; const off = 160 * (1 - u), v = Math.min(50, (160 / TXT) * (1 - u) / FPS * 0.5), n = v > 3 ? 7 : 1; c.fillStyle = cor;
  for (let k = 0; k < n; k++) { c.globalAlpha = n > 1 ? 1.6 / n : 1; c.fillText(txt, x + off + (n > 1 ? (k / (n - 1)) * v : 0), y); } c.globalAlpha = 1;
}
// bloco de palavras com quebra de linha; ws = [[texto, t, rosa?], ...]
function bloco(c, ws, x, y, maxW, lh, fonte, cor, t, caixa) {
  c.font = fonte; c.textAlign = 'left'; const sp = c.measureText(' ').width; let cx = x, cy = y;
  ws.forEach(([s, t0, r]) => { s = caixa ? s.toUpperCase() : s; const wd = c.measureText(s).width; if (cx > x && cx + wd > x + maxW) { cx = x; cy += lh; } palavra(c, s, cx, cy, chega(t, t0, TXT), r ? ROSA : cor); cx += wd + sp; });
}
function legenda(c, L, t) {
  if (t < L.p[0][1] - 0.2 || t >= L.fim) return;
  c.font = I(800, 92); const larg = L.p.reduce((m, p) => m + c.measureText(p[0] + ' ').width, 0), px = Math.min(92, 92 * 940 / larg); c.font = I(800, px); c.textAlign = 'left'; const gap = px * 0.26, ws = L.p.map(p => c.measureText(p[0]).width);
  let vis = 0; L.p.forEach((p, i) => vis += (ws[i] + (i ? gap : 0)) * chega(t, p[1], TXT)); let x = W / 2 - vis / 2;
  if (t < L.p[0][1] + 0.02) { c.fillStyle = ROSA; c.fillRect(W / 2 - 4, L.y - px * 0.85, 8, px * 1.05); }
  L.p.forEach((p, i) => { const [txt, t0, r] = p;
    if (t >= t0 - 2 / FPS && t < t0) { const q = Math.floor((t0 - t) * FPS); c.fillStyle = q ? '#3A0F2A' : '#A0156A'; c.fillRect(x + (q ? 40 : -20), L.y - px * (q ? 0.9 : 0.55), ws[i] * (q ? 0.55 : 0.9), px * (q ? 0.5 : 0.62)); }
    palavra(c, txt, x, L.y, chega(t, t0, TXT), r ? ROSA : '#fff'); x += (ws[i] + gap) * chega(t, t0, TXT); });
}
function mao(c, x, y, s = 1.5, aperta = 0) {
  c.save(); c.translate(x, y); c.scale(s * (1 - 0.12 * aperta), s * (1 - 0.12 * aperta)); c.translate(-27, -2);
  c.shadowColor = 'rgba(0,0,0,0.25)'; c.shadowBlur = 10; c.shadowOffsetY = 4;
  c.fillStyle = '#111'; c.strokeStyle = '#111'; c.lineWidth = 6; c.lineJoin = 'round';
  c.beginPath(); f2(c); c.stroke(); c.fill(); semSombra(c); c.fillStyle = '#fff'; c.beginPath(); f2(c); c.fill();
  c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 1.6; [[33, 30, 33, 44], [44, 32, 44, 46]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); });
  c.restore();
  function f2(cc) { p(cc, 20, 0, 15, 44, 7.5); p(cc, 33, 24, 13, 26, 6.5); p(cc, 44, 27, 12, 24, 6); p(cc, 6, 34, 52, 42, 16); cc.save(); cc.translate(10, 52); cc.rotate(-0.7); p(cc, -8, -6, 24, 13, 6.5); cc.restore(); }
  function p(cc, x, y, w, h, r) { cc.moveTo(x + r, y); cc.arcTo(x + w, y, x + w, y + h, r); cc.arcTo(x + w, y + h, x, y + h, r); cc.arcTo(x, y + h, x, y, r); cc.arcTo(x, y, x + w, y, r); cc.closePath(); }
}

// ── conteúdo do card (coordenadas do card: KW×KH) ──
const KW = 840, KH = 1050, Y = 960, ML = 60;
function desenha(c, w, h, { t }, cd) {
  c.save(); c.shadowColor = 'rgba(0,0,0,0.32)'; c.shadowBlur = 29; c.shadowOffsetY = 13; c.fillStyle = '#000'; rr(c, 0, 0, w, h, w * 0.075); c.fill(); c.restore();
  c.save(); rr(c, 0, 0, w, h, w * 0.075); c.clip();
  const claro = cd.fundo === 'claro', cor = claro ? TINTA : '#fff';
  if (cd.fundo === 'rosa') { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, ROSA); g.addColorStop(1, ROSA2); c.fillStyle = g; }
  else if (claro) c.fillStyle = CLARO; else { const g = c.createRadialGradient(w * 0.8, h * 0.1, 0, w * 0.8, h * 0.1, w); g.addColorStop(0, '#3a1530'); g.addColorStop(1, ESCURO); c.fillStyle = g; }
  c.fillRect(0, 0, w, h);
  // selo da marca
  c.fillStyle = cd.fundo === 'rosa' ? '#fff' : ROSA; rr(c, w - 250, 44, 40, 40, 10); c.fill();
  c.fillStyle = cd.fundo === 'rosa' ? ROSA : '#fff'; c.font = O(20); c.textAlign = 'center'; c.fillText('MV', w - 230, 71);
  c.fillStyle = cor; c.font = I(800, 21); c.textAlign = 'left'; c.fillText('market vision', w - 200, 71);
  for (const e of cd.els) {
    if (e.k === 'tag' && t >= e.t) { const u = chega(t, e.t, MORPH); c.globalAlpha = u; c.fillStyle = cd.fundo === 'rosa' ? '#fff' : ROSA; rr(c, ML, 64, 10, 10, 2); c.fill(); c.font = I(700, 20); c.fillText(e.txt.split('').join(String.fromCharCode(8202)), ML + 22, 75); c.globalAlpha = 1; }
    if (e.k === 'num') { c.font = O(170); palavra(c, e.txt, ML - 6, e.y || 300, chega(t, e.t, TXT), cd.fundo === 'rosa' ? '#fff' : ROSA); }
    if (e.k === 'tit') bloco(c, e.ws, ML, e.y, w - 2 * ML, (e.px || 84) * 1.02, O(e.px || 84), cor, t, true);
    if (e.k === 'txt') bloco(c, e.ws, ML, e.y, w - 2 * ML - 20, (e.px || 38) * 1.4, I(500, e.px || 38), claro ? '#4A4550' : 'rgba(255,255,255,0.88)', t, false);
    if (e.k === 'rows') e.itens.forEach(([txt, t0, tOk], i) => { const u = chega(t, t0, TXT); if (u <= 0) return; const y = e.y + i * 132, dx = 240 * (1 - u);
      c.fillStyle = claro ? LINHA : 'rgba(255,255,255,0.08)'; rr(c, ML + dx, y, w - 2 * ML, 108, 22); c.fill();
      c.fillStyle = cor; c.font = I(700, 34); c.textAlign = 'left'; c.fillText(txt, ML + 110 + dx, y + 66);
      const on = tOk != null && t >= tOk, sc = on ? 1 + 0.25 * pulso(t, tOk) * (1 - cl((t - tOk) / 0.5)) : 1;
      c.save(); c.translate(ML + 54 + dx, y + 54); c.scale(sc, sc); c.beginPath(); c.arc(0, 0, 26, 0, 7); c.fillStyle = on ? ROSA : (claro ? '#E4DCE0' : 'rgba(255,255,255,0.2)'); c.fill();
      if (on) { c.strokeStyle = '#fff'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-11, 1); c.lineTo(-3, 9); c.lineTo(12, -8); c.stroke(); } c.restore(); });
    if (e.k === 'bolha') { const u = chega(t, e.t, MORPH); if (u > 0) { const eu = e.lado === 'eu'; c.font = I(500, 32); const lin = e.txt.split('\n'), bw = Math.max(...lin.map(l => c.measureText(l).width)) + 56, bh = lin.length * 44 + 64, x = eu ? ML : w - ML - bw;
      c.save(); c.translate(x + (eu ? 0 : bw), e.y + bh); c.scale(u, u); c.translate(-(x + (eu ? 0 : bw)), -(e.y + bh)); c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
      c.fillStyle = eu ? '#fff' : ROSA; rr(c, x, e.y, bw, bh, 26); c.fill(); semSombra(c); c.fillStyle = eu ? '#2b2b30' : '#fff'; c.textAlign = 'left'; lin.forEach((l, i) => c.fillText(l, x + 28, e.y + 50 + i * 44));
      c.font = I(700, 18); c.globalAlpha = 0.7; c.textAlign = 'right'; c.fillText(e.sub || '', x + bw - 22, e.y + bh - 16); c.restore(); } }
    if (e.k === 'pilulas') e.itens.forEach(([txt, t0], i) => { const u = chega(t, t0, MORPH); if (u <= 0) return; const m = chega(t, e.junta, 0.12), [sx, sy, rot] = e.pos[i];
      const x = mix(sx, ML, m), y = mix(sy, e.y + i * 96, m), wd = mix(300, w - 2 * ML, m), r = mix(rot, 0, m);
      c.save(); c.translate(x + wd / 2, y + 40); c.rotate(r); c.scale(u, u); c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
      c.fillStyle = m > 0.5 ? 'rgba(255,255,255,0.1)' : '#fff'; rr(c, -wd / 2, -40, wd, 80, 40); c.fill(); semSombra(c);
      c.fillStyle = m > 0.5 ? '#fff' : TINTA; c.font = I(700, 32); c.textAlign = m > 0.5 ? 'left' : 'center'; c.fillText(txt, m > 0.5 ? -wd / 2 + 34 : 0, 11); c.restore(); });
    if (e.k === 'botao') { const u = chega(t, e.t, MORPH); if (u > 0) { const pr = e.toque && t >= e.toque && t < e.toque + 0.12 ? 0.96 : 1, bw = 420 * u;
      c.save(); c.translate(ML + 210, e.y); c.scale(pr, pr); c.fillStyle = cd.fundo === 'rosa' ? '#fff' : ROSA; rr(c, -210, -48, bw, 96, 48); c.fill();
      if (u > 0.85) { c.fillStyle = cd.fundo === 'rosa' ? ROSA : '#fff'; c.font = I(800, 38); c.textAlign = 'center'; c.fillText('Link na bio', 0, 13); }
      if (e.toque && t > e.toque) { const q = chega(t, e.toque, 0.12); c.globalAlpha = 0.6 * (1 - q); c.strokeStyle = '#fff'; c.lineWidth = 5; rr(c, -210 - q * 40, -48 - q * 30, 420 + q * 80, 96 + q * 60, 70); c.stroke(); }
      c.restore(); } }
    if (e.k === 'casal') { const u = chega(t, e.t, ENTRA); if (u > 0) { const k = 0.82; c.drawImage(CASAL, w - CASAL.width * k - 20, h - CASAL.height * k + 600 * (1 - u), CASAL.width * k, CASAL.height * k); } }
  }
  c.restore();
}

// ── fundo da tela: preto no gancho; clarão 2+1 quadros; degradê rosa claro com grade de pontos ──
const CLARAO = R0.clarao;
function fundo(c, t) {
  if (t >= CLARAO && t < CLARAO + 2 / FPS) { c.fillStyle = '#2A1022'; c.fillRect(0, 0, W, H); return; }
  if (t >= CLARAO + 2 / FPS && t < CLARAO + 3 / FPS) { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); return; }
  if (t < CLARAO) { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); return; }
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#F1ECEE'); g.addColorStop(1, '#F3D3EF'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,26,158,0.035)'; for (let y = 12; y < H; y += 22) for (let x = 12; x < W; x += 22) c.fillRect(x, y, 2, 2);
}
const q2 = x => Math.round(x * 30) / 30;
let cards = [];
const T0 = R0.cards.map(cd => cd.t0), T1 = R0.cards.map((cd, i) => i + 1 < R0.cards.length ? R0.cards[i + 1].t0 - 0.05 : 99);
function cenas(t, M) {
  cards.forEach(k => k.mesh.visible = false);
  R0.cards.forEach((cd, i) => { const t0 = T0[i], t1 = T1[i]; if (t < t0 || t > t1 + 0.35) return;
    const e = entrada(t, t0, 540), sd = saida(t, t1), s = 1 + 0.2 * chega(t, t0 + 0.18, ZOOM) + 0.03 * chega(t, t0 + 0.28, 0.17);
    cards[i].set({ x: e.x + sd.dx, y: Y, s, ry: e.ry + sd.ry, rx: sd.rx, ordem: i, st: { t: q2(t) } });
    const tela = (ax, ay) => [540 + (ax - KW / 2) * s, Y + (ay - KH / 2) * s];
    const toques = [];  // [tempo, x, y] em coordenadas do card
    cd.els.forEach(el => { if (el.k === 'botao' && el.toque) toques.push([el.toque, ML + 240, el.y + 10]); if (el.k === 'rows' && el.mao) el.itens.forEach(([, , tOk], j) => tOk != null && toques.push([tOk, ML + 54, el.y + j * 132 + 60])); });
    if (toques.length && t >= toques[0][0] - 0.6 && t < t1) {
      const k = toques.filter(q => t >= q[0] - 0.45).length - 1, cur = toques[Math.max(0, k)], prev = k > 0 ? toques[k - 1] : [0, KW + 400, KH + 500];
      const u = chega(t, cur[0] - 0.45, 0.1), ax = mix(prev[1], cur[1], u), ay = mix(prev[2], cur[2], u) - 40 * Math.sin(Math.PI * u);
      const ap = toques.reduce((m, q) => Math.max(m, cl(1 - Math.abs(t - q[0] - 0.03) / 0.07)), 0); M.push([...tela(ax, ay), ap]);
    } });
}
const TRANS = [[CLARAO - 0.02, CLARAO + 0.5], ...T0.slice(1).map((t0, i) => [T1[i] - 0.03, t0 + 0.4])];
function quadro(c, t) {
  const M = []; fundo(c, t); if (t >= CLARAO + 3 / FPS) { cenas(t, M); RR.render(S, cam); c.drawImage(RR.domElement, 0, 0); }
  R0.gancho.forEach(L => legenda(c, { ...L, fim: CLARAO }, t)); M.forEach(([x, y, ap]) => mao(c, x, y, 1.5, ap));
}
function render(t) {
  const n = TRANS.some(([a, b]) => t >= a && t <= b) ? 12 : 1;
  if (n === 1) { quadro(o, t); return; }
  for (let i = 0; i < n; i++) { quadro(a2, t + (i / (n - 1) - 0.5) * 0.5 / FPS); o.globalAlpha = 1 / (i + 1); o.drawImage(acc, 0, 0); } o.globalAlpha = 1;
}
window.render = render; window.DUR = DUR;
window.pronto = Promise.all([CASAL.decode(), ...['500 40px I', '700 40px I', '800 40px I', '700 40px O'].map(f => document.fonts.load(f))])
  .then(() => { cards = R0.cards.map(cd => Card(KW, KH, (c, w, h, st) => desenha(c, w, h, st, cd))); render(0); return true; });
