import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

export const SYS = [
  { id: 'skeletal', t: 'Tulang', c: '#e8dcc0' }, { id: 'joints', t: 'Sendi & ligamen', c: '#d8d0a8' },
  { id: 'muscular', t: 'Otot', c: '#c0504d' }, { id: 'nervous', t: 'Saraf & otak', c: '#f2d14b' },
  { id: 'cardio', t: 'Jantung & pembuluh', c: '#d63a33' }, { id: 'visceral', t: 'Organ dalam', c: '#e39a8a' },
  { id: 'lymph', t: 'Limfoid', c: '#7fbf6a' }];
const COL = { bone: 0xe8dcc0, cart: 0x9ec3e0, tooth: 0xfaf7ee, muscle: 0xb8443f, fascia: 0xd9cfc0, brain: 0xe9b7b0, nerve: 0xf2cf3a, eye: 0xe6e6e6, sense: 0xd9a0a0, csf: 0x5f9cff, mening: 0xc99a9a, artery: 0xd93a32, vein: 0x3a6ed8, heart: 0xb3373a, resp: 0xeea0ae, urin: 0xb8704f, genit: 0xe39ac0, endo: 0xd2a843, dig: 0xe39a8a, liver: 0x8f3c38, organ: 0xd98d8d, lig: 0xd6cc9e, lymph: 0x6fbf5f };
export const KAT = { bone: 'Tulang', cart: 'Tulang rawan', tooth: 'Gigi', muscle: 'Otot', fascia: 'Fasia / tendon', brain: 'Otak & medula spinalis', nerve: 'Saraf', eye: 'Mata', sense: 'Organ indera', csf: 'Ruang cairan serebrospinal', mening: 'Meninges', artery: 'Arteri', vein: 'Vena', heart: 'Jantung', resp: 'Organ pernapasan', urin: 'Organ kemih', genit: 'Organ reproduksi', endo: 'Kelenjar endokrin', dig: 'Organ pencernaan', liver: 'Hati', organ: 'Organ', lig: 'Ligamen / sendi', lymph: 'Organ limfoid' };
const HDU = { skeletal: '/_blob/3c7613575727a2be07bf247b4c182356', joints: '/_blob/fe256fca0908b872a3f2cd4431d1cb35', muscular: '/_blob/4c21850d4d0430bbed8e6a0f52f4b57c', nervous: '/_blob/2eab557b2397dbe035b177a7154d7fad', cardio: '/_blob/d3907d3649d07f3f2f9dab8dd2051946', visceral: '/_blob/d208ed8325152984de89b9610ce49f06', lymph: '/_blob/7b803795f0ae43ecff92f6735337b44b' };
const ONCLAUDE = /claude/.test(location.hostname);
const URLS = { skeletal: '/_blob/44eabaae4758c80002b3dc9ab6a0f6f3', joints: '/_blob/7a930466fd107aa19e2d4bece4663771', muscular: '/_blob/ddd969532b2b612f432d6d290c991a3b', nervous: '/_blob/94b5d451a089efe90ad161abeb4d54d9', cardio: '/_blob/afe2c23b08ef5a636893bc21efaee845', visceral: '/_blob/0b8a1bfb1182dd5b74007af857e429a7', lymph: '/_blob/f0bd66208f8d4f9b2de32b3230e5d44f' };
const HIDE = /fascia|intermuscular septum|epicranial aponeurosis|^pleura$|greater omentum|lesser omentum|mesocolon|segment of liver|mucosa of nasal/i;

