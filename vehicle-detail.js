// Variables globales para la página de detalle
let currentVehicle = null;
let currentImageIndex = 0;

// DOM Elements
const vehicleName = document.getElementById('vehicleName');
const vehicleTitle = document.getElementById('vehicleTitle');
const vehiclePrice = document.getElementById('vehiclePrice');
const vehicleBrand = document.getElementById('vehicleBrand');
const vehicleYear = document.getElementById('vehicleYear');
const vehicleTransmission = document.getElementById('vehicleTransmission');
const vehicleFuel = document.getElementById('vehicleFuel');
const vehicleMileage = document.getElementById('vehicleMileage');
const vehicleColor = document.getElementById('vehicleColor');
const vehicleDescription = document.getElementById('vehicleDescription');
const vehicleFeatures = document.getElementById('vehicleFeatures');
const mainImage = document.getElementById('mainImage');
const imageGallery = document.getElementById('imageGallery');
const technicalSpecs = document.getElementById('technicalSpecs');
const maxSpeed = document.getElementById('maxSpeed');
const acceleration = document.getElementById('acceleration');
const power = document.getElementById('power');
const torque = document.getElementById('torque');
const modificationsGrid = document.getElementById('modificationsGrid');
const relatedVehicles = document.getElementById('relatedVehicles');
const purchaseModal = document.getElementById('purchaseModal');
const contactModal = document.getElementById('contactModal');
const purchaseForm = document.getElementById('purchaseForm');
const contactForm = document.getElementById('contactForm');

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeVehicleDetailPage();
});

// Función de inicialización optimizada de la página
function initializeVehicleDetailPage() {
    try {
        // Obtener ID del vehículo desde localStorage
        const vehicleId = parseInt(localStorage.getItem('selectedVehicleId'));
        
        if (!vehicleId) {
            showErrorAndRedirect('No se seleccionó ningún vehículo');
            return;
        }
        
        // Buscar vehículo en la base de datos
        currentVehicle = window.VehicleApp.getVehicleById(vehicleId);
        
        if (!currentVehicle) {
            showErrorAndRedirect('Vehículo no encontrado');
            return;
        }
        
        // Cargar información del vehículo
        loadVehicleInfo();
        
        // Cargar imágenes del vehículo
        loadVehicleImages();
        
        // Configurar tabs
        setupTabs();
        
        // Configurar modales
        setupModals();
        
        // Configurar navegación móvil
        setupMobileNavigation();
        
        // Configurar scroll suave
        setupSmoothScrolling();
        
        console.log('Página de detalles inicializada correctamente');
    } catch (error) {
        console.error('Error al inicializar la página de detalles:', error);
        showErrorAndRedirect('Error al cargar la página');
    }
}

// Función para mostrar error y redirigir
function showErrorAndRedirect(message) {
    const container = document.querySelector('.container');
    if (container) {
        container.innerHTML = `
            <div class="error-container">
                <i class="fas fa-exclamation-triangle"></i>
                <h2>Error</h2>
                <p>${message}</p>
                <button class="btn btn-primary" onclick="window.location.href='index.html'">
                    Volver al Inicio
                </button>
            </div>
        `;
    }
}

// Cargar datos del vehículo
function loadVehicleData() {
    const vehicleId = localStorage.getItem('selectedVehicleId');
    
    if (!vehicleId) {
        showError('No se seleccionó ningún vehículo');
        return;
    }

    // Obtener datos del vehículo desde la aplicación principal
    if (window.VehicleApp && window.VehicleApp.getVehicleById) {
        currentVehicle = window.VehicleApp.getVehicleById(parseInt(vehicleId));
    } else {
        // Fallback: usar datos hardcodeados si no está disponible VehicleApp
        currentVehicle = getVehicleByIdFallback(parseInt(vehicleId));
    }

    if (!currentVehicle) {
        showError('Vehículo no encontrado');
        return;
    }

    populateVehicleData();
}

function getVehicleByIdFallback(id) {
    // Datos de respaldo si VehicleApp no está disponible
    const fallbackVehicles = [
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
            description: "El legendario Toyota Supra MK4, uno de los autos más icónicos para tuning. Con su motor 2JZ-GTE, este vehículo es la base perfecta para crear una máquina de alto rendimiento.",
            features: [
                "Motor 2JZ-GTE 3.0L Twin Turbo",
                "Transmisión manual de 6 velocidades",
                "Suspensión deportiva ajustable",
                "Frenos de alto rendimiento",
                "Interior deportivo con asientos Recaro",
                "Sistema de escape deportivo"
            ],
            specs: {
                engine: "2JZ-GTE 3.0L Twin Turbo",
                power: "280 HP (Stock)",
                torque: "320 Nm (Stock)",
                maxSpeed: "250 km/h",
                acceleration: "5.1 seg",
                weight: "1,560 kg"
            },
            modifications: [
                "Kit de turbo personalizado",
                "Sistema de escape completo",
                "Suspensión coilover ajustable",
                "Frenos Brembo",
                "Ruedas de aleación 18\"",
                "Kit de carrocería"
            ],
            images: [
                "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop"
            ]
        }
    ];
    
    return fallbackVehicles.find(v => v.id === id);
}

