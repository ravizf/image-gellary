const cards = Array.from(document.querySelectorAll(".gallery-card"));
const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxTitle = document.querySelector(".lightbox-title");
const lightboxMeta = document.querySelector(".lightbox-meta");
const closeButton = document.querySelector(".lightbox-close");
const prevButton = document.querySelector(".lightbox-prev");
const nextButton = document.querySelector(".lightbox-next");

let activeCards = [...cards];
let currentIndex = 0;
let lastFocusedElement = null;

function setFilter(filter) {
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });

  cards.forEach((card) => {
    const isVisible = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("hidden", !isVisible);
  });

  activeCards = cards.filter((card) => !card.classList.contains("hidden"));
}

function showImage(index) {
  if (!activeCards.length) return;

  currentIndex = (index + activeCards.length) % activeCards.length;
  const card = activeCards[currentIndex];
  const img = card.querySelector("img");

  lightboxImage.src = card.dataset.src;
  lightboxImage.alt = img.alt;
  lightboxTitle.textContent = card.dataset.title;
  lightboxMeta.textContent = `${card.dataset.location} - ${card.dataset.category}`;
}

function openLightbox(card) {
  lastFocusedElement = document.activeElement;
  activeCards = cards.filter((item) => !item.classList.contains("hidden"));
  currentIndex = activeCards.indexOf(card);

  showImage(currentIndex);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-active");
  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-active");
  lightboxImage.src = "";

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

cards.forEach((card) => {
  card.querySelector(".image-button").addEventListener("click", () => {
    openLightbox(card);
  });
});

prevButton.addEventListener("click", () => showImage(currentIndex - 1));
nextButton.addEventListener("click", () => showImage(currentIndex + 1));
closeButton.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) return;

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowLeft") {
    showImage(currentIndex - 1);
  }

  if (event.key === "ArrowRight") {
    showImage(currentIndex + 1);
  }
});
