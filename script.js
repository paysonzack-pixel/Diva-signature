// Simple fade-in effect on page load
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;
let interval;

// FUNCTION TO SHOW SLIDE
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active", "exit");
    dots[i].classList.remove("active");

    if (i === index) {
      slide.classList.add("active");
      dots[i].classList.add("active");
    } else if (i === currentIndex) {
      slide.classList.add("exit");
    }
  });

  currentIndex = index;
}

// AUTO SLIDE FUNCTION
function startSlider() {
  interval = setInterval(() => {
    let nextIndex = (currentIndex + 1) % slides.length;
    showSlide(nextIndex);
  }, 4000);
}

// DOT CLICK EVENT
dots.forEach(dot => {
  dot.addEventListener("click", () => {
    clearInterval(interval); // stop auto
    showSlide(Number(dot.dataset.slide));
    startSlider(); // restart auto
  });
});

// START SLIDER
startSlider();

// Track clicked feature links
const collectionLinks = document.querySelectorAll(".collection-link");

collectionLinks.forEach(link => {
  link.addEventListener("click", () => {
    link.classList.add("clicked");
  });
});

window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});
