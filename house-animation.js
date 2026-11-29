import * as THREE from
  "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

function initSakeenaHouse() {
  const container = document.getElementById("sakeena-3d-house");

  if (!container || container.dataset.initialized === "true") return;
  container.dataset.initialized = "true";
  container.addEventListener("click", () => {
    const propertyId = container.dataset.propertyId;
    window.SakinaApp?.openPropertyDetail(propertyId);
  });
  container.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    window.SakinaApp?.openPropertyDetail(container.dataset.propertyId);
  });

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    35,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );

  camera.position.set(10, 7, 12);
  camera.lookAt(0, 2, 0);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  container.appendChild(renderer.domElement);

  // Lighting
  scene.add(new THREE.HemisphereLight(0xffffff, 0x87998c, 2));

  const sunlight = new THREE.DirectionalLight(0xffffff, 3);
  sunlight.position.set(-6, 10, 8);
  sunlight.castShadow = true;
  scene.add(sunlight);

  // Materials
  const wall = new THREE.MeshStandardMaterial({
    color: 0xe5e1d8,
    roughness: 0.8
  });

  const roofMaterial = new THREE.MeshStandardMaterial({
    color: 0x536b60,
    roughness: 0.7
  });

  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x8ebdc7,
    roughness: 0.2,
    transparent: true,
    opacity: 0.8
  });

  const dark = new THREE.MeshStandardMaterial({
    color: 0x29483e
  });

  const house = new THREE.Group();
  scene.add(house);

  const parts = [];

  function addPart(
    width, height, depth,
    material,
    x, y, z,
    offsetX, offsetY, offsetZ
  ) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(width, height, depth),
      material
    );

    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.position.set(x, y, z);

    const group = new THREE.Group();
    group.add(mesh);

    group.userData.original = new THREE.Vector3(x, y, z);
    group.userData.offset = new THREE.Vector3(
      offsetX, offsetY, offsetZ
    );

    house.add(group);
    parts.push(group);

    return group;
  }

  // Base
  addPart(7, 0.3, 5, dark,
    0, 0.15, 0,
    0, -0.5, 0);

  // Ground floor
  addPart(6.5, 2.5, 4.5, wall,
    0, 1.5, 0,
    0, -1.5, 0);

  // Upper floor
  addPart(5.5, 2, 4, wall,
    0, 3.8, 0,
    0, 1.5, 0);

  // Roof
  addPart(6, 0.3, 4.5, roofMaterial,
    0, 5, 0,
    0, 3, -0.5);

  // Balcony
  addPart(6, 0.15, 1, dark,
    0, 3, 2,
    0, 2, 2);

  // Windows
  for (const x of [-2, 0, 2]) {
    addPart(1, 1.3, 0.12, glass,
      x, 1.6, 2.3,
      x < 0 ? -2 : 2, 0.5, 3);

    addPart(1, 1.2, 0.12, glass,
      x, 4, 2,
      x < 0 ? -2 : 2, 1, 3);
  }

  // Animation
  let progress = 0;
  let target = 0;
  const start = performance.now();

  function animate(time) {
    requestAnimationFrame(animate);

    const elapsed = (time - start) % 7000;

    if (elapsed < 2500) {
      target = elapsed / 2500;
    } else if (elapsed < 4000) {
      target = 1;
    } else {
      target = 1 - (elapsed - 4000) / 3000;
    }

    progress += (target - progress) * 0.04;

    parts.forEach(part => {
      const original = part.userData.original;
      const offset = part.userData.offset;

      part.position.set(
        original.x + offset.x * progress,
        original.y + offset.y * progress,
        original.z + offset.z * progress
      );
    });

    house.rotation.y = Math.sin(time * 0.0003) * 0.15;

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);

  // Responsive
  new ResizeObserver(() => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }).observe(container);
}

initSakeenaHouse();

new MutationObserver(() => initSakeenaHouse()).observe(document.body, {
  childList: true,
  subtree: true
});
