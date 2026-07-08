// index.js — полная версия с 3 отдельными каруселями

import {
    what,
    bio,
    skills,
    projects,
    education,
    experience,
    footer,
    problems,
    expertise,
    reviews as reviewsData,
    logos,
    services
} from "./data.js";

import { URLs } from './user-data/urls.js';

const { webProjects, softwareProjects, androidProjects, freelanceProjects } = projects;
const { medium, gitConnected } = URLs;

// ============================================================
// 1. РЕНДЕР ПРОБЛЕМ
// ============================================================
function renderProblems() {
    const container = document.querySelector('#problems .row.g-4');
    if (!container) return;


    container.innerHTML = problemItems.map((p, index) => `
        <div class="col-lg-4" data-aos="fade-up" data-aos-delay="${index * 100}">
            <div class="card-custom">
                <h4>${p.icon} ${p.title}</h4>
                <p>${p.text}</p>
            </div>
        </div>
    `).join('');
}

// ============================================================
// 2. РЕНДЕР ЭКСПЕРТИЗЫ (SKILLS)
// ============================================================
function renderSkills() {
    const container = document.querySelector('#skills .row.g-4');
    if (!container) return;

    const skillItems = expertise || skills.map(s => ({
        name: s.title || s.skillName,
        desc: s.skillName || s.title,
        icon: getSkillIcon(s.title || '')
    }));

    const icons = ['🔗', '📊', '💻', '☁️', '🗄️', '📈'];

    container.innerHTML = skillItems.map((s, index) => `
        <div class="col-lg-4" data-aos="fade-up" data-aos-delay="${index * 100}">
            <div class="skill-card">
                <div class="icon">${s.icon || icons[index] || '⚡'}</div>
                <h4>${s.name}</h4>
                <p>${s.desc}</p>
            </div>
        </div>
    `).join('');
}

function getSkillIcon(title) {
    const map = {
        'API': '🔗',
        'Дашборд': '📊',
        'Разработка': '💻',
        'Сервер': '☁️',
        'База': '🗄️',
        'Архитектура': '📈',
        'Интеграция': '🔗'
    };
    for (const [key, value] of Object.entries(map)) {
        if (title.includes(key)) return value;
    }
    return '⚡';
}

// ============================================================
// 3. РЕНДЕР КЛИЕНТОВ (3 ОТДЕЛЬНЫЕ КАРУСЕЛИ)
// ============================================================
function renderClientsCarousel() {
    const container = document.querySelector('.carousel-container');
    if (!container) {
        renderClientsStatic();
        return;
    }
    initCarousels();
}

// Статический блок клиентов (запасной вариант)
function renderClientsStatic() {
    const container = document.querySelector('#clients .row.g-4');
    if (!container) return;

    const clientLogos = logos || [
        'alfa.jpg', 'mm.png', 'rawlife.jpg', 'medma.jpg'
    ];

    container.innerHTML = clientLogos.slice(0, 12).map(logo => `
        <div class="col-6 col-md-3" data-aos="fade-up">
            <img src="images/${logo}" class="img-fluid client-logo" alt="Клиент">
        </div>
    `).join('');
}

