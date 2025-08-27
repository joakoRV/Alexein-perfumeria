let currentFilters = {
    brand: 'todos',
    search: ''
};

const brandLogos = {
    todos: '/imagenes/ALEXEIN PNG NEGRO.png',
    lattafa: '/imagenes/logos/logoLattafa.png',
    maison: '/imagenes/logos/logoMaison.png',
    bhahara: '/imagenes/logos/bahraraLogo.png',
    ahli: '/imagenes/ahliLogo.webp', /*  error */
    montale: '/imagenes/logos/logoMontale.png',
    ilmin: '/imagenes/logos/logoilmin.png',
    VERSACE: '/imagenes/logos/logoVersace.png',
    PACORABBANE: '/imagenes/logos/logoPacoRabanne.png',
    CHANEL: '/imagenes/logos/logoChanel.png',
    CAROLINAHERRERA: '/imagenes/logos/logoCarolinaHerrera.png',
    DIOR: '/imagenes/logos/logoDior.png',
    GIORGIOARMANI: '/imagenes/logos/LogoArmani.png', /* cambiarimg */
    JEANPAULGAULTIER: '/imagenes/logos/logoJanPaul.jpeg',
    ARIANAGRANDE: '/imagenes/logos/logoAriana.png',
    VALENTINO: '/imagenes/logos/logoValentino.png',
    ISSEYMIYAKE: '/imagenes/logos/logoIseeyMiyake.png',
    MANCERA: '/imagenes/logos/logoMancera.png',
    XERJOFF: '/imagenes/logos/logoXerjofft.png', 
    CREED: '/imagenes/logos/logoCreed.png',
    TOMFORD: '/imagenes/logos/logoTomFord.png',
    BOND: '/imagenes/logos/logoBond.png',
    PARFUMSDEMARLY: '/imagenes/logos/logoParfumDeMarly.png',
    ALHARAMAIN: '/imagenes/logos/logoAlharamain.jpeg',
    CLUBDENUIT: '/imagenes/logos/logoClubDENuit.jpeg',
    AFNAN: '/imagenes/logos/logoAfnam.png',
    MASCERA: '/imagenes/logos/logoMascera.png',
    DOLCEGABBANA: '/imagenes/logos/logoDG.png',
    ck: '/imagenes/logos/logoCalvinKlein.png',
    devier: '/imagenes/logos/logoDevier.jpeg',
    blackoud: '/imagenes/logos/logoBlackout.png',
    gevill: '/imagenes/logos/logoGevill.png',
};

// Slider functionality
let currentSlide = 0;
let isSliding = false;
const sliderContent = document.querySelector('.slider-content');
const totalSlides = document.querySelectorAll('.slider-content > *:not([style*="display: none"])').length;

// Touch and drag functionality
let isDragging = false;
let startPos = 0;
let currentTranslate = 0;
let prevTranslate = 0;

sliderContent.addEventListener('touchstart', dragStart);
sliderContent.addEventListener('touchend', dragEnd);
sliderContent.addEventListener('touchmove', drag);
sliderContent.addEventListener('mousedown', dragStart);
sliderContent.addEventListener('mouseup', dragEnd);
sliderContent.addEventListener('mouseleave', dragEnd);
sliderContent.addEventListener('mousemove', drag);

function dragStart(event) {
    if (event.type === 'touchstart') {
        startPos = event.touches[0].clientX;
    } else {
        startPos = event.clientX;
        event.preventDefault();
    }
    isDragging = true;
    prevTranslate = currentTranslate;
}

function drag(event) {
    if (!isDragging) return;
    
    const currentPosition = event.type === 'touchmove' ? event.touches[0].clientX : event.clientX;
    const diff = currentPosition - startPos;
    currentTranslate = prevTranslate + diff;
    
    if (Math.abs(diff) < window.innerWidth) {
        sliderContent.style.transform = `translateX(${currentTranslate}px)`;
    }
}

function dragEnd() {
    isDragging = false;
    const movedBy = currentTranslate - prevTranslate;
    
    if (Math.abs(movedBy) > 100) {
        if (movedBy > 0) {
            moveSlider('prev');
        } else {
            moveSlider('next');
        }
    } else {
        moveSlider('stay');
    }
}