// Poblar datos del vehículo
function populateVehicleData() {
    if (!currentVehicle) return;

    // Información básica
    document.title = `${currentVehicle.name} - Loco por el Motor`;
    vehicleName.textContent = currentVehicle.name;
    vehicleTitle.textContent = currentVehicle.name;
    vehiclePrice.textContent = `$${currentVehicle.price.toLocaleString()}`;
    vehicleBrand.textContent = currentVehicle.brand;
    vehicleYear.textContent = currentVehicle.year;
    vehicleTransmission.textContent = currentVehicle.transmission;
    vehicleFuel.textContent = currentVehicle.fuel;
    vehicleMileage.textContent = currentVehicle.mileage;
    vehicleColor.textContent = currentVehicle.color;
    vehicleDescription.textContent = currentVehicle.description;

    // Características
    populateFeatures();

    // Imágenes
    populateImages();

    // Especificaciones técnicas
    populateTechnicalSpecs();

    // Datos de rendimiento
    populatePerformanceStats();

    // Modificaciones
    populateModifications();
}

function populateFeatures() {
    if (!currentVehicle.features) return;

    vehicleFeatures.innerHTML = '';
    currentVehicle.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        vehicleFeatures.appendChild(li);
    });
}

function populateImages() {
    if (!currentVehicle.images || currentVehicle.images.length === 0) return;

    // Imagen principal
    mainImage.src = currentVehicle.images[0];
    mainImage.alt = currentVehicle.name;

    // Galería de imágenes
    imageGallery.innerHTML = '';
    currentVehicle.images.forEach((image, index) => {
        const img = document.createElement('img');
        img.src = image;
        img.alt = `${currentVehicle.name} - Imagen ${index + 1}`;
        img.dataset.index = index;
        img.addEventListener('click', () => changeMainImage(index));
        imageGallery.appendChild(img);
    });
}

function changeMainImage(index) {
    if (!currentVehicle.images[index]) return;

    currentImageIndex = index;
    mainImage.src = currentVehicle.images[index];
    
    // Actualizar imagen activa en la galería
    const galleryImages = imageGallery.querySelectorAll('img');
    galleryImages.forEach((img, i) => {
        if (i === index) {
            img.style.border = '3px solid var(--toyota-red)';
        } else {
            img.style.border = 'none';
        }
    });
}

function populateTechnicalSpecs() {
    if (!currentVehicle.specs) return;

    const specs = currentVehicle.specs;
    technicalSpecs.innerHTML = '';

    const specItems = [
        { label: 'Motor', value: specs.engine },
        { label: 'Potencia', value: specs.power },
        { label: 'Torque', value: specs.torque },
        { label: 'Aceleración', value: specs.acceleration },
        { label: 'Velocidad Máxima', value: specs.topSpeed },
        { label: 'Peso', value: specs.weight },
        { label: 'Longitud', value: specs.length },
        { label: 'Ancho', value: specs.width },
        { label: 'Altura', value: specs.height }
    ];

    specItems.forEach(item => {
        if (item.value) {
            const specDiv = document.createElement('div');
            specDiv.className = 'spec-item';
            specDiv.innerHTML = `
                <span><strong>${item.label}:</strong> ${item.value}</span>
            `;
            technicalSpecs.appendChild(specDiv);
        }
    });
}

function populatePerformanceStats() {
    if (!currentVehicle.specs) return;

    const specs = currentVehicle.specs;
    
    if (maxSpeed && specs.topSpeed) maxSpeed.textContent = specs.topSpeed.replace(' km/h', '');
    if (acceleration && specs.acceleration) acceleration.textContent = specs.acceleration.replace('0-100 km/h: ', '').replace('s (stock)', '');
    if (power && specs.power) power.textContent = specs.power.replace(' HP (stock)', '').replace(' - 500+ HP (tuneado)', '').replace(' - 600+ HP (tuneado)', '').replace(' - 400+ HP (tuneado)', '').replace(' - 450+ HP (tuneado)', '').replace(' - 250+ HP (tuneado)', '');
    if (torque && specs.torque) torque.textContent = specs.torque.replace(' lb-ft (stock)', '').replace(' - 450+ lb-ft (tuneado)', '').replace(' - 500+ lb-ft (tuneado)', '').replace(' - 350+ lb-ft (tuneado)', '').replace(' - 180+ lb-ft (tuneado)', '');
}

