import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

await Promise.all([document.fonts.load('60px Norwester'), document.fonts.load('30px "Glacial Indifference"'), document.fonts.load('20px "JetBrains Mono"')]);
const q = new URLSearchParams(location.search), W = +(q.get('w') || 1920), H = Math.round(W * 9 / 16);
const TEAL = 0x36bbb2, AQUA = 0x5fe3d8, BLUE = 0x1e6aa9, BG = 0x06181e;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, t) => a + (b - a) * t;
const key = (T, ks) => { if (T <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (T <= ks[i][0]) { const [a, va] = ks[i - 1], [b, vb] = ks[i]; return lerp(va, vb, ease((T - a) / (b - a))); } return ks[ks.length - 1][1]; };
const keyV = (T, ks) => { const p = i => ks.map(k => [k[0], k[1][i]]); return new THREE.Vector3(key(T, p(0)), key(T, p(1)), key(T, p(2))); };

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setSize(W, H, false); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene(); scene.background = new THREE.Color(BG); scene.fog = new THREE.FogExp2(BG, .0105);
const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .24;
const cam = new THREE.PerspectiveCamera(34, W / H, .1, 400);
const sun = new THREE.DirectionalLight(0xdff6ff, 1.5); sun.position.set(-16, 34, 22); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -62, right: 62, top: 40, bottom: -40, near: 1, far: 110 }); sun.shadow.bias = -.0006; sun.shadow.radius = 5; scene.add(sun);
scene.add(new THREE.HemisphereLight(0x8fe6de, 0x06181e, .5));

const M = (o) => new THREE.MeshStandardMaterial(o);
const ceramic = M({ color: 0xeaf5f5, roughness: .28, metalness: .05 }), steel = M({ color: 0x173a44, roughness: .34, metalness: .75 }), dark = M({ color: 0x0c2a33, roughness: .4, metalness: .6 });
const glow = (c = TEAL, i = 1.15) => M({ color: 0x0a2a2c, emissive: c, emissiveIntensity: i, roughness: .4 });
const add = (g, m, p = [0, 0, 0], par = scene, sh = true) => { const x = new THREE.Mesh(g, m); x.position.set(...p); x.castShadow = sh; x.receiveShadow = sh; par.add(x); return x; };

/* ground: glossy floor with a fine teal grid */
{ const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 512, 512); g.strokeStyle = '#2fa79f'; g.lineWidth = 2; g.strokeRect(0, 0, 512, 512); g.globalAlpha = .28; g.lineWidth = 1; for (let i = 64; i < 512; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(36, 22); t.anisotropy = 8;
  const f = add(new THREE.PlaneGeometry(320, 200), M({ color: 0x06202a, roughness: .46, metalness: .25, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .2 }), [8, 0, -8]); f.rotation.x = -Math.PI / 2; f.castShadow = false; }

/* tracks: main line, then YES to the calendar and NO to the stop gate */
const P = u => new THREE.Vector3(-36 + 72 * u, .8, 3.4 * Math.sin(u * Math.PI * 2));
const SPLIT = .84, mainPts = []; for (let i = 0; i <= 40; i++) mainPts.push(P(i / 40 * SPLIT));
const main = new THREE.CatmullRomCurve3(mainPts), S = P(SPLIT);
const CALP = new THREE.Vector3(45, .8, -9), STOPP = new THREE.Vector3(44, .8, 9);
const yes = new THREE.CatmullRomCurve3([S, S.clone().add(new THREE.Vector3(3, 0, -1.6)), new THREE.Vector3(38, .8, -7), CALP]);
const no = new THREE.CatmullRomCurve3([S, S.clone().add(new THREE.Vector3(3, 0, 1.8)), new THREE.Vector3(38, .8, 8), STOPP]);
const leadPos = u => u <= SPLIT ? main.getPointAt(clamp(u / SPLIT)) : yes.getPointAt(clamp((u - SPLIT) / (1 - SPLIT)));
const tube = (c, r, m, seg = 420) => add(new THREE.TubeGeometry(c, seg, r, 10, false), m);
tube(main, .2, dark); tube(yes, .2, dark, 90); tube(no, .2, dark, 90);
const litM = tube(main, .24, glow(TEAL, 1.35)), litY = tube(yes, .24, glow(TEAL, 1.35), 90), litN = tube(no, .24, glow(0xff5a4f, 1.1), 90); litM.castShadow = litY.castShadow = litN.castShadow = false;
const setLit = (m, f) => m.geometry.setDrawRange(0, Math.floor(m.geometry.index.count * clamp(f) / 6) * 6);
for (let i = 0; i <= 34; i++) { const p = main.getPointAt(i / 34); add(new THREE.CylinderGeometry(.12, .2, .8, 10), steel, [p.x, .4, p.z]); }

