import * as THREE from "three";

const stageSeconds = [5, 5, 6, 5];

export function createGpuScene(canvas, { onFeature, onFade } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.z = 12;
  const card = new THREE.Group();
  scene.add(card);

  const metal = new THREE.MeshStandardMaterial({ color: 0xb8cbd0, metalness: 0.42, roughness: 0.38 });
  const graphite = new THREE.MeshStandardMaterial({ color: 0x17292e, metalness: 0.2, roughness: 0.55 });
  const backplate = new THREE.MeshStandardMaterial({ color: 0x0d392f, roughness: 0.72 });
  const blades = new THREE.MeshStandardMaterial({ color: 0x2b424c, metalness: 0.18, roughness: 0.58 });
  const accent = new THREE.MeshBasicMaterial({ color: 0x81e2ee });
  const contacts = new THREE.MeshStandardMaterial({ color: 0xd4a753, metalness: 0.45, roughness: 0.4 });

  function mesh(geometry, material, x, y, z, parent = card) {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(x, y, z);
    parent.add(object);
    return object;
  }

  function box(w, h, d, material, x, y, z) {
    return mesh(new THREE.BoxGeometry(w, h, d), material, x, y, z);
  }

  const outline = new THREE.Shape();
  outline.moveTo(-2.96, -1.12);
  outline.lineTo(2.67, -1.12);
  outline.lineTo(2.99, -0.78);
  outline.lineTo(2.99, 0.72);
  outline.lineTo(2.66, 1.11);
  outline.lineTo(-2.68, 1.11);
  outline.lineTo(-2.96, 0.85);
  outline.closePath();
  mesh(new THREE.ExtrudeGeometry(outline, { depth: 0.44, bevelSize: 0.048, bevelThickness: 0.045, bevelSegments: 2 }), graphite, 0, 0, -0.2);

  box(5.72, 2.08, 0.08, backplate, 0, 0, -0.31);
  box(0.15, 2.65, 0.68, metal, -3.08, 0.03, -0.04);
  box(0.36, 0.15, 0.68, metal, -3.16, 1.34, -0.04);
  box(5.2, 0.14, 0.23, metal, 0, 1.01, 0.22);
  box(5.2, 0.12, 0.21, metal, 0, -1.02, 0.23);
  box(1.92, 0.23, 0.09, backplate, -0.87, -1.17, -0.24);
  const pin = new THREE.BoxGeometry(0.042, 0.13, 0.11);
  for (let index = 0; index < 28; index++) {
    if (index === 8 || index === 9) continue;
    mesh(pin, contacts, -1.74 + index * 0.064, -1.21, -0.24);
  }
  const fin = new THREE.BoxGeometry(0.041, 0.53, 0.4);
  for (let index = 0; index < 15; index++) {
    mesh(fin, metal, 2.44 + index * 0.03, 0.02, 0.02);
  }
  box(0.54, 0.055, 0.035, accent, 2.49, 0.69, 0.28);

  const blade = new THREE.Shape();
  blade.moveTo(0.14, -0.07);
  blade.quadraticCurveTo(0.44, -0.34, 0.7, -0.2);
  blade.quadraticCurveTo(0.8, 0.01, 0.73, 0.16);
  blade.quadraticCurveTo(0.50, -0.06, 0.16, 0.08);
  blade.closePath();
  const bladeGeometry = new THREE.ExtrudeGeometry(blade, { depth: 0.036, bevelEnabled: false, curveSegments: 5 });
  const ring = new THREE.TorusGeometry(0.817, 0.048, 8, 48);
  const hub = new THREE.CylinderGeometry(0.22, 0.22, 0.13, 24).rotateX(Math.PI / 2);
  const fans = [-1.89, -0.02, 1.85].map(x => {
    mesh(ring, metal, x, 0, 0.294);
    const fan = new THREE.Group();
    fan.position.set(x, 0, 0.32);
    card.add(fan);
    for (let index = 0; index < 9; index++) {
      mesh(bladeGeometry, blades, 0, 0, 0, fan).rotation.z = index * Math.PI * 2 / 9;
    }
    mesh(hub, metal, 0, 0, 0, fan);
    return fan;
  });

  scene.add(new THREE.HemisphereLight(0xe6faff, 0x30454d, 2.2));
  const key = new THREE.DirectionalLight(0xffffff, 3.0);
  key.position.set(-4, 5, 7);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x59d8ff, 1.5);
  rim.position.set(5, -2, -2);
  scene.add(rim);

  let feature = 0;
  let elapsed = 0;
  let time = 0;
  let held = false;
  let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
  let width = 1;
  let height = 1;
  const jump = index => {
    feature = index;
    elapsed = 0;
    onFeature?.(index);
  };

  return {
    jump,
    still: jump,
    hold(value) { held = value; },
    feature: () => feature,
    progress: () => elapsed / stageSeconds[feature],
    advance(dt) {
      time += dt;
      if (held) return;
      elapsed += dt;
      if (elapsed >= stageSeconds[feature]) jump((feature + 1) % stageSeconds.length);
    },
    resize(w, h, desktop) {
      width = Math.max(1, w);
      height = Math.max(1, h);
      camera.aspect = width / height;
      camera.position.z = Math.max(9.2, 12.5 / (desktop ? camera.aspect * 0.62 : camera.aspect));
      const visibleWidth = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect;
      card.position.x = desktop ? visibleWidth * 0.16 : 0;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);
    },
    draw() {
      card.position.y = 0.08 + Math.sin(time * 1.3) * 0.12;
      card.rotation.set(-0.40 + Math.sin(time * 0.66) * 0.065, -0.24 + Math.sin(time * 0.72) * 0.19, -0.16 + Math.cos(time * 0.55) * 0.05);
      fans.forEach((fan, index) => {
        fan.rotation.z = -time * (3.0 + index * 0.22);
      });
      renderer.render(scene, camera);
      onFade?.(1);
    },
    degrade() {
      if (pixelRatio <= 0.75) return;
      pixelRatio = Math.max(0.75, pixelRatio * 0.8);
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);
    },
    dispose() {
      const geometries = new Set();
      const materials = new Set();
      card.traverse(object => {
        if (!object.isMesh) return;
        geometries.add(object.geometry);
        materials.add(object.material);
      });
      geometries.forEach(geometry => geometry.dispose());
      materials.forEach(material => material.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
