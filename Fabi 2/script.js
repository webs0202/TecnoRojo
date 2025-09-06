// Elimina el carrito guardado en localStorage al recargar la página (puedes comentar esta línea luego de limpiar)
localStorage.removeItem('tecnorojoCart');
// Variables globales
let currentSlide = 0;
let cart = [];
let products = [];
let isMouseMoving = false;
let mouseX = 0;
let mouseY = 0;

// Datos de productos
const productsData = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        specs: "128GB • Titanio Natural • 6.7″",
        price: 1299,
        oldPrice: 1499,
        badge: "NUEVO",
        category: "smartphones",
        image: "📱",
        description: "El iPhone más avanzado con chip A17 Pro y cámara de 48MP"
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        specs: "256GB • Negro Titanio • 6.8″",
        price: 1199,
        oldPrice: 1399,
        badge: "POPULAR",
        category: "smartphones",
        image: "📱",
        description: "Galaxy con S Pen integrado y zoom de 100x"
    },
    {
        id: 3,
        name: "Google Pixel 8 Pro",
        specs: "128GB • Obsidiana • 6.7″",
        price: 899,
        oldPrice: 1099,
        badge: "OFERTA",
        category: "smartphones",
        image: "📱",
        description: "IA avanzada y fotografía computacional"
    },
    {
        id: 4,
        name: "OnePlus 12",
        specs: "256GB • Verde Flowy • 6.82″",
        price: 799,
        oldPrice: 999,
        badge: "DESCUENTO",
        category: "smartphones",
        image: "📱",
        description: "Carga rápida de 100W y pantalla LTPO"
    },
    {
        id: 5,
        name: "Xiaomi 14 Ultra",
        specs: "512GB • Negro • 6.73″",
        price: 1099,
        oldPrice: 1299,
        badge: "PREMIUM",
        category: "smartphones",
        image: "📱",
        description: "Fotografía profesional con Leica"
    },
    {
        id: 6,
        name: "iPhone 15",
        specs: "128GB • Azul • 6.1″",
        price: 799,
        oldPrice: 899,
        badge: "BESTSELLER",
        category: "smartphones",
        image: "📱",
        description: "USB-C y Dynamic Island"
    }
];