function moveSlider(direction) {
    if (isSliding) return;
    isSliding = true;

    if (direction === 'next') {
        currentSlide++;
        if (currentSlide >= totalSlides) {
            // When reaching the end, smoothly continue to the first slide
            currentSlide = 0;
        }
    } else if (direction === 'prev') {
        currentSlide--;
        if (currentSlide < 0) {
            // When going back from first, smoothly go to the last slide
            currentSlide = totalSlides - 1;
        }
    }
    
    sliderContent.style.transition = 'transform 0.8s ease-in-out';
    sliderContent.style.transform = `translateX(-${currentSlide * 100}%)`;

    setTimeout(() => {
        isSliding = false;
    }, 800);
}

let autoSlideInterval;

function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(() => moveSlider('next'), 3000); // Changed to 7 seconds
}

function stopAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
    }
}

// Add slider button listeners
const slider = document.querySelector('.slider');
const nextBtn = document.querySelector('.slider-btn.next');
const prevBtn = document.querySelector('.slider-btn.prev');

nextBtn.addEventListener('click', () => {
    stopAutoSlide();
    moveSlider('next');
    startAutoSlide();
});

prevBtn.addEventListener('click', () => {
    stopAutoSlide();
    moveSlider('prev');
    startAutoSlide();
});

slider.addEventListener('mouseenter', stopAutoSlide);
slider.addEventListener('mouseleave', startAutoSlide);

// Start auto slide
startAutoSlide();

// DOM Elements
const productsGrid = document.querySelector('.products-grid');
const brandFilters = document.querySelectorAll('.brand-filters .filter-btn');

// Filter products
function filterProducts() {
    return products.filter(product => {
        const brandMatch = currentFilters.brand === 'todos' || product.brand === currentFilters.brand;
        const searchMatch = !currentFilters.search || 
            product.name.toLowerCase().includes(currentFilters.search.toLowerCase());
        return brandMatch && searchMatch;
    });
}

// Render products
function renderProducts() {
    const filteredProducts = filterProducts().sort((a, b) => a.name.localeCompare(b.name));
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name.toUpperCase()}</h3>
                <button class="buy-now" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}">Comprar</button>
            </div>
        </div>
    `).join('');

    // Add event listeners to buy buttons
    document.querySelectorAll('.buy-now').forEach(button => {
        button.addEventListener('click', () => {
            const productName = button.dataset.name;
            const message = `¡Hola! Me interesa el perfume ${productName}. ¿Me puedes dar más información?`;
            const whatsappUrl = `https://wa.me/+573044434394?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    });
}

// Filter event listeners
document.querySelectorAll('.brand-filters .filter-btn').forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from current active button
        document.querySelector('.brand-filters .filter-btn.active')?.classList.remove('active');
        // Add active class to clicked button
        button.classList.add('active');
        // Update current filter
        const brand = button.dataset.brand;
        currentFilters.brand = brand;
        // Update brand logo and render products
        updateBrandLogo(brand);
        renderProducts();
    });
});

function updateBrandLogo(brand) {
    const logoContainer = document.querySelector('.brand-logo-container');
    if (!logoContainer) return;
    
    if (brand === 'todos') {
        const logoUrl = brandLogos[brand];
        if (logoUrl) {
            logoContainer.innerHTML = `<img src="${logoUrl}" alt="${brand} logo" class="brand-logo">`;
        } else {
            logoContainer.innerHTML = '';
        }
        return;
    }

    const logoUrl = brandLogos[brand];
    if (logoUrl) {
        logoContainer.innerHTML = `<img src="${logoUrl}" alt="${brand} logo" class="brand-logo">`;
    } else {
        logoContainer.innerHTML = '';
    }
}

// Initialize the page
renderProducts();

// Header hide/show on scroll
let lastScrollTop = 0;
const header = document.querySelector('header');
const scrollThreshold = 10;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    
    if (currentScroll > lastScrollTop && currentScroll > scrollThreshold) {
        // Scrolling down & past threshold
        header.classList.add('header-hidden');
    } else {
        // Scrolling up or at top
        header.classList.remove('header-hidden');
    }
    
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
}, { passive: true });

// Smooth scroll to filters section when clicking "Ver catalogo"
document.querySelector('.info-container button').addEventListener('click', function() {
    const filtersSection = document.querySelector('.filters-section');
    const headerHeight = document.querySelector('header').offsetHeight;
    const targetPosition = filtersSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
});

// Search functionality
const searchInput = document.getElementById('searchInput');
const searchButton = document.querySelector('.search-button');

function handleSearch() {
    currentFilters.search = searchInput.value.trim();
    renderProducts();
}

searchInput.addEventListener('input', handleSearch);
searchButton.addEventListener('click', handleSearch);

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});
