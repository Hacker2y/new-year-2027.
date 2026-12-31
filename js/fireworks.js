// Continuous celebratory canvas fireworks, with a larger midnight finale.
(() => {
  const canvas = document.getElementById("fireworks");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];
  let running = false;
  let lastBurst = 0;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  function burst(x, y, strength = 1) {
    const colors = ["#ffd36e", "#ff5da2", "#58e7f5", "#a78bfa", "#ffffff", "#70e1ad"];
    const count = Math.round(58 * strength);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (1.1 + Math.random() * 3.8) * strength;
      particles.push({
        x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        life: 55 + Math.random() * 35, maxLife: 90,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 1 + Math.random() * 1.8
      });
    }
  }

  function draw(now) {
    if (!running) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter(p => p.life > 0);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.018;
      p.vx *= 0.992;
      p.life--;
      ctx.globalAlpha = Math.min(1, p.life / 24);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Gentle ongoing fireworks: one burst every 1.4–2.4 seconds.
    if (now - lastBurst > 1400 + Math.random() * 1000) {
      burst(window.innerWidth * (0.12 + Math.random() * 0.76),
            window.innerHeight * (0.08 + Math.random() * 0.48), 0.8);
      lastBurst = now;
    }
    requestAnimationFrame(draw);
  }

  window.launchFireworks = function () {
    if (!running) {
      running = true;
      lastBurst = 0;
      requestAnimationFrame(draw);
    }
    for (let i = 0; i < 5; i++) {
      setTimeout(() => burst(
        window.innerWidth * (0.12 + Math.random() * 0.76),
        window.innerHeight * (0.08 + Math.random() * 0.48),
        1.35
      ), i * 260);
    }
  };

  // Start as soon as the page loads, not only at midnight.
  window.launchFireworks();
  // Add a celebratory extra volley at Kampala midnight if the page is still open.
  const midnight = Date.UTC(2026, 11, 31, 21, 0, 0);
  if (Date.now() < midnight) {
    setTimeout(window.launchFireworks, midnight - Date.now());
  }
})();