// --- MODAL DE CATEGORÍA A PANTALLA COMPLETA ---
const categoryData = {
    apple: {
        name: 'Apple',
        logo: 'Imagenes/Logos/Logo apple.png',
        info: `<div class='category-full-modal-info-grid reorganized redesigned-info'>
            <div class='info-row'>
                <div class='info-col info-card'>
                    <div class='info-icon info-icon-lg info-icon-blue'>
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="11" fill="#e3f2fd"/>
                        <path d="M7 12l3 3 7-7" stroke="#2196f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M12 21c-4.97 0-9-4.03-9-9V5l9-3 9 3v7c0 4.97-4.03 9-9 9z" stroke="#2196f3" stroke-width="1.5"/>
                      </svg>
                    </div>
                    <div class='info-title info-title-strong'>Garantía y Origen</div>
                    <ul class='info-list'>
                        <li class='info-bullet info-bullet-red'>Nuevos en caja sellada</li>
                        <li class='info-bullet info-bullet-red'>Libres de fábrica</li>
                        <li class='info-bullet info-bullet-red'>Garantía oficial de un año</li>
                    </ul>
                </div>
                <div class='info-col info-card'>
                    <div class='info-icon info-icon-lg info-icon-orange'>
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="11" fill="#fff3e0"/>
                        <path d="M13 2L3 14h7v8l7-12h-7z" fill="#ff9800"/>
                      </svg>
                    </div>
                    <div class='info-title info-title-strong'>Cargadores</div>
                    <div class='info-desc info-desc-muted'>Por políticas oficiales de Apple, ningún iPhone incluye cargador en la caja. Se venden por separado:</div>
                    <ul class='info-list'>
                        <li class='info-bullet info-bullet-red'>Cargador certificado 20W </li>
                        <li class='info-bullet info-bullet-red'>Cargador original Apple 20W </li>
                    </ul>
                </div>
            </div>
            <div class='info-row info-row-full'>
                <div class='info-col info-card'>
                    <div class='info-icon info-icon-lg info-icon-gift'>
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="11" fill="#fff8e1"/>
                        <rect x="5" y="10" width="14" height="9" rx="2" fill="#ffb300"/>
                        <rect x="11" y="10" width="2" height="9" fill="#fff"/>
                        <path d="M12 10c-2-2-5-2-5 0s3 2 5 0zm0 0c2-2 5-2 5 0s-3 2-5 0z" fill="#ff7043"/>
                      </svg>
                    </div>
                    <div class='info-title info-title-strong'>Accesorios de Regalo</div>
                    <ul class='info-list'>
                        <li class='info-bullet info-bullet-red'>Funda transparente (Clear Case)</li>
                        <li class='info-bullet info-bullet-red'>Protector hidrogel instalado</li>
                    </ul>
                </div>
            </div>
        </div>`,
        products: [
            {img: 'Imagenes/Ultimos modelos/Iphone 13.jpg', title: 'iPhone 13', specs: '128GB', price: '$699 USD'},
            {img: 'Imagenes/Ultimos modelos/Iphone 14.jpg', title: 'iPhone 14', specs: '128GB', price: '$799 USD'},
            {img: 'Imagenes/Productos apple/Iphone 15.jpg', title: 'iPhone 15', specs: '128GB', price: '$899 USD'},
            {img: 'Imagenes/Productos apple/Iphone 15.jpg', title: 'iPhone 15', specs: '256GB', price: '$999 USD'},
            {img: 'Imagenes/Ultimos modelos/Iphone.jpg', title: 'iPhone 16', specs: '128GB', price: '$1099 USD'},
            {img: 'Imagenes/Ultimos modelos/Iphone.jpg', title: 'iPhone 16', specs: '256GB', price: '$1199 USD'},
            {img: 'Imagenes/Ultimos modelos/Iphone.jpg', title: 'iPhone 16 Plus', specs: '128GB', price: '$1249 USD'},
            {img: 'Imagenes/Ultimos modelos/Iphone.jpg', title: 'iPhone 16 Plus', specs: '256GB', price: '$1349 USD'},
            {img: 'Imagenes/Ultimos modelos/Iphone.jpg', title: 'iPhone 16 Pro', specs: '128GB', price: '$1399 USD'},
            {img: 'Imagenes/Ultimos modelos/Iphone.jpg', title: 'iPhone 16 Pro', specs: '256GB', price: '$1499 USD'},
            {img: 'Imagenes/Ultimos modelos/Iphone.jpg', title: 'iPhone 16 Pro Max', specs: '256GB', price: '$1599 USD'},
            {img: 'Imagenes/Ultimos modelos/Iphone.jpg', title: 'iPhone 16 Pro Max', specs: '512GB', price: '$1799 USD'}
        ]
    },
    samsung: {
        name: 'Samsung',
        logo: 'Imagenes/Logos/Logo Samsung.png',
        info: '',
        products: [
            {img: 'Imagenes/Ultimos modelos/Samsung.jpg', title: 'Samsung Galaxy 1', specs: '128GB', price: '$699 USD'},
            {img: 'Imagenes/Ultimos modelos/Samsung.jpg', title: 'Samsung Galaxy 2', specs: '256GB', price: '$799 USD'},
            {img: 'Imagenes/Ultimos modelos/Samsung.jpg', title: 'Samsung Galaxy 3', specs: '128GB', price: '$899 USD'},
            {img: 'Imagenes/Ultimos modelos/Samsung.jpg', title: 'Samsung Galaxy 4', specs: '256GB', price: '$999 USD'},
            {img: 'Imagenes/Ultimos modelos/Samsung.jpg', title: 'Samsung Galaxy 5', specs: '128GB', price: '$1099 USD'},
            {img: 'Imagenes/Ultimos modelos/Samsung.jpg', title: 'Samsung Galaxy 6', specs: '256GB', price: '$1199 USD'},
            {img: 'Imagenes/Ultimos modelos/Samsung.jpg', title: 'Samsung Galaxy 7', specs: '128GB', price: '$1249 USD'},
            {img: 'Imagenes/Ultimos modelos/Samsung.jpg', title: 'Samsung Galaxy 8', specs: '256GB', price: '$1349 USD'},
            {img: 'Imagenes/Ultimos modelos/Samsung.jpg', title: 'Samsung Galaxy 9', specs: '128GB', price: '$1399 USD'},
            {img: 'Imagenes/Ultimos modelos/Samsung.jpg', title: 'Samsung Galaxy 10', specs: '256GB', price: '$1499 USD'}
        ]
    },
    motorola: {
        name: 'Motorola',
        logo: 'Imagenes/Logos/Logo motorola.png',
        info: '',
        products: [
            {img: 'Imagenes/Ultimos modelos/Motorola.jpg', title: 'Motorola Moto 1', specs: '128GB', price: '$499 USD'},
            {img: 'Imagenes/Ultimos modelos/Motorola.jpg', title: 'Motorola Moto 2', specs: '256GB', price: '$599 USD'},
            {img: 'Imagenes/Ultimos modelos/Motorola.jpg', title: 'Motorola Moto 3', specs: '128GB', price: '$699 USD'},
            {img: 'Imagenes/Ultimos modelos/Motorola.jpg', title: 'Motorola Moto 4', specs: '256GB', price: '$799 USD'},
            {img: 'Imagenes/Ultimos modelos/Motorola.jpg', title: 'Motorola Moto 5', specs: '128GB', price: '$899 USD'},
            {img: 'Imagenes/Ultimos modelos/Motorola.jpg', title: 'Motorola Moto 6', specs: '256GB', price: '$999 USD'},
            {img: 'Imagenes/Ultimos modelos/Motorola.jpg', title: 'Motorola Moto 7', specs: '128GB', price: '$1049 USD'},
            {img: 'Imagenes/Ultimos modelos/Motorola.jpg', title: 'Motorola Moto 8', specs: '256GB', price: '$1149 USD'},
            {img: 'Imagenes/Ultimos modelos/Motorola.jpg', title: 'Motorola Moto 9', specs: '128GB', price: '$1199 USD'},
            {img: 'Imagenes/Ultimos modelos/Motorola.jpg', title: 'Motorola Moto 10', specs: '256GB', price: '$1299 USD'}
        ]
    },
    servicio: {
        name: 'Servicio Técnico',
        logo: 'Imagenes/Logos/ServicioTecnico.svg',
        info: '<div class="category-full-modal-info" style="width:100%; max-width:900px; margin:0 auto; text-align:center;"><h4 style="font-size:1.4rem; margin-bottom:0.6rem;">Servicio Técnico Oficial</h4><ul style="display:inline-block; text-align:left; margin:0 auto 0.8rem; line-height:1.7;"><li>Reparación de equipos</li><li>Repuestos originales</li><li>Diagnóstico sin cargo</li><li>Atención personalizada</li></ul><div style="margin-top:1.2rem; padding:1rem; border:1px solid #eee; border-radius:12px; background:linear-gradient(180deg,#fff, #fafafa); display:flex; align-items:center; gap:12px; justify-content:center; max-width:720px; margin-left:auto; margin-right:auto;"><div style="flex:1; min-width:0; text-align:left; max-width:520px; display:flex; flex-direction:column; gap:4px;"><div style="font-weight:600; color:#222; display:flex; align-items:center; gap:8px;"><img src="Imagenes/Logos/logo wts.png" alt="WhatsApp" style="height:18px; width:18px; border-radius:4px; box-shadow:0 2px 6px rgba(0,0,0,0.06); background:#25D366; padding:2px;">¿Necesitás asistencia ahora?</div><div style="font-size:0.92rem; color:#666;">Hablá con nuestro Servicio Técnico por WhatsApp</div></div><a href="https://wa.me/541134724956?text=Hola%20TecnoRojo,%20necesito%20asistencia%20técnica" target="_blank" rel="noopener" class="hero-btn" style="white-space:nowrap;">Contactar</a></div><div style="margin-top:0.6rem; font-size:0.85rem; color:#999;">Hacé clic en "Contactar" para abrir WhatsApp</div></div>',
        products: []
    },
    accesorios: {
        name: 'Accesorios',
        logo: 'Imagenes/Logos/Accesorios2.svg',
        marcas: [
            {
                nombre: 'Apple',
                logo: 'Imagenes/Logos/Logo apple.png',
                subcategorias: [
                    {
                        nombre: 'Fundas',
                        productos: [
                            {img: 'Imagenes/Accesorios /Apple/1.jpg', title: 'Funda Apple 1', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/2.jpg', title: 'Funda Apple 2', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/3.jpg', title: 'Funda Apple 3', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/4.jpg', title: 'Funda Apple 4', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/5.jpg', title: 'Funda Apple 5', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/6.jpg', title: 'Funda Apple 6', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/7.jpg', title: 'Funda Apple 7', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/8.jpg', title: 'Funda Apple 8', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/9.jpg', title: 'Funda Apple 9', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/10.jpg', title: 'Funda Apple 10', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/11.jpg', title: 'Funda Apple 11', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/12.jpg', title: 'Funda Apple 12', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/13.jpg', title: 'Funda Apple 13', specs: '', price: ''}
                        ]
                    },
                    {
                        nombre: 'Accesorios',
                        productos: [
                            {img: 'Imagenes/Accesorios /Apple/IMG_1934.heic', title: 'Accesorio Apple 1', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/IMG_1935.heic', title: 'Accesorio Apple 2', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/IMG_1936.heic', title: 'Accesorio Apple 3', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/IMG_1938.heic', title: 'Accesorio Apple 4', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/IMG_1943.heic', title: 'Accesorio Apple 5', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/IMG_1946.heic', title: 'Accesorio Apple 6', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/IMG_1947.heic', title: 'Accesorio Apple 7', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/IMG_1948.heic', title: 'Accesorio Apple 8', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/IMG_1949.heic', title: 'Accesorio Apple 9', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/IMG_1951.heic', title: 'Accesorio Apple 10', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/IMG_1952.heic', title: 'Accesorio Apple 11', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/IMG_1954.heic', title: 'Accesorio Apple 12', specs: '', price: ''},
                            {img: 'Imagenes/Accesorios /Apple/IMG_1955.heic', title: 'Accesorio Apple 13', specs: '', price: ''}
                        ]
                    }
                ]
            },
            {
                nombre: 'Samsung',
                logo: 'Imagenes/Logos/Logo Samsung.png',
                subcategorias: [
                    {
                        nombre: 'Fundas',
                        productos: [
                            {img: 'Imagenes/Accesorios/Samsung/funda1.jpg', title: 'Funda Transparente Galaxy', specs: 'S23/S24', price: '$18 USD'}
                        ]
                    },
                    {
                        nombre: 'Cargadores',
                        productos: [
                            {img: 'Imagenes/Accesorios/Samsung/cargador1.jpg', title: 'Cargador Rápido 25W', specs: 'USB-C', price: '$22 USD'}
                        ]
                    }
                ]
            },
            {
                nombre: 'Motorola',
                logo: 'Imagenes/Logos/Logo motorola.png',
                subcategorias: [
                    {
                        nombre: 'Fundas',
                        productos: [
                            {img: 'Imagenes/Accesorios/Motorola/funda1.jpg', title: 'Funda Motorola', specs: 'Moto G', price: '$16 USD'}
                        ]
                    },
                    {
                        nombre: 'Cargadores',
                        productos: [
                            {img: 'Imagenes/Accesorios/Motorola/cargador1.jpg', title: 'Cargador TurboPower', specs: 'USB-C', price: '$19 USD'}
                        ]
                    }
                ]
            }
        ]
    }
};

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupAnimatedBackground();
    setupHeroImageAnimation();
    setupCategoryGridSwitcher();
    // Optimizar imágenes al cargar
    optimizeImages(document);
    // Eliminar referencias a elementos que ya no existen
});

