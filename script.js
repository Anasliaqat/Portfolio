// ============================================
// PORTFOLIO - ADVANCED INTERACTIVE SCRIPT
// Muhammad Anas Liaqat | 2026
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // ============================================
    // 1. HEADER SCROLL EFFECT
    // ============================================
    const header = document.getElementById("header");

    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", handleHeaderScroll, { passive: true });


    // ============================================
    // 2. MOBILE RESPONSIVE HAMBURGER MENU
    // ============================================
    const mobileMenu = document.getElementById("mobileMenu");
    const navMenu = document.getElementById("navMenu");

    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            mobileMenu.classList.toggle("active");
            
            if (navMenu.classList.contains("active")) {
                document.body.style.overflow = "hidden";
            } else {
                document.body.style.overflow = "";
            }
        });

        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                mobileMenu.classList.remove("active");
                document.body.style.overflow = "";
            });
        });
    }


    // ============================================
    // 3. SMOOTH SCROLLING NAVIGATION
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            if (targetId === "#") return;
            
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const headerHeight = header ? header.offsetHeight : 70;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });
            }
        });
    });


    // ============================================
    // 4. ACTIVE NAV LINK ON SCROLL
    // ============================================
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    function updateActiveNav() {
        let current = "";
        const scrollPos = window.pageYOffset + (header ? header.offsetHeight : 70) + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            const href = link.getAttribute("href");
            if (href && href.substring(1) === current) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", () => {
        updateActiveNav();
        handleHeaderScroll();
        handleBackToTopReveal();
    }, { passive: true });


    // ============================================
    // 5. BACK TO TOP ENGINE
    // ============================================
    const backToTop = document.getElementById("backToTop");

    function handleBackToTopReveal() {
        if (window.scrollY > 400) {
            backToTop.classList.add("active");
        } else {
            backToTop.classList.remove("active");
        }
    }


    // ============================================
    // 6. CONTACT POPUP ENGINE
    // ============================================
    const contactForm = document.getElementById("contactForm");
    const popup = document.getElementById("popup");
    const popupOverlay = document.getElementById("popupOverlay");
    const popupClose = document.getElementById("popupClose");

    if (contactForm && popup && popupOverlay) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            popup.classList.add("active");
            popupOverlay.classList.add("active");
            document.body.style.overflow = "hidden";
            
            contactForm.reset();
        });

        function closePopup() {
            popup.classList.remove("active");
            popupOverlay.classList.remove("active");
            document.body.style.overflow = "";
        }

        if (popupClose) popupClose.addEventListener("click", closePopup);
        popupOverlay.addEventListener("click", closePopup);
    }
});






document.addEventListener('DOMContentLoaded', () => {
    // 1. Mouse Move Effect for Dynamic Highlight Lighting
    const cards = document.querySelectorAll('.action-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });

    // 2. Resume Download Action
    const downloadBtn = document.getElementById('download-resume');
    downloadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Replace this path with the actual path where your CV file is hosted
        const resumeUrl = './Blue_and_Gray_Simple_Professional_CV_Resume.pdf'; 
        
        const link = document.createElement('a');
        link.href = resumeUrl;
        link.download = 'Muhammad_Anas_Liaqat_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
});