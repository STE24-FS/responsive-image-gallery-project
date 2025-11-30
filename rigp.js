/* DATA: Replace src with your image paths or URLs */
const IMAGES = [
  {
    src: 'images/beach.jpg',
    alt: 'Beach shoreline with blue water',
    caption: 'Beach',
    tags: ['beach', 'ocean', 'travel'],
    date: '2024-01-01'
  },
  {
    src: 'images/corso.jpg',
    alt: 'Cane Corso sitting in the grass',
    caption: 'Cane Corso',
    tags: ['dog', 'pet', 'animal'],
    date: '2024-01-01'
  },
  {
    src: 'images/g-wagon.jpg',
    alt: 'Mercedes G-Wagon parked on street',
    caption: 'Mercedes G-Wagon',
    tags: ['mountains', 'outside', 'nature'],
    date: '2024-01-01'
  }
];


  /* add more */


/* DOM refs */
const gallery = document.getElementById('gallery');
const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');

const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCaption = document.getElementById('lb-caption');
const lbClose = document.querySelector('.lb-close');
const lbPrev = document.querySelector('.lb-prev');
const lbNext = document.querySelector('.lb-next');

let currentIndex = -1;
let filtered = [...IMAGES];

/* Build gallery items */
function renderGallery(items) {
  gallery.innerHTML = '';
  if (items.length === 0) {
    gallery.innerHTML = '<p style="color:#6b7280">No images found.</p>';
    return;
  }
  items.forEach((imgObj, idx) => {
    const item = document.createElement('article');
    item.className = 'gallery-item';
    item.innerHTML = `
      <button class="thumb" data-index="${idx}" aria-label="Open ${imgObj.caption}">
        <img loading="lazy" src="${imgObj.src}" alt="${imgObj.alt}">
        <div class="meta">
          <p class="caption">${imgObj.caption}</p>
          <span class="tags">${imgObj.tags.join(', ')}</span>
        </div>
      </button>
    `;
    // open lightbox on click
    item.querySelector('.thumb').addEventListener('click', (e) => {
      openLightbox(parseInt(e.currentTarget.dataset.index), items);
    });
    gallery.appendChild(item);
  });
}

/* Lightbox control */
function openLightbox(index, itemsArray = filtered) {
  currentIndex = index;
  const image = itemsArray[index];
  lbImg.src = image.src;
  lbImg.alt = image.alt || '';
  lbCaption.textContent = image.caption;
  lightbox.setAttribute('aria-hidden', 'false');
  // focus for keyboard control
  lbClose.focus();
}

/* Close lightbox */
function closeLightbox() {
  lightbox.setAttribute('aria-hidden', 'true');
  lbImg.src = '';
  currentIndex = -1;
}

/* Prev / Next */
function showPrev() {
  const arr = filtered;
  if (arr.length === 0) return;
  currentIndex = (currentIndex - 1 + arr.length) % arr.length;
  openLightbox(currentIndex, arr);
}
function showNext() {
  const arr = filtered;
  if (arr.length === 0) return;
  currentIndex = (currentIndex + 1) % arr.length;
  openLightbox(currentIndex, arr);
}

/* Keyboard support */
document.addEventListener('keydown', (e) => {
  if (lightbox.getAttribute('aria-hidden') === 'false') {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  }
});

/* Click handlers */
lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', showPrev);
lbNext.addEventListener('click', showNext);

// close when clicking outside image
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

/* Search + sort */
function applyFilters() {
  const q = searchInput.value.trim().toLowerCase();
  const sort = sortSelect.value;

  // filter by caption or tags
  filtered = IMAGES.filter(img => {
    if (!q) return true;
    const inCaption = img.caption.toLowerCase().includes(q);
    const inTags = img.tags.join(' ').toLowerCase().includes(q);
    return inCaption || inTags;
  });

  // sort
  if (sort === 'newest') {
    filtered.sort((a,b)=> new Date(b.date) - new Date(a.date));
  } else if (sort === 'oldest') {
    filtered.sort((a,b)=> new Date(a.date) - new Date(b.date));
  }

  renderGallery(filtered);
}

/* Debounce helper for search */
function debounce(fn, wait=250){
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(()=>fn(...args), wait);
  };
}

/* Wire inputs */
searchInput.addEventListener('input', debounce(applyFilters, 200));
sortSelect.addEventListener('change', applyFilters);

/* Initial render */
renderGallery(filtered);