function populateModifications() {
    if (!currentVehicle.modifications) return;

    modificationsGrid.innerHTML = '';
    currentVehicle.modifications.forEach(mod => {
        const modDiv = document.createElement('div');
        modDiv.className = 'mod-item';
        modDiv.innerHTML = `
            <h4>${mod}</h4>
            <p>Modificación disponible para este vehículo</p>
        `;
        modificationsGrid.appendChild(modDiv);
    });
}

// Configurar tabs
function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // Actualizar botones activos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Mostrar contenido del tab
            tabPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === targetTab) {
                    pane.classList.add('active');
                }
            });
        });
    });
}

// Configurar modales
function setupModals() {
    // Modal de compra
    const buyNowBtn = document.getElementById('buyNowBtn');
    const closePurchaseModal = document.querySelector('#purchaseModal .close');
    const cancelPurchase = document.getElementById('cancelPurchase');

    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', () => {
            purchaseModal.style.display = 'block';
        });
    }

    if (closePurchaseModal) {
        closePurchaseModal.addEventListener('click', () => {
            purchaseModal.style.display = 'none';
        });
    }

    if (cancelPurchase) {
        cancelPurchase.addEventListener('click', () => {
            purchaseModal.style.display = 'none';
        });
    }

    // Modal de contacto
    const contactBtn = document.getElementById('contactBtn');
    const closeContactModal = document.querySelector('#contactModal .close');
    const cancelContact = document.getElementById('cancelContact');

    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            contactModal.style.display = 'block';
        });
    }

    if (closeContactModal) {
        closeContactModal.addEventListener('click', () => {
            contactModal.style.display = 'none';
        });
    }

    if (cancelContact) {
        cancelContact.addEventListener('click', () => {
            contactModal.style.display = 'none';
        });
    }

    // Cerrar modales al hacer clic fuera
    window.addEventListener('click', function(event) {
        if (event.target === purchaseModal) {
            purchaseModal.style.display = 'none';
        }
        if (event.target === contactModal) {
            contactModal.style.display = 'none';
        }
    });
}

// Configurar galería de imágenes
function setupImageGallery() {
    // Cambiar imagen principal con teclas de flecha
    document.addEventListener('keydown', function(e) {
        if (!currentVehicle || !currentVehicle.images) return;

        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                const prevIndex = currentImageIndex > 0 ? currentImageIndex - 1 : currentVehicle.images.length - 1;
                changeMainImage(prevIndex);
                break;
            case 'ArrowRight':
                e.preventDefault();
                const nextIndex = currentImageIndex < currentVehicle.images.length - 1 ? currentImageIndex + 1 : 0;
                changeMainImage(nextIndex);
                break;
        }
    });

    // Zoom en imagen principal
    if (mainImage) {
        mainImage.addEventListener('click', function() {
            this.classList.toggle('zoomed');
        });
    }
}

// Configurar formularios
function setupForms() {
    // Formulario de compra
    if (purchaseForm) {
        purchaseForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handlePurchaseForm();
        });
    }

    // Formulario de contacto
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactForm();
        });
    }
}

function handlePurchaseForm() {
    if (!validateForm(purchaseForm)) {
        showNotification('Por favor, completa todos los campos requeridos', 'error');
        return;
    }

    const formData = new FormData(purchaseForm);
    const data = Object.fromEntries(formData);

    // Simular proceso de compra
    console.log('Datos de compra:', data);
    console.log('Vehículo:', currentVehicle);

    // Mostrar mensaje de éxito
    showNotification('¡Compra realizada con éxito! Nos pondremos en contacto contigo para coordinar la entrega.', 'success');

    // Cerrar modal y limpiar formulario
    purchaseModal.style.display = 'none';
    purchaseForm.reset();

    // Redirigir a página de confirmación o mostrar resumen
    setTimeout(() => {
        showPurchaseSummary(data);
    }, 2000);
}

function handleContactForm() {
    if (!validateForm(contactForm)) {
        showNotification('Por favor, completa todos los campos requeridos', 'error');
        return;
    }

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Simular envío del formulario
    console.log('Datos de contacto:', data);
    console.log('Vehículo de interés:', currentVehicle);

    // Mostrar mensaje de éxito
    showNotification('Mensaje enviado con éxito. Un vendedor se pondrá en contacto contigo pronto.', 'success');

    // Cerrar modal y limpiar formulario
    contactModal.style.display = 'none';
    contactForm.reset();
}

