import * as THREE from 'three';

/**
 * Ambient deep-maritime Three.js particle & trade-route depth field.
 * Mirrors Seas Geosciences' atmospheric 3D ocean backdrop while degrading
 * gracefully to Canvas2D when WebGL is disabled in restricted environments.
 */
export function initWebGLBackdrop(canvas: HTMLCanvasElement): () => void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    return () => {};
  }

  const probe = document.createElement('canvas');
  const hasWebGL = Boolean(
    probe.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      probe.getContext('webgl', { failIfMajorPerformanceCaveat: false })
  );
  if (!hasWebGL) {
    return initFallback2D(canvas);
  }

  let renderer: THREE.WebGLRenderer | null = null;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return initFallback2D(canvas);
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    52,
    window.innerWidth / Math.max(window.innerHeight, 1),
    0.1,
    200
  );
  camera.position.set(0, 0, 26);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Abyssal marine particles + subtle coral beacon coordinates
  const count = 420;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const coral = new THREE.Color('#f26e4e');
  const seaBlue = new THREE.Color('#4a7eb0');
  const iceWhite = new THREE.Color('#c9ddf0');

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 64;
    positions[i3 + 1] = (Math.random() - 0.5) * 90;
    positions[i3 + 2] = (Math.random() - 0.5) * 32;

    const r = Math.random();
    const c = r > 0.84 ? coral : r > 0.35 ? seaBlue : iceWhite;
    colors[i3] = c.r;
    colors[i3 + 1] = c.g;
    colors[i3 + 2] = c.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.16,
    vertexColors: true,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  // Subtle curved maritime meridian rings evoking global shipping lanes
  const ringGroup = new THREE.Group();
  const ringRadii = [11.5, 16.2, 22.0];
  ringRadii.forEach((radius, idx) => {
    const curve = new THREE.EllipseCurve(0, 0, radius, radius * 0.62, 0, Math.PI * 2, false, 0);
    const pts = curve.getPoints(96).map((p) => new THREE.Vector3(p.x, p.y, 0));
    const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const lineMat = new THREE.LineBasicMaterial({
      color: idx === 1 ? 0xf26e4e : 0x3b638c,
      transparent: true,
      opacity: idx === 1 ? 0.11 : 0.08,
    });
    const line = new THREE.LineLoop(lineGeo, lineMat);
    line.rotation.x = Math.PI * (0.32 + idx * 0.09);
    line.rotation.y = idx * 0.45;
    ringGroup.add(line);
  });
  scene.add(ringGroup);

  let mouseX = 0;
  let mouseY = 0;
  let targetScrollY = 0;
  let currentScrollY = 0;
  let rafId = 0;

  const onMouseMove = (e: MouseEvent) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  };

  const onResize = () => {
    if (!renderer) return;
    camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };

  window.addEventListener('mousemove', onMouseMove, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  const clock = new THREE.Clock();

  const animate = () => {
    rafId = requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    targetScrollY = window.scrollY / maxScroll;
    currentScrollY += (targetScrollY - currentScrollY) * 0.06;

    // Gentle vertical descent mirroring Seas Geosciences camera spline
    camera.position.y = -currentScrollY * 18;
    camera.position.x += (mouseX * 1.4 - camera.position.x) * 0.04;
    camera.lookAt(0, camera.position.y - 0.8, 0);

    points.rotation.y = elapsed * 0.018;
    ringGroup.position.y = camera.position.y * 0.72;
    ringGroup.rotation.z = elapsed * 0.025 + currentScrollY * 0.9;
    ringGroup.rotation.x = 0.25 + mouseY * 0.08;

    renderer?.render(scene, camera);
  };

  animate();

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('resize', onResize);
    geometry.dispose();
    material.dispose();
    renderer?.dispose();
  };
}

function initFallback2D(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  let rafId = 0;
  const dots = Array.from({ length: 70 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.8 + Math.random() * 1.6,
    speed: 0.00012 + Math.random() * 0.00025,
    coral: Math.random() > 0.8,
  }));

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const draw = () => {
    rafId = requestAnimationFrame(draw);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const scrollShift = (window.scrollY * 0.06) % Math.max(canvas.height, 1);

    for (const d of dots) {
      d.y -= d.speed;
      if (d.y < 0) d.y = 1;
      const py = (d.y * canvas.height - scrollShift + canvas.height) % canvas.height;
      ctx.beginPath();
      ctx.arc(d.x * canvas.width, py, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.coral ? 'rgba(242, 110, 78, 0.35)' : 'rgba(130, 175, 220, 0.22)';
      ctx.fill();
    }
  };

  draw();

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
  };
}
