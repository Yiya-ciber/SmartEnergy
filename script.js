console.log("JS conectado correctamente");

const track = document.getElementById("testimonialsTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const indicatorsContainer = document.getElementById("carouselIndicators");
const testimonialCards = document.querySelectorAll(".testimonial-card");

let currentIndex = 0;

function createIndicators() {
  testimonialCards.forEach((_, index) => {
    const indicator = document.createElement("span");
    indicator.classList.add("indicator");

    if (index === 0) {
      indicator.classList.add("active");
    }

    indicator.addEventListener("click", () => {
      currentIndex = index;
      moveCarousel();
    });

    indicatorsContainer.appendChild(indicator);
  });
}

function moveCarousel() {
  const cardWidth = testimonialCards[0].offsetWidth + 25;

  track.scrollTo({
    left: currentIndex * cardWidth,
    behavior: "smooth"
  });

  updateIndicators();
}

function updateIndicators() {
  const indicators = document.querySelectorAll(".indicator");

  indicators.forEach((indicator, index) => {
    indicator.classList.toggle("active", index === currentIndex);
  });
}

nextBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex >= testimonialCards.length) {
    currentIndex = 0;
  }

  moveCarousel();
});

prevBtn.addEventListener("click", () => {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = testimonialCards.length - 1;
  }

  moveCarousel();
});

setInterval(() => {
  currentIndex++;

  if (currentIndex >= testimonialCards.length) {
    currentIndex = 0;
  }

  moveCarousel();
}, 5000);

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  alert("Mensaje enviado correctamente. Nos comunicaremos contigo pronto.");

  contactForm.reset();
});

createIndicators();