/* billboard labels in the brand fonts */
const bills = [];
function label(lines, p, size = 2.6, col = '#ffffff', par = scene) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 1024; c.height = 96 + 150 * lines.length; g.textAlign = 'center';
  lines.forEach((l, i) => { const big = i === 0; g.font = big ? '124px Norwester' : '64px "Glacial Indifference"'; g.fillStyle = big ? col : '#d4eeed'; g.shadowColor = '#000c'; g.shadowBlur = 18; g.fillText(l, 512, big ? 128 : 128 + 100 * i); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const h = size * c.height / 256, m = new THREE.Mesh(new THREE.PlaneGeometry(size * 4, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, fog: false }));
  m.position.set(...p); m.renderOrder = 5; m.userData.x = par === scene ? p[0] : null; par.add(m); bills.push(m); return m;
}

/* stations */
const dirAt = u => main.getTangentAt(clamp(u / SPLIT));
const ringMat = glow(AQUA, .9);
const gatePos = P(.035), gate = new THREE.Group(); gate.position.copy(gatePos); gate.position.y = 3.2; gate.rotation.y = Math.PI / 2 - .25; scene.add(gate);
add(new THREE.TorusGeometry(3.3, .3, 20, 80), ceramic, [0, 0, 0], gate); const gateRing = add(new THREE.TorusGeometry(2.85, .1, 12, 80), ringMat, [0, 0, 0], gate, false);
label(['NEW LEAD', 'Form submitted'], [gatePos.x - 1, 7.2, gatePos.z]);

