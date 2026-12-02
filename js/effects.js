class TouchGlowEffect {
  constructor() {
    this.glowEl = document.getElementById("touch-glow");
    this.rippleContainer = document.getElementById("ripple-container");
    this.particlesContainer = document.getElementById("particles-bg");
    this.reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.prefersReducedMotion = this.reducedMotionQuery.matches;
    this.isMobile = window.matchMedia("(max-width: 700px)").matches;
    this.isLowPower = Boolean(
      navigator.connection?.saveData ||
      (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)
    );
    if (this.isLowPower) document.documentElement.classList.add("low-power-mode");
    this.pendingGlowPosition = null;
    this.glowFrame = 0;
    const updateMotionPreference = (event) => {
      this.prefersReducedMotion = event.matches;
    };
    if (this.reducedMotionQuery.addEventListener) {
      this.reducedMotionQuery.addEventListener("change", updateMotionPreference);
    } else {
      this.reducedMotionQuery.addListener(updateMotionPreference);
    }
    this.init();
  }

  init() {
    const particleCount = this.prefersReducedMotion
      ? 0
      : this.isLowPower
        ? 6
        : this.isMobile
          ? 10
          : 24;
    this.spawnParticles(particleCount);
    this.bindPointerEvents();
    if (!this.prefersReducedMotion) this.bindTiltCards();
  }

  spawnParticles(count) {
    if (!this.particlesContainer) return;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement("span");
      dot.className = "particle-dot";
      const size = Math.random() * 6 + 3;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.animationDuration = `${Math.random() * 12 + 10}s`;
      dot.style.animationDelay = `${Math.random() * 8}s`;
      this.particlesContainer.appendChild(dot);
    }
  }

  moveGlow(x, y) {
    if (!this.glowEl) return;
    this.pendingGlowPosition = { x, y };
    if (this.glowFrame) return;

    this.glowFrame = requestAnimationFrame(() => {
      this.glowFrame = 0;
      if (!this.pendingGlowPosition) return;
      this.glowEl.style.setProperty("--glow-x", `${this.pendingGlowPosition.x}px`);
      this.glowEl.style.setProperty("--glow-y", `${this.pendingGlowPosition.y}px`);
      this.pendingGlowPosition = null;
    });
  }

  createRipple(x, y) {
    if (!this.rippleContainer) return;
    const ripple = document.createElement("span");
    ripple.className = "water-ripple";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.width = "42px";
    ripple.style.height = "42px";
    this.rippleContainer.appendChild(ripple);
    setTimeout(() => ripple.remove(), 860);
  }

  bindPointerEvents() {
    window.addEventListener("pointermove", (e) => {
      this.moveGlow(e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener("pointerdown", (e) => {
      this.moveGlow(e.clientX, e.clientY);
      if (!this.prefersReducedMotion) this.createRipple(e.clientX, e.clientY);
      if (this.glowEl) {
        this.glowEl.style.width = "330px";
        this.glowEl.style.height = "330px";
      }
    });

    window.addEventListener("pointerup", () => {
      if (this.glowEl) {
        this.glowEl.style.width = "280px";
        this.glowEl.style.height = "280px";
      }
    });
    window.addEventListener("pointercancel", () => {
      if (this.glowEl) {
        this.glowEl.style.width = "280px";
        this.glowEl.style.height = "280px";
      }
    });
  }

  bindTiltCards() {
    if (this.prefersReducedMotion || this.isLowPower ||
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    document.querySelectorAll(".tilt-card").forEach((card) => {
      if (card.dataset.tiltBound === "true") return;
      card.dataset.tiltBound = "true";

      const state = { rect: null, x: 0, y: 0, frame: 0 };
      card.addEventListener("mouseenter", () => {
        state.rect = card.getBoundingClientRect();
      });
      card.addEventListener("mousemove", (event) => {
        if (this.prefersReducedMotion) return;
        state.x = event.clientX;
        state.y = event.clientY;
        if (state.frame || !state.rect) return;

        state.frame = requestAnimationFrame(() => {
          state.frame = 0;
          const px = (state.x - state.rect.left) / state.rect.width - 0.5;
          const py = (state.y - state.rect.top) / state.rect.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-py * 3.5).toFixed(2)}deg) rotateY(${(px * 3.5).toFixed(2)}deg)`;
        });
      });
      card.addEventListener("mouseleave", () => {
        if (state.frame) cancelAnimationFrame(state.frame);
        state.frame = 0;
        state.rect = null;
        card.style.transform = "";
      });
    });
  }
}

window.SakinaEffects = new TouchGlowEffect();

class ConstellationDrift {
  constructor() {
    this.canvas = document.getElementById("constellation-drift-canvas");
    this.context = this.canvas?.getContext("2d");
    this.nodes = [];
    this.cursor = { x: null, y: null };
    this.width = 0;
    this.height = 0;
    this.animationFrame = 0;
    this.resizeTimer = 0;
    this.reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!this.canvas || !this.context) return;
    if (this.reducedMotionQuery.matches) {
      this.canvas.style.display = "none";
    }

    this.resize();
    window.addEventListener("resize", () => {
      window.clearTimeout(this.resizeTimer);
      this.resizeTimer = window.setTimeout(() => this.resize(), 120);
    }, { passive: true });
    window.addEventListener("pointermove", (event) => {
      this.cursor.x = event.clientX;
      this.cursor.y = event.clientY;
    }, { passive: true });
    window.addEventListener("pointerleave", () => {
      this.cursor.x = null;
      this.cursor.y = null;
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(this.animationFrame);
        this.animationFrame = 0;
      } else if (!this.reducedMotionQuery.matches && !this.animationFrame) {
        this.draw();
      }
    });
    const handleMotionChange = (event) => {
      if (event.matches) {
        cancelAnimationFrame(this.animationFrame);
        this.animationFrame = 0;
        this.canvas.style.display = "none";
      } else {
        this.canvas.style.display = "";
        this.resize();
        if (!document.hidden && !this.animationFrame) this.draw();
      }
    };
    if (this.reducedMotionQuery.addEventListener) {
      this.reducedMotionQuery.addEventListener("change", handleMotionChange);
    } else {
      this.reducedMotionQuery.addListener(handleMotionChange);
    }

    if (!this.reducedMotionQuery.matches && !document.hidden) this.draw();
  }

  resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.width = width;
    this.height = height;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = Math.round(width * pixelRatio);
    this.canvas.height = Math.round(height * pixelRatio);
    this.context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const lowPower = Boolean(
      navigator.connection?.saveData ||
      (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)
    );
    const mobile = window.matchMedia("(max-width: 700px)").matches;
    const maxNodes = lowPower ? 18 : mobile ? 32 : 110;
    const baseNodes = lowPower ? 12 : mobile ? 20 : 40;
    const density = lowPower || mobile ? 28000 : 12000;
    const total = Math.min(maxNodes, Math.floor((width * height) / density) + baseNodes);
    this.nodes = Array.from({ length: total }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2 + 1,
      pulse: Math.random() * Math.PI * 2
    }));
  }

  draw() {
    const { context, nodes, cursor } = this;
    context.clearRect(0, 0, this.width, this.height);
    const maxDistanceSquared = 130 * 130;

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      node.x += node.vx;
      node.y += node.vy;
      node.pulse += 0.025;

      if (node.x < 0 || node.x > this.width) node.vx *= -1;
      if (node.y < 0 || node.y > this.height) node.vy *= -1;

      if (cursor.x !== null) {
        const dx = cursor.x - node.x;
        const dy = cursor.y - node.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 160 && distance > 1) {
          node.x += (dx / distance) * 0.35;
          node.y += (dy / distance) * 0.35;
        }
      }

      context.fillStyle = `rgba(125, 211, 252, ${0.55 + Math.sin(node.pulse) * 0.35})`;
      context.beginPath();
      context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      context.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const other = nodes[j];
        const dx = node.x - other.x;
        const dy = node.y - other.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared < maxDistanceSquared) {
          const distance = Math.sqrt(distanceSquared);
          context.strokeStyle = `rgba(99, 102, 241, ${(1 - distance / 130) * 0.45})`;
          context.lineWidth = 0.9;
          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }

      if (cursor.x !== null) {
        const distance = Math.hypot(node.x - cursor.x, node.y - cursor.y);
        if (distance < 150) {
          context.strokeStyle = `rgba(34, 211, 238, ${(1 - distance / 150) * 0.7})`;
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(cursor.x, cursor.y);
          context.stroke();
        }
      }
    }

    if (!document.hidden && !this.reducedMotionQuery.matches) {
      this.animationFrame = requestAnimationFrame(() => {
        this.animationFrame = 0;
        this.draw();
      });
    }
  }
}

window.SakinaConstellation = new ConstellationDrift();