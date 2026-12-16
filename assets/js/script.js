

function initMatrixRain() {
    const canvas = document.getElementById('matrix-bg');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const chars = '01';
    const fontSize = 14;
    let columns = 0;
    let drops = [];

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = window.innerWidth;
        const height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        columns = Math.ceil(width / fontSize);
        drops = Array(columns).fill(1);
    }

    function drawMatrix() {
        ctx.fillStyle = 'rgba(10, 14, 23, 0.05)';
        ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

        ctx.fillStyle = '#00ff88';
        ctx.font = `${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {
            const char = chars[Math.floor(Math.random() * chars.length)];
            const x = i * fontSize;
            const y = drops[i] * fontSize;

            ctx.fillText(char, x, y);

            if (y > window.innerHeight && Math.random() > 0.975) {
                drops[i] = 0;
            }

            drops[i]++;
        }
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setInterval(drawMatrix, 50);
    }
}



function handleScroll() {
    const header = document.getElementById('header');
    const backToTop = document.getElementById('backToTop');

    if (header) {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }

    if (backToTop) {
        backToTop.classList.toggle('visible', window.scrollY > 500);
    }
}



function setupMobileMenu() {
    const menuButton = document.querySelector('.mobile-menu-btn');
    const navigation = document.getElementById('primary-navigation');

    if (!menuButton || !navigation) return;

    const icon = menuButton.querySelector('i');

    function setMenuState(isOpen) {
        navigation.classList.toggle('is-open', isOpen);

        menuButton.setAttribute('aria-expanded', String(isOpen));

        menuButton.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );

        if (icon) {
            icon.classList.toggle('fa-bars', !isOpen);
            icon.classList.toggle('fa-times', isOpen);
        }
    }

    menuButton.addEventListener('click', () => {
        const isOpen =
            menuButton.getAttribute('aria-expanded') === 'true';

        setMenuState(!isOpen);
    });

    navigation.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', () => {
            setMenuState(false);
        });
    });

    document.addEventListener('click', event => {
        if (
            menuButton.getAttribute('aria-expanded') === 'true' &&
            !menuButton.contains(event.target) &&
            !navigation.contains(event.target)
        ) {
            setMenuState(false);
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            setMenuState(false);
        }
    });

    const desktopQuery = window.matchMedia('(min-width: 993px)');

    const handleBreakpoint = event => {
        if (event.matches) {
            setMenuState(false);
        }
    };

    if (desktopQuery.addEventListener) {
        desktopQuery.addEventListener('change', handleBreakpoint);
    } else {
        desktopQuery.addListener(handleBreakpoint);
    }
}



function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (!contactForm) return;

    contactForm.addEventListener('submit', event => {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const name =
            document.getElementById('name')?.value.trim() || '';

        const senderEmail =
            document.getElementById('email')?.value.trim() || '';

        const subject =
            document.getElementById('subject')?.value.trim() ||
            'Portfolio enquiry';

        const message =
            document.getElementById('message')?.value.trim() || '';

        const body = [
            `Name: ${name}`,
            `Email: ${senderEmail}`,
            '',
            'Message:',
            message
        ].join('\n');

        const mailtoUrl =
            `mailto:maheshNadun2004@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        if (formStatus) {
            formStatus.textContent =
                'Opening your email application…';

            formStatus.style.color = '#00d4ff';
        }

        window.location.href = mailtoUrl;
    });
}


function animateSkillLevels() {
    const levelDots =
        document.querySelectorAll('.level-dot.active');

    levelDots.forEach((dot, index) => {
        setTimeout(() => {
            dot.style.transform = 'scale(1.2)';
            dot.style.boxShadow = '0 0 10px #00ff88';

            setTimeout(() => {
                dot.style.transform = 'scale(1)';
                dot.style.boxShadow = 'none';
            }, 300);

        }, index * 100);
    });
}


