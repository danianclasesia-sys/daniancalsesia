// Datos de vehículos optimizados con imágenes reales
const vehicles = [
    {
        id: 1,
        name: "Toyota Supra MK4",
        brand: "Toyota",
        year: 1998,
        price: 45000,
        transmission: "Manual",
        fuel: "Gasolina",
        mileage: "85,000 km",
        color: "Blanco",
        description: "El legendario Toyota Supra MK4, uno de los autos más icónicos para tuning. Con su motor 2JZ-GTE, este vehículo es la base perfecta para crear una máquina de alto rendimiento. Su diseño aerodinámico y su chasis robusto lo convierten en el candidato ideal para modificaciones extremas.",
        features: [
            "Motor 2JZ-GTE 3.0L Twin Turbo",
            "Transmisión manual de 6 velocidades",
            "Suspensión deportiva ajustable",
            "Frenos de alto rendimiento",
            "Interior deportivo con asientos Recaro",
            "Sistema de escape deportivo",
            "Ruedas de aleación de 18 pulgadas",
            "Sistema de audio premium"
        ],
        specs: {
            engine: "2JZ-GTE 3.0L Twin Turbo",
            power: "280 HP (stock) - 500+ HP (tuneado)",
            torque: "320 lb-ft (stock) - 450+ lb-ft (tuneado)",
            acceleration: "0-100 km/h: 4.6s (stock) - 3.2s (tuneado)",
            topSpeed: "250 km/h (stock) - 300+ km/h (tuneado)",
            weight: "1,570 kg",
            length: "4,520 mm",
            width: "1,810 mm",
            height: "1,285 mm"
        },
        modifications: [
            "Turbocharger de mayor tamaño",
            "Intercooler de alto rendimiento",
            "Sistema de escape completo",
            "Suspensión coilover ajustable",
            "Frenos Brembo de 6 pistones",
            "Ruedas de aleación forjadas",
            "Kit de carrocería aerodinámica",
            "Sistema de gestión del motor"
        ],
        images: [
            "toyota supra 1.webp",
            "toyota supra 2.webp"
        ],
        category: "toyota",
        thumbnail: "toyota supra 1.webp"
    },
    {
        id: 2,
        name: "Nissan Skyline GT-R R34",
        brand: "Nissan",
        year: 1999,
        price: 55000,
        transmission: "Manual",
        fuel: "Gasolina",
        mileage: "72,000 km",
        color: "Azul",
        description: "El Nissan Skyline GT-R R34, conocido como 'Godzilla', es una leyenda del automovilismo. Con su sistema AWD ATTESA E-TS y su motor RB26DETT, este vehículo ofrece un rendimiento excepcional tanto en pista como en carretera. Su tecnología avanzada y su chasis deportivo lo convierten en una máquina de alto rendimiento.",
        features: [
            "Motor RB26DETT 2.6L Twin Turbo",
            "Sistema AWD ATTESA E-TS",
            "Transmisión manual de 6 velocidades",
            "Suspensión multi-link",
            "Frenos Brembo de alto rendimiento",
            "Sistema de escape dual",
            "Ruedas de aleación de 18 pulgadas",
            "Interior deportivo con asientos Recaro"
        ],
        specs: {
            engine: "RB26DETT 2.6L Twin Turbo",
            power: "280 HP (stock) - 600+ HP (tuneado)",
            torque: "289 lb-ft (stock) - 500+ lb-ft (tuneado)",
            acceleration: "0-100 km/h: 4.9s (stock) - 3.1s (tuneado)",
            topSpeed: "250 km/h (stock) - 320+ km/h (tuneado)",
            weight: "1,560 kg",
            length: "4,600 mm",
            width: "1,785 mm",
            height: "1,360 mm"
        },
        modifications: [
            "Turbocharger de mayor tamaño",
            "Intercooler de alto rendimiento",
            "Sistema de escape completo",
            "Suspensión coilover ajustable",
            "Frenos Brembo de 6 pistones",
            "Ruedas de aleación forjadas",
            "Kit de carrocería aerodinámica",
            "Sistema de gestión del motor"
        ],
        images: [
            "nissan 1.jpg",
            "nissan2.jpg"
        ],
        category: "nissan",
        thumbnail: "nissan 1.jpg"
    },
    {
        id: 3,
        name: "Mazda RX-7 FD3S",
        brand: "Mazda",
        year: 1995,
        price: 35000,
        transmission: "Manual",
        fuel: "Gasolina",
        mileage: "95,000 km",
        color: "Rojo",
        description: "El Mazda RX-7 FD3S es único por su motor rotativo 13B-REW. Este vehículo ligero y aerodinámico ofrece una experiencia de conducción excepcional. Su diseño distintivo y su motor de alto rendimiento lo convierten en una opción ideal para entusiastas que buscan algo diferente.",
        features: [
            "Motor 13B-REW 1.3L Twin Rotary",
            "Transmisión manual de 5 velocidades",
            "Suspensión independiente",
            "Frenos de disco ventilados",
            "Interior deportivo",
            "Sistema de escape deportivo",
            "Ruedas de aleación de 16 pulgadas",
            "Carrocería aerodinámica"
        ],
        specs: {
            engine: "13B-REW 1.3L Twin Rotary",
            power: "255 HP (stock) - 400+ HP (tuneado)",
            torque: "217 lb-ft (stock) - 350+ lb-ft (tuneado)",
            acceleration: "0-100 km/h: 5.3s (stock) - 3.8s (tuneado)",
            topSpeed: "250 km/h (stock) - 280+ km/h (tuneado)",
            weight: "1,270 kg",
            length: "4,285 mm",
            width: "1,760 mm",
            height: "1,230 mm"
        },
        modifications: [
            "Turbocharger de mayor tamaño",
            "Intercooler de alto rendimiento",
            "Sistema de escape completo",
            "Suspensión coilover ajustable",
            "Frenos de alto rendimiento",
            "Ruedas de aleación forjadas",
            "Kit de carrocería aerodinámica",
            "Sistema de gestión del motor"
        ],
        images: [
            "masda 1.jpg",
            "masda 2.webp"
        ],
        category: "mazda",
        thumbnail: "masda 1.jpg"
    },
    {
        id: 4,
        name: "Subaru Impreza WRX STI",
        brand: "Subaru",
        year: 2004,
        price: 40000,
        transmission: "Manual",
        fuel: "Gasolina",
        mileage: "88,000 km",
        color: "Azul",
        description: "El Subaru Impreza WRX STI es un vehículo de rally legendario. Con su sistema AWD simétrico y su motor turbo, ofrece un rendimiento excepcional en cualquier condición. Su versatilidad y su chasis robusto lo convierten en una opción ideal para entusiastas del rally.",
        features: [
            "Motor EJ257 2.5L Turbo",
            "Sistema AWD simétrico",
            "Transmisión manual de 6 velocidades",
            "Suspensión deportiva",
            "Frenos Brembo de alto rendimiento",
            "Sistema de escape deportivo",
            "Ruedas de aleación de 17 pulgadas",
            "Interior deportivo con asientos Recaro"
        ],
        specs: {
            engine: "EJ257 2.5L Turbo",
            power: "300 HP (stock) - 450+ HP (tuneado)",
            torque: "300 lb-ft (stock) - 450+ lb-ft (tuneado)",
            acceleration: "0-100 km/h: 5.2s (stock) - 3.5s (tuneado)",
            topSpeed: "250 km/h (stock) - 290+ km/h (tuneado)",
            weight: "1,480 kg",
            length: "4,415 mm",
            width: "1,740 mm",
            height: "1,440 mm"
        },
        modifications: [
            "Turbocharger de mayor tamaño",
            "Intercooler de alto rendimiento",
            "Sistema de escape completo",
            "Suspensión coilover ajustable",
            "Frenos Brembo de 6 pistones",
            "Ruedas de aleación forjadas",
            "Kit de carrocería aerodinámica",
            "Sistema de gestión del motor"
        ],
        images: [
            "subaru.webp",
            "subaru.jpg"
        ],
        category: "subaru",
        thumbnail: "subaru.webp"
    },
    {
        id: 5,
        name: "Mitsubishi Lancer Evolution IX",
        brand: "Mitsubishi",
        year: 2005,
        price: 38000,
        transmission: "Manual",
        fuel: "Gasolina",
        mileage: "92,000 km",
        color: "Blanco",
        description: "El Mitsubishi Lancer Evolution IX es un vehículo de rally probado. Con su sistema AWD y su motor turbo, ofrece un rendimiento excepcional en pista. Su chasis deportivo y su tecnología avanzada lo convierten en una máquina de alto rendimiento.",
        features: [
            "Motor 4G63 2.0L Turbo",
            "Sistema AWD",
            "Transmisión manual de 5 velocidades",
            "Suspensión deportiva",
            "Frenos Brembo de alto rendimiento",
            "Sistema de escape deportivo",
            "Ruedas de aleación de 17 pulgadas",
            "Interior deportivo con asientos Recaro"
        ],
        specs: {
            engine: "4G63 2.0L Turbo",
            power: "286 HP (stock) - 400+ HP (tuneado)",
            torque: "295 lb-ft (stock) - 400+ lb-ft (tuneado)",
            acceleration: "0-100 km/h: 5.1s (stock) - 3.6s (tuneado)",
            topSpeed: "250 km/h (stock) - 285+ km/h (tuneado)",
            weight: "1,490 kg",
            length: "4,490 mm",
            width: "1,770 mm",
            height: "1,450 mm"
        },
        modifications: [
            "Turbocharger de mayor tamaño",
            "Intercooler de alto rendimiento",
            "Sistema de escape completo",
            "Suspensión coilover ajustable",
            "Frenos Brembo de 6 pistones",
            "Ruedas de aleación forjadas",
            "Kit de carrocería aerodinámica",
            "Sistema de gestión del motor"
        ],
        images: [
            "mitsubichi.webp",
            "mitsubichi.jpg"
        ],
        category: "mitsubishi",
        thumbnail: "mitsubichi.webp"
    },
    {
        id: 6,
        name: "Honda Civic Type R",
        brand: "Honda",
        year: 2017,
        price: 42000,
        transmission: "Manual",
        fuel: "Gasolina",
        mileage: "45,000 km",
        color: "Rojo",
        description: "El Honda Civic Type R es la versión más potente del Civic. Con su motor turbo VTEC y su chasis deportivo, ofrece un rendimiento excepcional. Su tecnología avanzada y su diseño agresivo lo convierten en una opción moderna para entusiastas.",
        features: [
            "Motor K20C1 2.0L Turbo VTEC",
            "Transmisión manual de 6 velocidades",
            "Suspensión deportiva",
            "Frenos Brembo de alto rendimiento",
            "Sistema de escape deportivo",
            "Ruedas de aleación de 20 pulgadas",
            "Interior deportivo con asientos Recaro",
            "Carrocería aerodinámica"
        ],
        specs: {
            engine: "K20C1 2.0L Turbo VTEC",
            power: "306 HP (stock) - 250+ HP (tuneado)",
            torque: "295 lb-ft (stock) - 350+ lb-ft (tuneado)",
            acceleration: "0-100 km/h: 5.7s (stock) - 4.2s (tuneado)",
            topSpeed: "270 km/h (stock) - 300+ km/h (tuneado)",
            weight: "1,380 kg",
            length: "4,590 mm",
            width: "1,880 mm",
            height: "1,430 mm"
        },
        modifications: [
            "Turbocharger de mayor tamaño",
            "Intercooler de alto rendimiento",
            "Sistema de escape completo",
            "Suspensión coilover ajustable",
            "Frenos Brembo de 6 pistones",
            "Ruedas de aleación forjadas",
            "Kit de carrocería aerodinámica",
            "Sistema de gestión del motor"
        ],
        images: [
            "nissan 1.jpg", // Placeholder - usar imagen real cuando esté disponible
            "nissan2.jpg"
        ],
        category: "honda",
        thumbnail: "nissan 1.jpg"
    }
];

