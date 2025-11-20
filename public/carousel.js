document.addEventListener('DOMContentLoaded', async () => {
  const track = document.querySelector('.carousel-track');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');

  const response = await fetch('/api/carousel');
  const slides = await response.json();

  slides.forEach((slide, index) => {
    const slideEl = document.createElement('div');
    slideEl.className = 'carousel-slide';
    slideEl.setAttribute('role', 'listitem');
    slideEl.setAttribute('aria-roledescription', 'slide');
    slideEl.setAttribute('aria-label', `${slide.title} (${index + 1} of ${slides.length})`);
    slideEl.innerHTML = `<img src="${slide.imageUrl}" alt="${slide.altText}"><h2>${slide.title}</h2><p>${slide.description}</p>`;
    track.appendChild(slideEl);
  });

  let currentIndex = 0;
  function updateCarousel() { track.style.transform = `translateX(-${currentIndex * 100}%)`; }

  prevBtn.addEventListener('click', () => { currentIndex = (currentIndex === 0) ? slides.length - 1 : currentIndex - 1; updateCarousel(); });
  nextBtn.addEventListener('click', () => { currentIndex = (currentIndex + 1) % slides.length; updateCarousel(); });

  document.addEventListener('keydown', (e) => { if(e.key === 'ArrowLeft') prevBtn.click(); if(e.key === 'ArrowRight') nextBtn.click(); });
});