function initializeApp() {
    setupEventListeners();
    setupCartEventListeners();
    loadCartFromStorage();
    // loadProducts(); // Eliminado porque ya no existe productsGrid
    startHeroSlider();
    startCountdown();
    animateOnScroll();
    setupMouseEffects();
    setupParallaxEffects();
    setupInteractiveElements();
}

// Event Listeners
function setupEventListeners() {
    // Hamburger menu
    const hamburger = document.getElementById('hamburger');
    hamburger?.addEventListener('click', toggleMobileMenu);
    
    // Search toggle
    const searchToggle = document.getElementById('searchToggle');
    searchToggle?.addEventListener('click', toggleSearch);
    
    // Hero dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });
    
    // Category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            filterProducts(category);
            addClickEffect(this);
        });
    });
    
    // Modal close
    const closeBtn = document.querySelector('.close');
    closeBtn?.addEventListener('click', closeModal);
    
    // Close modal on outside click
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('productModal');
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-input');
    searchInput?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch(this.value);
        }
    });
    

    
    // Mouse tracking
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        isMouseMoving = true;
        
        setTimeout(() => {
            isMouseMoving = false;
        }, 100);
    });
    
    // Scroll effects
    window.addEventListener('scroll', function() {
        updateParallaxEffects();
        const heroImgs = document.querySelectorAll('.hero-product-img');
        const scrollY = window.scrollY || window.pageYOffset;
        heroImgs.forEach(img => {
            // Efecto de desenfoque y escala al hacer scroll
            if (scrollY > 60) {
                img.classList.add('scrolled');
            } else {
                img.classList.remove('scrolled');
            }
            // Efecto de zoom y alejamiento suave
            const minScale = 0.98;
            const maxScale = 1.06;
            const scale = maxScale - Math.min(scrollY, 300) / 300 * (maxScale - minScale);
            img.style.transform = img.classList.contains('visible')
                ? `translateX(0) scale(${scale})`
                : `translateX(60px) scale(0.96)`;
        });
    });
    
    // Setup dropdown menu functionality
    setupDropdownMenu();
}

// Función para configurar el menú desplegable
function setupDropdownMenu() {
    const dropdownToggle = document.getElementById('dropdownToggle');
    const dropdownMenu = document.getElementById('dropdownMenu');
    const dropdownCategories = document.querySelectorAll('.dropdown-category');
    
    // Toggle del menú desplegable
    dropdownToggle?.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleDropdown();
    });
    
    // Cerrar dropdown al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!dropdownToggle?.contains(e.target) && !dropdownMenu?.contains(e.target)) {
            closeDropdown();
        }
    });
    
    // Funcionalidad de las categorías del dropdown
    dropdownCategories.forEach(category => {
        category.addEventListener('click', function(e) {
            e.stopPropagation();
            const categoryType = this.dataset.category;
            handleDropdownCategoryClick(categoryType);
            closeDropdown();
        });
    });
}

// Función para alternar el dropdown
function toggleDropdown() {
    const dropdownToggle = document.getElementById('dropdownToggle');
    const dropdownMenu = document.getElementById('dropdownMenu');
    
    if (dropdownMenu?.classList.contains('active')) {
        closeDropdown();
    } else {
        openDropdown();
    }
}

// Función para abrir el dropdown
function openDropdown() {
    const dropdownToggle = document.getElementById('dropdownToggle');
    const dropdownMenu = document.getElementById('dropdownMenu');
    
    dropdownToggle?.classList.add('active');
    dropdownMenu?.classList.add('active');
}

// Función para cerrar el dropdown
function closeDropdown() {
    const dropdownToggle = document.getElementById('dropdownToggle');
    const dropdownMenu = document.getElementById('dropdownMenu');
    
    dropdownToggle?.classList.remove('active');
    dropdownMenu?.classList.remove('active');
}

// Función para manejar el clic en una categoría del dropdown
function handleDropdownCategoryClick(categoryType) {
    // Mostrar el modal correspondiente
    if (categoryType === 'apple') {
        showCategoryFullModal('apple');
    } else if (categoryType === 'samsung') {
        showCategoryFullModal('samsung');
    } else if (categoryType === 'motorola') {
        showCategoryFullModal('motorola');
    } else if (categoryType === 'servicio') {
        showCategoryFullModal('servicio');
    } else if (categoryType === 'accesorios') {
        showCategoryFullModal('accesorios');
    }
    
    // Agregar efecto visual
    const dropdownCategory = document.querySelector(`[data-category="${categoryType}"]`);
    if (dropdownCategory) {
        addClickEffect(dropdownCategory);
    }
}

