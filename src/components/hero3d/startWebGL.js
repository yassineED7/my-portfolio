import {
  Scene, PerspectiveCamera, WebGLRenderer, Group, Mesh, LineSegments,
  IcosahedronGeometry, TorusKnotGeometry, RingGeometry, SphereGeometry, WireframeGeometry,
  LineBasicMaterial, MeshBasicMaterial, DoubleSide,
} from 'three';
import { isLight, getSize, getDpr } from './utils.js';

// Loaded on demand (dynamic import) so Three.js stays out of the main bundle.
/* ---------- WebGL (Three.js) sculpture ---------- */
export default function startWebGL(wrapper, canvas, s, reduced) {
  let renderer;
  try {
    const [w, h] = getSize(wrapper);
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(getDpr());
    renderer.setSize(w, h, false);
    renderer.setClearColor(0x000000, 0);

    const scene = new Scene();
    const camera = new PerspectiveCamera(42, w / h, 0.1, 100);
    camera.position.set(0, 0, 5.4);
    const root = new Group();
    scene.add(root);

    const light = isLight();
    const icoGeo = new IcosahedronGeometry(1.55, 1);
    const icoWire = new WireframeGeometry(icoGeo);
    const icoMat = new LineBasicMaterial({ color: 0x6b71e3, transparent: true, opacity: light ? 0.58 : 0.44 });
    root.add(new LineSegments(icoWire, icoMat));

    const knotGeo = new TorusKnotGeometry(0.56, 0.16, 72, 12, 2, 3);
    const knotWire = new WireframeGeometry(knotGeo);
    const knotMat = new LineBasicMaterial({ color: 0x6b71e3, transparent: true, opacity: light ? 0.85 : 0.72 });
    const knot = new LineSegments(knotWire, knotMat);
    root.add(knot);

    const ringGeo = new RingGeometry(1.82, 1.84, 64);
    const ringMat = new MeshBasicMaterial({ color: 0x6b71e3, side: DoubleSide, transparent: true, opacity: light ? 0.35 : 0.24 });
    const ring = new Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.38;
    root.add(ring);

    const nodeGeo = new SphereGeometry(0.095, 16, 16);
    const nodeMat = new MeshBasicMaterial({ color: 0xeb3d35 });
    const node = new Mesh(nodeGeo, nodeMat);
    scene.add(node);

    const syncTheme = () => {
      const l = isLight();
      icoMat.opacity = l ? 0.58 : 0.44;
      knotMat.opacity = l ? 0.85 : 0.72;
      ringMat.opacity = l ? 0.35 : 0.24;
    };
    const onResize = () => {
      const [rw, rh] = getSize(wrapper);
      camera.aspect = rw / rh;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getDpr());
      renderer.setSize(rw, rh, false);
    };
    window.addEventListener('yed:themechange', syncTheme);
    window.addEventListener('resize', onResize, { passive: true });

    let curX = s.rotX, curY = s.rotY, clock = 0, raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (s.spin > 0.0005) { s.dragY += s.spin; s.spin *= 0.965; } // spin-in after intro
      clock += reduced ? 0.002 : 0.007;
      if (!s.dragging) s.orbit += reduced ? 0.003 : 0.011;

      curX += (s.rotX + s.dragX + Math.sin(clock * 0.9) * 0.08 - curX) * 0.08;
      curY += (s.rotY + s.dragY + clock * 0.55 - curY) * 0.08;
      root.rotation.x = curX;
      root.rotation.y = curY;
      knot.rotation.z += reduced ? 0.002 : 0.009;
      ring.rotation.z = clock * 0.35;
      root.scale.setScalar(1 + Math.sin(clock * 2.2) * 0.025);

      const r = 1.83;
      node.position.set(Math.cos(s.orbit) * r, Math.sin(s.orbit * 1.4) * 0.32, Math.sin(s.orbit) * r);
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('yed:themechange', syncTheme);
      window.removeEventListener('resize', onResize);
      [icoGeo, icoWire, knotGeo, knotWire, ringGeo, nodeGeo, icoMat, knotMat, ringMat, nodeMat].forEach((o) => o.dispose());
      renderer.dispose();
    };
  } catch {
    renderer?.dispose();
    return null;
  }
}