export function createViewer(el, opts = {}) {
  const W = () => el.clientWidth, H = () => el.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!opts.keep });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(W(), H());
  el.appendChild(renderer.domElement); renderer.domElement.style.touchAction = 'none';
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, W() / H(), 0.5, 3000);
  const home = { p: new THREE.Vector3(0, 95, 430), t: new THREE.Vector3(0, 92, 0) };
  cam.position.copy(home.p);
  const ctl = new OrbitControls(cam, renderer.domElement); ctl.target.copy(home.t); ctl.enableDamping = true; ctl.dampingFactor = .12; ctl.minDistance = 6; ctl.maxDistance = 900; ctl.update();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3530, 2.1));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(120, 260, 300); scene.add(key);
  const back = new THREE.DirectionalLight(0xffffff, .7); back.position.set(-150, 100, -250); scene.add(back);
  const inner = m => { m.side = THREE.DoubleSide; m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n if(!gl_FrontFacing) gl_FragColor.rgb = gl_FragColor.rgb*0.55 + vec3(0.04,0.0,0.0);') }; return m };
  const mats = {}; const mat = c => mats[c] || (mats[c] = inner(new THREE.MeshStandardMaterial({ color: COL[c] ?? 0xcccccc, roughness: .62, metalness: 0 })));
  const groups = {}, meshes = [], byName = {};
  let sel = null, selMat = null, dirty = true, ghost = false;
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  let Q = opts.quality === 'std' ? 'std' : 'hd';
  const urlOf = (id, q) => q === 'hd' ? (ONCLAUDE && HDU[id] || `3d/hd/${id}.glb`) : (ONCLAUDE && URLS[id] || `3d/${id}.glb`);
  const loading = {};
  function load(id, onprog) {
    BB = null;
    if (groups[id]) { groups[id].visible = true; dirty = true; lmSync(); return Promise.resolve(groups[id]) }
    if (loading[id]) return loading[id];
    const tryLoad = (q, res, rej) => loader.load(urlOf(id, q), g => done(g, res), e => onprog && e.total && onprog(e.loaded / e.total), err => {
      if (q === 'hd') { console.error('HDFAIL', err && (err.stack || err.message || err)); Q = 'std'; opts.onFallback && opts.onFallback(err); tryLoad('std', res, rej) } else rej(err) });
    const done = (g, res) => {
      const root = g.scene; root.userData.sys = id;
      root.traverse(o => { if (o.isMesh) { if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals(); o.geometry.computeBoundingBox(); o.geometry.computeBoundingSphere(); const c = o.userData.c || (o.parent && o.parent.userData.c); o.userData.c = c; o.userData.name = o.userData.n || (o.parent && o.parent.userData.n) || o.name; o.userData.sys = id; o.userData.g = o.userData.g || (o.parent && o.parent.userData.g) || []; o.material = mat(c); if (HIDE.test(o.userData.name.replace(/\.(l|r)$/, ''))) { o.visible = false; o.userData.def = 1 } meshes.push(o); (byName[o.userData.name] = byName[o.userData.name] || []).push(o) } });
      scene.add(root); groups[id] = root; dirty = true; lmSync(); res(root);
    };
    return loading[id] = new Promise((res, rej) => tryLoad(Q, res, rej));
  }
  function hideSys(id) { BB = null; if (groups[id]) { groups[id].visible = false; dirty = true; lmSync() } }
  function shown(id) { return !!(groups[id] && groups[id].visible) }
  // picking: works for mouse, pen and touch (pointer, touch and click fallbacks)
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let down = null, lastPick = 0, selPt = null;
  const cv = renderer.domElement;
  const startAt = (x, y, n) => { down = { x, y, t: performance.now(), n } };
  const endAt = (x, y) => {
    if (!down) return; const d = down; down = null;
    if (Math.hypot(x - d.x, y - d.y) > 14 || performance.now() - d.t > 700 || d.n > 1) return;
    if (performance.now() - lastPick < 350) return; lastPick = performance.now(); pick(x, y);
  };
  cv.addEventListener('pointerdown', e => { if (e.isPrimary) startAt(e.clientX, e.clientY, 1); else if (down) down.n = 2 });
  cv.addEventListener('pointerup', e => { if (e.isPrimary) endAt(e.clientX, e.clientY) });
  cv.addEventListener('touchstart', e => { if (e.touches.length === 1) startAt(e.touches[0].clientX, e.touches[0].clientY, 1); else if (down) down.n = 2 }, { passive: true });
  cv.addEventListener('touchend', e => { const t = e.changedTouches[0]; if (t && e.touches.length === 0) endAt(t.clientX, t.clientY) }, { passive: true });
  cv.addEventListener('click', e => { if (performance.now() - lastPick > 350) { lastPick = performance.now(); pick(e.clientX, e.clientY) } });
  function pick(x, y) {
    const r = cv.getBoundingClientRect(); v2.set((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1);
    ray.setFromCamera(v2, cam);
    const vis = meshes.filter(m => isVis(m)); Object.values(LMM).forEach(m => m.visible && vis.push(m));
    const hit = ray.intersectObjects(vis, false).find(h => (!cut || plane.distanceToPoint(h.point) >= -0.01) && (h.object.userData.lm || !ghost || h.object === sel || !h.object.userData.ghost));
    if (hit && hit.object.userData.lm) { selLM(hit.object.userData.idx[hit.instanceId], true) }
    else if (hit) { selPt = hit.point.clone(); select(hit.object, true) } else { selPt = null; select(null, true) }
  }
  // floating name tag that follows the model
  const tag = document.createElement('button'); tag.className = 'tag3'; tag.hidden = true; el.appendChild(tag);
  tag.addEventListener('click', e => { e.stopPropagation(); opts.onTag && opts.onTag() });
  const pv = new THREE.Vector3();
  function placeTag() {
    if ((!sel && selLmI < 0 && !multi.length) || !selPt) { tag.hidden = true; return }
    pv.copy(selPt).project(cam); const x = (pv.x + 1) / 2 * W(), y = (1 - pv.y) / 2 * H();
    if (pv.z > 1 || x < -20 || y < -20 || x > W() + 20 || y > H() + 20) { tag.hidden = true; return }
    tag.hidden = false; tag.style.left = Math.round(Math.min(Math.max(x, 80), W() - 80)) + 'px'; tag.style.top = Math.round(Math.max(y, 56)) + 'px';
  }
  function isVis(o) { while (o) { if (!o.visible) return false; o = o.parent } return true }
  const selMaterial = inner(new THREE.MeshStandardMaterial({ color: 0x3ad1ff, emissive: 0x0b6f8a, roughness: .5 }));
  function select(m, user) {
    if (multi.length && (m || user === true)) clearMulti();
    if (sel) { sel.material = selMat } sel = m; selLmI = -1; hl.visible = false; if (user === false) selPt = null;
    if (m) { selMat = m.material; m.material = selMaterial }
    if (m && !selPt) { const b = new THREE.Box3().setFromObject(m); selPt = b.getCenter(new THREE.Vector3()) }
    if (!m) selPt = null;
    tag.innerHTML = m ? `<b></b><span>Detail ›</span>` : ''; if (m) tag.firstChild.textContent = opts.label ? opts.label(info(m)) : m.userData.name;
    dirty = true; opts.onSelect && opts.onSelect(m ? info(m) : null, user);
  }
  function info(m) { return { name: m.userData.name, c: m.userData.c, sys: m.userData.sys, g: m.userData.g || [] } }
  function focus(m) {
    const b = new THREE.Box3().setFromObject(m), s = b.getBoundingSphere(new THREE.Sphere());
    const dir = cam.position.clone().sub(ctl.target).normalize();
    const dist = Math.max(s.radius * 5 / Math.tan(cam.fov * Math.PI / 360) / 2, 40);
    anim(s.center, s.center.clone().add(dir.multiplyScalar(dist)));
  }
  let A = null;
  function anim(t, p) { A = { t0: performance.now(), ft: ctl.target.clone(), fp: cam.position.clone(), t, p } }
  function reset() { anim(home.t.clone(), home.p.clone()) }
  function hideSel() { if (sel) { const m = sel; select(null); m.visible = false; dirty = true } }
  function isolate() { if (!sel) return; meshes.forEach(m => { if (m !== sel) { m.userData.iso = m.visible; m.visible = false } }); focus(sel); dirty = true }
  function showAll() { meshes.forEach(m => { m.visible = !m.userData.def }); setGhost(false); dirty = true }
  function setGhost(on) { ghost = on; meshes.forEach(m => { if (m === sel) return; if (on) { m.userData.ghost = 1; m.material = ghostMat(m.userData.c) } else if (m.userData.ghost) { m.userData.ghost = 0; m.material = mat(m.userData.c) } }); dirty = true }
  const gm = {}; const ghostMat = c => gm[c] || (gm[c] = new THREE.MeshStandardMaterial({ color: COL[c] ?? 0xcccccc, transparent: true, opacity: .12, depthWrite: false, side: THREE.DoubleSide }));
  function byNameSel(name) { const a = byName[name]; if (a && a[0]) { a.forEach(m => { m.visible = true }); select(a[0], false); focus(a[0]) } return !!a }
  function visibleNames(sysFilter) { return meshes.filter(m => isVis(m) && (!sysFilter || m.userData.sys === sysFilter)).map(m => m.userData.name) }
  function highlight(name) { const a = byName[name]; if (a) { select(a[0], false); focus(a[0]) } }
  // landmarks (foramina, processes, fissures…): instanced dots per system
  const SYSI = SYS.map(x => x.id); let LMD = [], lmOn = false, selLmI = -1; const LMM = {};
  const lmGeo = new THREE.SphereGeometry(.42, 12, 8), lmMat = new THREE.MeshStandardMaterial({ color: 0xffd23a, emissive: 0x5a4300, roughness: .4 });
  const hl = new THREE.Mesh(new THREE.SphereGeometry(.75, 16, 12), new THREE.MeshStandardMaterial({ color: 0x3ad1ff, emissive: 0x0b6f8a })); hl.visible = false; scene.add(hl);
  function setLandmarks(list) { LMD = list; lmSync() }
  function lmSync() {
    SYSI.forEach((id, si) => {
      if (!groups[id]) return;
      if (!LMM[id]) {
        const idx = []; LMD.forEach((r, i) => { if (r[1] === si) idx.push(i) }); if (!idx.length) return;
        const im = new THREE.InstancedMesh(lmGeo, lmMat, idx.length), mt = new THREE.Matrix4();
        idx.forEach((i, k) => { mt.makeTranslation(LMD[i][2], LMD[i][3], LMD[i][4]); im.setMatrixAt(k, mt) });
        im.userData = { lm: 1, idx }; im.computeBoundingSphere(); scene.add(im); LMM[id] = im;
      }
      LMM[id].visible = lmOn && groups[id].visible;
      if (LMM[id].visible) { const im = LMM[id], mt = new THREE.Matrix4(); im.userData.idx.forEach((i, k) => { const r = LMD[i]; const on = !orgNames || orgNames.has(r[5]); mt.makeTranslation(r[2], r[3], r[4]); if (!on) mt.scale(new THREE.Vector3(0, 0, 0)); im.setMatrixAt(k, mt) }); im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere() }
    }); dirty = true;
  }
  function showLM(on) { lmOn = on; lmSync() }
  function lmInfo(i) { const r = LMD[i]; return { name: r[0], c: 'lm', sys: SYSI[r[1]], g: r[5] ? [r[5]] : [], lm: true, host: r[5] } }
  function selLM(i, user) {
    if (user) clearMulti();
    if (sel) { sel.material = selMat; sel = null }
    selLmI = i; const r = LMD[i]; selPt = new THREE.Vector3(r[2], r[3], r[4]);
    hl.position.copy(selPt); hl.visible = true;
    tag.innerHTML = `<b></b><span>Detail ›</span>`; const inf = lmInfo(i); tag.firstChild.textContent = opts.label ? opts.label(inf) : inf.name;
    dirty = true; opts.onSelect && opts.onSelect(inf, user);
  }
  function lmByName(name) { const i = LMD.findIndex(r => r[0] === name); if (i < 0) return false; if (!lmOn) showLM(true); selLM(i, false); const p = selPt.clone(); const dir = cam.position.clone().sub(ctl.target).normalize(); anim(p, p.clone().add(dir.multiplyScalar(45))); return true }
  let shift = 0;
  function applyShift() { if (shift) cam.setViewOffset(W(), H(), 0, H() * shift, W(), H()); else cam.clearViewOffset(); cam.updateProjectionMatrix(); dirty = true }
  function setShift(f) { if (f === shift) return; shift = f; applyShift() }
  // organ mode: show one organ (set of meshes), optional ghosted context, auto-frame
  let orgFn = null, orgCtx = false, orgNames = null, orgOne = false, orgNodef = false, multi = [];
  const LEFT = /\.[a-z]{0,2}\d{0,2}l$/;
  const OE = /\.[oe]\d*[lr]?$/;
  function organ(fn, ctx, one, nodef) {
    clearMulti(); select(null); orgOne = !!one; orgNodef = !!nodef; orgFn = fn; orgCtx = !!ctx; const inS = []; orgNames = new Set();
    meshes.forEach(m => {
      const k = !OE.test(m.userData.name) && !(orgOne && LEFT.test(m.userData.name)) && !(orgNodef && m.userData.def) && fn(m.userData.name, m.userData.g || [], m.userData.sys);
      if (k) { m.visible = true; m.userData.ghost = 0; m.material = mat(m.userData.c); inS.push(m); orgNames.add(m.userData.name) }
      else if (ctx) { m.visible = !m.userData.def; m.userData.ghost = 1; m.material = ghostMat(m.userData.c) }
      else { m.visible = false; m.userData.ghost = 0; m.material = mat(m.userData.c) }
    });
    ghost = !!ctx; lmSync(); frameSet(inS); dirty = true; return inS.length;
  }
  function frameSet(arr, dir) {
    if (!arr || !arr.length) return;
    scene.updateMatrixWorld(true);
    const b = new THREE.Box3(); arr.forEach(m => b.expandByObject(m));
    const s = b.getBoundingSphere(new THREE.Sphere()), r = Math.max(s.radius, .15);
    const vf = cam.fov * Math.PI / 360, hf = Math.atan(Math.tan(vf) * cam.aspect), d = r / Math.sin(Math.min(vf, hf)) * 1.05;
    cam.near = Math.max(.01, r * .01); cam.far = Math.max(2000, d * 20); cam.updateProjectionMatrix(); applyShift();
    ctl.minDistance = Math.max(.05, r * .15);
    const v = dir ? new THREE.Vector3(...dir) : new THREE.Vector3(0, .08, 1); v.normalize();
    anim(s.center.clone(), s.center.clone().add(v.multiplyScalar(d)));
  }
  function reframe(dir) { if (orgFn) frameSet(meshes.filter(m => m.visible && !m.userData.ghost), dir) }
  // exploded view: push each visible mesh away from the centre of what is visible
  let expF = 0, expC = null;
  function setExplode(f) {
    expF = f;
    const vis = meshes.filter(m => m.visible && !m.userData.ghost);
    meshes.forEach(m => { if (!m.userData.p0) m.userData.p0 = m.position.clone() });
    if (f === 0) { meshes.forEach(m => m.position.copy(m.userData.p0)); expC = null; dirty = true; return }
    if (!expC) { expC = new THREE.Vector3(); vis.forEach(m => expC.add(m.userData.p0)); expC.divideScalar(Math.max(1, vis.length)) }
    meshes.forEach(m => { const d = m.userData.p0.clone().sub(expC); m.position.copy(m.userData.p0).addScaledVector(d, f * 1.6) });
    scene.updateMatrixWorld(true); dirty = true;
  }
  function resetExplodeCentre() { expC = null; if (expF) setExplode(expF) }
  // visibility by predicate (dissection layers / scalpel)
  function setVis(fn, v) { let n = 0; meshes.forEach(m => { if (!OE.test(m.userData.name) && fn(m.userData.name, m.userData.g || [], m.userData.sys)) { m.visible = v; n++ } }); if (sel && !sel.visible) select(null); dirty = true; return n }
  function meshByName(n) { return meshes.find(m => m.userData.name === n) }
  function setCtx(on) { if (orgFn) organ(orgFn, on, orgOne, orgNodef) }
  let xr = [];
  function clearMulti() { multi.forEach(m => { m.material = m.userData.pm || mat(m.userData.c) }); multi = []; xr.forEach(m => { if (!m.userData.ghost) m.material = mat(m.userData.c) }); xr = [] }
  // highlight every mesh matching fn (or a landmark) and frame it; returns false if nothing found
  function pickSet(fn, label) {
    clearMulti(); select(null);
    const arr = meshes.filter(m => !OE.test(m.userData.name) && !(orgOne && LEFT.test(m.userData.name)) && fn(m.userData.name, m.userData.g || []));
    if (arr.length) {
      arr.forEach(m => { m.visible = true; m.userData.pm = m.userData.ghost ? ghostMat(m.userData.c) : mat(m.userData.c); m.material = selMaterial });
      multi = arr; scene.updateMatrixWorld(true);
      const inA = new Set(arr); meshes.forEach(m => { if (m.visible && !inA.has(m) && !m.userData.ghost) { m.material = ghostMat(m.userData.c); xr.push(m) } });
      const b = new THREE.Box3(); arr.forEach(m => b.expandByObject(m)); selPt = b.getCenter(new THREE.Vector3());
      tag.innerHTML = '<b></b>'; tag.firstChild.textContent = label || arr[0].userData.name; tag.hidden = false;
      const dir = cam.position.clone().sub(ctl.target).normalize().toArray(); frameSet(arr, dir); dirty = true; return true;
    }
    const i = LMD.findIndex(r => fn(r[0], []) && (!orgNames || orgNames.has(r[5])) && !(orgOne && LEFT.test(r[5])));
    if (i >= 0) { if (!lmOn) showLM(true); selLM(i, false); tag.firstChild.textContent = label || LMD[i][0]; const p = selPt.clone(); const dir = cam.position.clone().sub(ctl.target).normalize(); anim(p, p.clone().add(dir.multiplyScalar(Math.max(25, cam.position.distanceTo(ctl.target) * .6)))); return true }
    return false;
  }
  // section planes (sagittal / coronal / transverse)
  const plane = new THREE.Plane(); let cut = null;
  const helper = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0x3ad1ff, transparent: true, opacity: .07, side: THREE.DoubleSide, depthWrite: false }));
  const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1, 1)), new THREE.LineBasicMaterial({ color: 0x3ad1ff, transparent: true, opacity: .6 }));
  helper.add(edge); helper.visible = false; helper.renderOrder = 9; scene.add(helper);
  function bounds() { const b = new THREE.Box3(); Object.values(groups).forEach(g => g.visible && b.expandByObject(g)); if (b.isEmpty()) b.set(new THREE.Vector3(-30, 0, -15), new THREE.Vector3(30, 180, 15)); return b }
  let BB = null;
  function setCut(axis, t, flip, aim) {
    if (!axis) { cut = null; renderer.clippingPlanes = []; helper.visible = false; dirty = true; return }
    if (!BB || !cut || cut.axis !== axis) BB = bounds();
    const b = BB, mn = b.min, mx = b.max, c = b.getCenter(new THREE.Vector3()), sz = b.getSize(new THREE.Vector3());
    const ax = { sag: 'x', kor: 'z', trans: 'y' }[axis];
    const pos = mn[ax] + (mx[ax] - mn[ax]) * t;
    const n = new THREE.Vector3(); n[ax] = flip ? 1 : -1;  // keep: below / behind / left side by default
    plane.normal.copy(n); plane.constant = -n[ax] * pos;  // n·p + c >= 0 kept
    cut = { axis, t, flip, pos }; renderer.clippingPlanes = [plane];
    const pc = c.clone(); pc[ax] = pos;
    helper.position.copy(pc).addScaledVector(n, .15); helper.rotation.set(0, 0, 0); helper.scale.set(1, 1, 1);
    if (ax === 'x') { helper.rotation.y = Math.PI / 2; helper.scale.set(sz.z * 1.1, sz.y * 1.05, 1) }
    else if (ax === 'z') helper.scale.set(sz.x * 1.1, sz.y * 1.05, 1);
    else { helper.rotation.x = -Math.PI / 2; helper.scale.set(sz.x * 1.1, sz.z * 1.6, 1) }
    helper.visible = true; dirty = true;
    if (aim) {
      const d = ax === 'y' ? (t > .85 ? 75 : 170) : Math.max(cam.position.distanceTo(ctl.target), 260);
      const tg = ax === 'y' ? pc : new THREE.Vector3(pc.x, ctl.target.y, pc.z);
      if (ax !== 'y') tg[ax] = pos;
      const dir = n.clone().negate(); if (ax === 'y') dir.z += .001;
      anim(tg, tg.clone().add(dir.normalize().multiplyScalar(d)));
    }
  }
  // view presets
  function view(k) { const t = ctl.target.clone(), d = cam.position.distanceTo(t); const v = { depan: [0, 0, 1], belakang: [0, 0, -1], kiri: [1, 0, 0], kanan: [-1, 0, 0], atas: [0, 1, .01], bawah: [0, -1, .01] }[k]; anim(t, t.clone().add(new THREE.Vector3(...v).multiplyScalar(d))) }
  // loop
  let alive = true;
  ctl.addEventListener('change', () => dirty = true);
  const ro = new ResizeObserver(() => { renderer.setSize(W(), H()); cam.aspect = W() / H(); applyShift() }); ro.observe(el);
  (function tick(now) {
    if (!alive) return; requestAnimationFrame(tick);
    if (A) { const k = Math.min(1, (now - A.t0) / 600), e = 1 - Math.pow(1 - k, 3); ctl.target.lerpVectors(A.ft, A.t, e); cam.position.lerpVectors(A.fp, A.p, e); dirty = true; if (k >= 1) A = null }
    ctl.update();
    if (dirty) { renderer.render(scene, cam); placeTag(); dirty = false }
  })(performance.now());
  function dispose() { alive = false; ro.disconnect(); ctl.dispose(); renderer.dispose(); renderer.domElement.remove(); tag.remove() }
  return { setExplode, resetExplodeCentre, setVis, meshByName, get selected() { return sel }, organ, pickSet, clearMulti, reframe, setCtx, get orgCtx() { return orgCtx }, get quality() { return Q }, load, hideSys, setShift, setCut, setLandmarks, showLM, lmByName, get lmOn() { return lmOn }, bounds, get cut() { return cut }, shown, select, focus, reset, hideSel, isolate, showAll, setGhost, byNameSel, visibleNames, highlight, view, dispose, get ghost() { return ghost }, get sel() { return sel && info(sel) }, meshes };
}