function observeSkillsSection() {
    const skillsSection = document.getElementById('skills');

    if (!skillsSection || !('IntersectionObserver' in window)) {
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillLevels();
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    observer.observe(skillsSection);
}



function terminalAnimation() {
    if (window.matchMedia('(max-width: 480px)').matches) {
        return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const commands = [
        '> scanning network...',
        '> I am Mahesh Nadun...',
        '> University of Vavuniya...',
        '> Aspiring to become a cybersecurity engineer'
    ];

    const terminalDiv = document.createElement('div');

    terminalDiv.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        background: rgba(5, 8, 17, 0.9);
        border: 1px solid #00d4ff;
        border-radius: 4px;
        padding: 15px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 12px;
        color: #00ff88;
        z-index: 1000;
        max-width: min(300px, calc(100vw - 40px));
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
        overflow-wrap: anywhere;
    `;

    document.body.appendChild(terminalDiv);

    let currentCommand = 0;
    let currentChar = 0;

    function typeCommand() {
        if (currentCommand < commands.length) {

            if (currentChar === 0) {
                terminalDiv.style.opacity = '1';
                terminalDiv.style.transform = 'translateY(0)';
                terminalDiv.textContent = '';
            }

            if (currentChar < commands[currentCommand].length) {
                terminalDiv.textContent +=
                    commands[currentCommand].charAt(currentChar);

                currentChar++;

                setTimeout(typeCommand, 50);

            } else {
                currentCommand++;
                currentChar = 0;

                setTimeout(() => {
                    terminalDiv.style.opacity = '0';
                    terminalDiv.style.transform = 'translateY(20px)';

                    setTimeout(typeCommand, 1000);
                }, 1500);
            }

        } else {
            setTimeout(() => {
                terminalDiv.remove();
            }, 1000);
        }
    }

    setTimeout(typeCommand, 3000);
}


function updateCopyrightYear() {
    const copyrightElement =
        document.querySelector('.copyright p');

    if (copyrightElement) {
        const currentYear = new Date().getFullYear();

        copyrightElement.innerHTML =
            copyrightElement.innerHTML.replace(
                /2024|2025|2026/,
                currentYear
            );
    }
}



function setupTHMSliders() {
    document.querySelectorAll(
        '#skills .thm-rooms, #skills .thm-badges'
    ).forEach(slider => {

        let isDragging = false;
        let startX = 0;
        let startScrollLeft = 0;
        let moved = false;
        let pauseAutoScroll = false;

        const speed = 0.35;

        const isBadges =
            slider.classList.contains('thm-badges');

        function autoScroll() {
            if (!isDragging && !pauseAutoScroll) {
                const maxScroll =
                    slider.scrollWidth - slider.clientWidth;

                if (maxScroll > 0) {
                    if (isBadges) {
                        slider.scrollLeft -= speed;

                        if (slider.scrollLeft <= 0) {
                            slider.scrollLeft = maxScroll;
                        }
                    } else {
                        slider.scrollLeft += speed;

                        if (slider.scrollLeft >= maxScroll) {
                            slider.scrollLeft = 0;
                        }
                    }
                }
            }

            requestAnimationFrame(autoScroll);
        }

        slider.addEventListener('pointerdown', event => {
            if (event.pointerType === 'mouse' && event.button !== 0) {
                return;
            }

            isDragging = true;
            moved = false;

            startX = event.clientX;
            startScrollLeft = slider.scrollLeft;

            slider.classList.add('dragging');
        });

        slider.addEventListener('pointermove', event => {
            if (!isDragging) return;

            const distance = event.clientX - startX;

            if (Math.abs(distance) > 5) {
                moved = true;
            }

            if (moved) {
                slider.scrollLeft =
                    startScrollLeft - distance;
            }
        });

        function stopDragging() {
            isDragging = false;
            slider.classList.remove('dragging');
        }

        slider.addEventListener('pointerup', stopDragging);
        slider.addEventListener('pointercancel', stopDragging);

        slider.addEventListener('mouseenter', () => {
            pauseAutoScroll = true;
        });

        slider.addEventListener('mouseleave', () => {
            pauseAutoScroll = false;
            stopDragging();
        });

        slider.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', event => {
                if (moved) {
                    event.preventDefault();
                    event.stopPropagation();
                    moved = false;
                }
            });
        });

        if (!window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches) {
            requestAnimationFrame(autoScroll);
        }
    });
}



function setupProjectSlider() {
    const slider = document.getElementById('projectsSlider');
    const track = document.getElementById('projectsTrack');

    if (!slider || !track) return;
    if (track.children.length === 0) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    if (track.dataset.loopReady === 'true') return;

    track.dataset.loopReady = 'true';

    const originalCards = Array.from(track.children);

    originalCards.forEach(card => {
        const clone = card.cloneNode(true);

        clone.setAttribute('aria-hidden', 'true');

        clone.querySelectorAll('a, button').forEach(link => {
            link.setAttribute('tabindex', '-1');
        });

        track.appendChild(clone);
    });

    let isDragging = false;
    let isHovering = false;
    let isTouching = false;

    let startX = 0;
    let startScrollLeft = 0;
    let previousTime = 0;

    let animationFrame;

    const speed = 35;

    function getLoopWidth() {
        return track.scrollWidth / 2;
    }

    function normalizeScroll() {
        const loopWidth = getLoopWidth();

        if (loopWidth <= 0) return;

        if (slider.scrollLeft >= loopWidth) {
            slider.scrollLeft -= loopWidth;
        } else if (slider.scrollLeft < 0) {
            slider.scrollLeft += loopWidth;
        }
    }

    function animate(time) {
        if (!previousTime) previousTime = time;

        const delta = Math.min(
            (time - previousTime) / 1000,
            0.05
        );

        previousTime = time;

        if (!isDragging && !isHovering && !isTouching) {
            slider.scrollLeft += speed * delta;
            normalizeScroll();
        }

        animationFrame = requestAnimationFrame(animate);
    }

    slider.addEventListener('mouseenter', () => {
        isHovering = true;
    });

    slider.addEventListener('mouseleave', () => {
        isHovering = false;
        isDragging = false;

        slider.classList.remove('is-dragging');
    });

    slider.addEventListener('mousedown', event => {
        if (event.button !== 0) return;
        if (event.target.closest('a, button')) return;

        isDragging = true;

        startX = event.clientX;
        startScrollLeft = slider.scrollLeft;

        slider.classList.add('is-dragging');

        event.preventDefault();
    });

    window.addEventListener('mousemove', event => {
        if (!isDragging) return;

        const distance = event.clientX - startX;

        slider.scrollLeft = startScrollLeft - distance;

        normalizeScroll();
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
        slider.classList.remove('is-dragging');
    });

    slider.addEventListener('touchstart', () => {
        isTouching = true;
    }, { passive: true });

    slider.addEventListener('touchend', () => {
        isTouching = false;
    }, { passive: true });

    slider.addEventListener('touchcancel', () => {
        isTouching = false;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
                animationFrame = null;
            }

            previousTime = 0;

        } else if (!animationFrame) {
            animationFrame = requestAnimationFrame(animate);
        }
    });

    animationFrame = requestAnimationFrame(animate);
}



function setupHorizontalAutoScroll() {
    const carousels = document.querySelectorAll(
        '.horizontal-scroller[data-auto-scroll]'
    );

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) return;

    carousels.forEach(scroller => {
        const track = scroller.querySelector('.horizontal-track');

        if (!track || track.children.length < 2) return;

        if (track.dataset.carouselReady === 'true') return;

        track.dataset.carouselReady = 'true';

        const originalCards = Array.from(track.children);
        const originalWidth = track.scrollWidth;

        if (originalWidth <= scroller.clientWidth) return;

        originalCards.forEach(card => {
            const clone = card.cloneNode(true);

            clone.setAttribute('data-carousel-clone', 'true');
            clone.setAttribute('aria-hidden', 'true');

            clone.querySelectorAll(
                'a, button, input'
            ).forEach(element => {
                element.setAttribute('tabindex', '-1');
            });

            track.appendChild(clone);
        });

        let isPaused = false;
        let isDragging = false;
        let hasMoved = false;

        let startX = 0;
        let startScrollLeft = 0;

        const speed = 0.5;

        function animate() {
            if (!isPaused && !isDragging) {
                scroller.scrollLeft += speed;

                if (scroller.scrollLeft >= originalWidth) {
                    scroller.scrollLeft -= originalWidth;
                }
            }

            requestAnimationFrame(animate);
        }

        scroller.addEventListener('mouseenter', () => {
            isPaused = true;
        });

        scroller.addEventListener('mouseleave', () => {
            if (!isDragging) {
                isPaused = false;
            }
        });

        scroller.addEventListener('pointerdown', event => {
            if (event.pointerType === 'mouse' && event.button !== 0) {
                return;
            }

            isDragging = true;
            isPaused = true;
            hasMoved = false;

            startX = event.clientX;
            startScrollLeft = scroller.scrollLeft;

            scroller.classList.add('dragging');
        });

        scroller.addEventListener('pointermove', event => {
            if (!isDragging) return;

            const distance = event.clientX - startX;

            if (Math.abs(distance) > 5) {
                hasMoved = true;
            }

            if (hasMoved) {
                scroller.scrollLeft =
                    startScrollLeft - distance;
            }
        });

        function stopDragging() {
            if (!isDragging) return;

            isDragging = false;

            scroller.classList.remove('dragging');

            isPaused = scroller.matches(':hover');
        }

        scroller.addEventListener('pointerup', stopDragging);
        scroller.addEventListener('pointercancel', stopDragging);
        scroller.addEventListener('lostpointercapture', stopDragging);

        scroller.addEventListener('click', event => {
            if (hasMoved) {
                event.preventDefault();
                event.stopPropagation();
                hasMoved = false;
            }
        }, true);

        scroller.addEventListener('focusin', () => {
            isPaused = true;
        });

        scroller.addEventListener('focusout', () => {
            isPaused = scroller.matches(':hover');
        });

        requestAnimationFrame(animate);
    });
}



document.addEventListener('DOMContentLoaded', () => {

    initMatrixRain();

    updateCopyrightYear();

    setupContactForm();

    observeSkillsSection();

    if (typeof initScrambleText === 'function') {
        initScrambleText();
    }

    if (typeof initSectionTitleScramble === 'function') {
        initSectionTitleScramble();
    }

    if (typeof initSelectedSectionAnimations === 'function') {
        initSelectedSectionAnimations();
    }

    setupMobileMenu();

    if (typeof setupCertScrollIndicator === 'function') {
        setupCertScrollIndicator();
    }

    if (typeof setupCertificateAutoScroll === 'function') {
        setupCertificateAutoScroll();
    }

    setupTHMSliders();

    setupProjectSlider();

    setupHorizontalAutoScroll();
});



window.addEventListener('scroll', handleScroll, {
    passive: true
});


document.addEventListener('DOMContentLoaded', () => {
    terminalAnimation();
});



document.addEventListener('DOMContentLoaded', () => {

    if (window.AOS && typeof window.AOS.init === 'function') {

        window.AOS.init({
            duration: 850,
            easing: 'ease-out-cubic',
            once: true,
            offset: 100,
            delay: 50,
            mirror: false
        });

    }

});


(() => {
    const nameElement = document.getElementById('scramble-text');
    if (!nameElement) return;

    const fullName = 'MAHESH NADUN';
    let typingTimer;
    let runId = 0;

    nameElement.textContent = fullName;
    nameElement.style.cursor = 'pointer';

    function playTypewriter() {
        runId++;
        const thisRun = runId;
        clearInterval(typingTimer);

        let position = 0;
        nameElement.textContent = '';

        typingTimer = setInterval(() => {
            if (thisRun !== runId) {
                clearInterval(typingTimer);
                return;
            }

            position++;
            nameElement.textContent = fullName.slice(0, position);

            if (position >= fullName.length) {
                clearInterval(typingTimer);
            }
        }, 120);
    }

    nameElement.addEventListener('mouseenter', playTypewriter);
    nameElement.addEventListener('focus', playTypewriter);
    nameElement.addEventListener('click', playTypewriter);
})();