// Efectos de mouse interactivos
function setupMouseEffects() {
    // Eliminar el cursor personalizado, no hacer nada aquí
}

// Efectos parallax
function setupParallaxEffects() {
    const hero = document.querySelector('.hero');
    const particles = document.querySelector('.floating-particles');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (particles) {
            particles.style.transform = `translateY(${rate}px)`;
        }
        
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
}

function updateParallaxEffects() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const particles = document.querySelector('.floating-particles');
    
    if (particles) {
        particles.style.transform = `translateY(${scrolled * -0.3}px)`;
    }
    
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.05}px)`;
    }
}

// Elementos interactivos mejorados
function setupInteractiveElements() {
    // Botones con efectos de ondas
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
    
    // Efectos en el header
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
}

// Efecto de ondas en botones
function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.6);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Efecto de click
function addClickEffect(element) {
    element.style.transform = 'scale(0.95)';
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 150);
}

// Mobile menu toggle con animación mejorada
function toggleMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    hamburger.classList.toggle('active');
    
    // Crear menú móvil si no existe
    let mobileMenu = document.querySelector('.mobile-menu');
    if (!mobileMenu) {
        mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        mobileMenu.innerHTML = `
            <div class="mobile-menu-content">
                <nav class="mobile-nav">
                    <a href="#" class="mobile-nav-link">Inicio</a>
                    <a href="#" class="mobile-nav-link">Productos</a>
                    <a href="#" class="mobile-nav-link">Ofertas</a>
                    <a href="#" class="mobile-nav-link">Contacto</a>
                </nav>
            </div>
        `;
        document.body.appendChild(mobileMenu);
        
        // Agregar estilos CSS dinámicamente
        const style = document.createElement('style');
        style.textContent = `
            .mobile-menu {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100vh;
                background: rgba(0, 0, 0, 0.9);
                backdrop-filter: blur(10px);
                z-index: 999;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            
            .mobile-menu.active {
                opacity: 1;
                visibility: visible;
            }
            
            .mobile-menu-content {
                text-align: center;
            }
            
            .mobile-nav {
                display: flex;
                flex-direction: column;
                gap: 2rem;
            }
            
            .mobile-nav-link {
                color: white;
                text-decoration: none;
                font-size: 1.5rem;
                font-weight: bold;
                transition: all 0.3s ease;
                padding: 1rem 2rem;
                border-radius: 10px;
                background: rgba(255, 51, 51, 0.1);
            }
            
            .mobile-nav-link:hover {
                background: rgba(255, 51, 51, 0.3);
                transform: scale(1.1);
            }
        `;
        document.head.appendChild(style);
    }
    
    mobileMenu.classList.toggle('active');
    
    // Cerrar menú al hacer click en un enlace
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Search toggle con animación mejorada
function toggleSearch() {
    const searchBar = document.getElementById('searchBar');
    const searchInput = searchBar.querySelector('.search-input');
    
    searchBar.classList.toggle('active');
    
    if (searchBar.classList.contains('active')) {
        setTimeout(() => {
            searchInput.focus();
            searchInput.style.transform = 'scale(1.02)';
        }, 100);
    } else {
        searchInput.style.transform = 'scale(1)';
    }
}

// Perform search con efectos visuales
function performSearch(query) {
    if (query.trim() === '') return;

    // Nueva búsqueda global en categoryData
    const results = searchAllCatalog(query);

    // Mostrar resultados en el modal de categoría reutilizando su estructura
    showSearchResultsModal(query, results);

    // Indicador visual breve
    const indicator = document.createElement('div');
    indicator.style.cssText = `
        position: fixed;
        top: 50%;
        right: 20px;
        width: 4px;
        height: 100px;
        background: linear-gradient(to bottom, #ff3333, #ff6b6b);
        border-radius: 2px;
        z-index: 1000;
        animation: scrollIndicator 2s ease-in-out;
    `;
    document.body.appendChild(indicator);
    setTimeout(() => indicator.remove(), 2000);
}

// Busca en todas las fuentes del catálogo (brands principales + accesorios)
function searchAllCatalog(query) {
    const q = query.toLowerCase();
    const matches = [];

    // Marcas principales (apple, samsung, motorola) con data.products
    ['apple', 'samsung', 'motorola'].forEach(brandKey => {
        const brand = categoryData[brandKey];
        if (brand && Array.isArray(brand.products)) {
            brand.products.forEach(prod => {
                const hayCoincidencia =
                    (prod.title || '').toLowerCase().includes(q) ||
                    (prod.specs || '').toLowerCase().includes(q) ||
                    (prod.price || '').toLowerCase().includes(q);
                if (hayCoincidencia) {
                    matches.push({
                        img: prod.img,
                        title: prod.title,
                        specs: prod.specs,
                        price: prod.price,
                        source: brand.name,
                        kind: 'brand'
                    });
                }
            });
        }
    });

    // Accesorios: recorrer marcas y subcategorías
    const acc = categoryData.accesorios;
    if (acc && Array.isArray(acc.marcas)) {
        acc.marcas.forEach(marca => {
            if (Array.isArray(marca.subcategorias)) {
                marca.subcategorias.forEach(sub => {
                    if (Array.isArray(sub.productos)) {
                        sub.productos.forEach(prod => {
                            const hayCoincidencia =
                                (prod.title || '').toLowerCase().includes(q) ||
                                (prod.specs || '').toLowerCase().includes(q) ||
                                (prod.price || '').toLowerCase().includes(q) ||
                                (sub.nombre || '').toLowerCase().includes(q) ||
                                (marca.nombre || '').toLowerCase().includes(q);
                            if (hayCoincidencia) {
                                matches.push({
                                    img: prod.img,
                                    title: prod.title || `${sub.nombre} ${marca.nombre}`,
                                    specs: prod.specs || sub.nombre,
                                    price: prod.price || '',
                                    source: `Accesorios · ${marca.nombre} · ${sub.nombre}`,
                                    kind: 'accesorio',
                                    subcatName: sub.nombre
                                });
                            }
                        });
                    }
                });
            }
        });
    }

    return matches;
}

// Muestra resultados de búsqueda en el modal full-screen reutilizando el contenedor existente
function showSearchResultsModal(query, results) {
    const modal = document.getElementById('categoryFullModal');
    const modalContent = document.getElementById('categoryFullModalContent');
    const closeBtn = document.getElementById('categoryFullModalClose');

    let html = `<div class='category-full-modal-header'>
        <span class='category-full-modal-title'>Resultados de búsqueda</span>
    </div>`;

    if (results.length > 0) {
        html += `<div style="color:#666; margin: 0 0 0.75rem 0; text-align:center;">${results.length} resultado${results.length === 1 ? '' : 's'} para "${escapeHtml(query)}"</div>`;
        html += `<div class='category-full-modal-products'>`;
        results.forEach(prod => {
            const isAcc = prod.kind === 'accesorio';
            const iconPath = isAcc
                ? ((prod.subcatName || '').toLowerCase().includes('funda')
                    ? 'Imagenes/Logos/IconFundas.svg'
                    : 'Imagenes/Logos/IconAccesorios.svg')
                : '';
            const sourceLabel = isAcc
                ? `<span style='display:inline-flex; align-items:center; gap:6px;'>${iconPath ? `<img src='${iconPath}' alt='${prod.subcatName || "Accesorios"}' class='sr-subcat-icon' loading='lazy' decoding='async' fetchpriority='low'>` : ''}${prod.source || ''}</span>`
                : (prod.source || '');
            html += `<div class='category-full-modal-product-card'>
                <img src='${prod.img}' alt='${prod.title}' class='category-full-modal-product-img' loading='lazy' decoding='async' fetchpriority='low'>
                <div class='category-full-modal-product-title'>${prod.title || ''}</div>
                ${prod.specs ? `<div class='category-full-modal-product-specs'>${prod.specs}</div>` : ''}
                ${prod.price ? `<div class='category-full-modal-product-price'>${prod.price}</div>` : ''}
                <div style='font-size:0.8rem; color:#999; margin-top:6px;'>${sourceLabel}</div>
            </div>`;
        });
        html += `</div>`;
    } else {
        html += `<div style='text-align:center; color:#888; margin:2rem 0;'>Sin coincidencias para "${escapeHtml(query)}"</div>`;
    }

    modalContent.innerHTML = html;
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10);
    // Optimizar imágenes en resultados
    optimizeImages(modalContent);
    closeBtn.onclick = () => {
        modal.classList.remove('active');
        setTimeout(() => { modal.style.display = 'none'; }, 300);
    };
    document.onkeydown = (e) => {
        if (e.key === 'Escape') closeBtn.onclick();
    };
    modal.onclick = (e) => {
        if (e.target === modal) closeBtn.onclick();
    };
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Hero slider functionality mejorado
function startHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0) {
        return;
    }
    
    // Inicializar el primer slide
    updateSlider();
    
    // Iniciar el intervalo de cambio automático
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlider();
    }, 5000);
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

function updateSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    const heroDots = document.querySelector('.hero-dots');
    // Ocultar dots si hay solo uno
    if (heroDots) {
        if (dots.length <= 1) {
            heroDots.classList.add('single-dot');
        } else {
            heroDots.classList.remove('single-dot');
        }
    }
    slides.forEach((slide, index) => {
        slide.classList.remove('active', 'prev');
        if (index === currentSlide) {
            slide.classList.add('active');
        } else if (index === (currentSlide - 1 + slides.length) % slides.length) {
            slide.classList.add('prev');
        }
    });
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
    // Eliminar cualquier animación inline
    slides.forEach(slide => {
        slide.style.animation = '';
    });
}

// Load products con animación escalonada
function loadProducts() {
    products = productsData;
    displayProducts(products);
}

function displayProducts(productsToShow) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    productsToShow.forEach((product, index) => {
        const card = createProductCard(product);
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
        grid.appendChild(card);
    });
    
    // Activar animaciones después de un pequeño delay
    setTimeout(() => {
        const cards = grid.querySelectorAll('.product-card');
        cards.forEach(card => {
            card.classList.add('visible');
        });
    }, 100);
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            ${product.image}
            <div class="product-badge">${product.badge}</div>
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-specs">${product.specs}</p>
            <div class="product-price">
                <span class="price-current">$${product.price.toLocaleString()}</span>
                <span class="price-old">$${product.oldPrice.toLocaleString()}</span>
            </div>
            <div class="product-actions">
                <button class="btn-black" onclick="event.stopPropagation(); addToCart(${product.id})">Agregar al Carro</button>
                <button class="btn-black" onclick="event.stopPropagation(); comprarProducto(${product.id})">Comprar</button>
                <button class="btn-black" onclick="event.stopPropagation(); openProductModal(productsData.find(p => p.id === ${product.id}))">Ver más</button>
            </div>
        </div>
    `;
    
    // Click para abrir modal
    card.addEventListener('click', function(e) {
        if (!e.target.classList.contains('add-to-cart')) {
            openProductModal(product);
        }
    });
    
    return card;
}

// Filter products con animación
function filterProducts(category) {
    const filteredProducts = category === 'all' 
        ? productsData 
        : productsData.filter(product => product.category === category);
    
    // Efecto de transición
    const grid = document.getElementById('productsGrid');
    grid.style.opacity = '0';
    grid.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        displayProducts(filteredProducts);
        grid.style.opacity = '1';
        grid.style.transform = 'translateY(0)';
    }, 300);
}

