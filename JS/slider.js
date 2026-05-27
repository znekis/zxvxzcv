const track = document.querySelector('[data-slider-track]');
const prevBtn = document.querySelector('[data-slider-prev]');
const nextBtn = document.querySelector('[data-slider-next]');
const dotsContainer = document.querySelector('#data-slider-dots');
const slides = Array.from(track.querySelectorAll('.slider-slide'));
const totalSlides = slides.length;
let currentIndex = 0;
let autoSlideTimer;

const renderDots = () => {
  dotsContainer.innerHTML = '';
  for (let i = 0; i < totalSlides; i += 1) {
    const dot = document.createElement('button');
    dot.className = 'slider-dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', `Перейти к слайду ${i + 1}`);
    dot.addEventListener('click', () => {
      goToSlide(i);
      restartAutoSlide();
    });
    dotsContainer.appendChild(dot);
  }
};

const updateDots = () => {
  const dots = dotsContainer.querySelectorAll('.slider-dot');
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentIndex);
  });
};

const goToSlide = (index) => {
  currentIndex = (index + totalSlides) % totalSlides;
  track.scrollTo({
    left: track.clientWidth * currentIndex,
    behavior: 'smooth',
  });
  updateDots();
};

const restartAutoSlide = () => {
  clearInterval(autoSlideTimer);
  autoSlideTimer = setInterval(() => {
    goToSlide(currentIndex + 1);
  }, 5000);
};

prevBtn.addEventListener('click', () => {
  goToSlide(currentIndex - 1);
  restartAutoSlide();
});

nextBtn.addEventListener('click', () => {
  goToSlide(currentIndex + 1);
  restartAutoSlide();
});

window.addEventListener('resize', () => {
  goToSlide(currentIndex);
});

renderDots();
updateDots();
restartAutoSlide();