// Language translations
const translations = {
    uz: {
        home: "Bosh sahifa",
        catalog: "Mashinalar katalogi",
        premium: "Premium takliflar",
        services: "Xizmatlar",
        news: "Yangiliklar",
        contact: "Kontaktlar",
        login: "Kirish",
        register: "Ro'yxatdan o'tish",
        search: "Mashina qidirish...",
        featured: "Featured Cars",
        season: "Season Offers",
        luxury: "Luxury Collections",
        view: "Ko'rish",
        buy: "Sotib olish",
        contactBtn: "Bog'lanish"
    },
    en: {
        home: "Home",
        catalog: "Car Catalog",
        premium: "Premium Offers",
        services: "Services",
        news: "News",
        contact: "Contact",
        login: "Login",
        register: "Register",
        search: "Search cars...",
        featured: "Featured Cars",
        season: "Season Offers",
        luxury: "Luxury Collections",
        view: "View",
        buy: "Buy",
        contactBtn: "Contact"
    },
    ru: {
        home: "Главная",
        catalog: "Каталог автомобилей",
        premium: "Премиум предложения",
        services: "Услуги",
        news: "Новости",
        contact: "Контакты",
        login: "Войти",
        register: "Регистрация",
        search: "Поиск автомобилей...",
        featured: "Рекомендуемые",
        season: "Сезонные предложения",
        luxury: "Коллекция люкс",
        view: "Смотреть",
        buy: "Купить",
        contactBtn: "Связаться"
    }
};

let currentLang = 'uz';
let currentTheme = 'dark';
let currentSlide = 0;
const totalSlides = 3;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initHeader();
    initTheme();
    initLanguage();
    initSlider();
    initModal();
    initDropdowns();
    initPriceRange();
    initSearch();
});

// Sticky Header
function initHeader() {
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// Theme Toggle
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    
    currentTheme = savedTheme;
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();
    
    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        localStorage.setItem('theme', currentTheme);
        updateThemeIcon();
    });
}

function updateThemeIcon() {
    const icon = document.querySelector('#themeToggle i');
    icon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Language Toggle
function initLanguage() {
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    const savedLang = localStorage.getItem('language') || 'uz';
    
    currentLang = savedLang;
    updateLanguage(currentLang);
    
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('active');
    });
    
    document.addEventListener('click', (e) => {
        if (!langBtn.contains(e.target) && !langDropdown.contains(e.target)) {
            langDropdown.classList.remove('active');
        }
    });
    
    langDropdown.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = link.getAttribute('data-lang');
            currentLang = lang;
            localStorage.setItem('language', lang);
            updateLanguage(lang);
            langDropdown.classList.remove('active');
            updateCurrentLangDisplay(lang);
        });
    });
    
    updateCurrentLangDisplay(currentLang);
}

function updateLanguage(lang) {
    const t = translations[lang];
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach((link, index) => {
        const keys = ['home', 'catalog', 'premium', 'services', 'news', 'contact'];
        if (keys[index]) {
            const text = link.childNodes[0];
            if (text.nodeType === 3) {
                text.textContent = t[keys[index]];
            }
        }
    });
    
    // Update buttons
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.querySelector('span').textContent = t.login;
    }
    
    // Update search placeholder
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.placeholder = t.search;
    }
    
    // Update hero slides
    updateHeroSlides(lang);
}

function updateCurrentLangDisplay(lang) {
    const langMap = { uz: 'UZ', en: 'EN', ru: 'RU' };
    document.querySelector('.current-lang').textContent = langMap[lang];
}

function updateHeroSlides(lang) {
    const t = translations[lang];
    const slides = document.querySelectorAll('.slide');
    
    slides[0].querySelector('.hero-title').textContent = t.featured;
    slides[1].querySelector('.hero-title').textContent = t.season;
    slides[2].querySelector('.hero-title').textContent = t.luxury;
    
    slides.forEach(slide => {
        const buttons = slide.querySelectorAll('.btn');
        if (buttons.length >= 3) {
            buttons[0].textContent = t.view;
            buttons[1].textContent = t.buy;
            buttons[2].textContent = t.contactBtn;
        }
    });
}

// Hero Slider
function initSlider() {
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const dots = document.querySelectorAll('.dot');
    
    prevBtn.addEventListener('click', () => {
        changeSlide(currentSlide - 1);
    });
    
    nextBtn.addEventListener('click', () => {
        changeSlide(currentSlide + 1);
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            changeSlide(index);
        });
    });
    
    // Auto-play slider
    setInterval(() => {
        changeSlide(currentSlide + 1);
    }, 5000);
}

function changeSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    // Remove active class from current slide
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    // Calculate new slide index
    if (index < 0) {
        currentSlide = totalSlides - 1;
    } else if (index >= totalSlides) {
        currentSlide = 0;
    } else {
        currentSlide = index;
    }
    
    // Add active class to new slide
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