// Variables globales
let currentFilter = 'todos';
let filteredVehicles = [...vehicles];

// DOM Elements
let navToggle, navMenu, filterButtons, vehiclesGrid, contactForm;

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Función de inicialización optimizada
function initializeApp() {
    try {
        // Configurar elementos del DOM
        setupDOMElements();
        
        // Configurar filtros
        setupFilters();
        
        // Renderizar vehículos iniciales
        renderVehicles(vehicles);
        
        // Configurar lazy loading
        setupLazyLoading();
        
        // Precargar imágenes críticas
        preloadCriticalImages();
        
        // Configurar navegación móvil
        setupMobileNavigation();
        
        // Configurar scroll suave
        setupSmoothScrolling();
        
        // Configurar formularios
        setupForms();
        
        console.log('Aplicación inicializada correctamente');
    } catch (error) {
        console.error('Error al inicializar la aplicación:', error);
        showErrorMessage('Error al cargar la aplicación. Por favor, recarga la página.');
    }
}

// Función para mostrar mensajes de error
function showErrorMessage(message) {
    const notification = document.createElement('div');
    notification.className = 'notification error';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Función para configurar elementos del DOM
function setupDOMElements() {
    vehiclesGrid = document.getElementById('vehiclesGrid');
    filterButtons = document.querySelectorAll('.filter-btn');
    navToggle = document.querySelector('.nav-toggle');
    navMenu = document.querySelector('.nav-menu');
    
    if (!vehiclesGrid) {
        console.error('No se encontró el contenedor de vehículos');
        throw new Error('Elemento del DOM no encontrado');
    }
}

// Función para configurar formularios
function setupForms() {
    contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
}

// Función para manejar el formulario de contacto
function handleContactForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const contactData = {
        name: formData.get('nombre'),
        email: formData.get('email'),
        phone: formData.get('telefono'),
        message: formData.get('mensaje')
    };
    
    // Validar datos
    if (validateForm(contactData)) {
        // Simular envío
        showNotification('Mensaje enviado correctamente', 'success');
        event.target.reset();
    } else {
        showNotification('Por favor, completa todos los campos requeridos', 'error');
    }
}

