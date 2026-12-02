import { isLight, getSize, getDpr } from './utils.js';

/* ---------- Canvas 2D fallback (no WebGL) ---------- */
export default function start2D(wrapper, canvas, s, reduced) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const phi = (1 + Math.sqrt(5)) / 2;
  const verts = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ].map((v) => {
    const len = Math.hypot(...v) || 1;
    return [v[0] / len, v[1] / len, v[2] / len];
  });
  const edges = [];
  for (let i = 0; i < verts.length; i++) {
    for (let j = i + 1; j < verts.length; j++) {
      const d = Math.hypot(verts[i][0] - verts[j][0], verts[i][1] - verts[j][1], verts[i][2] - verts[j][2]);
      if (d < 1.15) edges.push([i, j]);
    }
  }

  const resize = () => {
    const [w, h] = getSize(wrapper);
    const ratio = getDpr();
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const project = (x, y, z, rx, ry, cx, cy, radius) => {
    const x1 = x * Math.cos(ry) + z * Math.sin(ry);
    const z1 = -x * Math.sin(ry) + z * Math.cos(ry);
    const y2 = y * Math.cos(rx) - z1 * Math.sin(rx);
    const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
    const scale = 3.6 / (3.6 + z2);
    return { x: cx + x1 * radius * scale, y: cy + y2 * radius * scale };
  };

  const strokeEdges = (pts) => {
    ctx.beginPath();
    edges.forEach(([a, b]) => {
      ctx.moveTo(pts[a].x, pts[a].y);
      ctx.lineTo(pts[b].x, pts[b].y);
    });
    ctx.stroke();
  };

  let curX = s.rotX, curY = s.rotY, t = 0, raf = 0;
  const draw = () => {
    raf = requestAnimationFrame(draw);
    const [w, h] = getSize(wrapper);
    const cx = w / 2, cy = h / 2, radius = Math.min(w, h) * 0.34;
    const light = isLight();

    if (s.spin > 0.0005) { s.dragY += s.spin; s.spin *= 0.965; }
    t += reduced ? 0.002 : 0.008;
    if (!s.dragging) s.orbit += reduced ? 0.003 : 0.012;
    curX += (s.rotX + s.dragX + Math.sin(t) * 0.08 - curX) * 0.08;
    curY += (s.rotY + s.dragY + t * 0.5 - curY) * 0.08;

    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = light ? 'rgba(107, 113, 227, 0.58)' : 'rgba(107, 113, 227, 0.45)';
    ctx.lineWidth = 1.1;
    strokeEdges(verts.map((v) => project(v[0], v[1], v[2], curX, curY, cx, cy, radius)));

    ctx.strokeStyle = light ? 'rgba(107, 113, 227, 0.85)' : 'rgba(107, 113, 227, 0.72)';
    strokeEdges(verts.map((v) => project(v[0] * 0.42, v[1] * 0.42, v[2] * 0.42, -curX * 1.2, curY * 1.4, cx, cy, radius)));

    const p = project(Math.cos(s.orbit) * 1.18, Math.sin(s.orbit * 1.3) * 0.22, Math.sin(s.orbit) * 1.18, 0.35, 0.15, cx, cy, radius);
    ctx.fillStyle = '#EB3D35';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
    ctx.fill();
  };
  draw();

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
  };
}