// Modal
function initModal() {
    const modal = document.getElementById('authModal');
    const loginBtn = document.getElementById('loginBtn');
    const closeModal = document.querySelector('.close-modal');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const authForms = document.querySelectorAll('.auth-form');
    const switchTabLinks = document.querySelectorAll('.switch-tab');
    
    loginBtn.addEventListener('click', () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.getAttribute('data-tab');
            
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            authForms.forEach(form => {
                form.classList.remove('active');
                if (form.id === `${tab}Form`) {
                    form.classList.add('active');
                }
            });
        });
    });
    
    switchTabLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tab = link.getAttribute('data-tab');
            const tabBtn = document.querySelector(`.tab-btn[data-tab="${tab}"]`);
            if (tabBtn) {
                tabBtn.click();
            }
        });
    });
    
    // Form submissions
    document.querySelectorAll('.auth-form form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Here you would normally send data to server
            alert('Forma muvaffaqiyatli yuborildi!');
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// Dropdowns
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const navLink = dropdown.querySelector('.nav-link');
        
        navLink.addEventListener('mouseenter', () => {
            dropdown.classList.add('hover');
        });
        
        navLink.addEventListener('mouseleave', () => {
            setTimeout(() => {
                if (!dropdown.matches(':hover')) {
                    dropdown.classList.remove('hover');
                }
            }, 200);
        });
    });
    
    // Brand items click
    document.querySelectorAll('.brand-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const brand = item.getAttribute('data-brand');
            console.log(`Selected brand: ${brand}`);
            // Here you would filter cars by brand
        });
    });
    
    // Filter chips click
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
            e.preventDefault();
            const type = chip.getAttribute('data-type');
            console.log(`Selected type: ${type}`);
            // Here you would filter cars by type
        });
    });
}

// Price Range
function initPriceRange() {
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    const priceMinDisplay = document.getElementById('priceMinDisplay');
    const priceMaxDisplay = document.getElementById('priceMaxDisplay');
    
    function formatPrice(value) {
        return '$' + value.toLocaleString();
    }
    
    function updatePrices() {
        const min = parseInt(priceMin.value);
        const max = parseInt(priceMax.value);
        
        priceMinDisplay.textContent = formatPrice(min);
        priceMaxDisplay.textContent = formatPrice(max);
        
        // Ensure min doesn't exceed max
        if (min > max) {
            priceMin.value = max;
            priceMinDisplay.textContent = formatPrice(max);
        }
    }
    
    priceMin.addEventListener('input', updatePrices);
    priceMax.addEventListener('input', updatePrices);
    
    updatePrices();
}

// Search
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        const query = e.target.value.trim();
        
        if (query.length > 2) {
            searchTimeout = setTimeout(() => {
                console.log(`Searching for: ${query}`);
                // Here you would implement actual search functionality
            }, 300);
        }
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = e.target.value.trim();
            if (query) {
                console.log(`Searching for: ${query}`);
                // Here you would navigate to search results
            }
        }
    });
}

