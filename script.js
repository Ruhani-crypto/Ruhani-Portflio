/* ============================================================
   RUHANI MEHTA — PORTFOLIO JAVASCRIPT
   ============================================================ */

// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
    initCursor();
    initParticles();
    initThemeToggle();
    initMobileNav();
    initStickyHeader();
    initTypewriter();
    initScrollSpy();
    initScrollReveal();
    initSkillBars();
    initProjectFilter();
    initContactForm();
    init3DCardTilt();
    initCounters();
});

// ===== CUSTOM CURSOR =====
function initCursor() {
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');
    if (!dot || !outline) return;

    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
    });

    function animateOutline() {
        outlineX += (mouseX - outlineX) * 0.12;
        outlineY += (mouseY - outlineY) * 0.12;
        outline.style.left = outlineX + 'px';
        outline.style.top = outlineY + 'px';
        requestAnimationFrame(animateOutline);
    }
    animateOutline();

    document.querySelectorAll('a, button, .btn, .filter-btn, .tech-icon').forEach(el => {
        el.addEventListener('mouseenter', () => outline.classList.add('hovered'));
        el.addEventListener('mouseleave', () => outline.classList.remove('hovered'));
    });
}

// ===== PARTICLE CANVAS =====
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let W, H;

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const COUNT = 70;
    const isLight = () => document.documentElement.getAttribute('data-theme') === 'light';

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * W;
            this.y = Math.random() * H;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.r = Math.random() * 1.5 + 0.5;
            this.alpha = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.vx; this.y += this.vy;
            if (this.x < 0 || this.x > W) this.vx *= -1;
            if (this.y < 0 || this.y > H) this.vy *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            const color = isLight() ? `rgba(0,119,187,${this.alpha})` : `rgba(0,200,255,${this.alpha})`;
            ctx.fillStyle = color;
            ctx.fill();
        }
    }

    for (let i = 0; i < COUNT; i++) particles.push(new Particle());

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    const alpha = (1 - dist / 120) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = isLight()
                        ? `rgba(0,119,187,${alpha})`
                        : `rgba(0,200,255,${alpha})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => { p.update(); p.draw(); });
        drawConnections();
        requestAnimationFrame(animate);
    }
    animate();
}

// ===== THEME TOGGLE =====
function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    const icon = document.getElementById('theme-icon');
    const html = document.documentElement;
    const saved = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', saved);
    updateIcon(saved);

    btn.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        updateIcon(next);
    });

    function updateIcon(theme) {
        if (!icon) return;
        icon.className = theme === 'dark' ? 'bx bx-sun' : 'bx bx-moon';
    }
}

// ===== MOBILE NAV =====
function initMobileNav() {
    const menuBtn = document.getElementById('menu-icon');
    const navbar = document.getElementById('navbar');
    const overlay = document.querySelector('.active-nav');

    if (!menuBtn || !navbar) return;

    function closeNav() {
        menuBtn.classList.remove('active');
        navbar.classList.remove('open');
        if (overlay) overlay.classList.remove('show');
        document.body.style.overflow = '';
    }

    menuBtn.addEventListener('click', () => {
        const isOpen = navbar.classList.contains('open');
        if (isOpen) { closeNav(); }
        else {
            menuBtn.classList.add('active');
            navbar.classList.add('open');
            if (overlay) overlay.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    });

    if (overlay) overlay.addEventListener('click', closeNav);

    navbar.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', closeNav);
    });
}

// ===== STICKY HEADER =====
function initStickyHeader() {
    const header = document.getElementById('header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
}

// ===== TYPEWRITER =====
function initTypewriter() {
    const el = document.getElementById('typewriter');
    if (!el) return;

    const words = [
        'AI Solutions 🤖',
        'ML Models 📊',
        'Smart Apps ⚡',
        'Neural Networks 🧠',
        'Data Pipelines 🔬',
        'Web Apps 🌐',
    ];
    let wordIndex = 0, charIndex = 0, deleting = false;

    function type() {
        const word = words[wordIndex];
        if (deleting) {
            el.textContent = word.substring(0, charIndex--);
        } else {
            el.textContent = word.substring(0, charIndex++);
        }

        let speed = deleting ? 60 : 110;

        if (!deleting && charIndex === word.length + 1) {
            speed = 1800;
            deleting = true;
        } else if (deleting && charIndex < 0) {
            deleting = false;
            charIndex = 0;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }
        setTimeout(type, speed);
    }
    setTimeout(type, 800);
}

// ===== SCROLL SPY =====
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar a');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + entry.target.id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(s => observer.observe(s));
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
    // Add reveal class to elements
    const toReveal = document.querySelectorAll(
        '.about-grid > *, .timeline-item, .skill-item, .project-card, .cert-card, .tech-icon, .highlight-item, .contact-grid > *'
    );

    toReveal.forEach((el, i) => {
        el.classList.add('reveal');
        if (i % 3 === 1) el.classList.add('reveal-delay-1');
        if (i % 3 === 2) el.classList.add('reveal-delay-2');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Timeline items
                if (entry.target.classList.contains('timeline-item')) {
                    entry.target.classList.add('visible');
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal, .timeline-item').forEach(el => observer.observe(el));
}

// ===== SKILL BARS =====
function initSkillBars() {
    const fills = document.querySelectorAll('.skill-fill');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    fills.forEach(f => observer.observe(f));
}

// ===== PROJECT FILTER =====
function initProjectFilter() {
    const btns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;

            cards.forEach(card => {
                const match = filter === 'all' || card.dataset.category === filter;
                if (match) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeInUp 0.4s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

// ===== CONTACT FORM =====
function initContactForm() {
    const form = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.btn-submit');
        const btnText = btn.querySelector('.btn-text');

        btn.disabled = true;
        btnText.textContent = 'Sending...';

        setTimeout(() => {
            form.reset();
            btn.disabled = false;
            btnText.textContent = 'Send Message';
            if (successMsg) {
                successMsg.classList.add('show');
                setTimeout(() => successMsg.classList.remove('show'), 4000);
            }
        }, 1500);
    });
}

// ===== 3D CARD TILT =====
function init3DCardTilt() {
    const card = document.querySelector('.profile-card-3d');
    const wrap = document.querySelector('.profile-3d-wrap');
    if (!card || !wrap) return;

    // Handle both mouse and touch events
    wrap.addEventListener('mousemove', handleMove);
    wrap.addEventListener('touchmove', handleMove, { passive: true });

    // Reset tilt on leave or end of touch
    wrap.addEventListener('mouseleave', resetTilt);
    wrap.addEventListener('touchend', resetTilt);

    function handleMove(e) {
        // Extract clientX and clientY for both mouse and touch events
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
        if (clientX === undefined || clientY === undefined) return;

        // Calculate center of the wrap element
        const rect = wrap.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        // Normalize mouse/touch position to [-1, 1] range
        const dx = (clientX - cx) / (rect.width / 2);
        const dy = (clientY - cy) / (rect.height / 2);

        // Apply tilt transformation
        card.style.transform = `rotateY(${dx * 12}deg) rotateX(${-dy * 10}deg) translateY(-8px)`;
        card.style.animation = 'none'; // Disable float animation during interaction
    }

    function resetTilt() {
        // Reset transformations when leaving the card area
        card.style.transform = '';
        card.style.animation = ''; // Re-enable float animation
    }
}

// ===== COUNTERS =====
function initCounters() {
    const nums = document.querySelectorAll('.stat-num');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.textContent.replace(/\D/g, ''));
                const suffix = el.textContent.replace(/[0-9]/g, '');
                let current = 0;
                const step = Math.ceil(target / 40);
                const interval = setInterval(() => {
                    current = Math.min(current + step, target);
                    el.textContent = current + suffix;
                    if (current >= target) clearInterval(interval);
                }, 40);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.8 });
    nums.forEach(el => observer.observe(el));
}

// ===== SMOOTH SCROLL FOR HASH LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});