// Función para mostrar modal de contacto
function showContactModal(vehicle) {
    // Aquí se implementaría la lógica para mostrar el modal de contacto
    // Por ahora, redirigimos a la página de contacto
    window.location.href = `#contacto`;
}

// Navegación móvil
function setupMobileNavigation() {
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animación del menú hamburguesa
            const spans = navToggle.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
        });
    }

    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
}

// Filtros de vehículos
function setupFilters() {
    filterButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            const filter = this.dataset.filter;
            filterVehicles(filter, event);
        });
    });
}

// Función optimizada para filtrar vehículos
function filterVehicles(filter, event) {
    // Actualizar botones activos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filtrar vehículos
    let filteredVehicles;
    if (filter === 'todos') {
        filteredVehicles = vehicles;
    } else {
        filteredVehicles = vehicles.filter(vehicle => vehicle.category === filter);
    }
    
    // Renderizar vehículos filtrados
    renderVehicles(filteredVehicles);
    
    // Mostrar mensaje si no hay resultados
    if (filteredVehicles.length === 0) {
        showNoResultsMessage();
    }
}

// Función para mostrar mensaje cuando no hay resultados
function showNoResultsMessage() {
    const vehiclesGrid = document.getElementById('vehiclesGrid');
    vehiclesGrid.innerHTML = `
        <div class="no-results">
            <i class="fas fa-search"></i>
            <h3>No se encontraron vehículos</h3>
            <p>No hay vehículos disponibles para la marca seleccionada.</p>
            <button class="btn btn-primary" onclick="filterVehicles('todos')">
                Ver Todos los Vehículos
            </button>
        </div>
    `;
}

