import * as THREE from 'three';

const canvas = document.querySelector('#spider-canvas');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canvas && !reducedMotion) {
  try {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 12;

    scene.add(new THREE.AmbientLight(0xffffff, 1.3));
    const keyLight = new THREE.PointLight(0xff3556, 2.8, 30);
    keyLight.position.set(3, 4, 6);
    scene.add(keyLight);
    const blueLight = new THREE.PointLight(0x287bff, 2.2, 30);
    blueLight.position.set(-4, -2, 4);
    scene.add(blueLight);

    const spider = new THREE.Group();
    scene.add(spider);
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x101522, roughness: 0.35, metalness: 0.35 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xe82c48, roughness: 0.3, metalness: 0.3, emissive: 0x350611 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0xf7f8ff, emissive: 0x547bff, emissiveIntensity: 0.8 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 18), darkMat);
    body.scale.set(1.15, 0.78, 0.8);
    spider.add(body);
    const abdomen = new THREE.Mesh(new THREE.SphereGeometry(0.48, 24, 18), redMat);
    abdomen.position.set(0, -0.05, -0.48);
    abdomen.scale.set(1, 0.82, 1.2);
    spider.add(abdomen);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.27, 24, 18), darkMat);
    head.position.set(0, 0.02, 0.42);
    spider.add(head);
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), eyeMat);
      eye.position.set(side * 0.13, 0.08, 0.64);
      eye.scale.set(0.72, 1.25, 0.45);
      spider.add(eye);
    }

    // Eight curved legs built from smooth tube segments.
    for (let side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const leg = new THREE.Group();
        const angle = (i - 1.5) * 0.28;
        const start = new THREE.Vector3(side * 0.18, 0.02, 0.22 - i * 0.13);
        const mid = new THREE.Vector3(side * (0.55 + (i < 2 ? 0.12 : 0)), 0.22 - i * 0.035, 0.34 - i * 0.29);
        const end = new THREE.Vector3(side * (0.9 + (i < 2 ? 0.12 : 0)), -0.12, 0.52 - i * 0.39);
        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.045, 8, false), darkMat);
        leg.add(tube);
        const joint = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), redMat);
        joint.position.copy(mid);
        leg.add(joint);
        spider.add(leg);
        leg.userData.phase = i * 0.9 + (side > 0 ? Math.PI : 0);
        leg.userData.side = side;
        leg.userData.index = i;
        spider.userData.legs = spider.userData.legs || [];
        spider.userData.legs.push(leg);
      }
    }

    // Fine silk thread above the spider.
    const threadMat = new THREE.LineBasicMaterial({ color: 0xa9c8ff, transparent: true, opacity: 0.5 });
    const threadGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.4, 0), new THREE.Vector3(0, 5.8, 0)]);
    const thread = new THREE.Line(threadGeo, threadMat);
    spider.add(thread);

    const pointer = { x: 0, y: 0 };
    window.addEventListener('pointermove', (event) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 0.7;
      pointer.y = -(event.clientY / window.innerHeight - 0.5) * 0.5;
    }, { passive: true });

    let startTime = performance.now();
    function animate(now) {
      const t = (now - startTime) * 0.001;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const x = Math.sin(t * 0.36) * (w < 600 ? 4.0 : 6.3);
      const y = Math.sin(t * 0.72) * 1.5 + Math.cos(t * 0.22) * 0.65;
      spider.position.set(x + pointer.x * 0.6, y + pointer.y * 0.4, 0);
      spider.rotation.z = Math.sin(t * 0.8) * 0.16;
      spider.rotation.y = Math.sin(t * 0.5) * 0.35;
      spider.position.y += Math.sin(t * 5) * 0.06;
      spider.userData.legs?.forEach((leg) => {
        const phase = t * 7 + leg.userData.phase;
        leg.rotation.z = Math.sin(phase) * 0.13 * leg.userData.side;
        leg.rotation.x = Math.cos(phase) * 0.08;
      });
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    });
  } catch (error) {
    console.warn('Animasi 3D tidak dapat dimuat di browser ini.', error);
  }
}

// Mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

// Soft cursor glow on devices with a fine pointer.
const glow = document.querySelector('.cursor-glow');
if (glow && window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('pointermove', (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}