function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });

    return isValid;
}

// Configurar vehículos relacionados
function setupRelatedVehicles() {
    if (!currentVehicle) return;

    // Obtener vehículos relacionados
    let related = [];
    if (window.VehicleApp && window.VehicleApp.getRelatedVehicles) {
        related = window.VehicleApp.getRelatedVehicles(currentVehicle, 3);
    } else {
        // Fallback: vehículos de la misma marca
        related = getRelatedVehiclesFallback(currentVehicle, 3);
    }

    if (related.length === 0) {
        relatedVehicles.style.display = 'none';
        return;
    }

    populateRelatedVehicles(related);
}

function getRelatedVehiclesFallback(currentVehicle, count) {
    // Datos de respaldo para vehículos relacionados
    const fallbackVehicles = [
        {
            id: 2,
            name: "Toyota AE86 Trueno",
            brand: "Toyota",
            year: 1986,
            price: 22000,
            images: ["https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop"]
        },
        {
            id: 3,
            name: "Toyota Celica GT-Four",
            brand: "Toyota",
            year: 1990,
            price: 35000,
            images: ["https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop"]
        }
    ];

    return fallbackVehicles
        .filter(v => v.brand === currentVehicle.brand && v.id !== currentVehicle.id)
        .slice(0, count);
}

function populateRelatedVehicles(related) {
    relatedVehicles.innerHTML = '';

    related.forEach(vehicle => {
        const vehicleCard = createRelatedVehicleCard(vehicle);
        relatedVehicles.appendChild(vehicleCard);
    });
}

function createRelatedVehicleCard(vehicle) {
    const card = document.createElement('div');
    card.className = 'vehicle-card';
    card.dataset.vehicleId = vehicle.id;

    card.innerHTML = `
        <div class="vehicle-image">
            <img src="${vehicle.images[0]}" alt="${vehicle.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <i class="fas fa-car-side" style="display: none;"></i>
        </div>
        <div class="vehicle-info">
            <h3 class="vehicle-title">${vehicle.name}</h3>
            <div class="vehicle-price">$${vehicle.price.toLocaleString()}</div>
            <div class="vehicle-specs">
                <span><strong>${vehicle.year}</strong></span>
                <span><strong>${vehicle.brand}</strong></span>
            </div>
            <div class="vehicle-actions">
                <button class="btn-primary" onclick="viewRelatedVehicle(${vehicle.id})">
                    <i class="fas fa-eye"></i> Ver Detalles
                </button>
            </div>
        </div>
    `;

    return card;
}

function viewRelatedVehicle(vehicleId) {
    // Guardar el ID del vehículo relacionado
    localStorage.setItem('selectedVehicleId', vehicleId);
    
    // Recargar la página con el nuevo vehículo
    window.location.reload();
}

// Mostrar resumen de compra
function showPurchaseSummary(purchaseData) {
    const summaryModal = document.createElement('div');
    summaryModal.className = 'modal';
    summaryModal.style.display = 'block';
    
    summaryModal.innerHTML = `
        <div class="modal-content">
            <h2>¡Compra Confirmada!</h2>
            <div class="purchase-summary">
                <h3>Resumen de tu Compra</h3>
                <div class="summary-item">
                    <strong>Vehículo:</strong> ${currentVehicle.name}
                </div>
                <div class="summary-item">
                    <strong>Precio:</strong> $${currentVehicle.price.toLocaleString()}
                </div>
                <div class="summary-item">
                    <strong>Comprador:</strong> ${purchaseData.buyerName}
                </div>
                <div class="summary-item">
                    <strong>Método de Pago:</strong> ${purchaseData.paymentMethod}
                </div>
                <div class="summary-item">
                    <strong>Fecha de Entrega:</strong> ${purchaseData.deliveryDate || 'Por confirmar'}
                </div>
            </div>
            <p>Te hemos enviado un email de confirmación con todos los detalles.</p>
            <div class="form-actions">
                <button class="btn-primary" onclick="closeSummaryModal()">Entendido</button>
            </div>
        </div>
    `;

    document.body.appendChild(summaryModal);
}

function closeSummaryModal() {
    const summaryModal = document.querySelector('.modal');
    if (summaryModal) {
        summaryModal.remove();
    }
}

