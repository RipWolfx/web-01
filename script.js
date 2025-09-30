// Aurielle - JavaScript Interactivo
document.addEventListener('DOMContentLoaded', function() {
    
    // Variables globales
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const contactForm = document.querySelector('.contact-form');
    const ctaButton = document.querySelector('.cta-button');
    const cardButtons = document.querySelectorAll('.card-button');
    
    // Variables del carrusel de productos
    const carousel = document.querySelector('.products-carousel');
    const slides = document.querySelectorAll('.product-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');
    let currentSlide = 0;
    let isTransitioning = false;
    let autoSlideInterval;
    let slidesPerView = getSlidesPerView();
    
    // Variables del hero banner
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroDots = document.querySelectorAll('.hero-dot');
    let currentHeroSlide = 0;
    let heroAutoInterval;
    
    // Funcionalidad del menú hamburguesa
    function initMobileMenu() {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
            
            // Animación del hamburger
            const spans = hamburger.querySelectorAll('span');
            if (hamburger.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Cerrar menú al hacer click en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
    
    // Navegación suave
    function initSmoothScrolling() {
        navLinks.forEach(link => {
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
        
        // CTA Button smooth scroll
        if (ctaButton) {
            ctaButton.addEventListener('click', function() {
                const collectionsSection = document.querySelector('#colecciones');
                if (collectionsSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = collectionsSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        }
    }
    
    // Efecto de scroll en el navbar
    function initNavbarScrollEffect() {
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const header = document.querySelector('.header');
            
            // Cambiar opacidad del header basado en scroll
            if (scrollTop > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = 'none';
            }
            
            // Ocultar/mostrar navbar en mobile
            if (window.innerWidth <= 768) {
                if (scrollTop > lastScrollTop && scrollTop > 200) {
                    // Scrolling down
                    header.style.transform = 'translateY(-100%)';
                } else {
                    // Scrolling up
                    header.style.transform = 'translateY(0)';
                }
            }
            
            lastScrollTop = scrollTop;
        });
    }
    
    // Resaltar enlace activo en navegación
    function initActiveNavigation() {
        window.addEventListener('scroll', function() {
            let current = '';
            const headerHeight = document.querySelector('.header').offsetHeight;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - headerHeight - 100;
                const sectionHeight = section.clientHeight;
                
                if (window.pageYOffset >= sectionTop && 
                    window.pageYOffset < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        });
    }
    
    // Animaciones al hacer scroll
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, observerOptions);
        
        // Observar elementos para animaciones
        const animatedElements = document.querySelectorAll('.collection-card, .section-title, .about-text, .contact-info, .contact-form');
        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }
    
    // Funcionalidad del formulario de contacto
    function initContactForm() {
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Obtener datos del formulario
                const formData = new FormData(this);
                const name = formData.get('name');
                const email = formData.get('email');
                const subject = formData.get('subject');
                const message = formData.get('message');
                
                // Validación básica
                if (!name || !email || !subject || !message) {
                    showNotification('Por favor, completa todos los campos.', 'error');
                    return;
                }
                
                if (!isValidEmail(email)) {
                    showNotification('Por favor, ingresa un email válido.', 'error');
                    return;
                }
                
                // Simular envío del formulario
                const submitButton = this.querySelector('.submit-button');
                const originalText = submitButton.textContent;
                
                submitButton.textContent = 'Enviando...';
                submitButton.disabled = true;
                
                setTimeout(() => {
                    showNotification('¡Mensaje enviado correctamente! Te contactaremos pronto.', 'success');
                    this.reset();
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                }, 2000);
            });
        }
    }
    
    // Validación de email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Sistema de notificaciones
    function showNotification(message, type = 'info') {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Estilos de la notificación
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 300px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        `;
        
        // Color basado en el tipo
        switch (type) {
            case 'success':
                notification.style.background = '#4CAF50';
                break;
            case 'error':
                notification.style.background = '#f44336';
                break;
            default:
                notification.style.background = '#2196F3';
        }
        
        document.body.appendChild(notification);
        
        // Mostrar notificación
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Ocultar notificación
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }
    
    // Funciones del hero banner
    function updateHeroSlide() {
        // Ocultar todas las slides
        heroSlides.forEach((slide, index) => {
            slide.classList.remove('active');
        });
        
        // Mostrar la slide actual
        if (heroSlides[currentHeroSlide]) {
            heroSlides[currentHeroSlide].classList.add('active');
        }
        
        // Actualizar dots
        heroDots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentHeroSlide);
        });
    }
    
    function nextHeroSlide() {
        currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
        updateHeroSlide();
    }
    
    function goToHeroSlide(slideIndex) {
        currentHeroSlide = slideIndex;
        updateHeroSlide();
    }
    
    function startHeroAutoSlide() {
        stopHeroAutoSlide();
        heroAutoInterval = setInterval(() => {
            nextHeroSlide();
        }, 2000); // Cambiar cada 2 segundos como solicitaste
    }
    
    function stopHeroAutoSlide() {
        if (heroAutoInterval) {
            clearInterval(heroAutoInterval);
            heroAutoInterval = null;
        }
    }
    
    function initHeroBanner() {
        if (!heroSlides.length) return;
        
        // Configurar dots clickeables
        heroDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                goToHeroSlide(index);
                stopHeroAutoSlide();
                // Reanudar después de 3 segundos
                setTimeout(startHeroAutoSlide, 3000);
            });
        });
        
        // Pausar en hover sobre el hero
        const heroBanner = document.querySelector('.hero-banner');
        if (heroBanner) {
            heroBanner.addEventListener('mouseenter', stopHeroAutoSlide);
            heroBanner.addEventListener('mouseleave', () => {
                setTimeout(startHeroAutoSlide, 500);
            });
        }
        
        // Inicializar
        updateHeroSlide();
        startHeroAutoSlide();
    }

    // Funciones del carrusel de productos
    function getSlidesPerView() {
        if (window.innerWidth <= 480) return 1;
        if (window.innerWidth <= 768) return 2;
        if (window.innerWidth <= 1024) return 3;
        return 4;
    }
    
    function createDots() {
        if (!dotsContainer || !slides.length) return;
        
        dotsContainer.innerHTML = '';
        const totalDots = Math.ceil(slides.length / slidesPerView);
        
        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('div');
            dot.className = `dot ${i === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }
    
    function updateDots() {
        const dots = document.querySelectorAll('.dot');
        const activeDotIndex = Math.floor(currentSlide / slidesPerView);
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === activeDotIndex);
        });
    }
    
    function updateSlideTransform() {
        if (!carousel) return;
        
        const slideWidth = slides[0].offsetWidth + 30; // 30px es el gap
        const translateX = -currentSlide * slideWidth;
        carousel.style.transform = `translateX(${translateX}px)`;
        
        // Actualizar clases active
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });
        
        updateDots();
        updateNavigationButtons();
    }
    
    function updateNavigationButtons() {
        if (!prevBtn || !nextBtn) return;
        
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide >= slides.length - slidesPerView;
    }
    
    function goToSlide(slideIndex) {
        if (isTransitioning) return;
        
        const maxSlide = slides.length - slidesPerView;
        currentSlide = Math.max(0, Math.min(slideIndex, maxSlide));
        
        isTransitioning = true;
        updateSlideTransform();
        
        setTimeout(() => {
            isTransitioning = false;
        }, 800);
    }
    
    function nextSlide() {
        if (currentSlide < slides.length - slidesPerView) {
            goToSlide(currentSlide + 1);
        } else {
            // Volver al inicio para el loop infinito
            goToSlide(0);
        }
    }
    
    function prevSlide() {
        if (currentSlide > 0) {
            goToSlide(currentSlide - 1);
        } else {
            // Ir al final para el loop infinito
            goToSlide(slides.length - slidesPerView);
        }
    }
    
    function initCarousel() {
        if (!carousel || !slides.length) return;
        
        // Hacer visible el carrusel inmediatamente
        carousel.style.opacity = '1';
        
        createDots();
        updateSlideTransform();
        
        // Event listeners para navegación
        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }
        
        // Touch/swipe support
        let startX = 0;
        let isDragging = false;
        
        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        });
        
        carousel.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
        });
        
        carousel.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            isDragging = false;
            
            const endX = e.changedTouches[0].clientX;
            const diffX = startX - endX;
            
            if (Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        });
        
        // Mouse drag support
        let mouseStartX = 0;
        let isMouseDragging = false;
        
        carousel.addEventListener('mousedown', (e) => {
            mouseStartX = e.clientX;
            isMouseDragging = true;
            carousel.style.cursor = 'grabbing';
        });
        
        carousel.addEventListener('mousemove', (e) => {
            if (!isMouseDragging) return;
            e.preventDefault();
        });
        
        carousel.addEventListener('mouseup', (e) => {
            if (!isMouseDragging) return;
            isMouseDragging = false;
            carousel.style.cursor = 'grab';
            
            const mouseEndX = e.clientX;
            const diffX = mouseStartX - mouseEndX;
            
            if (Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        });
        
        carousel.addEventListener('mouseleave', () => {
            isMouseDragging = false;
            carousel.style.cursor = 'grab';
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                prevSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
            }
        });
    }
    
    function startAutoSlide() {
        stopAutoSlide();
        
        // Agregar indicador visual de que está en modo automático
        if (carousel) {
            carousel.classList.add('auto-sliding');
        }
        
        autoSlideInterval = setInterval(() => {
            nextSlide();
        }, 3000); // Cambiar cada 3 segundos para más dinamismo
    }
    
    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
            autoSlideInterval = null;
            
            // Remover indicador visual
            if (carousel) {
                carousel.classList.remove('auto-sliding');
            }
        }
    }
    
    function initProductInteractions() {
        slides.forEach(slide => {
            slide.addEventListener('click', function() {
                const productName = this.querySelector('h3').textContent;
                const currentPrice = this.querySelector('.current-price').textContent;
                
                showNotification(`${productName} - ${currentPrice}. ¡Próximamente disponible para compra!`, 'info');
            });
            
            // Pausar auto-slide en hover por tiempo limitado
            slide.addEventListener('mouseenter', () => {
                stopAutoSlide();
            });
            
            slide.addEventListener('mouseleave', () => {
                // Reanudar después de 500ms para dar tiempo al usuario
                setTimeout(() => {
                    startAutoSlide();
                }, 500);
            });
        });
        
        // También pausar cuando se usan los botones de navegación
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                stopAutoSlide();
                setTimeout(startAutoSlide, 2000); // Reanudar después de 2 segundos
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                stopAutoSlide();
                setTimeout(startAutoSlide, 2000); // Reanudar después de 2 segundos
            });
        }
    }
    
    function handleResize() {
        const newSlidesPerView = getSlidesPerView();
        if (newSlidesPerView !== slidesPerView) {
            slidesPerView = newSlidesPerView;
            currentSlide = Math.min(currentSlide, slides.length - slidesPerView);
            createDots();
            updateSlideTransform();
        }
    }

    // Funcionalidad de los botones de colección
    function initCollectionButtons() {
        cardButtons.forEach(button => {
            button.addEventListener('click', function() {
                const card = this.closest('.collection-card');
                const title = card.querySelector('h3').textContent;
                
                showNotification(`Próximamente: ${title}. ¡Mantente atento a nuestras novedades!`, 'info');
            });
        });
    }
    
    // Efecto parallax sutil en hero
    function initParallaxEffect() {
        const hero = document.querySelector('.hero');
        const heroImage = document.querySelector('.hero-image');
        
        if (hero && heroImage) {
            window.addEventListener('scroll', function() {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.5;
                
                if (scrolled < hero.offsetHeight) {
                    heroImage.style.transform = `translateY(${rate}px)`;
                }
            });
        }
    }
    
    // Efecto de typing en el título principal
    function initTypingEffect() {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const text = heroTitle.textContent;
            heroTitle.textContent = '';
            heroTitle.style.borderRight = '2px solid var(--secondary-color)';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    heroTitle.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                } else {
                    setTimeout(() => {
                        heroTitle.style.borderRight = 'none';
                    }, 1000);
                }
            };
            
            // Iniciar después de un pequeño delay
            setTimeout(typeWriter, 1000);
        }
    }
    
    // Contador de visitas (simulado)
    function initVisitCounter() {
        let visits = localStorage.getItem('aurielle-visits') || 0;
        visits = parseInt(visits) + 1;
        localStorage.setItem('aurielle-visits', visits);
        
        console.log(`¡Bienvenido a Aurielle! Esta es tu visita número ${visits}`);
    }
    
    // Modo oscuro (funcionalidad adicional)
    function initDarkMode() {
        // Crear botón de modo oscuro
        const darkModeToggle = document.createElement('button');
        darkModeToggle.innerHTML = '🌙';
        darkModeToggle.className = 'dark-mode-toggle';
        darkModeToggle.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 20px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            border: none;
            background: var(--secondary-color);
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            z-index: 1000;
            transition: all 0.3s ease;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        `;
        
        document.body.appendChild(darkModeToggle);
        
        // Funcionalidad del modo oscuro
        darkModeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            
            this.innerHTML = isDark ? '☀️' : '🌙';
            localStorage.setItem('aurielle-dark-mode', isDark);
            
            showNotification(
                isDark ? 'Modo oscuro activado' : 'Modo claro activado',
                'info'
            );
        });
        
        // Cargar preferencia guardada
        const savedDarkMode = localStorage.getItem('aurielle-dark-mode') === 'true';
        if (savedDarkMode) {
            document.body.classList.add('dark-mode');
            darkModeToggle.innerHTML = '☀️';
        }
    }
    
    // Inicializar todas las funcionalidades
    function init() {
        initMobileMenu();
        initSmoothScrolling();
        initNavbarScrollEffect();
        initActiveNavigation();
        initScrollAnimations();
        initContactForm();
        initCollectionButtons();
        initHeroBanner();
        initCarousel();
        initProductInteractions();
        initParallaxEffect();
        initTypingEffect();
        initVisitCounter();
        initDarkMode();
        
        // Iniciar auto-slide inmediatamente después de la carga
        setTimeout(() => {
            startAutoSlide();
        }, 1000);
        
        // Manejar redimensionamiento
        window.addEventListener('resize', handleResize);
        
        // Mensaje de bienvenida
        setTimeout(() => {
            showNotification('¡Bienvenido a Aurielle! Explora nuestra elegante colección.', 'success');
        }, 2000);
    }
    
    // Inicializar cuando el DOM esté listo
    init();
    
    // Funciones de utilidad adicionales
    window.AurielleUtils = {
        showNotification: showNotification,
        scrollToSection: function(sectionId) {
            const section = document.querySelector(sectionId);
            if (section) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = section.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    };
    
});

// Estilos adicionales para modo oscuro
const darkModeStyles = `
    .dark-mode {
        --primary-color: #f5f5f0;
        --secondary-color: #d4af37;
        --accent-color: #2c1810;
        --text-dark: #f5f5f5;
        --text-light: #cccccc;
        --white: #1a1a1a;
        --light-gray: #2a2a2a;
        --border-color: #404040;
    }
    
    .dark-mode .header {
        background: rgba(26, 26, 26, 0.95);
    }
    
    .dark-mode .hero {
        background: linear-gradient(135deg, #2c1810 0%, #1a1a1a 100%);
    }
    
    .dark-mode .image-placeholder {
        background: linear-gradient(45deg, #d4af37, #2c1810);
    }
`;

// Agregar estilos de modo oscuro al head
const styleSheet = document.createElement('style');
styleSheet.textContent = darkModeStyles;
document.head.appendChild(styleSheet);
