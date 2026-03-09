let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
  slides.forEach((slide, i) => {
    slide.style.opacity = (i === index) ? "1" : "0";
  });
  index = (index + 1) % slides.length;
}
setInterval(showSlide, 3000);
showSlide();

// Burger menu responsive
const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");
burger.addEventListener("click", () => {
  menu.classList.toggle("active");
});

// Parallax dynamique
document.addEventListener("mousemove", e => {
  let x = (e.clientX / window.innerWidth - 0.5) * 20;
  let y = (e.clientY / window.innerHeight - 0.5) * 20;
  slides[index].style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
});