// Year Filter
document.getElementById('yearFilter')?.addEventListener('change', (e) => {
    const year = e.target.value;
    console.log(`Selected year: ${year}`);
    // Here you would filter cars by year
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.filter-section, .brand-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Sample Cars Data
const carsData = [
    {
        id: 1,
        brand: 'Ferrari',
        model: 'F8 Tributo',
        year: 2023,
        price: 350000,
        type: 'sport',
        color: 'red',
        engine: 'petrol',
        power: '720 HP',
        acceleration: '2.9s',
        transmission: 'Automatic',
        fuel: '12.5 L/100km',
        images: [
            'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
            'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800'
        ],
        featured: true
    },
    {
        id: 2,
        brand: 'Lamborghini',
        model: 'Aventador',
        year: 2024,
        price: 400000,
        type: 'sport',
        color: 'yellow',
        engine: 'petrol',
        power: '730 HP',
        acceleration: '2.8s',
        transmission: 'Automatic',
        fuel: '13.7 L/100km',
        images: [
            'https://images.unsplash.com/photo-1617531653332-bd46c24cf206?w=800',
            'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800'
        ],
        featured: true
    },
    {
        id: 3,
        brand: 'Tesla',
        model: 'Model S Plaid',
        year: 2024,
        price: 120000,
        type: 'electric',
        color: 'white',
        engine: 'electric',
        power: '1020 HP',
        acceleration: '2.1s',
        transmission: 'Automatic',
        fuel: 'Electric',
        images: [
            'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800',
            'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800'
        ],
        featured: true
    },
    {
        id: 4,
        brand: 'BMW',
        model: 'M5 Competition',
        year: 2023,
        price: 110000,
        type: 'sedan',
        color: 'black',
        engine: 'petrol',
        power: '625 HP',
        acceleration: '3.3s',
        transmission: 'Automatic',
        fuel: '10.8 L/100km',
        images: [
            'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
            'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800'
        ],
        featured: false
    },
    {
        id: 5,
        brand: 'Mercedes',
        model: 'AMG GT',
        year: 2023,
        price: 130000,
        type: 'sport',
        color: 'silver',
        engine: 'petrol',
        power: '577 HP',
        acceleration: '3.2s',
        transmission: 'Automatic',
        fuel: '11.3 L/100km',
        images: [
            'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
            'https://images.unsplash.com/photo-1617531653332-bd46c24cf206?w=800'
        ],
        featured: false
    },
    {
        id: 6,
        brand: 'Porsche',
        model: '911 Turbo S',
        year: 2024,
        price: 220000,
        type: 'sport',
        color: 'blue',
        engine: 'petrol',
        power: '650 HP',
        acceleration: '2.7s',
        transmission: 'Automatic',
        fuel: '11.1 L/100km',
        images: [
            'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
            'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800'
        ],
        featured: false
    },
    {
        id: 7,
        brand: 'Toyota',
        model: 'Camry Hybrid',
        year: 2023,
        price: 35000,
        type: 'hybrid',
        color: 'white',
        engine: 'hybrid',
        power: '208 HP',
        acceleration: '7.9s',
        transmission: 'Automatic',
        fuel: '4.3 L/100km',
        images: [
            'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800',
            'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800'
        ],
        featured: false
    },
    {
        id: 8,
        brand: 'Audi',
        model: 'RS6 Avant',
        year: 2023,
        price: 125000,
        type: 'suv',
        color: 'gray',
        engine: 'petrol',
        power: '600 HP',
        acceleration: '3.6s',
        transmission: 'Automatic',
        fuel: '11.7 L/100km',
        images: [
            'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800',
            'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800'
        ],
        featured: false
    }
];

let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let compareList = JSON.parse(localStorage.getItem('compare')) || [];
let currentCurrency = 'usd';
let currentView = 'grid';
let filteredCars = [...carsData];

// Currency conversion rates
const currencyRates = {
    usd: 1,
    uzs: 12000,
    eur: 0.92
};

// Initialize Catalog
function initCatalog() {
    renderCars();
    initFilters();
    initSorting();
    initCurrency();
    initViewToggle();
    updateWishlistCount();
    updateCompareCount();
    initCarDetailModal();
    initContactForms();
}

// Render Cars
function renderCars(cars = filteredCars) {
    const grid = document.getElementById('carsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (cars.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 50px; color: var(--text-color);">Mashinalar topilmadi</p>';
        return;
    }
    
    cars.forEach(car => {
        const card = createCarCard(car);
        grid.appendChild(card);
    });
    
    // Lazy loading for images
    const images = grid.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Create Car Card
function createCarCard(car) {
    const card = document.createElement('div');
    card.className = `car-card ${currentView === 'list' ? 'list-view' : ''}`;
    card.dataset.carId = car.id;
    
    const price = formatPrice(car.price);
    const isInWishlist = wishlist.includes(car.id);
    const isInCompare = compareList.includes(car.id);
    
    card.innerHTML = `
        <div class="car-card-image">
            <img src="${car.images[0]}" alt="${car.brand} ${car.model}" loading="lazy">
            ${car.featured ? '<div class="car-card-badge">Premium</div>' : ''}
            <div class="car-card-actions">
                <button class="wishlist-btn" data-car-id="${car.id}" title="Saqlash">
                    <i class="fas ${isInWishlist ? 'fa-heart' : 'fa-heart'}"></i>
                </button>
                <button class="compare-btn" data-car-id="${car.id}" title="Solishtirish">
                    <i class="fas fa-balance-scale"></i>
                </button>
            </div>
        </div>
        <div class="car-card-content">
            <h3 class="car-card-title">${car.brand} ${car.model}</h3>
            <p class="car-card-model">${car.year} • ${car.type.toUpperCase()}</p>
            <div class="car-card-specs">
                <span><i class="fas fa-tachometer-alt"></i> ${car.power}</span>
                <span><i class="fas fa-bolt"></i> ${car.acceleration}</span>
                <span><i class="fas fa-cog"></i> ${car.transmission}</span>
            </div>
            <div class="car-card-price">${price}</div>
            <div class="car-card-buttons">
                <button class="btn btn-primary quick-view-btn" data-car-id="${car.id}">Tezkor ko'rinish</button>
                <button class="btn btn-outline buy-btn" data-car-id="${car.id}">Sotib olish</button>
            </div>
        </div>
    `;
    
    // Add event listeners
    card.querySelector('.wishlist-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(car.id);
    });
    
    card.querySelector('.compare-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCompare(car.id);
    });
    
    card.querySelector('.quick-view-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        showCarDetail(car.id);
    });
    
    card.querySelector('.buy-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        showBookingForm(car.id);
    });
    
    card.addEventListener('click', () => {
        showCarDetail(car.id);
    });
    
    return card;
}

// Format Price
function formatPrice(price) {
    const convertedPrice = price * currencyRates[currentCurrency];
    
    if (currentCurrency === 'uzs') {
        return convertedPrice.toLocaleString('uz-UZ') + ' UZS';
    } else if (currentCurrency === 'eur') {
        return '€' + convertedPrice.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    } else {
        return '$' + convertedPrice.toLocaleString('en-US');
    }
}

// Initialize Filters
function initFilters() {
    const applyBtn = document.getElementById('applyFilters');
    const resetBtn = document.getElementById('resetFilters');
    
    if (applyBtn) {
        applyBtn.addEventListener('click', applyFilters);
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
    }
    
    // Price range
    const priceMin = document.getElementById('catalogPriceMin');
    const priceMax = document.getElementById('catalogPriceMax');
    
    if (priceMin && priceMax) {
        priceMin.addEventListener('input', updatePriceDisplay);
        priceMax.addEventListener('input', updatePriceDisplay);
        updatePriceDisplay();
    }
    
    // Color filters
    document.querySelectorAll('.color-chip').forEach(chip => {
        chip.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    });
}

