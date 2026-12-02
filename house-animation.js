import * as THREE from
  "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

let activeContainer = null;
let cleanupActiveHouse = null;

function initSakeenaHouse() {
  const container = document.getElementById("sakeena-3d-house");

  if (!container || container.dataset.initialized === "true") return;
  if (activeContainer && activeContainer !== container) {
    cleanupActiveHouse?.();
    cleanupActiveHouse = null;
  }

  activeContainer = container;
  container.dataset.initialized = "true";
  const handleClick = () => {
    const propertyId = container.dataset.propertyId;
    window.SakinaApp?.openPropertyDetail(propertyId);
  };
  const handleKeydown = (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    window.SakinaApp?.openPropertyDetail(container.dataset.propertyId);
  };
  container.addEventListener("click", handleClick);
  container.addEventListener("keydown", handleKeydown);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    35,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );

  camera.position.set(10, 7, 12);
  camera.lookAt(0, 2, 0);

  const lowPowerMode = document.documentElement.classList.contains("low-power-mode");
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: !lowPowerMode
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPowerMode ? 1 : 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.shadowMap.enabled = !lowPowerMode;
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
  let animationFrame = 0;
  let isIntersecting = false;
  let isDocumentVisible = !document.hidden;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function animate(time) {
    animationFrame = 0;
    if (!isIntersecting || !isDocumentVisible || !container.isConnected) return;

    if (!reducedMotionQuery.matches) {
      const elapsed = (time - start) % 7000;

      if (elapsed < 2500) {
        target = elapsed / 2500;
      } else if (elapsed < 4000) {
        target = 1;
      } else {
        target = 1 - (elapsed - 4000) / 3000;
      }

      progress += (target - progress) * 0.04;

      parts.forEach((part) => {
        const original = part.userData.original;
        const offset = part.userData.offset;

        part.position.set(
          original.x + offset.x * progress,
          original.y + offset.y * progress,
          original.z + offset.z * progress
        );
      });

      house.rotation.y = Math.sin(time * 0.0003) * 0.15;
    }

    renderer.render(scene, camera);
    if (!reducedMotionQuery.matches) {
      animationFrame = requestAnimationFrame(animate);
    }
  }

  function updateVisibility() {
    isDocumentVisible = !document.hidden;
    if (isIntersecting && isDocumentVisible && !reducedMotionQuery.matches && !animationFrame) {
      animationFrame = requestAnimationFrame(animate);
    } else if ((!isIntersecting || !isDocumentVisible || reducedMotionQuery.matches) && animationFrame) {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }

    if (isIntersecting && isDocumentVisible && reducedMotionQuery.matches) {
      renderer.render(scene, camera);
    }
  }

  if (reducedMotionQuery.addEventListener) {
    reducedMotionQuery.addEventListener("change", updateVisibility);
  } else {
    reducedMotionQuery.addListener(updateVisibility);
  }

  const visibilityObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
      isIntersecting = entries[0].isIntersecting;
      updateVisibility();
    })
    : null;
  if (visibilityObserver) {
    visibilityObserver.observe(container);
  } else {
    isIntersecting = true;
    updateVisibility();
  }
  document.addEventListener("visibilitychange", updateVisibility);

  // Responsive
  const resizeHouse = () => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    if (reducedMotionQuery.matches) renderer.render(scene, camera);
  };
  const resizeObserver = "ResizeObserver" in window
    ? new ResizeObserver(resizeHouse)
    : null;
  if (resizeObserver) {
    resizeObserver.observe(container);
  } else {
    window.addEventListener("resize", resizeHouse);
  }

  cleanupActiveHouse = () => {
    cancelAnimationFrame(animationFrame);
    visibilityObserver?.disconnect();
    resizeObserver?.disconnect();
    document.removeEventListener("visibilitychange", updateVisibility);
    if (reducedMotionQuery.removeEventListener) {
      reducedMotionQuery.removeEventListener("change", updateVisibility);
    } else {
      reducedMotionQuery.removeListener(updateVisibility);
    }
    window.removeEventListener("resize", resizeHouse);
    container.removeEventListener("click", handleClick);
    container.removeEventListener("keydown", handleKeydown);
    house.traverse((object) => {
      if (!object.isMesh) return;
      object.geometry.dispose();
    });
    [wall, roofMaterial, glass, dark].forEach((material) => material.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
}

initSakeenaHouse();

new MutationObserver(() => {
  const container = document.getElementById("sakeena-3d-house");
  if (activeContainer && activeContainer !== container) {
    cleanupActiveHouse?.();
    cleanupActiveHouse = null;
    activeContainer = null;
  }
  initSakeenaHouse();
}).observe(document.body, {
  childList: true,
  subtree: true
});
