function goToPage() {
  const page = document.getElementById("nav-select").value;

  if (page) {
    window.location.href = page;
  }
}

const weekdays = ['Super Sunday', 'Cyber Monday', 'Tuesday', 'Wonderful Wednesday', 'Tenacious Thursday', 'Black Friday', 'Surprise Saturday'];
function weekDay () {
  const today = new Date();
  const dayIndex = today.getDay();
  const dayName = weekdays[dayIndex];
  document.getElementById('weekday').textContent = dayName;
  if (dayName === "Tuesday") {
    document.getElementById('special').textContent = "Tuesday.... have a sale i guess";
  }
}
weekDay();

const slides = document.querySelectorAll(".deal-slide");
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === currentSlide);
    slide.classList.toggle("previous", slideIndex === (currentSlide - 1 + slides.length) % slides.length);
    slide.classList.toggle("next", slideIndex === (currentSlide + 1) % slides.length);
  });
}

showSlide(currentSlide);

document.getElementById("previous-slide").addEventListener("click", () => {showSlide(currentSlide - 1);});
document.getElementById("next-slide").addEventListener("click", () => {showSlide(currentSlide + 1);});