// Notificaciones
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Manejo de errores
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <div class="error-content">
            <i class="fas fa-exclamation-triangle"></i>
            <h3>Error</h3>
            <p>${message}</p>
            <button class="btn-primary" onclick="window.location.href='index.html'">
                Volver al Catálogo
            </button>
        </div>
    `;

    errorDiv.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;

    document.body.appendChild(errorDiv);
}

// Funciones de utilidad
function formatPrice(price) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(price);
}

function formatDate(dateString) {
    if (!dateString) return 'Por confirmar';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Event listeners adicionales
document.addEventListener('DOMContentLoaded', function() {
    // Configurar navegación con teclado
    setupKeyboardNavigation();
    
    // Configurar lazy loading para imágenes
    setupImageLazyLoading();
    
    // Configurar animaciones de scroll
    setupScrollAnimations();
});

function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Escape para cerrar modales
        if (e.key === 'Escape') {
            if (purchaseModal.style.display === 'block') {
                purchaseModal.style.display = 'none';
            }
            if (contactModal.style.display === 'block') {
                contactModal.style.display = 'none';
            }
        }
    });
}

function setupImageLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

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

    const animatedElements = document.querySelectorAll('.vehicle-info, .vehicle-tabs, .related-vehicles');
    animatedElements.forEach(el => observer.observe(el));
}

// Función para compartir en redes sociales
function shareVehicle(platform) {
    if (!currentVehicle) return;

    const url = window.location.href;
    const title = `Mira este ${currentVehicle.name} en Loco por el Motor`;
    const text = `¡Increíble ${currentVehicle.name} disponible para tuning!`;

    let shareUrl = '';
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`;
            break;
        default:
            return;
    }

    window.open(shareUrl, '_blank', 'width=600,height=400');
}

// Función para imprimir detalles del vehículo
function printVehicleDetails() {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>${currentVehicle.name} - Loco por el Motor</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    .vehicle-info { margin-bottom: 20px; }
                    .specs { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
                    .price { font-size: 24px; color: #e60012; font-weight: bold; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>Loco por el Motor</h1>
                    <h2>${currentVehicle.name}</h2>
                </div>
                <div class="vehicle-info">
                    <div class="price">$${currentVehicle.price.toLocaleString()}</div>
                    <p><strong>Marca:</strong> ${currentVehicle.brand}</p>
                    <p><strong>Año:</strong> ${currentVehicle.year}</p>
                    <p><strong>Transmisión:</strong> ${currentVehicle.transmission}</p>
                    <p><strong>Combustible:</strong> ${currentVehicle.fuel}</p>
                    <p><strong>Kilometraje:</strong> ${currentVehicle.mileage}</p>
                    <p><strong>Color:</strong> ${currentVehicle.color}</p>
                </div>
                <div class="description">
                    <h3>Descripción</h3>
                    <p>${currentVehicle.description}</p>
                </div>
                <div class="features">
                    <h3>Características</h3>
                    <ul>
                        ${currentVehicle.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// Función optimizada para cargar imágenes del vehículo
function loadVehicleImages() {
    if (!currentVehicle || !currentVehicle.images) return;
    
    const mainImage = document.getElementById('mainImage');
    const imageGallery = document.getElementById('imageGallery');
    
    // Cargar imagen principal
    if (mainImage && currentVehicle.images.length > 0) {
        mainImage.src = currentVehicle.images[0];
        mainImage.alt = currentVehicle.name;
        
        // Manejar errores de imagen
        mainImage.onerror = function() {
            this.style.display = 'none';
            // Mostrar placeholder si la imagen falla
            const placeholder = document.createElement('div');
            placeholder.className = 'image-placeholder';
            placeholder.innerHTML = '<i class="fas fa-car-side"></i>';
            this.parentNode.appendChild(placeholder);
        };
    }
    
    // Cargar galería de imágenes
    if (imageGallery) {
        imageGallery.innerHTML = '';
        
        currentVehicle.images.forEach((imageSrc, index) => {
            const img = document.createElement('img');
            img.src = imageSrc;
            img.alt = `${currentVehicle.name} - Vista ${index + 1}`;
            img.loading = 'lazy';
            
            // Agregar evento para cambiar imagen principal
            img.addEventListener('click', () => {
                if (mainImage) {
                    mainImage.src = imageSrc;
                    mainImage.alt = img.alt;
                }
                
                // Actualizar imagen activa en la galería
                imageGallery.querySelectorAll('img').forEach(galleryImg => {
                    galleryImg.classList.remove('active');
                });
                img.classList.add('active');
            });
            
            // Marcar primera imagen como activa
            if (index === 0) {
                img.classList.add('active');
            }
            
            imageGallery.appendChild(img);
        });
    }
}