// Add to cart con animación mejorada
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    showAddToCartAnimation();
    
    // Efecto de vibración en el carrito
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        cartIcon.style.animation = '';
    }, 500);
}

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
        cartCount.textContent = totalItems;
        
    // Efecto de actualización
    cartCount.style.animation = 'countBounce 0.6s ease-out';
        setTimeout(() => {
        cartCount.style.animation = '';
    }, 600);
}

function showAddToCartAnimation() {
    const notification = document.createElement('div');
    notification.className = 'add-to-cart-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span>✅ Producto agregado al carrito</span>
        </div>
    `;
    
    // Estilos CSS dinámicos
    const style = document.createElement('style');
    style.textContent = `
        .add-to-cart-notification {
        position: fixed;
        top: 20px;
        right: 20px;
            background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideInRight 0.5s ease-out, slideOutRight 0.5s ease-in 2.5s forwards;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes scrollIndicator {
            0% { height: 0; opacity: 0; }
            50% { height: 100px; opacity: 1; }
            100% { height: 0; opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Modal mejorado
function openProductModal(product) {
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="modal-product">
            <div class="modal-product-image">
                <div class="product-image-large">${product.image}</div>
            </div>
            <div class="modal-product-info">
                <h2>${product.name}</h2>
                <p class="modal-description">${product.description}</p>
                <div class="modal-specs">
                    <h3>Especificaciones:</h3>
                    <p>${product.specs}</p>
                </div>
                <div class="modal-price">
                    <span class="price-current">$${product.price.toLocaleString()}</span>
                    <span class="price-old">$${product.oldPrice.toLocaleString()}</span>
                </div>
                <button class="modal-add-to-cart" onclick="addToCart(${product.id}); closeModal();">
                    Agregar al Carrito
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Efecto de entrada
    modal.style.animation = 'fadeIn 0.3s ease';
}

function closeModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Countdown timer mejorado
function startCountdown() {
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    let hours = 24;
    let minutes = 0;
    let seconds = 0;
    
    const timer = setInterval(() => {
        if (seconds > 0) {
            seconds--;
        } else {
            if (minutes > 0) {
                minutes--;
                seconds = 59;
            } else {
                if (hours > 0) {
                    hours--;
                    minutes = 59;
                    seconds = 59;
                } else {
                    clearInterval(timer);
                    // Reiniciar cuando llegue a 0
                    hours = 24;
                    minutes = 0;
                    seconds = 0;
                }
            }
        }
        
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
        
        // Efecto de parpadeo cuando queden menos de 5 minutos
        if (hours === 0 && minutes < 5) {
            const timerBoxes = document.querySelectorAll('.timer-box');
            timerBoxes.forEach(box => {
                box.style.animation = 'timerPulse 1s ease-in-out infinite';
            });
        }
    }, 1000);
}

// Animaciones al hacer scroll
function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Efecto adicional para elementos específicos
                if (entry.target.classList.contains('category-card')) {
                    entry.target.style.animationDelay = `${Math.random() * 0.5}s`;
                }
            }
        });
    }, observerOptions);
    
    // Observar elementos con animaciones
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
    animatedElements.forEach(el => observer.observe(el));
}

