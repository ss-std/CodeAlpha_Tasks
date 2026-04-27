/**
 * Image Gallery Logic
 * Handles dynamic rendering, filtering, search, dark mode, and lightbox functionality.
 */

// Sample Image Data using high-quality Unsplash URLs
const imagesData = [
    {
        id: 1,
        title: "Misty Mountain Peak",
        category: "nature",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 2,
        title: "Golden Retriever Puppy",
        category: "animals",
        url: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 3,
        title: "Futuristic Data Center",
        category: "technology",
        url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 4,
        title: "Deep Forest Stream",
        category: "nature",
        url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 5,
        title: "Majestic Lion",
        category: "animals",
        url: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 6,
        title: "Motherboard Circuits",
        category: "technology",
        url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 7,
        title: "Autumn Valley",
        category: "nature",
        url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 8,
        title: "Curious Cat",
        category: "animals",
        url: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 9,
        title: "Virtual Reality Workspace",
        category: "technology",
        url: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 10,
        title: "Snowy Mountain Lake",
        category: "nature",
        url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 11,
        title: "Tiger in the Wild",
        category: "animals",
        url: "https://images.unsplash.com/photo-1549480017-d76466a4b8e8?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1549480017-d76466a4b8e8?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 12,
        title: "Server Racks Stack",
        category: "technology",
        url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 13,
        title: "Green Forest Path",
        category: "nature",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 14,
        title: "Little Puppy Sitting",
        category: "animals",
        url: "https://images.unsplash.com/photo-1591160690555-5debfba289f0?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1591160690555-5debfba289f0?auto=format&fit=crop&q=60&w=400"
    },
    {
        id: 15,
        title: "Abstract Code Pattern",
        category: "technology",
        url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200",
        thumb: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=60&w=400"
    }
];

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const noResults = document.getElementById('no-results');
const themeToggle = document.getElementById('theme-toggle');
const sunIcon = document.querySelector('.sun-icon');
const moonIcon = document.querySelector('.moon-icon');

// Lightbox Elements
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCategory = document.getElementById('lightbox-category');
const closeBtn = document.getElementById('lightbox-close');
const prevBtn = document.getElementById('lightbox-prev');
const nextBtn = document.getElementById('lightbox-next');
const lightboxOverlay = document.getElementById('lightbox-overlay');
const loader = document.getElementById('lightbox-loader');
const lightboxThumbnails = document.getElementById('lightbox-thumbnails');

// Global State
let currentImages = [...imagesData]; // Track filtered images
let currentLightboxIndex = 0;       // Current index in currentImages
let isAnimating = false;            // Prevent spam clicking while animating

/* --- Initialization --- */
function init() {
    renderGallery(currentImages);
    initTheme();
}

/* --- Render Gallery --- */
function renderGallery(images) {
    galleryGrid.innerHTML = ''; // Clear existing
    
    if (images.length === 0) {
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
        images.forEach((img, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item fade-in';
            item.dataset.id = img.id;
            
            item.innerHTML = `
                <img src="${img.thumb}" alt="${img.title}" loading="lazy" class="item-img">
                <div class="item-overlay">
                    <div class="item-info">
                        <h3 class="item-title">${img.title}</h3>
                        <span class="item-category">${img.category}</span>
                    </div>
                </div>
            `;
            
            // Open lightbox on click
            item.addEventListener('click', () => openLightbox(index));
            galleryGrid.appendChild(item);
        });
    }
}

/* --- Dark Mode Toggle --- */
function initTheme() {
    const savedTheme = localStorage.getItem('gallery-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark-mode');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        
        sunIcon.style.display = isDark ? 'none' : 'block';
        moonIcon.style.display = isDark ? 'block' : 'none';
        
        localStorage.setItem('gallery-theme', isDark ? 'dark' : 'light');
    });
}

