const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const canvas = document.querySelector("#signal-canvas");
const context = canvas?.getContext("2d");

const state = {
  width: 0,
  height: 0,
  points: [],
  frame: 0,
};

function resizeCanvas() {
  if (!canvas || !context) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  state.width = window.innerWidth;
  state.height = window.innerHeight;
  canvas.width = Math.floor(state.width * ratio);
  canvas.height = Math.floor(state.height * ratio);
  canvas.style.width = `${state.width}px`;
  canvas.style.height = `${state.height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  createPoints();
}

function createPoints() {
  const count = Math.max(34, Math.floor((state.width * state.height) / 34000));
  state.points = Array.from({ length: count }, (_, index) => ({
    x: (index * 137.5) % state.width,
    y: (index * 79.7) % state.height,
    r: 1.2 + ((index * 3) % 9) / 6,
    dx: ((index % 5) - 2) * 0.08,
    dy: (((index + 3) % 7) - 3) * 0.06,
  }));
}

function draw() {
  if (!canvas || !context) return;
  state.frame += 1;
  context.clearRect(0, 0, state.width, state.height);

  for (const point of state.points) {
    point.x += point.dx;
    point.y += point.dy;

    if (point.x < -20) point.x = state.width + 20;
    if (point.x > state.width + 20) point.x = -20;
    if (point.y < -20) point.y = state.height + 20;
    if (point.y > state.height + 20) point.y = -20;
  }

  context.lineWidth = 1;
  for (let i = 0; i < state.points.length; i += 1) {
    for (let j = i + 1; j < state.points.length; j += 1) {
      const a = state.points[i];
      const b = state.points[j];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance < 138) {
        const alpha = (1 - distance / 138) * 0.16;
        context.strokeStyle = `rgba(143, 184, 255, ${alpha})`;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
    }
  }

  for (const point of state.points) {
    context.fillStyle = "rgba(94, 224, 150, 0.55)";
    context.beginPath();
    context.arc(point.x, point.y, point.r, 0, Math.PI * 2);
    context.fill();
  }

  window.requestAnimationFrame(draw);
}

if (canvas && context) {
  resizeCanvas();
  draw();
  window.addEventListener("resize", resizeCanvas);
}
