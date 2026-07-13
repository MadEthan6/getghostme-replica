// GhostMe Interactive Canvas Grid Animation
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('ghost-grid');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = canvas.offsetWidth;
  let height = canvas.height = canvas.offsetHeight;

  const dots = [];
  const spacing = 40; // Spacing between grid intersections
  const maxDistance = 120; // Hover interaction radius

  let mouse = { x: -1000, y: -1000 };

  // Adjust canvas size on resize
  window.addEventListener('resize', () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    initGrid();
  });

  // Track mouse
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  function initGrid() {
    dots.length = 0;
    for (let x = 0; x < width; x += spacing) {
      for (let y = 0; y < height; y += spacing) {
        dots.push({
          x: x,
          y: y,
          baseX: x,
          baseY: y,
          size: 1.5,
          alpha: 0.15
        });
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Subtle ambient glow at mouse
    if (mouse.x > -500) {
      const gradient = ctx.createRadialGradient(mouse.x, mouse.y, 10, mouse.x, mouse.y, maxDistance);
      gradient.addColorStop(0, 'rgba(0, 200, 83, 0.08)');
      gradient.addColorStop(1, 'rgba(18, 20, 24, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, maxDistance, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw and animate dots
    for (let i = 0; i < dots.length; i++) {
      const dot = dots[i];
      const dx = mouse.x - dot.baseX;
      const dy = mouse.y - dot.baseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < maxDistance) {
        const force = (maxDistance - dist) / maxDistance;
        // Shift dot slightly towards or away from mouse
        dot.x = dot.baseX + (dx / dist) * force * 8;
        dot.y = dot.baseY + (dy / dist) * force * 8;
        dot.alpha = 0.15 + force * 0.7; // Brighten up
        dot.size = 1.5 + force * 1.5; // Grow dot size
      } else {
        // Return dot to baseline
        dot.x += (dot.baseX - dot.x) * 0.1;
        dot.y += (dot.baseY - dot.y) * 0.1;
        dot.alpha += (0.15 - dot.alpha) * 0.1;
        dot.size += (1.5 - dot.size) * 0.1;
      }

      ctx.fillStyle = `rgba(0, 200, 83, ${dot.alpha})`;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(animate);
  }

  initGrid();
  animate();
});
