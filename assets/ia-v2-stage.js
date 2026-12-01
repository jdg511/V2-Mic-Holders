// Illicit Apothecary - V2 mic holder 3D stage.
// One file, one dependency (three.js from a CDN). Loads the compact .iam.gz meshes made by convert.py.
// Two looks share one scene: the gold line drawing ("schematic") and the finished print ("solid").
// stage.sweep moves a wipe between them: 0 = all drawing, 1 = all print.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';

export const FINISHES = {
  black: { label: 'Black', color: 0x1b1b1e, roughness: 0.40, env: 1.9 },
  white: { label: 'White', color: 0xcfcbc1, roughness: 0.62, env: 0.40 },
  grey:  { label: 'Grey',  color: 0x4b545a, roughness: 0.52, env: 0.95 }
};

export const supported = () => {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')) && window.DecompressionStream);
  } catch (e) { return false; }
};

const cache = new Map();
export function loadMesh(url) {
  if (!cache.has(url)) cache.set(url, fetchMesh(url).catch(e => { cache.delete(url); throw e; }));
  return cache.get(url);
}
async function fetchMesh(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('model ' + res.status);
  let buf = await res.arrayBuffer();
  if (/\.json$/.test(url)) {                    // same bytes wrapped as text, for hosts that only serve text and pictures
    const bin = atob(JSON.parse(new TextDecoder().decode(buf)).data), u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    buf = u.buffer;
  }
  const head = new Uint8Array(buf, 0, 2);
  if (head[0] === 0x1f && head[1] === 0x8b)      // still gzipped (some hosts unpack it for us, some do not)
    buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const dv = new DataView(buf), jl = dv.getUint32(4, true);
  const meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, jl)));
  let o = 8 + jl;
  const dP = new Uint16Array(buf, o, meta.v * 3); o += meta.v * 6;
  const nq = new Int8Array(buf, o, meta.v * 3); o += meta.v * 3; o += (4 - (o % 4)) % 4;
  const codes = new Uint32Array(buf, o, meta.t * 3);
  const pos = new Float32Array(meta.v * 3), nrm = new Float32Array(meta.v * 3);
  let x = 0, y = 0, z = 0;
  for (let i = 0; i < meta.v; i++) {
    const j = i * 3;
    x = (x + dP[j]) & 65535; y = (y + dP[j + 1]) & 65535; z = (z + dP[j + 2]) & 65535;
    pos[j] = x * meta.scale + meta.min[0]; pos[j + 1] = y * meta.scale + meta.min[1]; pos[j + 2] = z * meta.scale + meta.min[2];
    nrm[j] = nq[j] / 127; nrm[j + 1] = nq[j + 1] / 127; nrm[j + 2] = nq[j + 2] / 127;
  }
  const idx = new Uint32Array(meta.t * 3);
  for (let i = 0, seen = 0; i < idx.length; i++) { const c = codes[i]; idx[i] = c === 0 ? seen++ : seen - c; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeBoundingBox();
  const b = g.boundingBox, c = b.getCenter(new THREE.Vector3());
  g.translate(-c.x, -b.min.y, -c.z);          // centred, sitting on y = 0, millimetres
  g.computeBoundingBox(); g.computeBoundingSphere();
  return g;
}

// A small photo studio made of glowing panels, baked into an environment map for reflections.
function studioEnv(renderer) {
  const s = new THREE.Scene(), box = new THREE.BoxGeometry();
  const room = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: 0x0c0c0d, side: THREE.BackSide }));
  room.scale.set(30, 30, 30); s.add(room);
  const panel = (hex, k, p, sc) => {
    const m = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) }));
    m.position.set(...p); m.scale.set(...sc); s.add(m);
  };
  panel(0xffffff, 9, [0, 9, 1], [9, 0.2, 7]);          // overhead softbox
  panel(0xfff0dc, 14, [-9, 3, 4], [0.2, 6, 6]);        // warm key, camera left
  panel(0xdfe9ff, 7, [9, 2, -5], [0.2, 5, 5]);         // cool rim, behind right
  panel(0xffffff, 2.2, [0, 1.5, 11], [10, 4, 0.2]);    // front fill
  panel(0xd4af37, 1.6, [6, -4, 6], [5, 0.2, 5]);       // faint gold bounce from below
  const pm = new THREE.PMREMGenerator(renderer);
  const tex = pm.fromScene(s, 0.03).texture; pm.dispose();
  return tex;
}

