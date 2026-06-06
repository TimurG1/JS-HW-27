// Отримуємо всі елементи
const images = document.querySelectorAll("img[data-src]");
const loadBtn = document.getElementById("loadAllBtn");
// Функція завантаження зображення
const callback = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.addEventListener("load", () => {
        img.classList.add("loaded");
      });
      observer.unobserve(img);
    }
  });
};

// observer
const observer = new IntersectionObserver(callback, {
  threshold: 0,
});
images.forEach((img) => observer.observe(img));

function onLoadImgClick() {
    images.forEach((img) => {
      img.src = img.dataset.src;
      img.classList.add("loaded");
  });
}
loadBtn.addEventListener("click", onLoadImgClick);
