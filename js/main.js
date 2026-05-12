/* 
   AURA ESSENCE - INTERACTIVITY
   Smooth Transitions | Motion | Precision
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // Try to register GSAP ScrollTrigger
    try {
        if (typeof gsap !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }
    } catch (e) {
        console.error("GSAP or ScrollTrigger not found", e);
    }

    // Initialize functions independently
    initSafely(setupNavigation, "Navigation");
    initSafely(setupRevealAnimations, "Reveal Animations");
    initSafely(setupFormSubmission, "Form Submission");
    initSafely(setupHeroParallax, "Hero Parallax");
    initSafely(setupMagneticButtons, "Magnetic Buttons");
    initSafely(setupBuildSequence, "Build Sequence");

    function initSafely(fn, name) {
        try {
            fn();
        } catch (e) {
            console.error(`Error initializing ${name}:`, e);
        }
    }

    // 1. Navigation Scroll Effect
    function setupNavigation() {
        const header = document.querySelector('.fixed-nav');
        const menuToggle = document.querySelector('.menu-toggle');
        const mobileOverlay = document.querySelector('.mobile-menu-overlay');
        const mobileLinks = document.querySelectorAll('.mobile-nav a');

        if (!header || !menuToggle) return;

        const handleScroll = () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        };

        window.addEventListener('scroll', handleScroll);

        const toggleMenu = () => {
            menuToggle.classList.toggle('active');
            mobileOverlay?.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        };

        menuToggle.addEventListener('click', toggleMenu);

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                mobileOverlay?.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }

    // 2. Reveal Animations (Intersection Observer)
    function setupRevealAnimations() {
        const revealElements = document.querySelectorAll('.reveal, .animate-up');
        if (revealElements.length === 0) return;
        
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        };

        const revealObserver = new IntersectionObserver(revealCallback, {
            root: null,
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // 3. Form Submission (Simulated)
    function setupFormSubmission() {
        const contactForm = document.querySelector('.contact-form');
        
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const submitBtn = contactForm.querySelector('button');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'ENVIANDO...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    submitBtn.textContent = 'PROPOSTA ENVIADA';
                    contactForm.reset();
                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                    }, 3000);
                }, 1500);
            });
        }
    }

    // 4. Parallax Effect for Hero (Subtle)
    function setupHeroParallax() {
        const heroVideo = document.querySelector('.hero-video');
        if (!heroVideo) return;
        
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroVideo.style.transform = `translateY(${scrolled * 0.4}px)`;
            }
        });
    }

    // 5. Magnetic Effect for CTA (Subtle)
    function setupMagneticButtons() {
        const ctas = document.querySelectorAll('.btn');
        ctas.forEach(cta => {
            cta.addEventListener('mousemove', (e) => {
                const rect = cta.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                cta.style.transform = `translate(${x * 0.15}px, ${y * 0.2}px)`;
            });
            cta.addEventListener('mouseleave', () => {
                cta.style.transform = `translate(0, 0)`;
            });
        });
    }

    // 6. Build Sequence (GSAP + ScrollTrigger)
    function setupBuildSequence() {
        const section = document.querySelector('.build-sequence');
        const video = section?.querySelector('.bs-video');
        
        if (!section || !video || typeof gsap === 'undefined') return;

        const initST = () => {
            const duration = video.duration;
            if (!duration || isNaN(duration)) return;

            // Set initial state: inverted scroll means starting at the end of the video
            video.currentTime = duration;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: "top top", // Seamless transition from Hero
                    end: "bottom bottom",
                    pin: ".bs-sticky",
                    pinSpacing: false, // Maintain flow since section has height
                    scrub: 1,
                    onUpdate: (self) => {
                        const invertedProgress = 1 - self.progress;
                        video.currentTime = invertedProgress * duration;
                    },
                    onLeave: () => { video.currentTime = 0; },
                    onLeaveBack: () => { video.currentTime = duration; }
                }
            });

            // Content Animations - Balanced timing
            tl.to(".bs-text-1", { opacity: 1, y: 0, duration: 0.2 })
              .to(".bs-text-1", { opacity: 0, y: -30, duration: 0.2 }, "+=0.3")
              
              .fromTo(".bs-text-2", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.2 })
              .to(".bs-text-2", { opacity: 0, y: -30, duration: 0.2 }, "+=0.3")
              
              .fromTo(".bs-text-3", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.2 });

            const st = tl.scrollTrigger;
            const syncVideo = () => {
                if (st && !isNaN(duration)) {
                    const progress = st.progress;
                    video.currentTime = (1 - progress) * duration;
                }
            };

            window.addEventListener('load', () => {
                ScrollTrigger.refresh();
                syncVideo();
            });
            
            // Initial sync
            syncVideo();
        };

        if (video.readyState >= 1) {
            initST();
        } else {
            video.addEventListener('loadedmetadata', initST);
        }
    }

});
