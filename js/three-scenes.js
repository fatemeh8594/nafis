import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const textureCache = new Map();
const gltfLoader = new GLTFLoader();

// ============================================================================
// High-Res Rounded Photo Texture (Front) + Nafis Gold Crest Texture (Back)
// ============================================================================
function loadFrontTexture(imageUrl) {
  if (textureCache.has(imageUrl)) return textureCache.get(imageUrl);

  const promise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      const w = 1024;
      const h = 768;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');

      // Cover-fit crop preserving natural proportions (no distortion!)
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const targetRatio = w / h;
      let sx = 0,
        sy = 0,
        sw = img.naturalWidth,
        sh = img.naturalHeight;

      if (imgRatio > targetRatio) {
        sw = img.naturalHeight * targetRatio;
        sx = (img.naturalWidth - sw) / 2;
      } else {
        sh = img.naturalWidth / targetRatio;
        sy = (img.naturalHeight - sh) / 2;
      }

      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);

      // Subtle luxury studio vignette around edges
      const grad = ctx.createRadialGradient(w / 2, h / 2, h * 0.34, w / 2, h / 2, w * 0.62);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(1, 'rgba(11,19,43,0.38)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.needsUpdate = true;
      resolve(tex);
    };

    img.onerror = () => resolve(null);
    img.src = imageUrl;
  });

  textureCache.set(imageUrl, promise);
  return promise;
}

let cachedBackTex = null;
function getNafisBackTexture() {
  if (cachedBackTex) return cachedBackTex;

  const w = 1024;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Royal Navy luxury gradient backplate
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#0f1c3d');
  bg.addColorStop(0.5, '#162752');
  bg.addColorStop(1, '#0b132b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Inner gold hairline border
  ctx.strokeStyle = 'rgba(223, 182, 88, 0.55)';
  ctx.lineWidth = 6;
  ctx.strokeRect(46, 46, w - 92, h - 92);

  // Ornamental gold emblem ring
  ctx.beginPath();
  ctx.arc(w / 2, h / 2 - 36, 128, 0, Math.PI * 2);
  ctx.strokeStyle = '#dfb658';
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(w / 2, h / 2 - 36, 112, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(223, 182, 88, 0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Persian Emblem & Brand Title
  ctx.fillStyle = '#dfb658';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 116px Vazirmatn, sans-serif';
  ctx.fillText('ن', w / 2, h / 2 - 32);

  ctx.fillStyle = '#f7f3e9';
  ctx.font = 'bold 54px Vazirmatn, sans-serif';
  ctx.fillText('رستوران نفیس', w / 2, h / 2 + 150);

  ctx.fillStyle = 'rgba(223, 182, 88, 0.85)';
  ctx.font = '500 28px Vazirmatn, sans-serif';
  ctx.fillText('اصالت ایرانی · طعم‌های مدرن جهان', w / 2, h / 2 + 215);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  cachedBackTex = tex;
  return tex;
}

// ============================================================================
// Luxury 3D Floating Glass & Gold Showcase Card + Royal Pedestal
// (Also automatically loads real .glb 3D models if dish.model3d is provided!)
// ============================================================================
export function createModelForDish(dish) {
  const root = new THREE.Group();

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe3bc62,
    roughness: 0.2,
    metalness: 0.9,
  });

  const navyMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f1c3d,
    roughness: 0.22,
    metalness: 0.18,
    clearcoat: 0.8,
  });

  // Floating Royal Navy & Gold Pedestal Ring beneath
  const pedestal = new THREE.Group();
  pedestal.position.y = -1.42;

  const baseDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.62, 0.12, 64), navyMat);
  pedestal.add(baseDisc);

  const goldRingOuter = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.025, 16, 72), goldMat);
  goldRingOuter.rotation.x = Math.PI / 2;
  goldRingOuter.position.y = 0.06;
  pedestal.add(goldRingOuter);

  const halo = new THREE.Mesh(
    new THREE.RingGeometry(1.05, 1.68, 64),
    new THREE.MeshBasicMaterial({
      color: 0xdfb658,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
    })
  );
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = 0.07;
  pedestal.add(halo);

  root.add(pedestal);

  // If a real volumetric .glb 3D scan is provided for this dish, load it directly!
  if (dish?.model3d) {
    gltfLoader.load(dish.model3d, (gltf) => {
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 2.4 / maxDim;
      model.scale.setScalar(scale);
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center.multiplyScalar(scale));
      model.position.y = -0.2;
      root.add(model);
    });
    return root;
  }

  // Otherwise, present the real dish photography inside an ultra-sleek
  // 3D beveled Royal Navy & Gold Glass Showcase Frame (natural, crisp, zero plate distortion)
  const cardW = 3.1;
  const cardH = 2.32;
  const cardD = 0.11;

  // Solid Royal Navy Metallic Body
  const body = new THREE.Mesh(new THREE.BoxGeometry(cardW, cardH, cardD), navyMat);
  body.position.y = 0.08;
  root.add(body);

  // Sculpted Gold Outer Bezel Bars
  const barThickness = 0.055;
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(cardW + 0.08, barThickness, cardD + 0.04), goldMat);
  topBar.position.set(0, 0.08 + cardH / 2, 0);
  root.add(topBar);

  const bottomBar = new THREE.Mesh(new THREE.BoxGeometry(cardW + 0.08, barThickness, cardD + 0.04), goldMat);
  bottomBar.position.set(0, 0.08 - cardH / 2, 0);
  root.add(bottomBar);

  const leftBar = new THREE.Mesh(new THREE.BoxGeometry(barThickness, cardH + 0.06, cardD + 0.04), goldMat);
  leftBar.position.set(-cardW / 2, 0.08, 0);
  root.add(leftBar);

  const rightBar = new THREE.Mesh(new THREE.BoxGeometry(barThickness, cardH + 0.06, cardD + 0.04), goldMat);
  rightBar.position.set(cardW / 2, 0.08, 0);
  root.add(rightBar);

  // Front High-Res Real Food Photo Panel
  const frontMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.28,
    metalness: 0.05,
  });
  const frontPlane = new THREE.Mesh(new THREE.PlaneGeometry(cardW - 0.12, cardH - 0.12), frontMat);
  frontPlane.position.set(0, 0.08, cardD / 2 + 0.008);
  root.add(frontPlane);

  // Subtle Glossy Glass Cover Layer over the Front Photo
  const glassCover = new THREE.Mesh(
    new THREE.PlaneGeometry(cardW - 0.06, cardH - 0.06),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.1,
      roughness: 0.05,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    })
  );
  glassCover.position.set(0, 0.08, cardD / 2 + 0.022);
  root.add(glassCover);

  // Back Royal Nafis Gold-Crested Panel (visible when rotating 180°)
  const backMat = new THREE.MeshStandardMaterial({
    map: getNafisBackTexture(),
    roughness: 0.32,
    metalness: 0.25,
  });
  const backPlane = new THREE.Mesh(new THREE.PlaneGeometry(cardW - 0.12, cardH - 0.12), backMat);
  backPlane.rotation.y = Math.PI;
  backPlane.position.set(0, 0.08, -(cardD / 2 + 0.008));
  root.add(backPlane);

  if (dish?.image) {
    loadFrontTexture(dish.image).then((tex) => {
      if (!tex) return;
      frontMat.map = tex;
      frontMat.needsUpdate = true;
    });
  }

  return root;
}

