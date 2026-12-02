
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const hero = document.querySelector(".hero-world");

if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  // No 3D scene when the hero is missing or reduced motion is preferred.
} else {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    35,
    hero.clientWidth / hero.clientHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 10);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(hero.clientWidth, hero.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  renderer.domElement.className = "hero-three-canvas";
  Object.assign(renderer.domElement.style, {
    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "2"
  });

  hero.prepend(renderer.domElement);

  // LIGHTING
  scene.add(new THREE.HemisphereLight(0xfff4e8, 0xb69a8d, 2.2));

  const keyLight = new THREE.DirectionalLight(0xfff4df, 3.2);
  keyLight.position.set(-4, 6, 7);
  scene.add(keyLight);

  const blushLight = new THREE.PointLight(0xe8b9ad, 24, 18);
  blushLight.position.set(4, 1, 4);
  scene.add(blushLight);

  const rimLight = new THREE.PointLight(0xffe2b9, 16, 15);
  rimLight.position.set(-3, -2, 3);
  scene.add(rimLight);

  // GLASS SPHERES
  const sphereMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xfff4eb,
    metalness: 0,
    roughness: 0.04,
    transmission: 0.96,
    thickness: 1.4,
    transparent: true,
    opacity: 0.9
  });

  const sphereData = [
    { x: 0.55, y: 1.5, z: 0.2, size: 0.34 },
    { x: 3.05, y: 1.4, z: 0.4, size: 0.22 },
    { x: 4.1, y: -1.25, z: 0.2, size: 0.4 },
    { x: 0.25, y: -1.6, z: -0.5, size: 0.17 }
  ];

  const spheres = [];

  sphereData.forEach((item, index) => {
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(item.size, 48, 48),
      sphereMaterial
    );

    sphere.position.set(item.x, item.y, item.z);
    scene.add(sphere);

    spheres.push({
      mesh: sphere,
      startY: item.y,
      phase: index * 1.3
    });
  });

  // FLOATING PETALS
  const petalMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xe8c6bd,
    roughness: 0.36,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.78
  });

  const petals = [];

  function addPetal() {
    const shape = new THREE.Shape();

    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.3, 0.28, 0.48, 0.68, 0, 1);
    shape.bezierCurveTo(-0.48, 0.68, -0.3, 0.28, 0, 0);

    const petal = new THREE.Mesh(
      new THREE.ShapeGeometry(shape, 24),
      petalMaterial
    );

    petal.position.set(
      THREE.MathUtils.randFloat(-1.2, 4.5),
      THREE.MathUtils.randFloat(-2, 2),
      THREE.MathUtils.randFloat(-1, 0.5)
    );

    petal.scale.setScalar(THREE.MathUtils.randFloat(0.12, 0.22));
    scene.add(petal);

    petals.push({
      mesh: petal,
      speed: THREE.MathUtils.randFloat(0.12, 0.3),
      rotation: THREE.MathUtils.randFloat(-0.35, 0.35)
    });
  }

  for (let i = 0; i < 8; i++) {
    addPetal();
  }

  // ANIMATION
  const clock = new THREE.Clock();

  function animate() {
    const time = clock.getElapsedTime();

    mainBottle.position.y = -0.1 + Math.sin(time * 0.65) * 0.07;
    mainBottle.rotation.y = Math.sin(time * 0.3) * 0.06;

    secondBottle.position.y =
      -0.75 + Math.sin(time * 0.55 + 1) * 0.06;

    spheres.forEach((item) => {
      item.mesh.position.y =
        item.startY + Math.sin(time * 0.6 + item.phase) * 0.1;
    });

    petals.forEach((item) => {
      item.mesh.position.y -= item.speed * 0.008;
      item.mesh.rotation.z += item.rotation * 0.003;

      if (item.mesh.position.y < -2.5) {
        item.mesh.position.y = 2.5;
        item.mesh.position.x = THREE.MathUtils.randFloat(-1.2, 4.5);
      }
    });

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  animate();

  // RESPONSIVE RESIZING
  const resizeObserver = new ResizeObserver(() => {
    const width = hero.clientWidth;
    const height = hero.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });

  resizeObserver.observe(hero);
}