/* --- Filtering & Search --- */
function filterImages() {
    const activeFilterBtn = document.querySelector('.filter-btn.active');
    const category = activeFilterBtn.dataset.filter.toLowerCase();
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    // Smooth transition: fade out elements
    const currentItems = galleryGrid.querySelectorAll('.gallery-item');
    currentItems.forEach(item => {
        item.classList.remove('fade-in');
        item.classList.add('fade-out');
    });
    
    // Wait for fade out to complete before re-rendering
    setTimeout(() => {
        currentImages = imagesData.filter(img => {
            const matchCategory = category === 'all' || img.category === category;
            const matchSearch = img.title.toLowerCase().includes(searchTerm) || img.category.toLowerCase().includes(searchTerm);
            return matchCategory && matchSearch;
        });
        
        renderGallery(currentImages);
    }, 300); // 300ms matches CSS transition
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterImages();
    });
});

searchInput.addEventListener('input', filterImages);

/* --- Lightbox Logic --- */
function renderThumbnails() {
    lightboxThumbnails.innerHTML = '';
    currentImages.forEach((img, i) => {
        const thumb = document.createElement('img');
        thumb.src = img.thumb;
        thumb.alt = img.title;
        thumb.className = `thumb-img ${i === currentLightboxIndex ? 'active' : ''}`;
        thumb.addEventListener('click', () => {
            if (i === currentLightboxIndex || isAnimating) return;
            const direction = i > currentLightboxIndex ? 'next' : 'prev';
            currentLightboxIndex = i;
            updateLightboxContent(direction);
        });
        lightboxThumbnails.appendChild(thumb);
    });
}

function openLightbox(index) {
    currentLightboxIndex = index;
    renderThumbnails();
    updateLightboxContent('none'); // open immediately without slide
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    // reset anim class
    lightboxImg.className = 'lightbox-img';
}

function updateLightboxContent(direction) {
    if (currentImages.length === 0) return;
    
    isAnimating = true;
    const imgData = currentImages[currentLightboxIndex];
    
    // Set text
    lightboxTitle.textContent = imgData.title;
    lightboxCategory.textContent = imgData.category;
    
    // Update thumbnail classes
    const thumbs = lightboxThumbnails.querySelectorAll('.thumb-img');
    thumbs.forEach((t, i) => {
        if (i === currentLightboxIndex) {
            t.classList.add('active');
            t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        } else {
            t.classList.remove('active');
        }
    });

    // Reset classes for animation
    lightboxImg.className = 'lightbox-img';
    
    // Trigger out-animation for existing image
    if (direction === 'next') {
        lightboxImg.classList.add('slide-out-left');
    } else if (direction === 'prev') {
        lightboxImg.classList.add('slide-out-right');
    } else {
        lightboxImg.classList.add('fade-out-anim');
    }
    
    // Show loader
    loader.classList.add('active');
    
    // Preload image
    const newImage = new Image();
    newImage.src = imgData.url;
    newImage.onload = () => {
        // Remove out-animation classes
        lightboxImg.className = 'lightbox-img';
        
        // Hide loader
        loader.classList.remove('active');
        
        // Set new src
        lightboxImg.src = imgData.url;
        lightboxImg.alt = imgData.title;
        
        // Trigger in-animation
        if (direction === 'next') {
            lightboxImg.classList.add('slide-in-right');
        } else if (direction === 'prev') {
            lightboxImg.classList.add('slide-in-left');
        }
        
        // Clean up animation flags after anim duration
        setTimeout(() => {
            lightboxImg.className = 'lightbox-img';
            isAnimating = false;
        }, 300);
    };
}

function showNextImage() {
    if (isAnimating) return;
    currentLightboxIndex = (currentLightboxIndex + 1) % currentImages.length;
    updateLightboxContent('next');
}

function showPrevImage() {
    if (isAnimating) return;
    currentLightboxIndex = (currentLightboxIndex - 1 + currentImages.length) % currentImages.length;
    updateLightboxContent('prev');
}

/* --- Event Listeners for Lightbox --- */
closeBtn.addEventListener('click', closeLightbox);
lightboxOverlay.addEventListener('click', closeLightbox);
nextBtn.addEventListener('click', showNextImage);
prevBtn.addEventListener('click', showPrevImage);

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
});

// Run Initialization
init();
