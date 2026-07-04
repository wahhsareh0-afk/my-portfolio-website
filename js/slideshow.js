let slideIndex = 0;
let slideTimer = null;

function slideTo(index) {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.slide-dot');
  slides[slideIndex].classList.remove('active');
  dots[slideIndex].classList.remove('active');
  slideIndex = (index + slides.length) % slides.length;
  slides[slideIndex].classList.add('active');
  dots[slideIndex].classList.add('active');
  clearInterval(slideTimer);
  slideTimer = setInterval(function () { slideTo(slideIndex + 1); }, 4000);
}

function slideStep(dir) { slideTo(slideIndex + dir); }

slideTimer = setInterval(function () { slideTo(slideIndex + 1); }, 4000);
