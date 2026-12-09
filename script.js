const photos = [
  ['willbusch-10', 'Graduate in a black gown on the lawn below Tech Tower'],
  ['skyler-36', 'Graduate in a light blue stole beside the Georgia Tech historical marker'],
  ['tina-9', 'Graduate sitting on the Emory University sign in the sunshine'],
  ['tina-22', 'Graduate in a blue and gold stole smiling in the sun'],
  ['willbusch-13', 'Graduate walking along a brick campus path with a cap in hand'],
  ['michael_silas_grad_compressed-4', 'Graduate in a blue tie and black gown smiling outside a glass building'],
  ['skyler-23', 'Graduate tossing a cap outside the Scheller College of Business'],
  ['willbusch-16', 'Graduate standing beside the Georgia Tech historical marker'],
  ['skyler-12', 'Graduate holding a cap beside a stone column'],
  ['tina-18', 'Two graduates posing together on a brick path'],
  ['michael_silas_grad_compressed-1', 'Graduate in a cap and gown beside the Ford Environmental Science and Technology sign'],
  ['skyler-9', 'Two graduates walking on the lawn in front of Tech Tower'],
  ['michael_silas_grad_compressed-5-2', 'Graduate on a terrace overlooking the Atlanta skyline'],
  ['michael_silas_grad-12', 'Graduate tossing a cap toward the camera'],
  ['michael_silas_grad-16', 'Graduate in a blue tie smiling on a tree-lined campus path'],
];

const galleryPath = 'assets/web/gallery/';
const grid = document.getElementById('portfolio-grid');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-img');
let currentIndex = 0;
let requestedPhoto;

const thumbnails = photos.map(([name, description], index) => {
  const path = `${galleryPath}${name}`;
  const img = document.createElement('img');
  img.alt = description;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.sizes = '(max-width: 600px) calc((100vw - 50px) / 2), (max-width: 950px) calc((100vw - 60px) / 3), 297px';
  img.srcset = `${path}-320.webp 320w, ${path}-640.webp 640w`;
  img.src = `${path}-320.webp`;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'portfolio-photo';
  button.setAttribute('aria-haspopup', 'dialog');
  button.appendChild(img);
  button.addEventListener('click', () => {
    button.focus({ preventScroll: true });
    showPhoto(index);
    lightbox.showModal();
  });
  grid.appendChild(button);
  return img;
});

function showPhoto(index) {
  currentIndex = (index + photos.length) % photos.length;
  const thumbnail = thumbnails[currentIndex];
  const [name] = photos[currentIndex];
  lightboxImage.alt = thumbnail.alt;
  lightboxImage.src = thumbnail.currentSrc || thumbnail.src;

  // Keep the thumbnail visible while the larger copy loads.
  const fullPhoto = new Image();
  requestedPhoto = fullPhoto;
  fullPhoto.src = `${galleryPath}${name}-large.webp`;
  fullPhoto.decode().then(() => {
    if (lightbox.open && requestedPhoto === fullPhoto) {
      lightboxImage.src = fullPhoto.src;
    }
  }).catch(() => {
    // The thumbnail stays visible if the larger copy cannot load.
  });
}

lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showPhoto(currentIndex - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showPhoto(currentIndex + 1));

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showPhoto(currentIndex - 1);
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(currentIndex + 1);
  }
});

const bioBookingLink = document.getElementById('bio-booking-link');
const bioSection = bioBookingLink.closest('.bio');
const floatingBookingLink = document.getElementById('floating-booking-link');
const bookingSection = document.getElementById('book');

function updateFloatingBookingLink() {
  const scrolledPastBio = bioSection.getBoundingClientRect().bottom <= 0;
  const bookingBounds = bookingSection.getBoundingClientRect();
  const bookingSectionVisible = bookingBounds.top < window.innerHeight && bookingBounds.bottom > 0;
  const hideFloatingLink = !scrolledPastBio || bookingSectionVisible;
  if (hideFloatingLink && document.activeElement === floatingBookingLink) {
    const focusTarget = bookingSectionVisible ? bookingSection : bioBookingLink;
    focusTarget.focus({ preventScroll: true });
  }
  floatingBookingLink.toggleAttribute('inert', hideFloatingLink);
}

const bookingObserver = new IntersectionObserver(updateFloatingBookingLink);
bookingObserver.observe(bioSection);
bookingObserver.observe(bookingSection);
// A scroll jump can skip the bio without changing its intersection state.
window.addEventListener('scroll', updateFloatingBookingLink, { passive: true });