const aiP = P(.135), ai = new THREE.Group(); ai.position.set(aiP.x, 6, aiP.z - 1); scene.add(ai);
add(new THREE.CylinderGeometry(3.5, 4, .7, 48), ceramic, [aiP.x, .35, aiP.z - 5]); add(new THREE.CylinderGeometry(.4, .6, 5, 24), steel, [aiP.x, 3, aiP.z - 5]);
const aiArm = add(new THREE.BoxGeometry(.5, .5, 4.4), steel, [aiP.x, 5.6, aiP.z - 3]);
const coreM = M({ color: 0x0e4a4c, emissive: AQUA, emissiveIntensity: .9, roughness: .25, flatShading: true }); const core = add(new THREE.IcosahedronGeometry(1.35, 1), coreM, [0, 0, 0], ai);
add(new THREE.SphereGeometry(2.25, 48, 32), new THREE.MeshPhysicalMaterial({ color: 0xbff4ef, transparent: true, opacity: .14, roughness: .04, metalness: 0, clearcoat: 1 }), [0, 0, 0], ai, false);
const ringA = add(new THREE.TorusGeometry(2.8, .09, 12, 90), ceramic, [0, 0, 0], ai), ringB = add(new THREE.TorusGeometry(3.25, .07, 12, 90), glow(BLUE, 1.6), [0, 0, 0], ai, false);
const beam = add(new THREE.CylinderGeometry(.5, 1.7, 4.2, 28, 1, true), new THREE.MeshBasicMaterial({ color: AQUA, transparent: true, opacity: .07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), [aiP.x, 2.6, aiP.z - 1], scene, false);
label(['AI WRITES', 'Each email'], [aiP.x - 5, 8, aiP.z - 1]).userData.x = aiP.x + 1;

function envelope() { const g = new THREE.Group(); add(new THREE.BoxGeometry(2, 1.3, .1), ceramic, [0, 0, 0], g); const s = new THREE.Shape(); s.moveTo(-1, .65); s.lineTo(1, .65); s.lineTo(0, -.12); s.closePath(); add(new THREE.ExtrudeGeometry(s, { depth: .05, bevelEnabled: false }), M({ color: TEAL, emissive: TEAL, emissiveIntensity: .6, roughness: .35 }), [0, 0, .05], g); return g; }
const inboxTex = (() => { const c = document.createElement('canvas'); c.width = 360; c.height = 720; const g = c.getContext('2d'); g.fillStyle = '#eaf6f6'; g.fillRect(0, 0, 360, 720); g.fillStyle = '#1e6aa9'; g.fillRect(0, 0, 360, 96); g.fillStyle = '#fff'; g.font = '46px Norwester'; g.fillText('INBOX', 28, 66); for (let i = 0; i < 6; i++) { const y = 118 + i * 98; g.fillStyle = '#fff'; g.fillRect(16, y, 328, 84); g.fillStyle = i ? '#b7cfd1' : '#36bbb2'; g.beginPath(); g.arc(56, y + 42, 24, 0, 7); g.fill(); g.fillStyle = '#7e989c'; g.fillRect(94, y + 22, 200, 12); g.fillStyle = '#c5d6d8'; g.fillRect(94, y + 48, 150, 10); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
function phone(p) { const g = new THREE.Group(); g.position.set(...p); g.rotation.x = -.05; g.scale.setScalar(.82); scene.add(g); add(new THREE.BoxGeometry(4, 7.8, .34), dark, [0, 0, 0], g); const sm = M({ color: 0x000000, emissive: 0xffffff, emissiveMap: inboxTex, emissiveIntensity: .42, roughness: .3 }); add(new THREE.PlaneGeometry(3.64, 7.3), sm, [0, 0, .18], g, false); return { g, sm }; }

const TOW = [.25, .49, .745], TN = ['DAY 1', 'DAY 3', 'DAY 7'], TS = ['Thank you sent', 'Helpful tip sent', 'Check in sent'];
const towers = TOW.map((u, i) => { const p = P(u), z = p.z - 5.2; add(new THREE.LatheGeometry([[0, 0], [3, 0], [3, .3], [2.2, .55], [.72, 1], [.46, 2.6], [.5, 4.3], [1.25, 5], [1.5, 5.3], [1.34, 5.34], [.8, 4.9], [0, 4.8]].map(a => new THREE.Vector2(...a)), 64), ceramic, [p.x, 0, z]); const r = add(new THREE.TorusGeometry(1.5, .1, 14, 60), glow(TEAL, 1), [p.x, 5.4, z]); r.rotation.x = Math.PI / 2;
  const ph = phone([p.x + 1, 6.4, z - 9]); const lb = label([TN[i], TS[i]], [p.x - 5.4, 7, z + 1], 2.5); lb.userData.x = null; lb.userData.tw = 1; const env = []; for (let k = 0; k < 3; k++) { const e = envelope(); e.visible = false; scene.add(e); env.push(e); }
  return { p, z, r, ph, env, lb, top: new THREE.Vector3(p.x, 5.6, z), end: new THREE.Vector3(p.x + 1, 6.6, z - 8.7) }; });

const WAITS = [[.37, 2, 'WAIT 2 DAYS'], [.617, 4, 'WAIT 4 DAYS']];
const gauges = WAITS.map(([u, n, txt]) => { const p = P(u), g = new THREE.Group(); g.position.set(p.x, 3.6, p.z); const d = dirAt(u); g.rotation.y = Math.atan2(d.x, d.z); scene.add(g); const gap = .1, seg = [];
  add(new THREE.TorusGeometry(3.8, .2, 14, 90), steel, [0, 0, 0], g);
  for (let i = 0; i < n; i++) { const arc = Math.PI * 2 / n - gap, m = glow(AQUA, 0), s = add(new THREE.TorusGeometry(3.25, .3, 14, 48, arc), m, [0, 0, 0], g, false); s.rotation.z = Math.PI / 2 - (i + 1) * Math.PI * 2 / n + gap / 2; seg.push(m); }
  label([txt], [p.x, 8.6, p.z], 2.3, '#5fe3d8'); return seg; });

const fkP = P(SPLIT), fk = add(new THREE.CylinderGeometry(1.5, 1.9, 1.1, 32), ceramic, [fkP.x, .6, fkP.z]);
const paddle = add(new THREE.BoxGeometry(3.6, .5, .36), glow(AQUA, 1), [fkP.x + 1.2, 1.4, fkP.z]); label(['BOOKED?'], [fkP.x, 6.3, fkP.z], 2.7, '#ffffff');

const cal = new THREE.Group(); cal.position.set(52, 6, -11); cal.rotation.y = -.5; cal.rotation.x = -.06; scene.add(cal);
add(new THREE.BoxGeometry(14, 11.6, .8), ceramic, [0, 0, 0], cal); add(new THREE.BoxGeometry(14, 2.2, .96), glow(BLUE, .9), [0, 4.7, 0], cal);
for (const x of [-4.4, 4.4]) add(new THREE.TorusGeometry(.62, .14, 12, 36), steel, [x, 6, 0], cal);
const cells = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) cells.push(add(new THREE.BoxGeometry(2.1, 1.6, .5), M({ color: 0xd2e6e8, roughness: .35 }), [-5 + c * 2.5, 2.3 - r * 2.05, .4], cal));
const bookedM = M({ color: BLUE, emissive: 0x2f8fe0, emissiveIntensity: 0, roughness: .3 }), booked = cells[8]; booked.material = bookedM;
const calBase = add(new THREE.BoxGeometry(12, 1.4, 6), ceramic, [50, .7, -10]); calBase.rotation.y = -.5;
const calLbl = label(['BOOKED', 'Sam R.'], [46.2, 14.4, -8.6], 3, '#5fe3d8'); calLbl.userData.x = null;

const sp = STOPP; for (const dz of [-3, 3]) add(new THREE.BoxGeometry(.9, 5.2, .9), ceramic, [sp.x + 1.6, 2.6, sp.z + dz]);
const armP = new THREE.Group(); armP.position.set(sp.x + 1.6, 4.9, sp.z - 3); scene.add(armP); add(new THREE.BoxGeometry(.5, .5, 7.6), glow(0xff5a4f, 1.8), [0, 0, 3.6], armP);
const stopLbl = label(['FOLLOW UPS STOP'], [sp.x + 1, 8.2, sp.z], 2.3, '#ff8a80'); stopLbl.userData.x = null;

/* tracking board for opens and replies */
const trk = new THREE.Group(); trk.position.set(2, 9, -32); scene.add(trk); add(new THREE.BoxGeometry(28, 12, .9), dark, [0, 0, 0], trk); const trkS = M({ color: 0x0a2a2c, emissive: TEAL, emissiveIntensity: .22, roughness: .4 }); add(new THREE.PlaneGeometry(26.6, 10.6), trkS, [0, 0, .47], trk, false);
const trkLbl = label(['OPENED · REPLIED', 'Tracked for every lead'], [2, 9, -31], 5.6, '#5fe3d8'); trkLbl.userData.x = null; trkLbl.material.depthTest = false;
/* the engine room behind the machine */
{ const c = document.createElement('canvas'); c.width = 128; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 128, 512); for (let y = 10; y < 512; y += 22) for (let x = 12; x < 120; x += 16) { if (((x * 7 + y * 3) % 5) < 3) { g.fillStyle = ((x + y) % 3) ? '#36bbb2' : '#1e6aa9'; g.fillRect(x, y, 9, 4); } } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const rm = M({ color: 0x0b2730, roughness: .45, metalness: .6, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .75 });
  for (const z of [-46, 86]) for (let x = -90; x <= 120; x += 8.4) add(new THREE.BoxGeometry(7, 26, 5), rm, [x, 13, z], scene, false);
  const n = 420, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const r = Math.sin(i * 12.9898) * 43758.5453, f = r - Math.floor(r), r2 = Math.sin(i * 78.233) * 12543.21, f2 = r2 - Math.floor(r2), r3 = Math.sin(i * 39.42) * 9143.7, f3 = r3 - Math.floor(r3); a[i * 3] = -60 + f * 130; a[i * 3 + 1] = 1 + f2 * 20; a[i * 3 + 2] = -36 + f3 * 60; }
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(a, 3)); scene.add(new THREE.Points(bg, new THREE.PointsMaterial({ color: AQUA, size: .09, transparent: true, opacity: .55, depthWrite: false }))); }

