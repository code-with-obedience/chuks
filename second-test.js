const container = document.querySelector(".container");
const circle = document.querySelector(".circle");

container.addEventListener("mousemove", (e) => {
  const rect = container.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  let moveX = (x - centerX) * 0.6;
  let moveY = (y - centerY) * 0.6;

  // limit movement
  const max = 60;
  moveX = Math.max(-max, Math.min(max, moveX));
  moveY = Math.max(-max, Math.min(max, moveY));

  circle.style.transform = `translate(-50%, -50%) translate(${moveX}px, ${moveY}px)`;
});

container.addEventListener("mouseleave", () => {
  circle.style.transform = `translate(-50%, -50%) translate(0px, 0px)`;
});