// ============================================================
// 4. 3 ОТДЕЛЬНЫЕ КАРУСЕЛИ С КЛИЕНТАМИ
// ============================================================
// ============================================================
// 4. 3 ОТДЕЛЬНЫЕ КАРУСЕЛИ (автопрокрутка с остановкой при наведении)
// ============================================================
function initCarousels() {
    const carousels = document.querySelectorAll('.carousel-container');

    carousels.forEach((container) => {
        const track = container.querySelector('.carousel-track');
        const dotsContainer = container.querySelector('.carousel-dots');
        const images = track.querySelectorAll('img');
        let currentSlide = 0;
        let autoplayInterval = null;
        const totalSlides = images.length;

        // Сколько элементов видно на экране
        function getVisibleCount() {
            const width = window.innerWidth;
            if (width < 576) return 2;
            if (width < 992) return 3;
            if (width < 1200) return 4;
            return 4;
        }

        let visibleCount = getVisibleCount();

        // Создаём точки
        function createDots() {
            const count = Math.ceil(totalSlides / visibleCount);
            dotsContainer.innerHTML = '';
            for (let i = 0; i < count; i++) {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                if (i === 0) dot.classList.add('active');
                dot.dataset.index = i;
                dot.addEventListener('click', () => {
                    stopAutoplay();
                    goToSlide(i);
                    startAutoplay();
                });
                dotsContainer.appendChild(dot);
            }
        }

        // Переключение слайда
        function goToSlide(index) {
            const maxSlide = Math.ceil(totalSlides / visibleCount) - 1;
            if (index < 0) index = maxSlide;
            if (index > maxSlide) index = 0;
            currentSlide = index;

            const offset = currentSlide * (100 / visibleCount);
            track.style.transform = `translateX(-${offset}%)`;

            const dots = dotsContainer.querySelectorAll('.dot');
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentSlide);
            });
        }

        // Следующий слайд
        function nextSlide() {
            const maxSlide = Math.ceil(totalSlides / visibleCount) - 1;
            goToSlide(currentSlide >= maxSlide ? 0 : currentSlide + 1);
        }

        // Автопрокрутка
        function startAutoplay() {
            clearInterval(autoplayInterval);
            autoplayInterval = setInterval(nextSlide, 2500);
        }

        function stopAutoplay() {
            clearInterval(autoplayInterval);
        }

        // Обновление при изменении размера окна
        function handleResize() {
            const newVisible = getVisibleCount();
            if (newVisible !== visibleCount) {
                visibleCount = newVisible;
                createDots();
                goToSlide(0);
            }
        }

        // ===== НАВЕДЕНИЕ: останавливаем, когда мышь на карусели =====
        container.addEventListener('mouseenter', () => {
            stopAutoplay();                    // ← останавливаем при наведении
        });

        container.addEventListener('mouseleave', () => {
            startAutoplay();                   // ← запускаем когда убрали мышь
        });

        // Обновление при ресайзе
        window.removeEventListener('resize', handleResize);
        window.addEventListener('resize', handleResize);

        // Инициализация
        visibleCount = getVisibleCount();
        createDots();
        goToSlide(0);
        
        // ===== ЗАПУСКАЕМ АВТОПРОКРУТКУ СРАЗУ =====
        startAutoplay();
    });
}
// ============================================================
// 5. РЕНДЕР ОТЗЫВОВ
// ============================================================
function renderReviews() {
    const container = document.querySelector('#reviews .row.g-4');
    if (!container) return;

    const reviewItems = reviewsData || [];

    container.innerHTML = reviewItems.map((r, index) => `
        <div class="col-lg-4" data-aos="fade-up" data-aos-delay="${index * 100}">
            <div class="review-card">
                <div class="stars">${'★'.repeat(r.rating || 5)}</div>
                <h5>${r.name}</h5>
                <span>${r.position || ''}</span>
                <p>${r.text}</p>
            </div>
        </div>
    `).join('');
}

// ============================================================
// 6. КАЛЬКУЛЯТОР (с отладкой)
// ============================================================
function initCalculator() {
    console.log('🚀 initCalculator() запущена');

    const checkboxes = document.querySelectorAll('.service');
    const productsInput = document.getElementById('products');
    const totalPrice = document.getElementById('totalPrice');
    const timeEl = document.getElementById('projectTime');

    console.log('📌 Чекбоксов найдено:', checkboxes.length);
    console.log('📌 totalPrice найден:', !!totalPrice);
    console.log('📌 productsInput найден:', !!productsInput);

    if (!checkboxes.length || !totalPrice) {
        console.error('❌ Не хватает элементов для калькулятора!');
        return;
    }

    function updatePrice() {
        console.log('🔄 updatePrice вызвана');

        let sum = 0;
        checkboxes.forEach(cb => {
            if (cb.checked) {
                const val = parseInt(cb.value, 10);
                console.log(`   ✅ ${cb.labels[0]?.textContent || 'услуга'} = ${val}`);
                sum += val || 0;
            }
        });

        const products = parseInt(productsInput?.value, 10) || 0;
        console.log('   📦 Товаров:', products);

        if (products > 1000) {
            const extra = Math.floor(products / 1000) * 5000;
            sum += extra;
            console.log(`   ➕ Добавлено за объём: ${extra}`);
        }

        console.log('   💰 Итог (число):', sum);
        totalPrice.textContent = sum.toLocaleString() + ' ₽';
        console.log('   📝 Отображено в totalPrice:', totalPrice.textContent);

        // Обновление срока
        if (timeEl) {
            const selected = document.querySelectorAll('.service:checked');
            if (selected.length === 0 && products === 0) {
                timeEl.textContent = 'Срок выполнения появится после расчета';
            } else {
                let weeks = 2;
                if (selected.length > 2) weeks += 2;
                if (products > 5000) weeks += 2;
                timeEl.textContent = `⏱ Ориентировочный срок: ${weeks} недель`;
            }
        }
    }

    // Навешиваем события
    checkboxes.forEach(cb => cb.addEventListener('change', updatePrice));
    if (productsInput) {
        productsInput.addEventListener('input', updatePrice);
    }

    // Первый расчёт
    updatePrice();
    console.log('✅ Калькулятор готов');
}