export function createStage(canvas, opts = {}) {
  const base = opts.base || 'assets/models/', ext = opts.ext || '.iam.gz';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!opts.capture });
  renderer.setPixelRatio(opts.pixelRatio || Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  scene.environment = studioEnv(renderer);
  const key = new THREE.DirectionalLight(0xfff4e6, opts.key ?? 0.75);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.6; key.shadow.radius = 9;
  scene.add(key, key.target);
  // a raking light from almost straight above: it skims every upright face, so raised lettering throws a real shadow
  const rake = new THREE.DirectionalLight(0xfff8ee, opts.rake ?? 2.3);
  const big = renderer.capabilities.maxTextureSize >= 8192 && !matchMedia('(pointer: coarse)').matches;
  rake.castShadow = true; rake.shadow.mapSize.set(big ? 4096 : 2048, big ? 4096 : 2048); rake.shadow.bias = -0.00015; rake.shadow.normalBias = 0.06; rake.shadow.radius = 1.5;
  scene.add(rake, rake.target);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.ShadowMaterial({ opacity: opts.shadow ?? 0.42 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  const camera = new THREE.PerspectiveCamera(26, 1, 10, 6000);
  const pivot = new THREE.Group(); scene.add(pivot);
  // the wipe: the print shows on the near side of the plane, the drawing on the far side
  const planeSolid = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 1e6), planeLines = new THREE.Plane(new THREE.Vector3(1, 0, 0), -1e6);
  const mats = {};
  const material = name => mats[name] || (mats[name] = new THREE.MeshStandardMaterial({
    color: FINISHES[name].color, roughness: FINISHES[name].roughness, metalness: 0, envMapIntensity: FINISHES[name].env,
    clippingPlanes: [planeSolid], clipShadows: true }));
  const ghostMat = new THREE.MeshStandardMaterial({ color: 0x1c1710, roughness: 0.62, metalness: 0, envMapIntensity: 0.55,
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, clippingPlanes: [planeLines] });
  const lineMat = new THREE.LineBasicMaterial({ color: opts.lineColor ?? 0xd4af37, transparent: true, opacity: 0.92, toneMapped: false, clippingPlanes: [planeLines] });
  const edgesOf = g => g.userData.edges || (g.userData.edges = new THREE.EdgesGeometry(g, 30));

  const state = { az: opts.az ?? -0.55, el: opts.el ?? 0.30, zoom: opts.zoom ?? 1, items: [], radius: 100, cy: 30, rh: 100, hy: 30, w: 0, h: 0, dirty: true, lift: opts.lift ?? 5, sweep: opts.sweep ?? 1 };

  function frame() {
    // fit everything on the pivot into view
    const box = new THREE.Box3().setFromObject(pivot);
    if (box.isEmpty()) return;
    const sph = box.getBoundingSphere(new THREE.Sphere());
    state.radius = sph.radius; state.cy = (box.min.y + box.max.y) / 2;
    state.rh = Math.hypot(Math.max(-box.min.x, box.max.x), Math.max(-box.min.z, box.max.z));   // widest it gets while turning
    state.hy = (box.max.y - box.min.y) / 2;
    const s = state.radius * 1.9;
    key.position.set(-s * 0.55, s * 1.5, s * 0.9); key.target.position.set(0, state.cy, 0);
    const sc = key.shadow.camera; sc.left = -s; sc.right = s; sc.top = s; sc.bottom = -s; sc.near = 1; sc.far = s * 6; sc.updateProjectionMatrix();
    const r = state.radius * 1.04, rc = rake.shadow.camera;
    rake.position.set(r * 0.2, state.cy + r * 3, r * 0.8); rake.target.position.set(0, state.cy, 0);
    rc.left = -r; rc.right = r; rc.top = r; rc.bottom = -r; rc.near = r; rc.far = r * 5.5; rc.updateProjectionMatrix();
    state.dirty = true;
  }
  function placeCamera() {
    const aspect = state.w / Math.max(state.h, 1);
    const vfov = camera.fov * Math.PI / 180, hfov = 2 * Math.atan(Math.tan(vfov / 2) * aspect);
    const d = Math.max(state.rh / Math.tan(hfov / 2), (state.hy + state.rh * Math.sin(state.el)) / Math.tan(vfov / 2)) * 1.16 / state.zoom + state.rh * 0.5;
    camera.position.set(Math.sin(state.az) * Math.cos(state.el) * d, state.cy + Math.sin(state.el) * d, Math.cos(state.az) * Math.cos(state.el) * d);
    camera.lookAt(0, state.cy * (opts.lookY ?? 0.85), 0);
    // wipe plane runs across the picture, left to right as seen from the camera
    const rx = Math.cos(state.az), rz = -Math.sin(state.az), R = state.rh * 1.08, s = -R + 2 * R * state.sweep;
    const all = state.sweep >= 1, none = state.sweep <= 0;
    planeSolid.normal.set(-rx, 0, -rz); planeSolid.constant = all ? 1e6 : none ? -1e6 : s;
    planeLines.normal.set(rx, 0, rz); planeLines.constant = all ? -1e6 : none ? 1e6 : -s;
  }
  function resize() {
    const w = opts.width || canvas.clientWidth, h = opts.height || canvas.clientHeight;
    if (!w || !h || (w === state.w && h === state.h)) return;
    state.w = w; state.h = h; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); state.dirty = true;
  }
  function render() { resize(); placeCamera(); renderer.render(scene, camera); state.dirty = false; }

  // items: [{ key: 'xy-19', finish: 'black', x: 0 }] - one holder, or several side by side
  async function show(items) {
    const geos = await Promise.all(items.map(it => loadMesh(base + it.key + ext)));
    pivot.clear();
    state.items = items.map((it, i) => {
      const m = new THREE.Mesh(geos[i], material(it.finish || 'black'));
      m.castShadow = true; m.receiveShadow = true; m.position.set(it.x || 0, state.lift, it.z || 0); if (it.ry) m.rotation.y = it.ry;
      m.add(new THREE.Mesh(geos[i], ghostMat), new THREE.LineSegments(edgesOf(geos[i]), lineMat));
      pivot.add(m); return { ...it, mesh: m };
    });
    frame();
  }
  function setFinish(name, i) {
    state.items.forEach((it, k) => { if (i === undefined || i === k) { it.finish = name; it.mesh.material = material(name); } });
    state.dirty = true;
  }

  return {
    THREE, renderer, scene, camera, pivot, state, show, setFinish, render, resize,
    set az(v) { state.az = v; state.dirty = true; }, get az() { return state.az; },
    set el(v) { state.el = Math.max(0.04, Math.min(1.05, v)); state.dirty = true; }, get el() { return state.el; },
    set spin(v) { pivot.rotation.y = v; state.dirty = true; }, get spin() { return pivot.rotation.y; },
    set sweep(v) { state.sweep = Math.max(0, Math.min(1, v)); state.dirty = true; }, get sweep() { return state.sweep; },
    set zoom(v) { state.zoom = v; state.dirty = true; }, get zoom() { return state.zoom; },
    set lineOpacity(v) { lineMat.opacity = v; state.dirty = true; }, get lineOpacity() { return lineMat.opacity; },
    get dirty() { return state.dirty; }, touch() { state.dirty = true; },
    dispose() { renderer.dispose(); }
  };
}