// Apply Filters
function applyFilters() {
    const selectedBrands = Array.from(document.querySelectorAll('.filter-checkboxes input[value]:checked'))
        .map(cb => cb.value);
    const selectedTypes = Array.from(document.querySelectorAll('.filter-group:nth-of-type(2) input:checked'))
        .map(cb => cb.value);
    const yearFrom = parseInt(document.getElementById('yearFrom')?.value) || 2000;
    const yearTo = parseInt(document.getElementById('yearTo')?.value) || 2025;
    const priceMin = parseInt(document.getElementById('catalogPriceMin')?.value) || 0;
    const priceMax = parseInt(document.getElementById('catalogPriceMax')?.value) || 500000;
    const selectedColors = Array.from(document.querySelectorAll('.color-chip.active'))
        .map(chip => chip.dataset.color);
    const selectedEngines = Array.from(document.querySelectorAll('.filter-group:last-of-type input:checked'))
        .map(cb => cb.value);
    
    filteredCars = carsData.filter(car => {
        if (selectedBrands.length > 0 && !selectedBrands.includes(car.brand.toLowerCase())) return false;
        if (selectedTypes.length > 0 && !selectedTypes.includes(car.type)) return false;
        if (car.year < yearFrom || car.year > yearTo) return false;
        if (car.price < priceMin || car.price > priceMax) return false;
        if (selectedColors.length > 0 && !selectedColors.includes(car.color)) return false;
        if (selectedEngines.length > 0 && !selectedEngines.includes(car.engine)) return false;
        return true;
    });
    
    renderCars();
}

// Reset Filters
function resetFilters() {
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.querySelectorAll('.color-chip').forEach(chip => chip.classList.remove('active'));
    document.getElementById('yearFrom').value = '';
    document.getElementById('yearTo').value = '';
    document.getElementById('catalogPriceMin').value = 0;
    document.getElementById('catalogPriceMax').value = 500000;
    updatePriceDisplay();
    filteredCars = [...carsData];
    renderCars();
}

// Update Price Display
function updatePriceDisplay() {
    const priceMin = document.getElementById('catalogPriceMin');
    const priceMax = document.getElementById('catalogPriceMax');
    const priceMinVal = document.getElementById('catalogPriceMinVal');
    const priceMaxVal = document.getElementById('catalogPriceMaxVal');
    
    if (priceMinVal && priceMaxVal) {
        priceMinVal.textContent = parseInt(priceMin?.value || 0).toLocaleString();
        priceMaxVal.textContent = parseInt(priceMax?.value || 500000).toLocaleString();
    }
}

// Initialize Sorting
function initSorting() {
    const sortSelect = document.getElementById('sortBy');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            const sortBy = e.target.value;
            sortCars(sortBy);
        });
    }
}

// Sort Cars
function sortCars(sortBy) {
    const sorted = [...filteredCars];
    
    switch(sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'year-new':
            sorted.sort((a, b) => b.year - a.year);
            break;
        case 'year-old':
            sorted.sort((a, b) => a.year - b.year);
            break;
        default:
            // popularity - featured first
            sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    
    filteredCars = sorted;
    renderCars();
}

// Initialize Currency
function initCurrency() {
    const currencySelect = document.getElementById('currencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', (e) => {
            currentCurrency = e.target.value;
            renderCars();
        });
    }
}

// Initialize View Toggle
function initViewToggle() {
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentView = this.dataset.view;
            const grid = document.getElementById('carsGrid');
            if (grid) {
                grid.className = currentView === 'list' ? 'cars-grid list-view' : 'cars-grid';
            }
            renderCars();
        });
    });
}

// Wishlist Functions
function toggleWishlist(carId) {
    const index = wishlist.indexOf(carId);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(carId);
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    renderCars();
}

function updateWishlistCount() {
    const count = document.getElementById('wishlistCount');
    if (count) {
        count.textContent = wishlist.length;
        count.style.display = wishlist.length > 0 ? 'flex' : 'none';
    }
}

// Compare Functions
function toggleCompare(carId) {
    if (compareList.length >= 3 && !compareList.includes(carId)) {
        alert('Maksimal 3 ta mashinani solishtirishingiz mumkin');
        return;
    }
    
    const index = compareList.indexOf(carId);
    if (index > -1) {
        compareList.splice(index, 1);
    } else {
        compareList.push(carId);
    }
    localStorage.setItem('compare', JSON.stringify(compareList));
    updateCompareCount();
    renderCars();
}

function updateCompareCount() {
    const count = document.getElementById('compareCount');
    if (count) {
        count.textContent = compareList.length;
        count.style.display = compareList.length > 0 ? 'flex' : 'none';
    }
}

// Car Detail Modal
function initCarDetailModal() {
    const modal = document.getElementById('carDetailModal');
    if (!modal) return;
    
    const closeBtn = modal.querySelector('.close-modal');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Tab switching
    document.querySelectorAll('.car-detail-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            document.querySelectorAll('.car-detail-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.car-detail-tab-content').forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            document.getElementById(`tab-${tabName}`)?.classList.add('active');
        });
    });
}