// Renderizar vehículos
function renderVehicles(vehiclesToRender = filteredVehicles) {
    if (!vehiclesGrid) return;

    vehiclesGrid.innerHTML = '';

    if (vehiclesToRender.length === 0) {
        vehiclesGrid.innerHTML = `
            <div class="no-vehicles">
                <h3>No se encontraron vehículos</h3>
                <p>Intenta con otro filtro o vuelve más tarde.</p>
            </div>
        `;
        return;
    }

    vehiclesToRender.forEach(vehicle => {
        const vehicleCard = renderVehicleCard(vehicle);
        vehiclesGrid.appendChild(vehicleCard);
    });
}

// Función optimizada para renderizar tarjetas de vehículos
function renderVehicleCard(vehicle) {
    const card = document.createElement('div');
    card.className = 'vehicle-card';
    card.setAttribute('data-vehicle-id', vehicle.id);
    
    // Usar imagen thumbnail para mejor rendimiento
    const thumbnailImage = vehicle.thumbnail || vehicle.images[0];
    
    card.innerHTML = `
        <div class="vehicle-image">
            <img src="${thumbnailImage}" 
                 alt="${vehicle.name}" 
                 loading="lazy"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="vehicle-image-placeholder" style="display: none;">
                <i class="fas fa-car-side"></i>
            </div>
            <div class="vehicle-badge">${vehicle.brand}</div>
        </div>
        <div class="vehicle-info">
            <h3 class="vehicle-title">${vehicle.name}</h3>
            <div class="vehicle-price">$${formatPrice(vehicle.price)}</div>
            <div class="vehicle-specs">
                <span><strong>Año:</strong> ${vehicle.year}</span>
                <span><strong>Transmisión:</strong> ${vehicle.transmission}</span>
                <span><strong>Combustible:</strong> ${vehicle.fuel}</span>
                <span><strong>Kilometraje:</strong> ${formatMileage(vehicle.mileage)}</span>
            </div>
            <div class="vehicle-actions">
                <button class="btn btn-primary" onclick="viewVehicleDetails(${vehicle.id})">
                    <i class="fas fa-eye"></i> Ver Detalles
                </button>
                <button class="btn btn-secondary" onclick="contactAboutVehicle(${vehicle.id})">
                    <i class="fas fa-phone"></i> Contactar
                </button>
            </div>
        </div>
    `;
    
    // Agregar evento de clic para navegación
    card.addEventListener('click', (e) => {
        if (!e.target.closest('button')) {
            viewVehicleDetails(vehicle.id);
        }
    });
    
    return card;
}