// ============================================================================
// Reusable Three.js Interactive 360° Studio Stage
// ============================================================================
export function createInteractiveStage(container, initialModel) {
  const scene = new THREE.Scene();

  const width = container.clientWidth || 520;
  const height = container.clientHeight || 390;

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
  camera.position.set(0, 0.45, 5.2);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  container.appendChild(renderer.domElement);

  // Balanced Studio Lighting
  const ambient = new THREE.AmbientLight(0xffffff, 1.45);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xfff5e0, 1.35);
  keyLight.position.set(3.5, 5, 5);
  scene.add(keyLight);

  const goldRim = new THREE.PointLight(0xdfb658, 2.5, 16);
  goldRim.position.set(-4, 2.5, -3.5);
  scene.add(goldRim);

  const backFill = new THREE.DirectionalLight(0x9ab8ff, 0.85);
  backFill.position.set(-3, 2, -5);
  scene.add(backFill);

  // Floating Golden Shimmer Particles
  const pCount = 42;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 6.4;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 6.4;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: 0xdfb658, size: 0.05, transparent: true, opacity: 0.62 })
  );
  scene.add(particles);

  // Model Pivot
  const pivot = new THREE.Group();
  if (initialModel) pivot.add(initialModel);
  scene.add(pivot);

  // Smooth OrbitControls (full 360° drag + zoom)
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 3.2;
  controls.maxDistance = 8.0;
  controls.maxPolarAngle = Math.PI / 1.75;
  controls.minPolarAngle = 0.45;
  controls.autoRotate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  controls.autoRotateSpeed = 0.9;

  let rafId = 0;
  const clock = new THREE.Clock();

  function animate() {
    rafId = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    pivot.position.y = Math.sin(t * 1.3) * 0.06;
    particles.rotation.y = t * 0.06;
    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  const ro = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  ro.observe(container);

  return {
    setModel(newModel) {
      while (pivot.children.length > 0) {
        pivot.remove(pivot.children[0]);
      }
      if (newModel) pivot.add(newModel);
    },
    toggleAutoRotate() {
      controls.autoRotate = !controls.autoRotate;
      return controls.autoRotate;
    },
    resetCamera() {
      camera.position.set(0, 0.45, 5.2);
      controls.target.set(0, 0, 0);
      controls.update();
    },
    dispose() {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
