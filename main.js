
/* ================= DATA ================= */
const slides = [
  {
    title: "ENVISION THE FUTURE",
    button: "EXPLORE",
    image: "01.jpg",
    bg: "h1-slider1-img-2.jpg"
  },
  {
    title: "CREATIVITY ABOVE ALL",
     button: "EXPLORE",
    image: "02.jpg",
    bg: "h1-slider2-img-2.jpg"
  },
  {
    title: "WE CREATE ARTWORK",
     button: "EXPLORE",
    image: "03.jpg",
    bg: "h1-slider3-img-2.jpg"
  }
];

const title = document.querySelector("h1");
// const title = document.querySelector(".text h1");
const button = document.querySelector("button");
const img = document.getElementById("hero-img");
const dark = document.getElementById("dark");
const hero = document.getElementById("hero");
const dotsContainer = document.getElementById("dots");

let current = 0;

/* CREATE DOTS */
slides.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.classList.add("dot");

  dot.addEventListener("click", () => showSlide(i));

  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

/* SHOW SLIDE */
function showSlide(index) {

  hero.classList.remove("active");

  setTimeout(() => {
    current = index;

    title.textContent = slides[current].title;
    button.textContent = slides[current].button;
    img.src = slides[current].image;
    dark.style.backgroundImage = `url(${slides[current].bg})`;

    dots.forEach(d => d.classList.remove("active"));
    dots[current].classList.add("active");

    hero.classList.add("active");

  }, 200);
}

/* AUTO PLAY */
setInterval(() => {
  let next = (current + 1) % slides.length;
  showSlide(next);
}, 4000);

/* INIT */
showSlide(0);



const container = document.querySelector(".containerss");
const circle = document.querySelector(".circless");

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


// BEGINNING OF NINE SECTION

const nine = document.querySelector(".nine");
const nines = document.querySelector(".nines");

nine.addEventListener("mousemove", (e) => {
  const rect = nine.getBoundingClientRect();   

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

  nines.style.transform = `translate(-50%, -50%) translate(${moveX}px, ${moveY}px)`;
});

nine.addEventListener("mouseleave", () => {
  nines.style.transform = `translate(-50%, -50%) translate(0px, 0px)`;
});

// ENDING OF NINE SECTION


// BEGINNING OF TEN AREA

const slidessss = document.querySelector(".slidessss");
const slidesss = document.querySelectorAll(".slidesss");
const dotssssContainer = document.querySelector(".dotssss");

let index = 0;
let interval;

// CREATE DOTS
slidesss.forEach((_, i) => {
  const dotsss = document.createElement("div");
  dotsss.classList.add("dotsss");

  if (i === 0) dotsss.classList.add("active");

  dotsss.addEventListener("click", () => {
    index = i;
    updateSlider();
    resetAutoSlide();
  });

  dotssssContainer.appendChild(dotsss);
});

const dotssss = document.querySelectorAll(".dotsss");

// UPDATE SLIDER
function updateSlider() {
  slidessss.style.transform = `translateX(-${index * 100}%)`;

  dotssss.forEach(dotsss => dotsss.classList.remove("active"));
  dotssss[index].classList.add("active");
}

// AUTO SLIDE
function startAutoSlide() {
  interval = setInterval(() => {
    index = (index + 1) % slidesss.length;
    updateSlider();
  }, 2000);
}

function resetAutoSlide() {
  clearInterval(interval);
  startAutoSlide();
}

// INIT
startAutoSlide();
// ENDING OF TEN AREA

// BEGINNING OF TWELVE AREA
const complex = document.querySelector(".complex");
const complexs = document.querySelector(".complexs");

complex.addEventListener("mousemove", (e) => {
  const rect = complex.getBoundingClientRect();   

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

  complexs.style.transform = `translate(-50%, -50%) translate(${moveX}px, ${moveY}px)`;
});

complex.addEventListener("mouseleave", () => {
  complexs.style.transform = `translate(-50%, -50%) translate(0px, 0px)`;
});
// ENDING OF TWELVE AREA

// BEGINNING OF FOURTEEN AREA
/* =========================
   INTERSECTION OBSERVER
   (detect when section is visible)
========================= */

const target = document.getElementById("target");
const circleWrap = document.getElementById("circleWrap");

/*
  Create observer:
  It watches when the section enters the viewport
*/
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {

    if (entry.isIntersecting) {
      // When section appears → start animation
      circleWrap.classList.add("active");

      // Optional: stop observing after first trigger
      observer.unobserve(target);
    }

  });
}, {
  threshold: 0.5 // trigger when 50% of section is visible
});

/* Start observing */
observer.observe(target);

// ENDING OF FOURTEEN AREA