function showCarDetail(carId) {
    const car = carsData.find(c => c.id === carId);
    if (!car) return;
    
    const modal = document.getElementById('carDetailModal');
    const content = document.getElementById('carDetailContent');
    if (!modal || !content) return;
    
    const price = formatPrice(car.price);
    
    content.innerHTML = `
        <div class="car-detail-gallery">
            <div class="car-detail-main-image">
                <img src="${car.images[0]}" alt="${car.brand} ${car.model}" id="mainCarImage">
            </div>
            <div class="car-detail-thumbnails">
                ${car.images.map((img, index) => `
                    <div class="car-detail-thumbnail ${index === 0 ? 'active' : ''}" data-image="${img}">
                        <img src="${img}" alt="Thumbnail ${index + 1}">
                    </div>
                `).join('')}
            </div>
        </div>
        <div class="car-detail-info">
            <h2>${car.brand} ${car.model}</h2>
            <div class="car-detail-price">${price}</div>
            <div class="car-detail-specs">
                <div class="car-detail-spec">
                    <div class="car-detail-spec-label">Yil</div>
                    <div class="car-detail-spec-value">${car.year}</div>
                </div>
                <div class="car-detail-spec">
                    <div class="car-detail-spec-label">Quvvat</div>
                    <div class="car-detail-spec-value">${car.power}</div>
                </div>
                <div class="car-detail-spec">
                    <div class="car-detail-spec-label">0-100 km/h</div>
                    <div class="car-detail-spec-value">${car.acceleration}</div>
                </div>
                <div class="car-detail-spec">
                    <div class="car-detail-spec-label">Transmissiya</div>
                    <div class="car-detail-spec-value">${car.transmission}</div>
                </div>
                <div class="car-detail-spec">
                    <div class="car-detail-spec-label">Yoqilg'i</div>
                    <div class="car-detail-spec-value">${car.fuel}</div>
                </div>
                <div class="car-detail-spec">
                    <div class="car-detail-spec-label">Rang</div>
                    <div class="car-detail-spec-value">${car.color}</div>
                </div>
            </div>
            <div class="car-detail-tabs">
                <button class="car-detail-tab active" data-tab="specs">Texnik ma'lumotlar</button>
                <button class="car-detail-tab" data-tab="reviews">Sharhlar</button>
            </div>
            <div class="car-detail-tab-content active" id="tab-specs">
                <p>Batafsil texnik ma'lumotlar bu yerda bo'ladi...</p>
            </div>
            <div class="car-detail-tab-content" id="tab-reviews">
                <p>Foydalanuvchi sharhlari bu yerda bo'ladi...</p>
            </div>
            <div class="car-detail-actions">
                <button class="btn btn-primary" onclick="showBookingForm(${car.id})">Sotib olish</button>
                <button class="btn btn-secondary" onclick="showTestDriveForm(${car.id})">Test Drive</button>
                <button class="btn btn-outline" onclick="toggleWishlist(${car.id})">
                    <i class="fas fa-heart"></i> Saqlash
                </button>
            </div>
        </div>
    `;
    
    // Thumbnail click
    content.querySelectorAll('.car-detail-thumbnail').forEach(thumb => {
        thumb.addEventListener('click', function() {
            const img = this.dataset.image;
            document.getElementById('mainCarImage').src = img;
            content.querySelectorAll('.car-detail-thumbnail').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Contact Forms
function initContactForms() {
    // Form tabs
    document.querySelectorAll('.form-tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const formType = this.dataset.form;
            document.querySelectorAll('.form-tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.contact-form').forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            document.getElementById(`${formType}Form`)?.classList.add('active');
        });
    });
    
    // Form submissions
    document.getElementById('contactForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Xabaringiz muvaffaqiyatli yuborildi!');
        e.target.reset();
    });
    
    document.getElementById('testDriveForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Test Drive so\'rovingiz qabul qilindi! Tez orada siz bilan bog\'lanamiz.');
        e.target.reset();
    });
    
    document.getElementById('bookingForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Buyurtmangiz qabul qilindi! Tez orada siz bilan bog\'lanamiz.');
        e.target.reset();
    });
    
    // Populate car selects
    const testDriveCar = document.getElementById('testDriveCar');
    const bookingCar = document.getElementById('bookingCar');
    
    carsData.forEach(car => {
        const option = document.createElement('option');
        option.value = car.id;
        option.textContent = `${car.brand} ${car.model} (${car.year})`;
        
        if (testDriveCar) testDriveCar.appendChild(option.cloneNode(true));
        if (bookingCar) bookingCar.appendChild(option);
    });
}

function showBookingForm(carId) {
    const car = carsData.find(c => c.id === carId);
    if (!car) return;
    
    document.querySelector('.form-tab-btn[data-form="booking"]')?.click();
    document.getElementById('bookingCar').value = carId;
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

function showTestDriveForm(carId) {
    const car = carsData.find(c => c.id === carId);
    if (!car) return;
    
    document.querySelector('.form-tab-btn[data-form="testdrive"]')?.click();
    document.getElementById('testDriveCar').value = carId;
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

// Floating Actions
document.getElementById('wishlistBtn')?.addEventListener('click', () => {
    if (wishlist.length > 0) {
        // Show wishlist modal or navigate
        alert(`Sizda ${wishlist.length} ta saqlangan mashina bor`);
    } else {
        alert('Saqlangan mashinalar yo\'q');
    }
});

document.getElementById('compareBtn')?.addEventListener('click', () => {
    if (compareList.length > 0) {
        // Show compare modal
        alert(`Solishtirish: ${compareList.length} ta mashina`);
    } else {
        alert('Solishtirish uchun mashina tanlang');
    }
});

// Newsletter
document.querySelector('.newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Newsletter ga muvaffaqiyatli obuna bo\'ldingiz!');
    e.target.reset();
});