// Запускаем после загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    initCalculator();
    // если есть другие инициализации, добавьте их здесь
});

// ============================================================
// 7. СЧЕТЧИКИ (АНИМАЦИЯ)
// ============================================================
function initCounters() {
    const counters = document.querySelectorAll('#projectsCount, .stat-card h2');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                document.querySelectorAll('.stat-card h2').forEach((el, index) => {
                    const text = el.textContent;
                    const num = parseInt(text);
                    if (!isNaN(num) && num > 0) {
                        animateNumber(el, num, index * 200);
                    }
                });
            }
        });
    }, { threshold: 0.3 });

    const section = document.querySelector('#advantages');
    if (section) observer.observe(section);
}

function animateNumber(el, target, delay) {
    setTimeout(() => {
        let current = 0;
        const step = Math.ceil(target / 40);
        const interval = setInterval(() => {
            current += step;
            if (current >= target) {
                el.textContent = target + (el.textContent.includes('+') ? '+' : '');
                clearInterval(interval);
            } else {
                el.textContent = current;
            }
        }, 30);
    }, delay);
}

// ============================================================
// 8. ФОРМА ОБРАТНОЙ СВЯЗИ
// ============================================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name')?.value?.trim() || '';
        const email = document.getElementById('email')?.value?.trim() || '';
        const phone = document.getElementById('phone')?.value?.trim() || '';
        const message = document.getElementById('message')?.value?.trim() || '';

        if (!name || !email || !message) {
            alert('Пожалуйста, заполните все поля!');
            return;
        }

        alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
        form.reset();
    });
}

// ============================================================
// 9. ЧАТ-ВИДЖЕТ
// ============================================================
function initChatWidget() {
    const button = document.getElementById('chatButton');
    const window = document.getElementById('chatWindow');
    const sendBtn = document.getElementById('sendQuickMessage');

    if (!button || !window) return;

    let isOpen = false;

    button.addEventListener('click', () => {
        isOpen = !isOpen;
        window.style.display = isOpen ? 'block' : 'none';
    });

    if (sendBtn) {
        sendBtn.addEventListener('click', () => {
            const msg = document.getElementById('quickMessage')?.value?.trim();
            if (!msg) {
                alert('Введите сообщение');
                return;
            }
            alert('Сообщение отправлено! Мы ответим вам в ближайшее время.');
            document.getElementById('quickMessage').value = '';
            window.style.display = 'none';
            isOpen = false;
        });
    }
}

// ============================================================
// 10. ПЛАВНЫЙ СКРОЛЛ
// ============================================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
}

// ============================================================
// 11. АКТИВНАЯ ССЫЛКА В МЕНЮ
// ============================================================
function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.3 });

    sections.forEach(section => observer.observe(section));
}

// ============================================================
// 12. ЗАКРЫТИЕ МЕНЮ НА МОБИЛЬНЫХ
// ============================================================
function initMobileMenu() {
    const toggler = document.querySelector('.navbar-toggler');
    const menu = document.getElementById('menu');
    if (!toggler || !menu) return;

    menu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (menu.classList.contains('show')) {
                toggler.click();
            }
        });
    });
}

// ============================================================
// ЗАПУСК ВСЕХ ФУНКЦИЙ
// ============================================================
function initApp() {
    // Инициализация AOS (если подключена)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic'
        });
    }

    renderProblems();
    renderSkills();
    renderClientsCarousel();        // ← 3 отдельные карусели
    renderReviews();
    initCalculator();
    initCounters();
    initContactForm();
    initChatWidget();
    initSmoothScroll();
    initActiveNav();
    initMobileMenu();

    console.log('✅ Сайт успешно загружен!');
}

// Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', initApp);