/* the lead and the crowd */
const mkLead = (c, r) => { const g = new THREE.Group(); scene.add(g); add(new THREE.SphereGeometry(r, 32, 24), M({ color: 0xffffff, emissive: c, emissiveIntensity: 1.5, roughness: .2 }), [0, 0, 0], g, false); return g; };
const lead = mkLead(AQUA, .72), halo = new THREE.PointLight(AQUA, 7, 10, 2); lead.add(halo); const leadLbl = label(['SAM R.'], [0, 2.3, 0], 1.45, '#ffffff', lead);
const crowd = Array.from({ length: 9 }, (_, i) => mkLead(i % 3 ? TEAL : 0x6fb0e6, .55));
const trail = Array.from({ length: 12 }, (_, i) => add(new THREE.SphereGeometry(.5 * (1 - i / 14), 16, 12), new THREE.MeshBasicMaterial({ color: AQUA, transparent: true, opacity: .16 * (1 - i / 12), depthWrite: false, blending: THREE.AdditiveBlending }), [0, 0, 0], scene, false));
const pulses = Array.from({ length: 12 }, () => add(new THREE.SphereGeometry(.34, 16, 12), new THREE.MeshBasicMaterial({ color: AQUA }), [0, 0, 0], scene, false));

const flyEnv = (e, tw, p) => { if (p <= 0 || p >= 1) { e.visible = false; return; } e.visible = true; const a = tw.top, b = tw.end, v = a.clone().lerp(b, ease(p)); v.y += Math.sin(p * Math.PI) * 4.2; e.position.copy(v); e.rotation.set(-.3 + p * .3, Math.sin(p * 3) * .4, Math.sin(p * 5) * .12); const s = Math.min(1, p * 7) * (1 - .55 * ease((p - .7) / .3)); e.scale.setScalar(s * 1.05); };
const arcTo = (m, a, b, p, h = 7) => { if (p <= 0 || p >= 1) { m.visible = false; return; } m.visible = true; m.position.copy(a).lerp(b, p); m.position.y += Math.sin(p * Math.PI) * h; };
const TRK = new THREE.Vector3(2, 9, -31);