// Nueva función para simular compra directa
function comprarProducto(productId) {
    addToCart(productId);
    window.location.href = '#'; // Aquí puedes redirigir a la página de checkout si existe
}

function optimizeImages(root = document) {
    try {
        const images = root.querySelectorAll('img');
        images.forEach(img => {
            const isCriticalLogo = img.closest('.header .logo');
            const isHeroPrimary = img.classList && img.classList.contains('hero-product-img') && img.closest('.hero-slide')?.classList.contains('active');
            if (isCriticalLogo || isHeroPrimary) {
                img.loading = 'eager';
                img.decoding = 'auto';
                return;
            }
            if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
            if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
            // Minor perf: hint lower priority for non-critical
            if (!img.hasAttribute('fetchpriority')) img.setAttribute('fetchpriority', 'low');
        });
    } catch (_) {}
}

function setupAnimatedBackground() {
    const bg = document.querySelector('.bg-geom');
    if (!bg) return;
    // Limpia si ya hay
    bg.innerHTML = '';
    // Puntos y líneas (coordenadas relativas)
    const dots = [
        {x: '10%', y: '15%', color: 'red'},
        {x: '80%', y: '20%', color: 'black'},
        {x: '25%', y: '70%', color: 'black'},
        {x: '60%', y: '80%', color: 'red'},
        {x: '50%', y: '40%', color: 'red'},
        {x: '90%', y: '60%', color: 'black'},
    ];
    const lines = [
        {x: '20%', y: '30%', color: 'red', rot: 10},
        {x: '70%', y: '10%', color: 'black', rot: -15},
        {x: '40%', y: '60%', color: 'black', rot: 30},
        {x: '60%', y: '75%', color: 'red', rot: -20},
    ];
    dots.forEach((d, i) => {
        const el = document.createElement('div');
        el.className = 'geom-dot' + (d.color === 'black' ? ' black' : '');
        el.style.left = d.x;
        el.style.top = d.y;
        el.dataset.baseX = d.x;
        el.dataset.baseY = d.y;
        bg.appendChild(el);
    });
    lines.forEach((l, i) => {
        const el = document.createElement('div');
        el.className = 'geom-line' + (l.color === 'black' ? ' black' : '');
        el.style.left = l.x;
        el.style.top = l.y;
        el.style.transform = `rotate(${l.rot}deg)`;
        el.dataset.baseX = l.x;
        el.dataset.baseY = l.y;
        el.dataset.baseRot = l.rot;
        bg.appendChild(el);
    });
    window.addEventListener('scroll', () => animateGeomBg());
    animateGeomBg();
}

function animateGeomBg() {
    const sy = window.scrollY || 0;
    const bg = document.querySelector('.bg-geom');
    if (!bg) return;
    const dots = bg.querySelectorAll('.geom-dot');
    const lines = bg.querySelectorAll('.geom-line');
    dots.forEach((el, i) => {
        // Movimiento suave, alternando dirección
        const baseY = parseFloat(el.dataset.baseY);
        const offset = Math.sin((sy/100) + i) * 12;
        el.style.top = `calc(${el.dataset.baseY} + ${offset}px)`;
    });
    lines.forEach((el, i) => {
        const baseY = parseFloat(el.dataset.baseY);
        const baseRot = parseFloat(el.dataset.baseRot);
        const offset = Math.cos((sy/120) + i) * 18;
        el.style.top = `calc(${el.dataset.baseY} + ${offset}px)`;
        el.style.transform = `rotate(${baseRot + Math.sin((sy/90) + i)*6}deg)`;
    });
}

function setupHeroImageAnimation() {
    const heroImgs = document.querySelectorAll('.hero-product-img');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.2 });
        heroImgs.forEach(img => observer.observe(img));
    } else {
        // Fallback para navegadores antiguos
        heroImgs.forEach(img => img.classList.add('visible'));
    }
}

console.log('🎮 TecnoRojo cargado completamente - ¡Disfruta navegando!');

// Funciones del Carrito
function openCart() {
    const cartModal = document.getElementById('cartModal');
    cartModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    displayCartItems();
}

function closeCart() {
    const cartModal = document.getElementById('cartModal');
    cartModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function displayCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h3>🛒 Tu carrito está vacío</h3>
                <p>¡Agrega algunos productos para comenzar!</p>
                <button class="hero-btn" onclick="closeCart()">Seguir Comprando</button>
            </div>
        `;
        cartTotalElement.textContent = '$0';
        return;
    }
    
    let cartHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-image">
                    ${item.image}
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-specs">${item.specs}</div>
                    <div class="cart-item-price">$${item.price.toLocaleString()}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">Eliminar</button>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = cartHTML;
    cartTotalElement.textContent = `$${total.toLocaleString()}`;
    
    // Guardar en localStorage
    saveCartToStorage();
}

function updateQuantity(index, change) {
    if (cart[index]) {
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        
        updateCartUI();
        displayCartItems();
    }
}

function removeFromCart(index) {
    if (cart[index]) {
        cart.splice(index, 1);
        updateCartUI();
        displayCartItems();
        
        // Efecto de notificación
        showRemoveFromCartAnimation();
    }
}

function clearCart() {
    cart = [];
    updateCartUI();
    displayCartItems();
    showClearCartAnimation();
}

function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Simular proceso de checkout
    const checkoutModal = document.createElement('div');
    checkoutModal.className = 'modal';
    checkoutModal.style.display = 'block';
    checkoutModal.innerHTML = `
        <div class="modal-content">
            <div class="modal-body">
                <h2>🛒 Finalizar Compra</h2>
                <p>Total a pagar: <strong>$${total.toLocaleString()}</strong></p>
                <p>¡Gracias por tu compra! Te contactaremos pronto.</p>
                <button class="hero-btn" onclick="completeCheckout()">Confirmar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(checkoutModal);
}

function completeCheckout() {
    // Limpiar carrito después del checkout
    cart = [];
    updateCartUI();
    
    // Cerrar modales
    closeCart();
    const checkoutModal = document.querySelector('.modal:last-child');
    if (checkoutModal) {
        checkoutModal.remove();
    }
    
    // Mostrar confirmación
    showCheckoutSuccessAnimation();
}