// Función optimizada para ver detalles del vehículo
function viewVehicleDetails(vehicleId) {
    // Guardar el ID del vehículo seleccionado en localStorage
    localStorage.setItem('selectedVehicleId', vehicleId);
    
    // Navegar a la página de detalles
    window.location.href = 'vehicle-detail.html';
}

// Función para contactar sobre un vehículo específico
function contactAboutVehicle(vehicleId) {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (vehicle) {
        // Mostrar modal de contacto con información del vehículo
        showContactModal(vehicle);
    }
}

// Scroll suave
function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Notificaciones
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Agregar estilos
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;

    // Agregar al DOM
    document.body.appendChild(notification);

    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remover después de 5 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Función optimizada para lazy loading de imágenes
function setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback para navegadores que no soportan IntersectionObserver
        images.forEach(img => {
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
        });
    }
}

// Función para precargar imágenes críticas
function preloadCriticalImages() {
    const criticalImages = vehicles.slice(0, 3).map(vehicle => vehicle.thumbnail || vehicle.images[0]);
    
    criticalImages.forEach(src => {
        if (src) {
            const img = new Image();
            img.src = src;
        }
    });
}

// Animaciones al hacer scroll
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observar elementos que se animan
    const animatedElements = document.querySelectorAll('.vehicle-card, .feature, .about-text');
    animatedElements.forEach(el => observer.observe(el));
}

// Función para actualizar contador de vehículos
function updateVehicleCount() {
    const count = filteredVehicles.length;
    const totalCount = vehicles.length;
    
    // Actualizar texto del catálogo si existe
    const catalogSubtitle = document.querySelector('.catalog-subtitle');
    if (catalogSubtitle) {
        if (currentFilter === 'todos') {
            catalogSubtitle.textContent = `Descubre nuestra selección de ${totalCount} autos GT deportivos`;
        } else {
            catalogSubtitle.textContent = `Encontramos ${count} vehículos de la marca ${currentFilter.charAt(0).toUpperCase() + currentFilter.slice(1)}`;
        }
    }
}