/* Pass A: Sam's journey. Keys are seconds from the start of shot 9. */
const U = [[0, -.015], [1.1, .135], [2.4, .25], [3.8, .25], [6.6, .37], [7.6, .49], [8.9, .49], [11.8, .5], [14.2, .745], [15.6, .745], [18.6, .77], [20.6, .84], [22.2, 1]];
const TE = [2.5, 8.7, 15.7];
const CAM = [[0, [-11, 4, 14]], [1.2, [-5, 2.6, 15]], [2.6, [-7, 7, 20]], [3.9, [3, 6.4, 12]], [6, [-10, 3.4, 8]], [7.4, [-9, 7, 21]], [8.6, [-6, 6, 17]], [10.3, [4, 6.4, 11]], [11.8, [-5, 4.4, 15]], [14, [-11, 2.8, 8]], [15.4, [-9, 7, 21]], [16, [-6, 6, 17]], [17.5, [4, 6.4, 11]], [18.6, [-3, 6, 15]], [20, [-11, 5.5, 13]], [22, [-20, 9, 14]], [24.2, [-16, 7, 18]]];
const LOOK = [[0, [2, 2, 0]], [1.2, [1, 3, -1]], [2.6, [1, 4.6, -7]], [3.9, [1, 5, -13]], [6, [6, 1.4, 0]], [7.4, [1, 4, -6]], [8.6, [1, 4.8, -6]], [10.3, [1, 5, -13]], [11.8, [6, 3, -1]], [14, [6, 1.2, 0]], [15.4, [1, 4, -6]], [16, [1, 4.8, -6]], [17.5, [1, 5, -13]], [18.6, [3, 3.6, -3]], [20, [5, 2.4, 0]], [22, [3, 4.2, -1]], [24.2, [3, 5.2, -2]]];

function common(T) { core.rotation.set(T * .55, T * .8, 0); ringA.rotation.set(T * .7, T * .4, 0); ringB.rotation.set(-T * .5, .6, T * .6); ai.position.y = 6 + Math.sin(T * 1.3) * .14; for (const b of bills) b.quaternion.copy(cam.quaternion); }
function reset() { towers.forEach(t => { t.env.forEach(e => e.visible = false); t.ph.sm.emissiveIntensity = .42; t.r.material.emissiveIntensity = .9; }); gauges.forEach(g => g.forEach(m => m.emissiveIntensity = 0)); pulses.forEach(p => p.visible = false); crowd.forEach(c => c.visible = false); trail.forEach(s => s.visible = true); lead.visible = true; bookedM.emissiveIntensity = 0; booked.position.z = .4; booked.scale.setScalar(1); armP.rotation.x = -1.35; stopLbl.visible = false; calLbl.visible = false; paddle.rotation.y = 0; setLit(litN, 0); trkS.emissiveIntensity = .22; trk.visible = false; trkLbl.visible = false; }