// Comparison Functions
let comparisonCars = [];

function initComparison() {
    // Populate comparison selects
    const select1 = document.getElementById('compareCar1');
    const select2 = document.getElementById('compareCar2');
    const select3 = document.getElementById('compareCar3');
    
    [select1, select2, select3].forEach(select => {
        if (!select) return;
        select.innerHTML = '<option value="">Tanlang...</option>';
        carsData.forEach(car => {
            const option = document.createElement('option');
            option.value = car.id;
            option.textContent = `${car.brand} ${car.model} (${car.year})`;
            select.appendChild(option);
        });
    });
    
    // Compare button
    document.getElementById('compareBtnAction')?.addEventListener('click', performComparison);
    
    // Export PDF
    document.getElementById('exportPDF')?.addEventListener('click', exportComparisonPDF);
    
    // Share link
    document.getElementById('shareComparison')?.addEventListener('click', shareComparison);
}

function performComparison() {
    const car1Id = parseInt(document.getElementById('compareCar1')?.value);
    const car2Id = parseInt(document.getElementById('compareCar2')?.value);
    const car3Id = parseInt(document.getElementById('compareCar3')?.value);
    
    comparisonCars = [];
    
    if (car1Id) comparisonCars.push(carsData.find(c => c.id === car1Id));
    if (car2Id) comparisonCars.push(carsData.find(c => c.id === car2Id));
    if (car3Id) comparisonCars.push(carsData.find(c => c.id === car3Id));
    
    if (comparisonCars.length < 2) {
        alert('Solishtirish uchun kamida 2 ta mashina tanlang');
        return;
    }
    
    renderComparisonTable();
    document.getElementById('comparisonActions').style.display = 'flex';
}

