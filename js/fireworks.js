// Colourful canvas fireworks, launched automatically at midnight.
(() => {
  const canvas = document.getElementById("fireworks");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [], running = false;
  function resize() {
    const ratio = devicePixelRatio || 1;
    canvas.width = innerWidth * ratio;
    canvas.height = innerHeight * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  addEventListener("resize", resize);
  resize();
  function burst(x, y) {
    const colors = ["#ffd36e", "#ff5da2", "#58e7f5", "#a78bfa", "#fff", "#70e1ad"];
    for (let i = 0; i < 75; i++) {
      const angle = Math.random() * Math.PI * 2, speed = 1.2 + Math.random() * 4.2;
      particles.push({x, y, vx: Math.cos(angle)*speed, vy: Math.sin(angle)*speed,
        life: 65 + Math.random()*35, color: colors[Math.floor(Math.random()*colors.length)],
        size: 1.2 + Math.random()*2});
    }
  }
  function draw() {
    if (!running) return;
    ctx.fillStyle = "rgba(9,11,36,.18)";
    ctx.fillRect(0, 0, innerWidth, innerHeight);
    particles = particles.filter(p => p.life > 0);
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy; p.vy += .025; p.vx *= .99; p.life--;
      ctx.globalAlpha = Math.min(1, p.life/35); ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (Math.random() < .07) burst(Math.random()*innerWidth, Math.random()*innerHeight*.55);
    requestAnimationFrame(draw);
  }
  window.launchFireworks = function() {
    if (running) return;
    running = true;
    for (let i=0; i<5; i++) setTimeout(() => burst(innerWidth*(.15+Math.random()*.7), innerHeight*(.12+Math.random()*.4)), i*350);
    draw();
  };
  if (Date.now() >= Date.UTC(2026, 11, 31, 21, 0, 0)) window.launchFireworks();
})();