function passA(T) {
  reset(); const u = key(T, U), lp = leadPos(clamp(u, 0, 1)), sw = u < 0 ? P(u) : lp; lead.position.copy(sw); lead.position.y += .95 + Math.sin(T * 3) * .06;
  for (let i = 0; i < trail.length; i++) { const uu = key(T - (i + 1) * .045, U); const v = uu < 0 ? P(uu) : leadPos(clamp(uu, 0, 1)); trail[i].position.copy(v); trail[i].position.y += .95; }
  setLit(litM, u / SPLIT); setLit(litY, (u - SPLIT) / (1 - SPLIT));
  gateRing.material.emissiveIntensity = .9 + 1.8 * Math.exp(-Math.pow((T - .55) / .3, 2));
  coreM.emissiveIntensity = .9 + 1.5 * Math.exp(-Math.pow((T - 1.1) / .45, 2));
  towers.forEach((t, i) => { const p = (T - TE[i]) / 1.5; flyEnv(t.env[0], t, p); t.r.material.emissiveIntensity = .9 + 2.2 * Math.exp(-Math.pow((T - TE[i]) / .3, 2)); if (T > TE[i] + 1.3) t.ph.sm.emissiveIntensity = .55 + .5 * Math.exp(-(T - TE[i] - 1.3) * 1.6); });
  gauges[0].forEach((m, i) => m.emissiveIntensity = 1.5 * ease((T - 4.6 - i * .95) / .5)); gauges[1].forEach((m, i) => m.emissiveIntensity = 1.5 * ease((T - 11.9 - i * .55) / .4));
  arcTo(pulses[0], towers[0].end, towers[0].p.clone().setY(2), (T - 5) / 1.2, 3); arcTo(pulses[1], towers[1].end, towers[1].p.clone().setY(2), (T - 11.9) / 1.2, 3);
  paddle.rotation.y = .5 * ease((T - 19.6) / .5);
  const bk = ease((T - 21.7) / .5); bookedM.emissiveIntensity = .7 * bk; booked.position.z = .4 + 1.3 * bk; booked.scale.setScalar(1 + .12 * bk); armP.rotation.x = -1.35 + 1.35 * ease((T - 22.6) / .6); stopLbl.visible = T > 22.7;
  for (const b of bills) if (b.userData.x != null) { const o = 1 - ease((Math.abs(lead.position.x - b.userData.x) - 3.4) / 3); b.material.opacity = o; b.visible = o > .01; }
  towers.forEach((t, i) => { const o = ease((T - TE[i] + .5) / .4) * (1 - ease((T - TE[i] - 2.6) / .4)); t.lb.material.opacity = o; t.lb.visible = o > .01; });
  const l = lead.position, off = keyV(T, CAM).multiplyScalar(1.28), lk = keyV(T, LOOK); lk.y += 1.5; cam.position.copy(l).add(off); cam.lookAt(l.clone().add(lk)); cam.updateMatrixWorld();
  for (const b of bills) if (b.visible && (b.userData.x != null || b.userData.tw)) { const v = b.position.clone().project(cam), f = 1 - ease((v.y - .42) / .16); b.material.opacity *= f; b.visible = b.material.opacity > .01; }
  common(T);
}

