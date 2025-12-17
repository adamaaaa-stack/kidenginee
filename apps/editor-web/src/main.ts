const canvas = document.querySelector('canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;

let x = 50;
const size = 50;

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'black';
  ctx.fillRect(x, canvas.height / 2 - size / 2, size, size);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') x = Math.max(0, x - 10);
  if (e.key === 'ArrowRight') x = Math.min(canvas.width - size, x + 10);
});

function animate() {
  draw();
  requestAnimationFrame(animate);
}

animate();
