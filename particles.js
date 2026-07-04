(() => {
  const canvas = document.getElementById('particleCanvas');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!canvas || prefersReducedMotion) {
    return;
  }

  const ctx = canvas.getContext('2d');
  const pointer = { x: null, y: null };
  let particles = [];
  let animationFrame;
  let width = 0;
  let height = 0;
  let colors = [];
  let linkColor = '96, 165, 250';
  let linkOpacity = 0.075;

  function readParticleTheme() {
    const styles = getComputedStyle(document.documentElement);
    const rawColors = styles.getPropertyValue('--particle-colors').trim();
    const rawLinkColor = styles.getPropertyValue('--particle-link-color').trim();
    const rawLinkOpacity = Number.parseFloat(styles.getPropertyValue('--particle-link-opacity'));

    colors = rawColors
      .split('|')
      .map((color) => color.trim())
      .filter(Boolean);

    if (!colors.length) {
      colors = ['96, 165, 250', '59, 130, 246', '34, 197, 94'];
    }

    linkColor = rawLinkColor || colors[0];
    linkOpacity = Number.isFinite(rawLinkOpacity) ? rawLinkOpacity : 0.075;
  }

  function particleCount() {
    return Math.min(90, Math.max(38, Math.floor((width * height) / 22000)));
  }

  function createParticle() {
    const speed = Math.random() * 0.22 + 0.08;

    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * speed,
      vy: (Math.random() - 0.5) * speed,
      radius: Math.random() * 1.8 + 0.7,
      alpha: Math.random() * 0.28 + 0.16,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  function retintParticles() {
    readParticleTheme();
    particles.forEach((particle) => {
      particle.color = colors[Math.floor(Math.random() * colors.length)];
      particle.alpha = Math.random() * 0.24 + 0.14;
    });
  }

  function resize() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * pixelRatio);
    canvas.height = Math.floor(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    particles = Array.from({ length: particleCount() }, createParticle);
  }

  function moveParticle(particle) {
    particle.x += particle.vx;
    particle.y += particle.vy;

    if (particle.x < -20) particle.x = width + 20;
    if (particle.x > width + 20) particle.x = -20;
    if (particle.y < -20) particle.y = height + 20;
    if (particle.y > height + 20) particle.y = -20;

    if (pointer.x !== null) {
      const dx = particle.x - pointer.x;
      const dy = particle.y - pointer.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 160 && distance > 0) {
        const force = (160 - distance) / 16000;
        particle.x += dx * force;
        particle.y += dy * force;
      }
    }
  }

  function drawParticle(particle) {
    const glow = ctx.createRadialGradient(
      particle.x,
      particle.y,
      0,
      particle.x,
      particle.y,
      particle.radius * 7
    );

    glow.addColorStop(0, `rgba(${particle.color}, ${particle.alpha})`);
    glow.addColorStop(1, `rgba(${particle.color}, 0)`);

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius * 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(${particle.color}, ${particle.alpha + 0.12})`;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 130) {
          ctx.strokeStyle = `rgba(${linkColor}, ${(1 - distance / 130) * linkOpacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(moveParticle);
    drawConnections();
    particles.forEach(drawParticle);
    animationFrame = requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  window.addEventListener('pointerleave', () => {
    pointer.x = null;
    pointer.y = null;
  });
  window.addEventListener('promptgod:themechange', retintParticles);

  readParticleTheme();
  resize();
  animate();

  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(animationFrame);
  });
})();