function renderComparisonTable() {
    const container = document.getElementById('comparisonTable');
    if (!container) return;
    
    const params = [
        { key: 'image', label: 'Rasm' },
        { key: 'name', label: 'Nom' },
        { key: 'price', label: 'Narx' },
        { key: 'year', label: 'Yil' },
        { key: 'power', label: 'Quvvat' },
        { key: 'acceleration', label: '0-100 km/h' },
        { key: 'transmission', label: 'Transmissiya' },
        { key: 'fuel', label: 'Yoqilg\'i' },
        { key: 'engine', label: 'Dvigatel' },
        { key: 'color', label: 'Rang' }
    ];
    
    let html = '<table class="comparison-table"><thead><tr><th class="param-name">Parametr</th>';
    comparisonCars.forEach(car => {
        html += `<th>${car.brand} ${car.model}</th>`;
    });
    html += '</tr></thead><tbody>';
    
    params.forEach(param => {
        html += '<tr>';
        html += `<td class="param-name">${param.label}</td>`;
        
        const values = comparisonCars.map(car => {
            if (param.key === 'image') {
                return `<img src="${car.images[0]}" alt="${car.brand}" class="car-image">`;
            } else if (param.key === 'name') {
                return `${car.brand} ${car.model}`;
            } else if (param.key === 'price') {
                return formatPrice(car.price);
            } else {
                return car[param.key] || '-';
            }
        });
        
        // Find best value for numeric comparisons
        let bestIndex = -1;
        if (param.key === 'power') {
            const powers = comparisonCars.map(c => parseInt(c.power));
            bestIndex = powers.indexOf(Math.max(...powers));
        } else if (param.key === 'acceleration') {
            const accels = comparisonCars.map(c => parseFloat(c.acceleration));
            bestIndex = accels.indexOf(Math.min(...accels));
        } else if (param.key === 'price') {
            const prices = comparisonCars.map(c => c.price);
            bestIndex = prices.indexOf(Math.min(...prices));
        }
        
        values.forEach((value, index) => {
            const isBest = index === bestIndex && bestIndex !== -1;
            html += `<td class="${isBest ? 'best-value' : ''}">${value}</td>`;
        });
        
        html += '</tr>';
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

function exportComparisonPDF() {
    // Simple PDF export simulation
    alert('PDF export funksiyasi tez orada qo\'shiladi!');
    // In real implementation, use jsPDF library
}

function shareComparison() {
    const carIds = comparisonCars.map(c => c.id).join(',');
    const shareUrl = `${window.location.origin}${window.location.pathname}?compare=${carIds}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Mashinalarni solishtirish',
            text: 'Bu mashinalarni solishtirib ko\'ring',
            url: shareUrl
        });
    } else {
        navigator.clipboard.writeText(shareUrl);
        alert('Link clipboard ga ko\'chirildi!');
    }
}

// Analytics Charts
function initAnalytics() {
    // Brands Chart
    const brandsCtx = document.getElementById('brandsChart');
    if (brandsCtx) {
        const brandCounts = {};
        carsData.forEach(car => {
            brandCounts[car.brand] = (brandCounts[car.brand] || 0) + 1;
        });
        
        new Chart(brandsCtx, {
            type: 'bar',
            data: {
                labels: Object.keys(brandCounts),
                datasets: [{
                    label: 'Mashinalar soni',
                    data: Object.values(brandCounts),
                    backgroundColor: [
                        'rgba(255, 107, 107, 0.8)',
                        'rgba(78, 205, 196, 0.8)',
                        'rgba(69, 183, 209, 0.8)',
                        'rgba(102, 126, 234, 0.8)',
                        'rgba(245, 87, 108, 0.8)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Price Distribution
    const priceCtx = document.getElementById('priceChart');
    if (priceCtx) {
        const priceRanges = {
            '0-50k': 0,
            '50k-100k': 0,
            '100k-200k': 0,
            '200k-500k': 0,
            '500k+': 0
        };
        
        carsData.forEach(car => {
            if (car.price < 50000) priceRanges['0-50k']++;
            else if (car.price < 100000) priceRanges['50k-100k']++;
            else if (car.price < 200000) priceRanges['100k-200k']++;
            else if (car.price < 500000) priceRanges['200k-500k']++;
            else priceRanges['500k+']++;
        });
        
        new Chart(priceCtx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(priceRanges),
                datasets: [{
                    data: Object.values(priceRanges),
                    backgroundColor: [
                        'rgba(255, 107, 107, 0.8)',
                        'rgba(78, 205, 196, 0.8)',
                        'rgba(69, 183, 209, 0.8)',
                        'rgba(102, 126, 234, 0.8)',
                        'rgba(245, 87, 108, 0.8)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
    
    // Engine Types
    const engineCtx = document.getElementById('engineChart');
    if (engineCtx) {
        const engineCounts = {};
        carsData.forEach(car => {
            engineCounts[car.engine] = (engineCounts[car.engine] || 0) + 1;
        });
        
        new Chart(engineCtx, {
            type: 'pie',
            data: {
                labels: Object.keys(engineCounts),
                datasets: [{
                    data: Object.values(engineCounts),
                    backgroundColor: [
                        'rgba(255, 107, 107, 0.8)',
                        'rgba(78, 205, 196, 0.8)',
                        'rgba(69, 183, 209, 0.8)',
                        'rgba(102, 126, 234, 0.8)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
    
    // Car Types
    const typeCtx = document.getElementById('typeChart');
    if (typeCtx) {
        const typeCounts = {};
        carsData.forEach(car => {
            typeCounts[car.type] = (typeCounts[car.type] || 0) + 1;
        });
        
        new Chart(typeCtx, {
            type: 'line',
            data: {
                labels: Object.keys(typeCounts),
                datasets: [{
                    label: 'Mashina turlari',
                    data: Object.values(typeCounts),
                    borderColor: 'rgba(255, 107, 107, 1)',
                    backgroundColor: 'rgba(255, 107, 107, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// Configurator Functions
let configuratorState = {
    model: null,
    basePrice: 0,
    color: 'red',
    wheel: 'standard',
    seats: 'leather',
    dashboard: 'classic',
    lighting: '#ff0000',
    options: [],
    packages: []
};

function initConfigurator() {
    // Model selection
    document.querySelectorAll('.model-option').forEach(option => {
        option.addEventListener('click', function() {
            const model = this.dataset.model;
            configuratorState.model = model;
            configuratorState.basePrice = getModelPrice(model);
            
            document.querySelectorAll('.model-option').forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            
            updateConfiguratorPreview();
            updateConfiguratorPrice();
        });
    });
    
    // Color selection
    document.querySelectorAll('.color-option').forEach(option => {
        option.addEventListener('click', function() {
            configuratorState.color = this.dataset.color;
            document.querySelectorAll('.color-option').forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            updateConfiguratorPreview();
        });
    });
    
    // Wheel selection
    document.querySelectorAll('.wheel-option').forEach(option => {
        option.addEventListener('click', function() {
            configuratorState.wheel = this.dataset.wheel;
            document.querySelectorAll('.wheel-option').forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            updateConfiguratorPrice();
        });
    });
    
    // Seat selection
    document.querySelectorAll('.seat-option').forEach(option => {
        option.addEventListener('click', function() {
            configuratorState.seats = this.dataset.seat;
            document.querySelectorAll('.seat-option').forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            updateConfiguratorPrice();
        });
    });
    
    // Dashboard selection
    document.querySelectorAll('input[name="dashboard"]').forEach(radio => {
        radio.addEventListener('change', function() {
            configuratorState.dashboard = this.value;
        });
    });
    
    // Lighting selection
    document.querySelectorAll('.lighting-color').forEach(color => {
        color.addEventListener('click', function() {
            configuratorState.lighting = this.dataset.color;
            document.querySelectorAll('.lighting-color').forEach(c => c.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Options checkboxes
    document.querySelectorAll('.option-checkbox input').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const option = this.dataset.option;
            const price = parseInt(this.dataset.price);
            
            if (this.checked) {
                if (!configuratorState.options.includes(option)) {
                    configuratorState.options.push(option);
                }
            } else {
                configuratorState.options = configuratorState.options.filter(o => o !== option);
            }
            updateConfiguratorPrice();
        });
    });
    
    // Packages
    document.querySelectorAll('.package-checkbox input').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const packageName = this.dataset.package;
            const price = parseInt(this.dataset.price);
            
            if (this.checked) {
                if (!configuratorState.packages.includes(packageName)) {
                    configuratorState.packages.push(packageName);
                }
            } else {
                configuratorState.packages = configuratorState.packages.filter(p => p !== packageName);
            }
            updateConfiguratorPrice();
        });
    });
    
    // Config tabs
    document.querySelectorAll('.config-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            document.querySelectorAll('.config-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.config-panel').forEach(p => p.classList.remove('active'));
            this.classList.add('active');
            document.getElementById(`panel-${tabName}`)?.classList.add('active');
        });
    });
    
    // Preview controls
    document.getElementById('rotateLeft')?.addEventListener('click', () => {
        const img = document.getElementById('configCarImage');
        if (img) {
            img.style.transform = `rotateY(${getRotation(img) - 15}deg)`;
        }
    });
    
    document.getElementById('rotateRight')?.addEventListener('click', () => {
        const img = document.getElementById('configCarImage');
        if (img) {
            img.style.transform = `rotateY(${getRotation(img) + 15}deg)`;
        }
    });
    
    document.getElementById('resetView')?.addEventListener('click', () => {
        const img = document.getElementById('configCarImage');
        if (img) {
            img.style.transform = 'rotateY(0deg)';
        }
    });
    
    // CTA buttons
    document.getElementById('configBuyNow')?.addEventListener('click', () => {
        if (!configuratorState.model) {
            alert('Avval mashina modelini tanlang');
            return;
        }
        showBookingForm(null);
    });
    
    document.getElementById('configRequestQuote')?.addEventListener('click', () => {
        if (!configuratorState.model) {
            alert('Avval mashina modelini tanlang');
            return;
        }
        alert('Taklif so\'rovingiz qabul qilindi! Tez orada siz bilan bog\'lanamiz.');
    });
    
    document.getElementById('configSave')?.addEventListener('click', () => {
        const config = JSON.stringify(configuratorState);
        localStorage.setItem('savedConfig', config);
        alert('Konfiguratsiya saqlandi!');
    });
}

function getModelPrice(model) {
    const prices = {
        'ferrari-f8': 350000,
        'lamborghini-aventador': 400000,
        'tesla-model-s': 120000
    };
    return prices[model] || 0;
}

function getRotation(img) {
    const transform = img.style.transform || 'rotateY(0deg)';
    const match = transform.match(/rotateY\((-?\d+)deg\)/);
    return match ? parseInt(match[1]) : 0;
}

function updateConfiguratorPreview() {
    const img = document.getElementById('configCarImage');
    if (!img || !configuratorState.model) return;
    
    // In real implementation, load different images based on color/model
    // For now, just update the image source
    const modelImages = {
        'ferrari-f8': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
        'lamborghini-aventador': 'https://images.unsplash.com/photo-1617531653332-bd46c24cf206?w=800',
        'tesla-model-s': 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800'
    };
    
    img.src = modelImages[configuratorState.model] || img.src;
}

function updateConfiguratorPrice() {
    let total = configuratorState.basePrice;
    let optionsTotal = 0;
    
    // Wheel price
    const wheelPrices = { standard: 0, sport: 5000, premium: 10000 };
    optionsTotal += wheelPrices[configuratorState.wheel] || 0;
    
    // Seat price
    const seatPrices = { leather: 0, sport: 7000, carbon: 12000 };
    optionsTotal += seatPrices[configuratorState.seats] || 0;
    
    // Options prices
    document.querySelectorAll('.option-checkbox input:checked').forEach(checkbox => {
        optionsTotal += parseInt(checkbox.dataset.price) || 0;
    });
    
    // Packages prices
    document.querySelectorAll('.package-checkbox input:checked').forEach(checkbox => {
        optionsTotal += parseInt(checkbox.dataset.price) || 0;
    });
    
    total += optionsTotal;
    
    document.getElementById('basePrice').textContent = formatPrice(configuratorState.basePrice);
    document.getElementById('optionsPrice').textContent = formatPrice(optionsTotal);
    document.getElementById('totalPrice').textContent = formatPrice(total);
}

// News Ticker Animation
function initNewsTicker() {
    const ticker = document.querySelector('.ticker-content');
    if (!ticker) return;
    
    // Clone items for seamless loop
    const items = ticker.innerHTML;
    ticker.innerHTML = items + items;
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    initCatalog();
    initComparison();
    initAnalytics();
    initConfigurator();
    initNewsTicker();
    
    // Set minimum date for test drive
    const testDriveDate = document.getElementById('testDriveDate');
    if (testDriveDate) {
        const today = new Date().toISOString().split('T')[0];
        testDriveDate.setAttribute('min', today);
    }
    
    // Load saved configurator if exists
    const savedConfig = localStorage.getItem('savedConfig');
    if (savedConfig) {
        try {
            configuratorState = JSON.parse(savedConfig);
            // Restore configurator state
        } catch (e) {
            console.error('Error loading saved config:', e);
        }
    }
});