// Función para buscar vehículos
function searchVehicles(query) {
    if (!query.trim()) {
        filteredVehicles = [...vehicles];
    } else {
        const searchTerm = query.toLowerCase();
        filteredVehicles = vehicles.filter(vehicle => 
            vehicle.name.toLowerCase().includes(searchTerm) ||
            vehicle.brand.toLowerCase().includes(searchTerm) ||
            vehicle.description.toLowerCase().includes(searchTerm)
        );
    }
    
    renderVehicles();
    updateVehicleCount();
}

// Función para ordenar vehículos
function sortVehicles(criteria) {
    switch(criteria) {
        case 'price-low':
            filteredVehicles.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredVehicles.sort((a, b) => b.price - a.price);
            break;
        case 'year-new':
            filteredVehicles.sort((a, b) => b.year - a.year);
            break;
        case 'year-old':
            filteredVehicles.sort((a, b) => a.year - b.year);
            break;
        default:
            // Mantener orden original
            break;
    }
    
    renderVehicles();
}

// Función para obtener vehículos relacionados
function getRelatedVehicles(currentVehicle, count = 3) {
    return vehicles
        .filter(v => v.id !== currentVehicle.id && v.brand === currentVehicle.brand)
        .slice(0, count);
}

// Función para formatear precio
function formatPrice(price) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(price);
}

// Función para formatear kilometraje
function formatMileage(mileage) {
    return mileage.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Función para validar formularios
function validateForm(formData) {
    const requiredFields = ['nombre', 'email', 'mensaje'];
    let isValid = true;

    requiredFields.forEach(field => {
        if (!formData[field] || !formData[field].trim()) {
            isValid = false;
        }
    });

    return isValid;
}

// Función para limpiar formularios
function clearForm(form) {
    form.reset();
    form.querySelectorAll('.error').forEach(input => {
        input.classList.remove('error');
    });
}

// Event listeners adicionales
document.addEventListener('DOMContentLoaded', function() {
    // Configurar lazy loading
    setupLazyLoading();
    
    // Configurar animaciones de scroll
    setupScrollAnimations();
    
    // Actualizar contador inicial
    updateVehicleCount();
    
    // Configurar búsqueda si existe
    const searchInput = document.querySelector('#searchVehicles');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            searchVehicles(this.value);
        });
    }
});

// Función para manejar errores de imágenes
function handleImageError(img) {
    img.style.display = 'none';
    const fallbackIcon = img.nextElementSibling;
    if (fallbackIcon && fallbackIcon.tagName === 'I') {
        fallbackIcon.style.display = 'flex';
    }
}

// Función para preload de imágenes
function preloadImages(imageUrls) {
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Función para optimizar rendimiento
function optimizePerformance() {
    // Reducir reflows
    const vehiclesGrid = document.getElementById('vehiclesGrid');
    if (vehiclesGrid) {
        vehiclesGrid.style.display = 'none';
        // Realizar cambios
        vehiclesGrid.style.display = 'grid';
    }
}

// Función para integrar el iframe
function integrateIframe(iframeCode) {
    const iframeContainers = document.querySelectorAll('.iframe-container');
    
    iframeContainers.forEach(container => {
        // Limpiar el placeholder
        container.innerHTML = '';
        
        // Insertar el iframe
        container.innerHTML = iframeCode;
        
        // Hacer el iframe responsivo
        const iframe = container.querySelector('iframe');
        if (iframe) {
            iframe.style.width = '100%';
            iframe.style.height = '500px';
            iframe.style.border = 'none';
            iframe.style.borderRadius = '8px';
        }
    });
}

// Exportar funciones para uso en otras páginas
window.VehicleApp = {
    vehicles,
    getVehicleById: (id) => vehicles.find(v => v.id === id),
    getRelatedVehicles,
    formatPrice,
    formatMileage,
    validateForm,
    clearForm,
    showNotification,
    integrateIframe
};
