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

const icon = [ '❔'];
function renderProblems() {
    const container = document.querySelector('#problems .row');
    if (!container) return;
    container.innerHTML = problems.map(item => `
        <div class="col-lg-4">
            <div class="card-custom">
                <h4>${item.text}</h4>
            </div>
        </div>
    `).join('');
}

// ============================================================
// 2. РЕНДЕР ЭКСПЕРТИЗЫ (SKILLS) - ИСПРАВЛЕНАЯ ВЕРСИЯ
// ============================================================
function renderSkills() {
    const container = document.querySelector('#skills .row.g-4');
    if (!container) return;

    // Массив с данными
    const skillConfigs = [
        { number: '01', title: 'Разработка', desc: 'Серверная разработка, настройка Linux, Docker, Kubernetes, Git, облачной инфраструктуры и резервного копирования.' },
        { number: '02', title: 'Данные', desc: 'Проектирование PostgreSQL, MySQL, ClickHouse, оптимизация производительности и работа с большими данными.' },
        { number: '03', title: 'Архитектура', desc: 'Проектируем масштабируемые информационные системы, которые растут вместе с бизнесом.' },
        { number: '04', title: 'Дашборды', desc: 'Создаем аналитику продаж, прибыли, остатков и эффективности рекламы в режиме реального времени.' },
        { number: '05', title: 'Интеграция', desc: 'Интеграция с внешними сервисами, API, маркетплейсами и платежными системами.' },
        { number: '06', title: 'Безопасность', desc: 'Аудит безопасности, защита данных, настройка firewall, SSL-сертификаты и мониторинг угроз.' }
    ];

    // Если есть данные из expertise или skills, используем их
    let items = [];
    
    if (expertise && expertise.length > 0) {
        items = expertise.map((item, index) => ({
            number: String(index + 1).padStart(2, '0'),
            title: item.title || item.name || 'Навык',
            desc: item.description || item.desc || item.text || ''
        }));
    } else if (skills && skills.length > 0) {
        items = skills.map((item, index) => ({
            number: String(index + 1).padStart(2, '0'),
            title: item.title || item.skillName || item.name || 'Навык',
            desc: item.description || item.desc || item.text || ''
        }));
    } else {
        items = skillConfigs;
    }

    // Генерируем HTML - каждая карточка занимает всю ширину (col-12)
    container.innerHTML = items.map((item, index) => `
        <div class="col-12" data-aos="fade-up" data-aos-delay="${index * 100}">
            <div class="skill-card">
                <div class="skill-top">
                    <span class="skill-number">${item.number}</span>
                    <span class="skill-line"></span>
                </div>
                <h4 class="skill-title">${item.title}</h4>
                <p class="skill-description">${item.desc}</p>
            </div>
        </div>
    `).join('');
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
// 4. КАРУСЕЛИ 
// ============================================================
function initCarousels() {
    const carousels = document.querySelectorAll('.carousel-container');

    carousels.forEach((container) => {
        const track = container.querySelector('.carousel-track');
        const dotsContainer = container.querySelector('.carousel-dots');
        if (!track || !dotsContainer) return;

        const images = track.querySelectorAll('img');
        if (images.length === 0) return;

        let currentSlide = 0;
        let autoplayInterval = null;
        const totalSlides = images.length;

        function getVisibleCount() {
            const width = window.innerWidth;
            if (width < 576) return 2;
            if (width < 992) return 3;
            return 4;
        }

        let visibleCount = getVisibleCount();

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

        function nextSlide() {
            const maxSlide = Math.ceil(totalSlides / visibleCount) - 1;
            goToSlide(currentSlide >= maxSlide ? 0 : currentSlide + 1);
        }

        function startAutoplay() {
            clearInterval(autoplayInterval);
            autoplayInterval = setInterval(nextSlide, 2500);
        }

        function stopAutoplay() {
            clearInterval(autoplayInterval);
        }

        function handleResize() {
            const newVisible = getVisibleCount();
            if (newVisible !== visibleCount) {
                visibleCount = newVisible;
                createDots();
                goToSlide(0);
            }
        }

        container.addEventListener('mouseenter', stopAutoplay);
        container.addEventListener('mouseleave', startAutoplay);
        window.addEventListener('resize', handleResize);

        visibleCount = getVisibleCount();
        createDots();
        goToSlide(0);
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

    checkboxes.forEach(cb => cb.addEventListener('change', updatePrice));
    if (productsInput) {
        productsInput.addEventListener('input', updatePrice);
    }

    updatePrice();
    console.log('✅ Калькулятор готов');
}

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
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic'
        });
    }

    renderProblems();
    renderSkills();                    // ← Исправленная функция с числами и подписями
    renderClientsCarousel();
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

document.addEventListener('DOMContentLoaded', initApp);