/* Pass B: the whole system running for every lead. Keys are seconds from the start of shot 18. */
function passB(T) {
  reset(); lead.visible = false; trail.forEach(s => s.visible = false); trk.visible = T > 3.6; trkLbl.visible = T > 3.6; for (const b of bills) if (b.userData.x != null || b.userData.tw) b.visible = false; setLit(litM, 1); setLit(litY, 1); setLit(litN, ease((T - 11) / 1.2));
  gauges.forEach(g => g.forEach((m, i) => m.emissiveIntensity = 1.1 + .4 * Math.sin(T * 3 + i)));
  crowd.forEach((c, i) => { c.visible = true; const u = ((T * .075 + i / 9) % 1); c.position.copy(leadPos(u)); c.position.y += .9; });
  coreM.emissiveIntensity = 1.4 + .6 * Math.sin(T * 5);
  towers.forEach((t, i) => { t.env.forEach((e, k) => flyEnv(e, t, ((T * .62 + i * .33 + k * .34) % 1))); t.r.material.emissiveIntensity = 1.6 + .8 * Math.sin(T * 6 + i); t.ph.sm.emissiveIntensity = .6 + .15 * Math.sin(T * 4 + i * 2); });
  pulses.forEach((m, i) => { const t = towers[i % 3]; arcTo(m, t.end, TRK, ((T - 4.7) * .5 + i * .083) % 1 * (T > 4.7 ? 1 : 0), 4); });
  trkS.emissiveIntensity = .08 + .1 * ease((T - 5) / 1);
  const bk = ease((T - 10.2) / .5); bookedM.emissiveIntensity = .7 * bk; booked.position.z = .4 + 1.3 * bk; booked.scale.setScalar(1 + .12 * bk); armP.rotation.x = -1.35 + 1.35 * ease((T - 11.8) / .6); stopLbl.visible = T > 11.9; paddle.rotation.y = .5;
  const pos = keyV(T, [[0, [-46, 22, 44]], [4.8, [-16, 26, 48]], [6, [-8, 21, 30]], [9.2, [12, 19, 32]], [10.4, [18, 13, 24]], [14.4, [20, 12, 26]]]);
  const lk = keyV(T, [[0, [-4, 6.5, -3]], [4.8, [8, 7.5, -6]], [6, [2, 8, -18]], [9.2, [8, 9, -22]], [10.4, [42, 6, -2]], [14.4, [44, 6.4, -1]]]);
  cam.position.copy(pos); cam.lookAt(lk); common(T + 40);
}

const comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType }));
comp.addPass(new RenderPass(scene, cam)); comp.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), .26, .55, 1.05)); comp.addPass(new OutputPass());

/* key words only, over the 3D */
const CAP = { A: [[0, 3.8, 'Inside the system', 'DAY 1', 'THANK YOU, THEN WHAT HAPPENS NEXT'], [3.8, 7.4, 'Behind the scenes', 'YOU ARE REAL', 'THEY KNOW WHAT TO EXPECT'], [7.4, 11.8, 'Inside the system', 'DAY 3', 'A HELPFUL TIP OR AN ANSWER'], [11.8, 14.8, 'Behind the scenes', 'NOT SELLING', 'BEING USEFUL'], [14.8, 19.2, 'Inside the system', 'DAY 7', 'FRIENDLY CHECK IN, EASY TO BOOK'], [19.2, 21.7, 'Behind the scenes', 'ONE CLICK', 'THEY PICK A TIME'], [21.7, 24.4, '03 · Calendar', 'BOOKED', 'SAM R. PICKED A TIME']],
  B: [[0, 4.8, '01 · AI Automation', 'AI WRITES', 'THE WORKFLOW SENDS'], [4.8, 9.2, '02 · Email', 'SENT AUTOMATICALLY', 'SEE WHO OPENED AND REPLIED'], [9.2, 14.4, '03 · Calendar', 'ON YOUR CALENDAR', 'THE FOLLOW UPS STOP']] };
const cap = document.getElementById('cap'), ce = cap.children[0], c1 = cap.children[1], c2 = cap.children[2];
function caption(mode, T) { const c = CAP[mode].find(x => T >= x[0] && T < x[1]); if (!c) { cap.style.opacity = 0; return; } ce.textContent = c[2]; c1.textContent = c[3]; c2.textContent = c[4]; const a = ease((T - c[0] - .12) / .32) * (1 - ease((T - c[1] + .3) / .26)); cap.style.opacity = a.toFixed(3); cap.style.transform = `translateY(${((1 - a) * 12).toFixed(1)}px)`; }

window.__render = (mode, T) => { (mode === 'A' ? passA : passB)(T); caption(mode, T); comp.render(); };
window.__dur = { A: 24.2, B: 14.4 };
window.__ready = true;
