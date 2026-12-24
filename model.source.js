import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// The plot is centred on the origin, with its garden towards positive Z.
// Each building layer batches repeated parts by geometry and surface.
const shapes = {
  box: new T.BoxGeometry(),
  ball: new T.IcosahedronGeometry(0.5, 1),
  leaf: new T.IcosahedronGeometry(0.5, 0),
  soft: new RoundedBoxGeometry(1, 1, 1, 2, 0.14),
  pole: new T.CylinderGeometry(0.5, 0.5, 1, 16),
  branch: new T.CylinderGeometry(0.28, 0.55, 1, 7),
};
const finishes = {
  main: new T.MeshStandardMaterial({ roughness: 0.88 }),
  glass: new T.MeshStandardMaterial({
    color: 0x90cbda,
    transparent: true,
    opacity: 0.22,
    roughness: 0.18,
    depthWrite: false,
    side: T.DoubleSide,
  }),
  water: new T.MeshStandardMaterial({ roughness: 0.18, metalness: 0.08 }),
};
const V = T.Vector3,
  PI = Math.PI;
const oak = 0xae6939,
  walnut = 0x70422b,
  sand = 0xe2cfad,
  bone = 0xfff3dc,
  ink = 0x292829;
function batch(parent) {
  const parts = new Map(),
    part = new T.Object3D();
  function add(shape, color, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0, finish = 'main') {
    const key = shape + ':' + finish;
    if (!parts.has(key)) parts.set(key, []);
    part.position.set(x, y, z);
    part.rotation.set(rx, ry, rz);
    part.scale.set(w, h, d);
    part.updateMatrix();
    parts.get(key).push([part.matrix.clone(), new T.Color(color)]);
  }
  const box = (...args) => add('box', ...args),
    soft = (...args) => add('soft', ...args);
  function branch(a, b, r) {
    const dir = b.clone().sub(a),
      pos = a.clone().lerp(b, 0.5);
    const rot = new T.Euler().setFromQuaternion(
      new T.Quaternion().setFromUnitVectors(new V(0, 1, 0), dir.clone().normalize()),
    );
    add('branch', 0x705344, pos.x, pos.y, pos.z, r, dir.length(), r, rot.x, rot.y, rot.z);
  }
  function finish() {
    for (const [key, list] of parts) {
      const [shape, surface] = key.split(':');
      const mesh = new T.InstancedMesh(shapes[shape], finishes[surface], list.length);
      list.forEach(([matrix, color], i) => {
        mesh.setMatrixAt(i, matrix);
        mesh.setColorAt(i, color);
      });
      mesh.castShadow = surface === 'main';
      mesh.receiveShadow = surface !== 'glass';
      parent.add(mesh);
    }
  }
  return { add, box, soft, branch, finish };
}
function seeded(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}
export function landscape(group) {
  const { add, box, branch, finish } = batch(group),
    rand = seeded(104);
  box(0xb79972, 0, -0.24, 0, 15, 0.46, 10.8);
  box(sand, 0, -0.036, 0, 15, 0.072, 10.8);
  // Paving and recessed planting beds.
  for (let i = 0; i < 13; i++)
    for (let j = 0; j < 11; j++)
      box(i % 3 ? 0xe2d6bf : 0xdfd1b8, i - 6, 0.012, (j - 5) * 0.973, 0.994, 0.025, 0.966);
  for (const side of [-1, 1]) {
    box(0x6f7046, side * 6.94, 0.042, 0, 1.08, 0.1, 10.7);
    for (let i = 0; i < 115; i++) {
      const r = 0.24 + rand() * 0.53;
      add(
        'ball',
        [0x617335, 0x8e9848, 0x435629, 0x789345][i % 4],
        side * (6.65 + rand() * 0.53),
        0.18,
        rand() * 10.26 - 5.13,
        r,
        r * 1.1,
        r,
        rand(),
        rand(),
      );
    }
  }
  box(0x747c40, 0, 0.05, -4.86, 13.2, 0.12, 0.95);
  for (let i = 0; i < 52; i++)
    add(
      'ball',
      i % 2 ? 0x738645 : 0x536931,
      rand() * 12.8 - 6.4,
      0.27,
      -4.85,
      0.75,
      rand() * 0.62 + 0.35,
      0.74,
    );
  function tree(x, z, h) {
    const base = new V(x, 0.08, z),
      fork = new V(x + 0.15, h * 0.45, z + 0.15);
    branch(base, fork, 0.32);
    for (let j = 0; j < 7; j++) {
      const a = j * 2.4,
        size = j === 0 ? 0 : 1.06;
      const c = new V(
        x + Math.cos(a) * size,
        h - (j === 0 ? -0.42 : rand() * 0.68),
        z + Math.sin(a) * size,
      );
      const mid = fork.clone().lerp(c, 0.48);
      mid.x += rand() * 0.48 - 0.24;
      branch(fork, mid, 0.16);
      branch(mid, c, 0.09);
      for (let t = 0; t < 4; t++) {
        const centre = c.clone().add(new V(rand() - 0.5, rand() * 0.64 - 0.34, rand() - 0.5));
        branch(mid, centre, 0.055);
        add('ball', 0x53672d, centre.x, centre.y, centre.z, 1.32, 0.97, 1.2);
        for (let k = 0; k < 98; k++) {
          const angle = rand() * PI * 2,
            v = rand() * 2 - 1,
            r = Math.sqrt(1 - v * v) * (0.48 + 0.28 * rand());
          const palette = [0x425526, 0x697a2b, 0x91a343, 0x748941, 0xa1aa55, 0x506522];
          add(
            'leaf',
            palette[Math.floor(rand() * palette.length)],
            centre.x + Math.cos(angle) * r,
            centre.y + v * 0.53,
            centre.z + Math.sin(angle) * r,
            0.13 + rand() * 0.14,
            0.12,
            0.22 + rand() * 0.18,
            rand() * PI,
            angle,
            rand() * PI,
          );
        }
      }
    }
  }
  tree(-6.8, 1.2, 4.45);
  tree(-6, -4.75, 5.25);
  tree(6.77, -2.1, 5.15);
  finish();
}
export function house(group, [type, rooms, skin]) {
  const { add, box, soft, finish } = batch(group);
  const wall = [0xd6b183, 0xfffdf8, 0x35312f][skin],
    slat = [oak, 0xe1d6c6, 0x282422][skin];
  const w = 9.35 + rooms * 0.83,
    z = -1.25,
    depth = 5.5;
  function level(cx, y, width, height, cz, dep, top) {
    const front = cz + dep / 2,
      left = cx - width / 2,
      right = cx + width / 2;
    box(sand, cx, y + 0.095, cz, width + 0.55, 0.19, dep + 0.78);
    box(wall, cx, y + height / 2, cz - dep / 2 + 0.08, width, height, 0.16);
    box(0xb88b64, cx, y + height / 2, cz - dep / 2 + 0.19, width - 0.22, height - 0.14, 0.07);
    for (let i = 0; i < width * 3; i++)
      box(
        walnut,
        left + 0.12 + i * 0.32,
        y + height / 2,
        cz - dep / 2 + 0.235,
        0.018,
        height - 0.16,
        0.03,
      );
    for (const side of [-1, 1]) {
      const x = cx + side * (width / 2 - 0.075);
      box(wall, x, y + height / 2, cz - 0.85, 0.15, height, dep - 1.7);
      box(0x54707b, x, y + height / 2, front - 0.95, 0.11, height - 0.26, 1.98);
      for (let j = 0; j <= 4; j++)
        box(ink, x, y + height / 2, front - 0.49 * j, 0.16, height, 0.04);
      for (let j = 0; j < 20; j++)
        box(
          slat,
          x + side * 0.1,
          y + height / 2,
          cz - dep / 2 + 0.1 + (j * (dep - 1.87)) / 20,
          0.08,
          height,
          0.055,
        );
      box(wall, cx + side * (width / 2 - 0.63), y + height / 2, front, 1.26, height, 0.22);
      for (let i = 0; i < 10; i++)
        box(
          slat,
          cx + side * (width / 2 - 0.08 - i * 0.12),
          y + height / 2,
          front + 0.145,
          0.073,
          height,
          0.113,
        );
    }
    const windows = top ? 4 : 6 + rooms,
      glassW = width - 2.5;
    box(0xd6e7eb, cx, y + height / 2, front, glassW, height - 0.22, 0.025, 0, 0, 0, 'glass');
    for (let j = 0; j <= windows; j++)
      box(
        ink,
        cx - glassW / 2 + (glassW * j) / windows,
        y + height / 2,
        front,
        0.052,
        height,
        0.08,
      );
    for (const dy of [0.205, height - 0.06]) box(ink, cx, y + dy, front, glassW, 0.061, 0.08);
    box(oak, cx, y + height - 0.082, cz, width + 0.67, 0.16, dep + 1.16);
    box(skin === 2 ? ink : sand, cx, y + height + 0.075, cz, width + 0.76, 0.19, dep + 1.26);
    box(0xe0c79e, cx, y + height + 0.18, cz, width + 0.55, 0.03, dep + 1.07);
    if (top || type !== 1) {
      const sx = cx - width * 0.13;
      box(ink, sx, y + height + 0.22, cz, width * 0.25, 0.12, 1.28);
      box(0x5f838d, sx, y + height + 0.285, cz, width * 0.235, 0.05, 1.18);
      for (let j = 0; j <= 12; j++)
        box(
          oak,
          sx - width * 0.12 + j * width * 0.02,
          y + height + 0.39,
          cz,
          0.065,
          0.18,
          1.29,
          0.04,
          0,
          0.16,
        );
    }
    if (top) {
      for (const dx of [-1.5, 1.5]) {
        soft(bone, cx + dx, y + 0.47, cz, 1.77, 0.62, 2.25);
        soft(0xb19a80, cx + dx, y + 0.82, cz - 0.7, 1.53, 0.19, 0.49);
      }
      return;
    }
    // An open living room with sofa, rug, lamps and a dining setting.
    box(0xd1b99b, cx + 1.64, y + 0.208, cz + 1.08, 3.65, 0.035, 2.55);
    box(0xb68655, cx + 1.58, y + 0.35, cz + 0.53, 3.13, 0.27, 0.97);
    for (let j = 0; j < 3; j++) {
      soft(bone, cx + 0.55 + j * 1.03, y + 0.59, cz + 0.55, 1.01, 0.32, 1.05);
      soft(bone, cx + 0.55 + j * 1.03, y + 0.89, cz + 0.1, 1.02, 0.71, 0.25, -0.15);
    }
    for (const x of [-0.01, 3.16]) soft(bone, cx + x, y + 0.7, cz + 0.55, 0.23, 0.55, 1);
    add('pole', walnut, cx + 1.62, y + 0.39, cz + 1.83, 0.72, 0.43, 0.72);
    add('pole', sand, cx + 1.62, y + 0.66, cz + 1.83, 1.19, 0.115, 1.19);
    add('ball', 0x7e5841, cx + 1.6, y + 0.81, cz + 1.83, 0.28, 0.26, 0.28);
    const tx = cx - 1.98;
    box(walnut, tx, y + 0.99, cz + 1.2, 2.17, 0.13, 1);
    for (const a of [-1, 1])
      for (const b of [-1, 1]) {
        box(walnut, tx + a * 0.85, y + 0.58, cz + 1.2 + b * 0.32, 0.08, 0.8, 0.08);
        soft(oak, tx + a * 0.6, y + 0.56, cz + 1.2 + b * 0.76, 0.55, 0.66, 0.54);
        soft(oak, tx + a * 0.6, y + 0.93, cz + 1.2 + b * 0.98, 0.53, 0.53, 0.08);
      }
    for (const a of [-1, 0, 1]) {
      box(ink, tx + a * 0.6, y + 2.52, cz + 1.22, 0.024, 1.04, 0.024);
      add('ball', 0xffe5a1, tx + a * 0.6, y + 1.98, cz + 1.22, 0.35, 0.38, 0.35);
    }
  }
  const y = type === 2 ? 0.54 : 0;
  if (type === 2) {
    box(wall, 0, 0.27, z, w + 0.5, 0.54, depth + 0.4);
    for (let j = 0; j < 3; j++)
      box(sand, 0, 0.09 * (3 - j), 1.97 + j * 0.27, 4, 0.18 * (3 - j), 0.29);
  }
  level(0, y, w, 3.02, z, depth, false);
  if (type === 1) level(0.37, 3.2, w * 0.76, 2.72, -1.62, 4.21, true);
  if (type === 2) level(-w * 0.234, 3.74, w * 0.52, 1.93, -1.95, 3.3, true);
  finish();
}
export function yard(group, [type, rooms, skin, kind]) {
  const { add, box, soft, finish } = batch(group);
  const rand = seeded(124);
  for (let j = 0; j < 2; j++) {
    const x = -5.15 + 1.18 * j;
    box(walnut, x, 0.18, 3.72, 1, 0.19, 2.53);
    soft(bone, x, 0.35, 4.1, 0.97, 0.2, 1.72);
    soft(bone, x, 0.61, 2.96, 0.97, 0.21, 1.02, 0.58);
  }
  if (kind === 0) {
    box(0xf4eee0, 1.25, 0.067, 3.95, 8.92, 0.11, 2.88);
    box(0x128a93, 1.25, 0.129, 3.95, 8.65, 0.071, 2.66);
    for (let j = 0; j < 20; j++)
      box(
        new T.Color(0x3ec7c9).lerp(new T.Color(0x7cd6cf), j / 20),
        1.25,
        0.17,
        5.21 - j * 0.132,
        8.64,
        0.035,
        0.134,
        0,
        0,
        0,
        'water',
      );
    for (let j = 0; j < 210; j++)
      box(
        0x8fdfd8,
        rand() * 8.25 - 2.87,
        0.19,
        rand() * 2.55 + 2.69,
        0.09 + rand() * 0.25,
        0.004,
        0.012,
        0,
        rand() * 0.4 - 0.2,
      );
    for (let j = 0; j < 3; j++) box(0xa4e0da, -2.87 + j * 0.25, 0.2, 3.24, 0.23, 0.03, 1.18);
  } else if (kind === 1) {
    box(0x87a758, 1.4, 0.067, 3.99, 8.9, 0.1, 2.66);
    for (let j = 0; j < 9; j++) box(sand, -2.55 + 0.98 * j, 0.14, 3.19, 0.75, 0.07, 0.58);
    for (let i = 0; i < 95; i++)
      add(
        'ball',
        [0x647737, 0x3e6034, 0x92ad55][i % 3],
        rand() * 8.4 - 2.8,
        0.27,
        rand() * 0.42 + 4.68,
        0.52,
        0.32 + rand() * 0.57,
        0.49,
      );
    add('pole', 0x92735a, 1, 0.31, 4.12, 1.39, 0.45, 1.39);
    add('pole', ink, 1, 0.55, 4.12, 1.14, 0.05, 1.14);
  } else {
    for (let i = 0; i < 34; i++)
      box(i % 3 ? oak : 0xb17949, 1.15, 0.108, 2.37 + i * 0.088, 8.45, 0.17, 0.085);
    for (let i of [-2.1, 3.53]) for (let j of [2.44, 5]) box(walnut, i, 1.54, j, 0.13, 3, 0.13);
    for (let i of [2.44, 5]) box(walnut, 0.7, 3, i, 6.03, 0.19, 0.14);
    for (let j = 0; j < 24; j++) box(oak, -2.2 + j * 0.25, 3.17, 3.72, 0.11, 0.18, 3.08);
    box(walnut, 0.6, 0.97, 3.87, 3.22, 0.14, 1.08);
    for (let i of [-0.72, 1.92]) box(ink, i, 0.56, 3.87, 0.14, 0.78, 0.93);
    for (let i of [-0.5, 0.6, 1.7])
      for (let j of [3.1, 4.64]) soft(bone, i, 0.66, j, 0.64, 0.9, 0.55);
    box(0xb8a792, 4.72, 0.68, 3.64, 0.98, 1.25, 2.68);
    box(ink, 4.72, 1.34, 3.64, 0.81, 0.11, 1.19);
  }
  finish();
}
function init(stage) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  stage.append(renderer.domElement);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-10, 10, 10, -10, 0.1, 100);
  const sun = new T.DirectionalLight(0xffecd3, 2.12);
  sun.position.set(-7, 12, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, {
    top: 12,
    bottom: -12,
    left: -12,
    right: 12,
    near: 0.5,
    far: 40,
  });
  sun.shadow.normalBias = 0.023;
  sun.shadow.bias = -0.00018;
  sun.shadow.radius = 3;
  const fill = new T.DirectionalLight(0xf4faff, 0.67);
  fill.position.set(5, 3, 2);
  scene.add(sun, fill, new T.HemisphereLight(0xfffbf4, 0xffe6cf, 1.72));
  const model = new T.Group(),
    garden = new T.Group(),
    building = new T.Group(),
    outdoor = new T.Group();
  scene.add(model);
  model.add(garden, building, outdoor);
  landscape(garden);
  const shadow = new T.Mesh(new T.PlaneGeometry(90, 90), new T.ShadowMaterial({ opacity: 0.105 }));
  shadow.rotation.x = -PI / 2;
  shadow.position.y = -0.5;
  shadow.receiveShadow = true;
  scene.add(shadow);
  const texture = document.createElement('canvas');
  texture.width = texture.height = 256;
  const ctx = texture.getContext('2d');
  ctx.filter = 'blur(11px)';
  ctx.fillStyle = 'rgba(54,35,14,.36)';
  ctx.fillRect(29, 29, 198, 198);
  const contact = new T.Mesh(
    new T.PlaneGeometry(19.7, 14.3),
    new T.MeshBasicMaterial({
      transparent: true,
      map: new T.CanvasTexture(texture),
      depthWrite: false,
    }),
  );
  contact.rotation.x = -PI / 2;
  contact.position.y = -0.49;
  scene.add(contact);
  let angle = 0.39,
    target = 0.39,
    drag = null,
    last = [],
    frameId = 0,
    start = 0,
    active = null;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function draw() {
    const aspect = stage.clientWidth / Math.max(1, stage.clientHeight);
    const rise = last[0] ? 2.94 : 2.14;
    const elev = last[0] ? 0.36 : 0.335;
    const wide = 15 * Math.abs(Math.cos(angle)) + 10.8 * Math.abs(Math.sin(angle));
    const span = Math.max(19.1, wide * 1.115, (last[0] ? 16.8 : 14.4) * aspect);
    camera.left = -span / 2;
    camera.right = span / 2;
    camera.top = span / aspect / 2;
    camera.bottom = -camera.top;
    camera.position.set(Math.sin(angle) * 33, Math.tan(elev) * 33 + rise, Math.cos(angle) * 33);
    camera.lookAt(0, rise, 0);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  function tick(time) {
    frameId = 0;
    angle += (target - angle) * (reduced.matches ? 1 : 0.115);
    if (Math.abs(target - angle) < 0.0008) angle = target;
    if (active) {
      const p = reduced.matches ? 1 : Math.min(1, Math.max(0, (time - start) / 530));
      active.position.y = 0.42 * (1 - p) ** 3;
      active.scale.y = 1 - 0.075 * (1 - p) ** 3;
      renderer.shadowMap.needsUpdate = true;
      if (p === 1) active = null;
    }
    draw();
    if (target !== angle || active) request();
  }
  function request() {
    if (!frameId) frameId = requestAnimationFrame(tick);
  }
  function resize() {
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    request();
  }
  new ResizeObserver(resize).observe(stage);
  resize();
  function turn(by) {
    target += by;
    request();
  }
  function reset() {
    target = Math.round(angle / (2 * PI)) * 2 * PI + 0.39;
    request();
  }
  function replace(group, build, values) {
    for (const mesh of group.children) mesh.dispose();
    group.clear();
    build(group, values);
    renderer.shadowMap.needsUpdate = true;
  }
  function update(values, animate) {
    const diff = values.findIndex((v, i) => v !== last[i]);
    if (diff === -1) return;
    if (active) {
      active.scale.y = 1;
      active.position.y = 0;
      active = null;
    }
    if (diff < 3) replace(building, house, values);
    if (last[3] !== values[3]) replace(outdoor, yard, values);
    if (animate) {
      active = diff === 3 ? outdoor : building;
      start = performance.now();
      target = Math.round(angle / (2 * PI)) * 2 * PI + [0.46, 0.1, -0.32, 0.51][diff];
    }
    last = values;
    request();
  }
  stage.onpointerdown = (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, angle };
    stage.setPointerCapture(e.pointerId);
  };
  stage.onpointermove = (e) => {
    if (!drag) return;
    target = drag.angle - ((e.clientX - drag.x) * 5) / stage.clientWidth;
    angle = target;
    request();
  };
  stage.onlostpointercapture = () => (drag = null);
  stage.onkeydown = (e) => {
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
      turn(e.key === 'ArrowLeft' ? -0.65 : 0.65);
    }
  };
  document.getElementById('left').onclick = () => turn(-0.65);
  document.getElementById('right').onclick = () => turn(0.65);
  document.getElementById('reset').onclick = reset;
  window.velaModel = {
    update,
    reset,
    snapshot() {
      draw();
      return renderer.domElement.toDataURL('image/png');
    },
  };
  changeModel();
}
if (typeof document !== 'undefined') {
  const stage = document.getElementById('stage');
  const near = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      near.disconnect();
      try {
        init(stage);
      } catch (error) {
        console.error('3D preview unavailable', error);
        stage.replaceChildren();
        stage.style.cssText = 'background:#f4f4f0 center/contain no-repeat;cursor:default';
        window.velaModel = {
          update([type]) {
            stage.style.backgroundImage =
              'url(' + ['pool-house.jpg', 'garden-house.jpg', 'alfresco-house.jpg'][type] + ')';
          },
          reset() {},
          snapshot() {
            return null;
          },
        };
        changeModel();
        stage.parentElement.querySelector('.view-title').style.display = 'none';
        const caption = stage.parentElement.querySelector('.rotate');
        caption.textContent = 'Sample home · Enable WebGL 2 for live 3D';
        caption.style.cssText +=
          ';background:white;border-radius:24px;padding:12px;text-align:center';
      }
    },
    { rootMargin: '160px' },
  );
  near.observe(stage);
}