function showRemoveFromCartAnimation() {
    const notification = document.createElement('div');
    notification.className = 'add-to-cart-notification';
    notification.style.background = 'linear-gradient(135deg, #ff4757, #ff3742)';
    notification.innerHTML = `
        <div class="notification-content">
            <span>🗑️ Producto eliminado del carrito</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

function showClearCartAnimation() {
    const notification = document.createElement('div');
    notification.className = 'add-to-cart-notification';
    notification.style.background = 'linear-gradient(135deg, #ffa502, #ff9500)';
    notification.innerHTML = `
        <div class="notification-content">
            <span>🧹 Carrito vaciado</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

function showCheckoutSuccessAnimation() {
    const notification = document.createElement('div');
    notification.className = 'add-to-cart-notification';
    notification.style.background = 'linear-gradient(135deg, #2ed573, #1e90ff)';
    notification.innerHTML = `
        <div class="notification-content">
            <span>✅ ¡Compra realizada con éxito!</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Persistencia del carrito en localStorage
function saveCartToStorage() {
    localStorage.setItem('tecnorojoCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('tecnorojoCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    } else {
        cart = [];
        updateCartUI();
    }
}

// Agregar event listeners para el carrito
function setupCartEventListeners() {
    const cartToggle = document.getElementById('cartToggle');
    const closeCartBtn = document.getElementById('closeCart');
    const cartModal = document.getElementById('cartModal');
    
    cartToggle?.addEventListener('click', openCart);
    closeCartBtn?.addEventListener('click', closeCart);
    
    // Cerrar carrito al hacer clic fuera
    cartModal?.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            closeCart();
        }
    });
}

function setupCategoryGridSwitcher() {
    const appleBox = document.querySelector('.category-box[data-category="apple"]');
    const samsungBox = document.querySelector('.category-box[data-category="samsung"]');
    const motorolaBox = document.querySelector('.category-box[data-category="motorola"]');
    const servicioBox = document.querySelector('.category-box[data-category="servicio"]');
    const accesoriosBox = document.querySelector('.category-box[data-category="accesorios"]');
    const appleGrid = document.getElementById('appleProductsGrid');
    const samsungGrid = document.getElementById('samsungProductsGrid');
    const motorolaGrid = document.getElementById('motorolaProductsGrid');
    const accesoriosGrid = document.getElementById('accesoriosProductsGrid');
    const productsGrid = document.getElementById('productsGrid');
    const appleInfoBox = document.getElementById('appleInfoBox');
    const appleModalOverlay = document.getElementById('appleModalOverlay');
    const appleModalBack = document.getElementById('appleModalBack');
    const samsungModalOverlay = document.getElementById('samsungModalOverlay');
    const samsungModalBack = document.getElementById('samsungModalBack');
    const motorolaModalOverlay = document.getElementById('motorolaModalOverlay');
    const motorolaModalBack = document.getElementById('motorolaModalBack');
    const accesoriosModalOverlay = document.getElementById('accesoriosModalOverlay');
    const accesoriosModalBack = document.getElementById('accesoriosModalBack');

    function isMobile() {
        return window.innerWidth <= 600;
    }

    function hideAllBrandGrids() {
        if (appleGrid) appleGrid.style.display = 'none';
        if (samsungGrid) samsungGrid.style.display = 'none';
        if (motorolaGrid) motorolaGrid.style.display = 'none';
        if (accesoriosGrid) accesoriosGrid.style.display = 'none';
        if (productsGrid) productsGrid.style.display = 'none';
        if (appleInfoBox) appleInfoBox.style.display = 'none';
    }

    if (appleBox && appleGrid && productsGrid) {
        appleBox.addEventListener('click', function(e) {
            hideAllBrandGrids();
            if (isMobile() && appleModalOverlay) {
                appleModalOverlay.classList.add('active');
                appleModalOverlay.style.display = 'flex';
                if (samsungModalOverlay) samsungModalOverlay.style.display = 'none';
                if (motorolaModalOverlay) motorolaModalOverlay.style.display = 'none';
                if (accesoriosModalOverlay) accesoriosModalOverlay.style.display = 'none';
                document.body.style.overflow = 'hidden';
            } else {
                if (appleInfoBox) appleInfoBox.style.display = 'block';
                appleGrid.style.display = 'grid';
            }
        });
    }
    if (samsungBox && samsungGrid) {
        samsungBox.addEventListener('click', function(e) {
            hideAllBrandGrids();
            if (isMobile() && samsungModalOverlay) {
                samsungModalOverlay.classList.add('active');
                samsungModalOverlay.style.display = 'flex';
                if (appleModalOverlay) appleModalOverlay.style.display = 'none';
                if (motorolaModalOverlay) motorolaModalOverlay.style.display = 'none';
                if (accesoriosModalOverlay) accesoriosModalOverlay.style.display = 'none';
                document.body.style.overflow = 'hidden';
            } else {
                samsungGrid.style.display = 'grid';
            }
        });
    }
    if (motorolaBox && motorolaGrid) {
        motorolaBox.addEventListener('click', function(e) {
            hideAllBrandGrids();
            if (isMobile() && motorolaModalOverlay) {
                motorolaModalOverlay.classList.add('active');
                motorolaModalOverlay.style.display = 'flex';
                if (appleModalOverlay) appleModalOverlay.style.display = 'none';
                if (samsungModalOverlay) samsungModalOverlay.style.display = 'none';
                if (accesoriosModalOverlay) accesoriosModalOverlay.style.display = 'none';
                document.body.style.overflow = 'hidden';
            } else {
                motorolaGrid.style.display = 'grid';
            }
        });
    }
    if (accesoriosBox && accesoriosGrid) {
        accesoriosBox.addEventListener('click', function(e) {
            hideAllBrandGrids();
            if (isMobile() && accesoriosModalOverlay) {
                accesoriosModalOverlay.classList.add('active');
                accesoriosModalOverlay.style.display = 'flex';
                if (appleModalOverlay) appleModalOverlay.style.display = 'none';
                if (samsungModalOverlay) samsungModalOverlay.style.display = 'none';
                if (motorolaModalOverlay) motorolaModalOverlay.style.display = 'none';
                document.body.style.overflow = 'hidden';
            } else {
                accesoriosGrid.style.display = 'grid';
            }
        });
    }
    if (appleModalBack && appleModalOverlay) {
        appleModalBack.addEventListener('click', function() {
            appleModalOverlay.classList.remove('active');
            appleModalOverlay.style.display = 'none';
            document.body.style.overflow = '';
        });
    }
    if (samsungModalBack && samsungModalOverlay) {
        samsungModalBack.addEventListener('click', function() {
            samsungModalOverlay.classList.remove('active');
            samsungModalOverlay.style.display = 'none';
            document.body.style.overflow = '';
        });
    }
    if (motorolaModalBack && motorolaModalOverlay) {
        motorolaModalBack.addEventListener('click', function() {
            motorolaModalOverlay.classList.remove('active');
            motorolaModalOverlay.style.display = 'none';
            document.body.style.overflow = '';
        });
    }
    if (accesoriosModalBack && accesoriosModalOverlay) {
        accesoriosModalBack.addEventListener('click', function() {
            accesoriosModalOverlay.classList.remove('active');
            accesoriosModalOverlay.style.display = 'none';
            document.body.style.overflow = '';
        });
    }
    [servicioBox].forEach(box => {
        if (box) {
            box.addEventListener('click', function(e) {
                hideAllBrandGrids();
                if (isMobile()) {
                    if (appleModalOverlay) appleModalOverlay.style.display = 'none';
                    if (samsungModalOverlay) samsungModalOverlay.style.display = 'none';
                    if (motorolaModalOverlay) motorolaModalOverlay.style.display = 'none';
                    if (accesoriosModalOverlay) accesoriosModalOverlay.style.display = 'none';
                    document.body.style.overflow = '';
                } else {
                    productsGrid.style.display = 'grid';
                }
            });
        }
    });
    const allCategoryBoxes = document.querySelectorAll('.category-box');
    allCategoryBoxes.forEach(box => {
        box.addEventListener('click', function(e) {
            if (!['apple', 'samsung', 'motorola', 'servicio', 'accesorios'].includes(this.dataset.category)) {
                hideAllBrandGrids();
                if (isMobile()) {
                    if (appleModalOverlay) appleModalOverlay.style.display = 'none';
                    if (samsungModalOverlay) samsungModalOverlay.style.display = 'none';
                    if (motorolaModalOverlay) motorolaModalOverlay.style.display = 'none';
                    if (accesoriosModalOverlay) accesoriosModalOverlay.style.display = 'none';
                    document.body.style.overflow = '';
                }
            }
        });
    });
}

// Mostrar modal al hacer click en categoría del dropdown
function setupDropdownMenu() {
    const dropdownToggle = document.getElementById('dropdownToggle');
    const dropdownMenu = document.getElementById('dropdownMenu');
    const dropdownCategories = document.querySelectorAll('.dropdown-category');
    
    // Toggle del menú desplegable
    dropdownToggle?.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleDropdown();
    });
    
    // Cerrar dropdown al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!dropdownToggle?.contains(e.target) && !dropdownMenu?.contains(e.target)) {
            closeDropdown();
        }
    });
    
    // Funcionalidad de las categorías del dropdown
    dropdownCategories.forEach(category => {
        category.addEventListener('click', function(e) {
            e.stopPropagation();
            const categoryType = this.dataset.category;
            showCategoryFullModal(categoryType);
            closeDropdown();
        });
    });
}

function showCategoryFullModal(categoryType, marcaIndex = null, subcatIndex = null) {
    const modal = document.getElementById('categoryFullModal');
    const modalContent = document.getElementById('categoryFullModalContent');
    const closeBtn = document.getElementById('categoryFullModalClose');
    const data = categoryData[categoryType];
    if (!data) return;
    let html = `<div class='category-full-modal-header'>
        <img src='${data.logo}' alt='${data.name}' class='category-full-modal-logo'>
        <span class='category-full-modal-title'>${data.name}</span>
    </div>`;
    if (categoryType === 'accesorios') {
        // Paso 1: Selección de marca
        if (marcaIndex === null) {
            html += `<div class='accesorios-modal-marcas'>`;
            data.marcas.forEach((marca, idx) => {
                html += `<button class='accesorios-marca-btn' onclick='showCategoryFullModal("accesorios",${idx})'>
                    <img src='${marca.logo}' alt='${marca.nombre}' class='accesorios-marca-logo' loading='lazy' decoding='async' fetchpriority='low'>
                    <span class='accesorios-marca-nombre'>${marca.nombre}</span>
                </button>`;
            });
            html += `</div>`;
        } else if (subcatIndex === null) {
            const marca = data.marcas[marcaIndex];
            html += `<button class='accesorios-volver-btn' onclick='showCategoryFullModal("accesorios")' title='Volver'>&#8592;</button>`;
            html += `<div class='accesorios-modal-subcats'>`;
            marca.subcategorias.forEach((subcat, idx) => {
                const iconPath = subcat.nombre.toLowerCase().includes('funda')
                    ? 'Imagenes/Logos/IconFundas.svg'
                    : 'Imagenes/Logos/IconAccesorios.svg';
                html += `<button class='accesorios-subcat-btn' onclick='showCategoryFullModal("accesorios",${marcaIndex},${idx})'>
                    <img src='${iconPath}' alt='${subcat.nombre}' class='accesorios-subcat-icon' loading='lazy' decoding='async' fetchpriority='low'>
                    ${subcat.nombre}
                </button>`;
            });
            html += `</div>`;
        } else {
            const marca = data.marcas[marcaIndex];
            const subcat = marca.subcategorias[subcatIndex];
            html += `<button class='accesorios-volver-btn' onclick='showCategoryFullModal("accesorios",${marcaIndex})' title='Volver'>&#8592;</button>`;
            html += `<div class='accesorios-modal-productos'>`;
            subcat.productos.forEach(prod => {
                html += `<div class='accesorios-product-card'>
                    <img src='${prod.img}' alt='${prod.title}' class='accesorios-product-img' loading='lazy' decoding='async' fetchpriority='low'>
                    <div class='accesorios-product-title'>${prod.title}</div>
                    <div class='accesorios-product-price'>${prod.price}</div>
                    <button class='accesorios-product-btn'>Comprar</button>
                </div>`;
            });
            html += `</div>`;
        }
    } else {
        if (data.info) html += data.info;
        if (data.products && data.products.length > 0) {
            html += `<div class='category-full-modal-products'>`;
            data.products.forEach(prod => {
                html += `<div class='category-full-modal-product-card'>
                    <img src='${prod.img}' alt='${prod.title}' class='category-full-modal-product-img' loading='lazy' decoding='async' fetchpriority='low'>
                    <div class='category-full-modal-product-title'>${prod.title}</div>
                    <div class='category-full-modal-product-specs'>${prod.specs}</div>
                    <div class='category-full-modal-product-price'>${prod.price}</div>
                    <button class='category-full-modal-product-btn'>Comprar</button>
                </div>`;
            });
            html += `</div>`;
        }
    }
    modalContent.innerHTML = html;
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10);
    // Optimizar imágenes dentro del modal
    optimizeImages(modalContent);
    closeBtn.onclick = () => {
        modal.classList.remove('active');
        setTimeout(() => { modal.style.display = 'none'; }, 300);
    };
    document.onkeydown = (e) => {
        if (e.key === 'Escape') closeBtn.onclick();
    };
    modal.onclick = (e) => {
        if (e.target === modal) closeBtn.onclick();
    };
}